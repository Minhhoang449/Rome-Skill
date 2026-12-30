#!/usr/bin/env python3
"""Comedy dialogue: per-speaker placeholder voices, line timing, lip-sync envelopes.

Usage (from anywhere):
  python tools/prepare_dialogue.py <project> --tts      synthesize every line with Piper (one voice per speaker), then build timing
  python tools/prepare_dialogue.py <project>            rebuild timing from the per-line WAVs already in voice/lines/ (use after replacing them with Muse voices)
  options: --voices voices.json   --keep-gaps (keep the placeholder line lengths as slots; a shorter Muse line leaves silence, a longer one is sped up slightly)

Per-beat duration: [beat: 3.0] or [awkward: 2.0] sets that pause in seconds; later lines and cues shift automatically.

Reads  <project>/script.txt (NARRATOR: / CENTURION: ... lines and [beat] tags) and <project>/voices.json.
Writes <project>/voice/lines/NN_SPEAKER.wav   one file per spoken line (the files to replace with Muse)
       <project>/voice/narration.wav         all lines placed on the timeline (the mixer's voice input)
       <project>/voice/dialogue.json         line and beat times
       <project>/web/dialogue.js             same timing for the engine (bubbles, lip sync, beats, freeze frames)
       <project>/web/words.js, voice/words.json, voice/word_index.txt   word times; T(i) counts spoken words only
       <project>/web/env.js                  narrator mouth envelope (for presenter())
       <project>/sound.json                  comedy sound cues merged in (record scratch, crickets, rimshot, ...), unless "autoComedySfx": false
"""
import argparse, json, os, re, shutil, subprocess, sys, wave
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from silence_tags import SILENCE_RE, parse_tag, finish_cues, write_silences

ap = argparse.ArgumentParser()
ap.add_argument("project")
ap.add_argument("--tts", action="store_true")
ap.add_argument("--voices", default=None)
ap.add_argument("--keep-gaps", action="store_true")
ap.add_argument("--piper", default=None, help="piper executable")
a = ap.parse_args()
P = os.path.abspath(a.project)
FF = os.environ.get("FFMPEG") or "ffmpeg"
SR = 24000
TAG_RE = re.compile(r"\[(beat|record-scratch|reaction|awkward|rimshot|crickets|boing|trombone|freeze|silence)(?::\s*([^\]]*))?\]", re.I)
LINE_RE = re.compile(r"^\s*([A-Za-z][A-Za-z0-9_ ]{0,30}?)\s*:\s*(.*)$")

def parse_script(path):
    items = []
    with open(path, encoding="utf-8-sig") as f:
        for raw in f:
            s = raw.strip()
            if not s or s.startswith("#"):
                continue
            m = LINE_RE.match(s)
            if m and not s.startswith("["):
                spk = m.group(1).strip().upper().replace(" ", "_")
                text = m.group(2)
                parts = []
                pos = 0
                for t in TAG_RE.finditer(text):
                    if text[pos:t.start()].strip():
                        parts.append(("line", spk, text[pos:t.start()].strip()))
                    parts.append(("beat", t.group(1).lower(), (t.group(2) or "").strip()))
                    pos = t.end()
                if text[pos:].strip():
                    parts.append(("line", spk, text[pos:].strip()))
                items.extend(parts)
                continue
            tags = list(TAG_RE.finditer(s))
            if tags:
                for t in tags:
                    items.append(("beat", t.group(1).lower(), (t.group(2) or "").strip()))
                continue
            sys.exit("Cannot parse script line (expected SPEAKER: text or a [tag]): " + s)
    return items

