
#!/usr/bin/env python3
"""Recipe-based procedural sound engine. Requires numpy, scipy and ffmpeg."""
import argparse, copy, difflib, json, os, re, shutil, subprocess, sys, tempfile, zlib
import numpy as np
from scipy import signal

HERE = os.path.dirname(os.path.abspath(__file__))
RECIPES = os.path.join(HERE, "recipes")
NAME_RE = re.compile(r"^[a-z][a-z0-9_]*$")
SR = 48000
FF = os.environ.get("FFMPEG") or "ffmpeg"

def read_json(p):
    with open(p, encoding="utf-8-sig") as f:
        return json.load(f)

def write_json(p, obj):
    tmp = p + ".tmp"
    with open(tmp, "w", encoding="utf-8", newline="\n") as f:
        json.dump(obj, f, ensure_ascii=False, indent=2)
        f.write("\n")
    os.replace(tmp, p)

def names():
    if not os.path.isdir(RECIPES):
        return []
    return sorted(f[:-5] for f in os.listdir(RECIPES) if f.endswith(".json"))

def closest(name, k=3):
    tokens = set(name.lower().split("_"))
    def score(n):
        return difflib.SequenceMatcher(None, name.lower(), n).ratio() + 0.45 * len(tokens & set(n.split("_")))
    return sorted(names(), key=lambda n: (-score(n), n))[:k]

def check_name(name):
    if not name or not NAME_RE.match(name):
        raise ValueError("Sound name must be lowercase letters, digits and underscores, starting with a letter: " + str(name))

def load(name):
    check_name(name)
    p = os.path.join(RECIPES, name + ".json")
    if not os.path.isfile(p):
        raise ValueError("No recipe '" + name + "'. Closest recipes: " + ", ".join(closest(name)))
    return read_json(p)

def curve(v, n, logarithmic=False):
    if isinstance(v, (list, tuple)):
        if not v:
            raise ValueError("Empty curve")
        a = np.asarray(v, dtype=float)
        if len(a) == 1:
            return np.full(n, a[0])
        x = np.linspace(0, 1, n)
        pts = np.linspace(0, 1, len(a))
        if logarithmic and np.all(a > 0):
            return np.exp(np.interp(x, pts, np.log(a)))
        return np.interp(x, pts, a)
    return np.full(n, float(v))

def norm(x):
    p = float(np.max(np.abs(x))) if len(x) else 0
    return x / p if p > 1e-12 else x

def colored(n, color, r):
    x = r.standard_normal(n)
    if color == "white":
        return x
    slopes = {"pink": -0.5, "brown": -1.0, "blue": 0.5, "violet": 1.0}
    if color not in slopes:
        raise ValueError("Unknown noise color: " + str(color))
    f = np.fft.rfftfreq(n, 1 / SR)
    X = np.fft.rfft(x)
    X *= (np.maximum(f, 30) / 1000.0) ** slopes[color]
    X[0] = 0
    y = np.fft.irfft(X, n=n)
    return y / (np.std(y) + 1e-12)

def filt(x, spec):
    kind = spec.get("type", "lowpass")
    f = spec.get("freq", 1000)
    end = spec.get("end", f)
    q = float(spec.get("q", 1.0))
    n = len(x)
    def coeffs(fc):
        fc = float(np.clip(fc, 20, SR * 0.45))
        if kind == "bandpass":
            width = max(0.15, 1.0 / max(q, 0.1))
            lo = max(15, fc / (1 + width * 0.5))
            hi = min(SR * 0.47, fc * (1 + width * 0.5))
            return signal.butter(1, [lo, hi], btype="bandpass", fs=SR, output="sos")
        if kind == "peak":
            b, a = signal.iirpeak(fc, max(0.3, q), fs=SR)
            return signal.tf2sos(b, a)
        if kind in ("lowpass", "highpass"):
            return signal.butter(2, fc, btype=kind, fs=SR, output="sos")
        raise ValueError("Unknown filter type: " + str(kind))
    if isinstance(f, list):
        c = curve(f, n, True)
    elif end == f:
        return signal.sosfilt(coeffs(f), x)
    else:
        c = curve([f, end], n, True)
    y = np.zeros(n)
    zi = None
    for i in range(0, n, 512):
        sos = coeffs(c[min(n - 1, i + 256)])
        if zi is None:
            zi = np.zeros((sos.shape[0], 2))
        y[i:i + 512], zi = signal.sosfilt(sos, x[i:i + 512], zi=zi)
    return y

def envelope(n, e):
    t = np.arange(n) / SR
    shape = e.get("shape", "exp")
    attack = float(e.get("attack", 0.005))
    hold = float(e.get("hold", 0))
    decay = float(e.get("decay", 0.2))
    if shape == "swell":
        y = np.sin(np.pi * np.clip(t / max(n / SR, 1e-6), 0, 1)) ** float(e.get("power", 1))
    else:
        a = np.clip(t / max(attack, 1e-5), 0, 1)
        after = np.maximum(0, t - attack - hold)
        if shape == "flat": y = a
        elif shape == "exp": y = a * np.exp(-after / max(decay, 1e-4))
        elif shape == "linear": y = a * np.clip(1 - after / max(decay, 1e-4), 0, 1)
        else: raise ValueError("Unknown envelope shape: " + str(shape))
    k = min(n, int(float(e.get("release", 0.015)) * SR))
    if k:
        y[-k:] *= np.linspace(1, 0, k)
    return y

def phase(f):
    return 2 * np.pi * np.cumsum(f) / SR

def oscillate(f, wave, r):
    ph = phase(f) + (r.random() * 2 * np.pi if wave != "sine" else 0)
    cyc = (ph / (2 * np.pi)) % 1
    if wave == "sine": return np.sin(ph)
    if wave == "triangle": return 2 * np.abs(2 * cyc - 1) - 1
    if wave == "saw": return 2 * cyc - 1
    if wave == "square": return np.where(cyc < 0.5, 1.0, -1.0)
    if wave == "pulse": return np.where(cyc < 0.2, 1.0, -0.25)
    raise ValueError("Unknown oscillator wave: " + str(wave))

def impulse(n, freqs, decay, r):
    t = np.arange(n) / SR
    x = np.zeros(n)
    for i, f in enumerate(freqs):
        x += np.sin(2 * np.pi * f * t + r.random() * 0.4) * np.exp(-t / (decay / (1 + i * 0.45))) / (1 + i * 0.6)
    return x + r.standard_normal(n) * np.exp(-t / 0.003) * 0.35

MORSE = {"A":".-","B":"-...","C":"-.-.","D":"-..","E":".","F":"..-.","G":"--.","H":"....","I":"..","J":".---","K":"-.-","L":".-..","M":"--","N":"-.","O":"---","P":".--.","Q":"--.-","R":".-.","S":"...","T":"-","U":"..-","V":"...-","W":".--","X":"-..-","Y":"-.--","Z":"--..","0":"-----","1":".----","2":"..---","3":"...--","4":"....-","5":".....","6":"-....","7":"--...","8":"---..","9":"----."}