def read_wav(path):
    r = subprocess.run([FF, "-v", "error", "-i", path, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.float32).copy()

def write_wav(path, x):
    pcm = (np.clip(x, -1, 1) * 32767).astype("<i2")
    with wave.open(path, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())

def trim(x, thr=0.012, pad=0.04):
    idx = np.where(np.abs(x) > thr)[0]
    if not len(idx):
        return x
    s = max(0, idx[0] - int(pad * SR)); e = min(len(x), idx[-1] + int(pad * 2 * SR))
    return x[s:e]

def find_piper(cfg):
    for c in [a.piper, os.environ.get("PIPER"), cfg.get("piper") or None, shutil.which("piper"), shutil.which("piper.exe")]:
        if c and (os.path.exists(c) or shutil.which(c)):
            return c
    sys.exit("Piper not found. Install it (pip install piper-tts) or pass --piper <path>. Placeholders are optional: you can put Muse WAVs straight into voice/lines/.")

def find_model(name):
    if os.path.isabs(name) and os.path.exists(name):
        return name
    fn = name if name.endswith(".onnx") else name + ".onnx"
    here = os.path.dirname(os.path.abspath(__file__))
    for d in [os.path.join(P, "voice", "models"), os.environ.get("PIPER_VOICES"), os.path.join(P, "models"), os.path.join(here, "..", "models"), os.path.join(here, "..", "..", "models")]:
        if d and os.path.exists(os.path.join(d, fn)):
            return os.path.join(d, fn)
    sys.exit("Piper voice model not found: " + fn + ". Put it in <project>/voice/models/ or set PIPER_VOICES.")

def synth(piper, model, text, out, length_scale=1.0):
    tmp = out + ".raw.wav"
    subprocess.run([piper, "-m", model, "-f", tmp, "--length_scale", str(length_scale)], input=text.encode("utf-8"), check=True, capture_output=True)
    x = trim(read_wav(tmp))
    os.remove(tmp)
    write_wav(out, x)

def envelope(x, ehz=60):
    hop = SR // ehz
    n = max(1, int(np.ceil(len(x) / hop)))
    pad = np.zeros(n * hop, np.float32); pad[:len(x)] = x
    rms = np.sqrt(np.mean(pad.reshape(n, hop) ** 2, axis=1))
    act = rms[rms > 0.005]
    scale = float(np.percentile(act, 95)) if len(act) else 1.0
    env = np.clip(rms / max(scale, 1e-6), 0, 1) ** 0.7
    return "".join(str(int(round(v * 9))) for v in env)

def main():
    cfg_path = a.voices or os.path.join(P, "voices.json")
    cfg = json.load(open(cfg_path, encoding="utf-8-sig")) if os.path.exists(cfg_path) else {"speakers": {}}
    gaps = {"lead": 0.15, "line": 0.22, "beat": 0.45, "awkward": 1.5, "reaction": 0.55, "record-scratch": 0.35, "rimshot": 0.9, "freeze": 1.7, "crickets": 0.0, "boing": 0.0, "trombone": 0.0, "tail": 1.2}
    gaps.update(cfg.get("gaps") or {})
    silences = []
    items = parse_script(os.path.join(P, "script.txt"))
    ldir = os.path.join(P, "voice", "lines"); os.makedirs(ldir, exist_ok=True)
    speakers = cfg.get("speakers") or {}
    piper = None
    lines, beats = [], []
    n = 0
    for it in items:
        if it[0] == "line":
            fn = f"{n:02d}_{it[1]}.wav"
            lines.append({"n": n, "id": n, "speaker": it[1], "text": it[2], "file": "voice/lines/" + fn})
            n += 1
    if a.tts:
        piper = find_piper(cfg)
        for L in lines:
            sc = speakers.get(L["speaker"]) or {}
            model = find_model(sc.get("model") or cfg.get("default_model") or "en_US-ryan-high")
            synth(piper, model, L["text"], os.path.join(P, L["file"]), sc.get("length_scale", 1.0))
            print("tts", L["file"], os.path.basename(model))
    # load line audio
    audio = {}
    for L in lines:
        p = os.path.join(P, L["file"])
        if not os.path.exists(p):
            sys.exit("Missing line audio: " + p + " (run with --tts to create placeholders)")
        audio[L["n"]] = read_wav(p)
    old = None
    dj = os.path.join(P, "voice", "dialogue.json")
    if a.keep_gaps and os.path.exists(dj):
        old = {l["n"]: l for l in json.load(open(dj, encoding="utf-8"))["lines"]}
    # timeline
    t = gaps["lead"]
    li = 0
    pending = []
    out_lines, out_beats = [], []
    prev_end = 0.0
    for it in items:
        if it[0] == "line":
            L = lines[li]; li += 1
            x = audio[L["n"]]
            dur = len(x) / SR
            slot = dur
            if old and L["n"] in old:
                slot = max(dur, 0)  # start stays sequential; see docs
            L = dict(L, s=round(t, 3), e=round(t + dur, 3), dur=round(dur, 3))
            L["env"] = envelope(x)
            out_lines.append(L)
            t = t + dur + gaps["line"]
            prev_end = L["e"]
        else:
            kind, arg = it[1], it[2]
            start = prev_end + 0.05 if prev_end else t
            # beats sit in the gap after the previous line
            b = {"kind": kind, "t": round(start, 3)}
            if kind == "freeze":
                b["card"] = arg
            out_beats.append(b)
            extra = gaps.get(kind, 0.3)
            if kind == "silence":
                try:
                    beat = finish_cues(parse_tag(arg))
                except ValueError as e:
                    sys.exit(str(e))
                extra = beat["dur"]
                start = prev_end + 0.05 if prev_end else t
                # Account for any beat or silence tags already placed after the previous line.
                if prev_end:
                    start = max(start, t - gaps["line"] + 0.05)
                b["t"] = round(start, 3)
                b["dur"] = round(extra, 3)
                silences.append({"t": round(start, 3), "dur": round(extra, 3), "end": round(start + extra, 3),
                                 "sfx": beat["sfx"], "visual": beat["visual"]})
            if kind in ("beat", "awkward") and arg:
                try:
                    extra = float(arg[:-1] if arg.lower().endswith("s") else arg)
                except ValueError:
                    sys.exit(f"Invalid duration in [{kind}: {arg}]. Use seconds, for example [beat: 3.0].")
                if not (0 <= extra < float("inf")):
                    sys.exit(f"Invalid duration in [{kind}: {arg}]. Use a non-negative number of seconds.")
            t += extra
            if kind == "silence":
                t = max(t, start + extra)
            if kind in ("rimshot", "record-scratch"):
                b["t"] = round(prev_end + 0.02, 3)
    total = t - gaps["line"] + gaps["tail"]
    mix = np.zeros(int(total * SR) + SR // 10, np.float32)
    for L in out_lines:
        x = audio[L["n"]]
        # normalize each line to a similar loudness so speakers match
        act = x[np.abs(x) > 0.01]
        if len(act):
            r = float(np.sqrt(np.mean(act ** 2)))
            x = x * min(4.0, 0.12 / max(r, 1e-4))
        st = int(L["s"] * SR)
        mix[st:st + len(x)] += x[:len(mix) - st]
    peak = float(np.max(np.abs(mix))) if len(mix) else 0
    if peak > 0.89:
        mix *= 0.89 / peak
    write_wav(os.path.join(P, "voice", "narration.wav"), mix)
    dur_total = len(mix) / SR

    freezes = []
    for b in out_beats:
        if b["kind"] == "freeze":
            t0 = b["t"] + 0.1
            freezes.append({"t0": round(t0, 3), "t1": round(t0 + gaps["freeze"] - 0.15, 3), "at": round(t0, 3), "card": b.get("card") or ""})
    dialogue = {"lines": out_lines, "beats": out_beats, "freezes": freezes, "duration": round(dur_total, 3)}
    if silences or os.path.exists(os.path.join(P, "voice", "silences.json")):
        dialogue["silences"] = silences
        write_silences(P, silences, "prepare_dialogue")
    json.dump(dialogue, open(dj, "w", encoding="utf-8"), ensure_ascii=False, indent=1)

    spk_meta = {k: {kk: vv for kk, vv in v.items() if kk in ("label", "color")} for k, v in speakers.items()}
    js = {"enabled": True, "style": cfg.get("style", "cloud"), "speakers": spk_meta,
          "lines": [{k: L[k] for k in ("n", "id", "speaker", "text", "s", "e", "env")} for L in out_lines],
          "beats": out_beats, "freezes": freezes}
    os.makedirs(os.path.join(P, "web"), exist_ok=True)
    with open(os.path.join(P, "web", "dialogue.js"), "w", encoding="utf-8") as f:
        f.write("// Generated by tools/prepare_dialogue.py. Comedy dialogue timing.\nexport const DIALOGUE = " + json.dumps(js, ensure_ascii=False) + ";\n")

    # word timings: spread each line's words across its voiced span
    words = []
    for L in out_lines:
        ws = L["text"].split()
        if not ws:
            continue
        x = audio[L["n"]]
        hop = int(SR * 0.01)
        e = np.array([np.sqrt(np.mean(x[i:i + hop] ** 2)) for i in range(0, max(hop, len(x)), hop)])
        voiced = np.where(e > max(0.01, e.max() * 0.08))[0]
        vs = voiced[0] * 0.01 if len(voiced) else 0
        ve = (voiced[-1] + 1) * 0.01 if len(voiced) else len(x) / SR
        wt = [max(1, len(re.sub(r"[^A-Za-z0-9]", "", w)) + 1.5) for w in ws]
        tot = sum(wt); acc = 0
        for w, k in zip(ws, wt):
            s0 = L["s"] + vs + (ve - vs) * acc / tot; acc += k
            s1 = L["s"] + vs + (ve - vs) * acc / tot
            words.append({"w": w, "s": round(s0, 3), "e": round(s1, 3), "line": L["n"], "speaker": L["speaker"]})
    json.dump(words, open(os.path.join(P, "voice", "words.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    with open(os.path.join(P, "voice", "word_index.txt"), "w", encoding="utf-8") as f:
        for i, w in enumerate(words):
            f.write(f'{i}\t{w["s"]:.2f}\t{w["speaker"]}\t{w["w"]}\n')
    with open(os.path.join(P, "web", "words.js"), "w", encoding="utf-8") as f:
        f.write("export const WT=" + json.dumps([w["s"] for w in words]) + ";\n")
        f.write("export const WE=" + json.dumps([w["e"] for w in words]) + ";\n")
        f.write("export const DUR=" + str(round(dur_total, 3)) + ";\n")
    # narrator envelope for presenter(): only narrator lines are voiced there
    narr = np.zeros_like(mix)
    for L in out_lines:
        if L["speaker"] == "NARRATOR":
            x = audio[L["n"]]; st = int(L["s"] * SR); narr[st:st + len(x)] += x[:len(narr) - st]
    with open(os.path.join(P, "web", "env.js"), "w", encoding="utf-8") as f:
        f.write('export const ENV="' + envelope(narr) + '",BRI="' + envelope(narr) + '",EHZ=60;\n')

    # comedy sfx cues into sound.json
    sj = os.path.join(P, "sound.json")
    snd = json.load(open(sj, encoding="utf-8-sig")) if os.path.exists(sj) else {}
    if snd.get("autoComedySfx", True):
        base = [c for c in snd.get("sfx", []) if not c.get("comedy")]
        cue = {"record-scratch": ("record_scratch", -9), "rimshot": ("rimshot", -10), "awkward": ("crickets", -15), "crickets": ("crickets", -15), "boing": ("boing", -11), "trombone": ("sad_trombone", -11)}
        for b in out_beats:
            if b["kind"] in cue:
                nm, db = cue[b["kind"]]
                c = {"t": b["t"], "name": nm, "db": db, "comedy": True}
                if b["kind"] == "awkward":
                    c["dur"] = gaps["awkward"] + 0.3
                base.append(c)
        snd["sfx"] = base
        json.dump(snd, open(sj, "w", encoding="utf-8"), indent=2)
    print(f"{len(out_lines)} lines, {len(out_beats)} beats, duration {dur_total:.2f} s")
    for L in out_lines:
        print(f'{L["n"]:02d} {L["s"]:6.2f}-{L["e"]:6.2f} {L["speaker"]:<10} {L["text"]}')
    for b in out_beats:
        print(f'   beat {b["t"]:6.2f} {b["kind"]} {b.get("card", "")}')

main()