def render_layer(L, r, pitch=1.0):
    kind = L.get("type")
    if kind == "legacy":
        import make_sfx as M
        name = L["sound"]
        if name not in M.SOUNDS:
            raise ValueError("Unknown legacy sound: " + str(name))
        src = np.asarray(M.SOUNDS[name][0](), dtype=float)
        x = src.mean(axis=1) if src.ndim == 2 else src
        ratio = float(L.get("pitch", 1)) * pitch
        if abs(ratio - 1) > 1e-6:
            count = max(2, int(len(x) / ratio))
            x = np.interp(np.arange(count) * ratio, np.arange(len(x)), x)
        if "dur" in L:
            count = max(2, int(float(L["dur"]) * SR))
            x = np.pad(x[:count], (0, max(0, count - len(x))))
        x = x.copy()
    elif kind == "group":
        dur = float(L.get("dur", 1))
        x = np.zeros(max(2, int(dur * SR)))
        for sub in L.get("layers", []):
            add_layer(x, sub, r, pitch * float(L.get("pitch", 1)))
    else:
        dur = float(L.get("dur", 1.0))
        if not (0.005 <= dur <= 60):
            raise ValueError("Layer dur must be between 0.005 and 60 seconds")
        n = max(2, int(dur * SR))
        t = np.arange(n) / SR
        pitch *= float(L.get("pitch", 1))
        f = curve(L.get("freq", 440), n, True) * pitch
        if "vibrato" in L:
            v = L["vibrato"]
            f *= 1 + float(v.get("depth", 0.02)) * np.sin(2 * np.pi * float(v.get("rate", 5)) * t)
        if kind == "noise":
            x = colored(n, L.get("color", "white"), r)
        elif kind == "osc":
            x = oscillate(f, L.get("wave", "sine"), r)
        elif kind == "fm":
            index = curve(L.get("index", 2), n)
            x = np.sin(phase(f) + index * np.sin(phase(f * float(L.get("ratio", 2)))))
        elif kind == "impulse":
            freqs = [float(v) * pitch for v in L.get("freqs", [220, 530, 870])]
            x = impulse(n, freqs, float(L.get("ring", 0.18)), r)
        elif kind in ("granular", "debris"):
            x = np.zeros(n)
            rate = curve(L.get("density", 25), n)
            total = max(1, int(round(float(rate.mean()) * dur)))
            cdf = np.cumsum(np.maximum(rate, 0))
            if cdf[-1] <= 0:
                raise ValueError("Granular density must be positive")
            positions = np.searchsorted(cdf / cdf[-1], r.random(total))
            lo, hi = L.get("range", [400, 4000])
            grain = float(L.get("grain", 0.025))
            for st in positions:
                st = int(st)
                m = min(n - st, max(2, int(grain * r.uniform(0.5, 1.5) * SR)))
                tt = np.arange(m) / SR
                center = np.exp(r.uniform(np.log(lo), np.log(hi))) * pitch
                if L.get("tone", False):
                    g = np.sin(2 * np.pi * center * tt)
                else:
                    g = filt(r.standard_normal(m), {"type": "bandpass", "freq": center, "q": 1.5})
                x[st:st + m] += g * np.exp(-tt / max(grain * 0.3, 0.0005)) * r.uniform(0.25, 1.0)
        elif kind == "morse":
            x = np.zeros(n)
            unit = float(L.get("unit", 0.075))
            at = 0.0
            for ch in str(L.get("text", "SOS")).upper():
                if ch == " ":
                    at += unit * 5
                    continue
                for sym in MORSE.get(ch, ""):
                    length = unit * (3 if sym == "-" else 1)
                    st, m = int(at * SR), int(length * SR)
                    if st + m <= n:
                        seg = np.ones(m)
                        k = min(m // 2, int(0.004 * SR))
                        if k:
                            seg[:k] = np.linspace(0, 1, k)
                            seg[-k:] = np.linspace(1, 0, k)
                        x[st:st + m] = seg * np.sin(2 * np.pi * f[:m] * np.arange(m) / SR)
                    at += length + unit
                at += unit * 2
        else:
            raise ValueError("Unknown layer type: " + str(kind) + ". Use noise, osc, fm, impulse, granular, morse, group or legacy.")

    n = len(x)
    filters = L.get("filter", [])
    if isinstance(filters, dict):
        filters = [filters]
    for spec in filters:
        x = filt(x, spec)

    if "am" in L:
        am = L["am"]
        rate = curve(am.get("rate", 5), n)
        depth = float(am.get("depth", 0.5))
        wave = am.get("wave", "sine")
        mod = np.sin(phase(rate)) if wave == "sine" else oscillate(rate, wave, r)
        x *= 1 - depth * (0.5 + 0.5 * mod)

    if "doppler" in L:
        d = L["doppler"]
        p = np.linspace(0, 1, n)
        z = (p - float(d.get("center", 0.5))) / max(0.02, float(d.get("width", 0.2)))
        ratio = 1 - float(d.get("amount", 0.08)) * np.tanh(z)
        pos = np.cumsum(ratio)
        pos = (pos - pos[0]) / max(pos[-1] - pos[0], 1e-9) * (n - 1)
        x = np.interp(pos, np.arange(n), x)
        far = float(d.get("far", 0.45))
        x *= far + (1 - far) / np.sqrt(1 + z * z)

    if L.get("drive", 0):
        x = np.tanh(norm(x) * float(L["drive"]))

    if "env" in L:
        x *= envelope(n, L["env"])
    elif kind not in ("legacy", "group"):
        x *= envelope(n, {"shape": "flat", "attack": 0.005})
    return x

def add_layer(out, L, r, pitch=1.0):
    rep = L.get("repeat")
    count = int(rep.get("count", 1)) if rep else 1
    if not 1 <= count <= 500:
        raise ValueError("repeat.count must be between 1 and 500")
    for i in range(count):
        at = float(L.get("at", 0))
        gain = 10 ** (float(L.get("gain", 0)) / 20)
        p = pitch
        if rep:
            at += i * float(rep.get("interval", 0.25)) + r.uniform(-1, 1) * float(rep.get("jitter", 0))
            p *= 2 ** ((r.uniform(-1, 1) * float(rep.get("pitch_var", 0)) + i * float(rep.get("transpose", 0))) / 12)
            gain *= 10 ** (i * float(rep.get("decay_db", 0)) / 20)
            pattern = rep.get("accents")
            if pattern:
                gain *= float(pattern[i % len(pattern)])
        if at >= len(out) / SR:
            break
        x = render_layer(L, r, p)
        if L.get("normalize", True):
            x = norm(x)
        x = x * gain
        st = int(round(at * SR))
        if st < 0:
            x = x[-st:] if -st < len(x) else x[:0]
            st = 0
        m = min(len(x), len(out) - st)
        if m <= 0:
            continue
        x = x[:m]
        if out.ndim == 1:
            out[st:st + m] += x
        else:
            pp = curve(L.get("pan", 0), m)
            spread = float(rep.get("pan_spread", 0)) if rep else 0
            if spread:
                pp = pp + r.uniform(-spread, spread)
            ang = (np.clip(pp, -1, 1) + 1) * np.pi / 4
            out[st:st + m, 0] += x * np.cos(ang)
            out[st:st + m, 1] += x * np.sin(ang)

def render_recipe(rec, name="sound", seed=None):
    if rec.get("legacy"):
        import make_sfx as M
        return np.asarray(M.SOUNDS[rec["legacy"]][0](), dtype=float)
    dur = float(rec.get("duration", 2))
    if not (0.1 <= dur <= 60):
        raise ValueError("Recipe duration must be between 0.1 and 60 seconds")
    base_seed = int(rec.get("seed", zlib.crc32(name.encode("utf-8")) & 0x7fffffff))
    r = np.random.default_rng(base_seed if seed is None else int(seed))
    variation = float(rec.get("variation", 0))
    pitch = 2 ** r.uniform(-variation, variation) if variation else 1.0
    out = np.zeros((int(dur * SR), 2))
    layers = rec.get("layers") or []
    if not layers:
        raise ValueError("Recipe needs at least one layer: " + name)
    for i, L in enumerate(layers):
        try:
            add_layer(out, L, r, pitch)
        except Exception as e:
            raise ValueError(name + ": layer " + str(i + 1) + ": " + str(e)) from e
    rv = rec.get("reverb")
    if rv:
        size = float(rv.get("size", 1.0))
        mix = float(rv.get("mix", 0.2))
        n = max(2, int(size * SR))
        t = np.arange(n) / SR
        wet = np.zeros_like(out)
        for ch in range(2):
            ir = r.standard_normal(n) * np.exp(-t * 5 / max(size, 0.05))
            ir = signal.sosfilt(signal.butter(1, float(rv.get("damping", 4500)), fs=SR, output="sos"), ir)
            ir = np.concatenate([np.zeros(int(0.012 * SR)), ir])
            ir /= np.sqrt(np.sum(ir ** 2)) + 1e-12
            wet[:, ch] = signal.fftconvolve(out[:, ch], ir)[:len(out)]
        out = out * (1 - mix * 0.5) + wet * mix
    if not np.all(np.isfinite(out)):
        raise ValueError("Recipe produced invalid audio: " + name)
    if np.max(np.abs(out)) < 1e-10:
        raise ValueError("Recipe produced silence: " + name)
    a = min(len(out), int(float(rec.get("fade_in", 0.003)) * SR))
    b = min(len(out), int(float(rec.get("fade_out", 0.08)) * SR))
    if a: out[:a] *= np.linspace(0, 1, a)[:, None]
    if b: out[-b:] *= np.linspace(1, 0, b)[:, None]
    return out

def measure(p):
    r = subprocess.run([FF, "-hide_banner", "-nostats", "-i", p, "-af", "loudnorm=I=-20:TP=-2:LRA=20:print_format=json", "-f", "null", "-"], capture_output=True, text=True)
    m = re.search(r"\{[^{}]*\"input_i\"[\s\S]*?\}", r.stderr)
    if r.returncode or not m:
        raise RuntimeError("Could not measure loudness: " + r.stderr[-500:])
    j = json.loads(m.group(0))
    return float(j["input_i"]), float(j["input_tp"])

def save_wav(p, x):
    raw = np.asarray(x, dtype="<f4").tobytes()
    subprocess.run([FF, "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-c:a", "pcm_s24le", p], input=raw, check=True)

def build_new(name, rec, seed=None):
    target = float(rec.get("lufs", -20))
    if not (-40 <= target <= -10):
        raise ValueError("lufs must be between -40 and -10")
    y = norm(render_recipe(rec, name, seed)) * 0.5
    dest = os.path.join(HERE, name + ".wav")
    with tempfile.TemporaryDirectory() as td:
        tmp = os.path.join(td, "sound.wav")
        save_wav(tmp, y)
        loud, peak = measure(tmp)
        for _ in range(4):
            y = y * 10 ** ((target - loud) / 20)
            ceiling = 10 ** (-2.3 / 20)
            if np.max(np.abs(y)) > ceiling:
                knee = ceiling * 0.7
                a = np.abs(y)
                over = a > knee
                a[over] = knee + (ceiling - knee) * np.tanh((a[over] - knee) / (ceiling - knee))
                y = np.sign(y) * a
            save_wav(tmp, y)
            loud, peak = measure(tmp)
            if abs(loud - target) < 0.45:
                break
        if peak > -1.8:
            y *= 10 ** ((-2.0 - peak) / 20)
            save_wav(tmp, y)
            loud, peak = measure(tmp)
        shutil.copyfile(tmp, dest)
    return loud, peak

def update_registry():
    entries = {}
    for n in names():
        rec = load(n)
        e = {"file": n + ".wav", "recipe": "recipes/" + n + ".json",
             "description": rec.get("description", ""), "category": rec.get("category", "general"),
             "target_lufs": rec.get("lufs", -20), "built": os.path.isfile(os.path.join(HERE, n + ".wav"))}
        if rec.get("visual"):
            e["visual"] = rec["visual"]
        entries[n] = e
    for f in sorted(os.listdir(HERE)):
        if f.endswith(".wav") and f[:-4] not in entries:
            n = f[:-4]
            entries[n] = {"file": f, "recipe": None, "description": "", "category": "general", "built": True}
    entries = dict(sorted(entries.items()))
    write_json(os.path.join(HERE, "index.json"), {"sounds": entries})
    q = chr(96)
    lines = ["# Sound effects licenses", "",
        "All sound effects in this folder are procedurally synthesized in-house. No third-party recordings, sample libraries, or downloaded audio are used.", "",
        "Generator script: " + q + "assets/sfx/make_sfx.py" + q, "",
        "The original 22 sounds are defined in that script. Recipe-based sounds use assets/sfx/sfx_engine.py and the JSON recipes in assets/sfx/recipes/. Output is 48 kHz, 24-bit stereo WAV, loudness-normalized per file.", "",
        "These sounds are original work and may be used in monetized videos.", "",
        "| File | Source | License |", "| --- | --- | --- |"]
    for n, e in entries.items():
        src = "assets/sfx/make_sfx.py"
        if e["recipe"]:
            src += " + assets/sfx/" + e["recipe"]
        lines.append("| " + e["file"] + " | " + src + " | In-house procedural synthesis |")
    with open(os.path.join(HERE, "LICENSES.md"), "w", encoding="utf-8", newline="\n") as f:
        f.write("\n".join(lines) + "\n")

def build_one(name, seed=None):
    rec = load(name)
    if rec.get("legacy"):
        if seed is not None:
            raise ValueError("Original library sounds use a fixed seed. Create a copy with: new <new_name> --from " + name)
        import make_sfx as M
        dest = os.path.join(HERE, name + ".wav")
        M.write_wav(dest, render_recipe(rec, name))
        M.loudnorm(dest, float(rec.get("lufs", -20)))
        return measure(dest)
    return build_new(name, rec, seed)

def parallel_build(items, workers=4):
    from concurrent.futures import ThreadPoolExecutor
    def run(n):
        r = subprocess.run([sys.executable, "-B", os.path.join(HERE, "make_sfx.py"), "_build", n], capture_output=True, text=True)
        return n, r.returncode, (r.stdout + r.stderr).strip()
    failed = []
    with ThreadPoolExecutor(max_workers=workers) as ex:
        for n, code, out in ex.map(run, items):
            print(out, flush=True)
            if code:
                failed.append(n)
    update_registry()
    if failed:
        raise RuntimeError("Failed to build: " + ", ".join(failed))

def cli(argv=None):
    sys.path.insert(0, HERE)
    ap = argparse.ArgumentParser(description="Create and manage procedural sound effects.")
    sub = ap.add_subparsers(dest="cmd")
    sub.add_parser("list", help="list recipes")
    p = sub.add_parser("new", help="create a new recipe by copying an existing one")
    p.add_argument("name")
    p.add_argument("--from", dest="source", required=True)
    p.add_argument("--seed", type=int)
    p.add_argument("--build", action="store_true")
    p = sub.add_parser("build", help="build named sounds; without names builds missing sounds")
    p.add_argument("names", nargs="*")
    p.add_argument("--all", action="store_true")
    p.add_argument("--seed", type=int)
    p = sub.add_parser("preview", help="show loudness, peak and spectrum; optionally play the sound")
    p.add_argument("name")
    p.add_argument("--play", action="store_true")
    p = sub.add_parser("_build")
    p.add_argument("name")
    a = ap.parse_args(argv)
    try:
        if a.cmd in (None, "list"):
            for n in names():
                rec = load(n)
                state = "ready" if os.path.isfile(os.path.join(HERE, n + ".wav")) else "not built"
                print(f"{n:24s} {rec.get('category','general'):12s} {str(rec.get('lufs',-20)):>6s} LUFS  {state:10s} {rec.get('description','')}")
            print(str(len(names())) + " recipes")
        elif a.cmd == "new":
            check_name(a.name)
            dest = os.path.join(RECIPES, a.name + ".json")
            if os.path.exists(dest) or os.path.exists(os.path.join(HERE, a.name + ".wav")):
                raise ValueError("Sound already exists: " + a.name + ". Choose another name or edit its recipe.")
            src = load(a.source)
            if src.get("legacy"):
                rec = {"description": "New sound based on " + a.source, "category": src.get("category", "general"),
                       "duration": src.get("duration", 3), "lufs": src.get("lufs", -20),
                       "layers": [{"type": "legacy", "sound": src["legacy"], "gain": 0}]}
                if src.get("visual"):
                    rec["visual"] = src["visual"]
            else:
                rec = copy.deepcopy(src)
                rec["description"] = "New sound based on " + a.source + ": " + src.get("description", "")
            rec["seed"] = a.seed if a.seed is not None else zlib.crc32(a.name.encode("utf-8")) & 0x7fffffff
            rec.setdefault("variation", 0.02)
            os.makedirs(RECIPES, exist_ok=True)
            write_json(dest, rec)
            print("Created " + dest)
            if a.build:
                loud, peak = build_one(a.name)
                print(f"{a.name}: {loud:.1f} LUFS, {peak:.1f} dBTP")
            update_registry()
        elif a.cmd == "build":
            if a.all and a.names:
                raise ValueError("Use either sound names or --all, not both")
            todo = names() if a.all else (a.names or [n for n in names() if not os.path.isfile(os.path.join(HERE, n + ".wav"))])
            for n in todo:
                load(n)
            if a.seed is not None and len(todo) != 1:
                raise ValueError("--seed requires exactly one sound name")
            if not todo:
                print("All recipe sounds are already built. Name a sound to rebuild it, or use --all.")
                update_registry()
            elif len(todo) == 1:
                n = todo[0]
                loud, peak = build_one(n, a.seed)
                update_registry()
                print(f"{n}: {os.path.join(HERE,n+'.wav')}  {loud:.1f} LUFS, {peak:.1f} dBTP")
            else:
                parallel_build(todo, min(4, os.cpu_count() or 1))
        elif a.cmd == "_build":
            loud, peak = build_one(a.name)
            print(f"{a.name:24s} {loud:6.1f} LUFS  {peak:6.1f} dBTP")
        elif a.cmd == "preview":
            check_name(a.name)
            wav = os.path.join(HERE, a.name + ".wav")
            if not os.path.isfile(wav):
                raise ValueError("WAV not found for " + a.name + ". Build it first. Closest recipes: " + ", ".join(closest(a.name)))
            loud, peak = measure(wav)
            r = subprocess.run([FF, "-v", "error", "-i", wav, "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True, check=True)
            x = np.frombuffer(r.stdout, dtype="<f4")
            clip = int(np.sum(np.abs(x) >= 0.999))
            print(f"{a.name}: {len(x)/2/SR:.2f} s, {loud:.1f} LUFS, true peak {peak:.1f} dBTP, clipped samples {clip}")
            outdir = os.path.join(tempfile.gettempdir(), "alix2d-sfx-preview")
            os.makedirs(outdir, exist_ok=True)
            png = os.path.join(outdir, a.name + ".png")
            subprocess.run([FF, "-v", "error", "-y", "-i", wav, "-lavfi", "showspectrumpic=s=1024x400:legend=1", png], check=True)
            print("WAV: " + wav)
            print("Spectrum: " + png)
            if a.play:
                if sys.platform.startswith("win"):
                    import winsound
                    winsound.PlaySound(wav, winsound.SND_FILENAME)
                elif sys.platform == "darwin":
                    subprocess.run(["afplay", wav], check=True)
                else:
                    player = next((p for p in ("paplay", "aplay", "ffplay") if shutil.which(p)), None)
                    if not player:
                        raise RuntimeError("No audio player found; open the WAV file shown above.")
                    args = [player, wav] if player != "ffplay" else [player, "-nodisp", "-autoexit", "-v", "quiet", wav]
                    subprocess.run(args, check=True)
        return 0
    except (ValueError, KeyError, RuntimeError, OSError, subprocess.CalledProcessError) as e:
        print("SFX error: " + str(e), file=sys.stderr)
        return 1

if __name__ == "__main__":
    sys.exit(cli())
