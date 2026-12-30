#!/usr/bin/env python3
"""Word-align a voice WAV and create Alix timing + lip-sync files.
Usage: python tools/prepare_voice.py <project> [--model base.en] [--reuse]
Reads  <project>/voice/narration.wav and <project>/script.txt (script is optional but recommended).
Writes <project>/voice/words.json, voice/word_index.txt, web/words.js, web/env.js.
"""
import argparse, difflib, hashlib, json, os, re, shutil, subprocess, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from silence_tags import script_events, strip_silence_tags, finish_cues, write_silences

ap = argparse.ArgumentParser()
ap.add_argument("project")
ap.add_argument("--model", default="base.en", help="faster-whisper model; base.en is a good CPU default")
ap.add_argument("--reuse", action="store_true", help="use existing voice/words.json instead of transcribing again")
a = ap.parse_args()
P = os.path.abspath(a.project)
FF = os.environ.get("FFMPEG") or "ffmpeg"
wav = os.path.join(P, "voice", "narration.wav")
wjson = os.path.join(P, "voice", "words.json")
script = os.path.join(P, "script.txt")
if not os.path.isfile(wav): sys.exit("Missing voice file: " + wav)

# Silent beats: always start from the voice WITHOUT inserted silences, so re-running never doubles them.
# voice/narration_source.wav keeps that original. A replaced narration.wav (for example a Muse WAV) becomes the new source.
src_wav = os.path.join(P, "voice", "narration_source.wav")
state_path = os.path.join(P, "voice", "silence_state.json")
def _sha(path):
    h = hashlib.sha1()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""): h.update(chunk)
    return h.hexdigest()
state = json.load(open(state_path, encoding="utf-8")) if os.path.exists(state_path) else {}
cur_sha = _sha(wav)
if not (os.path.exists(src_wav) and cur_sha in (state.get("output_sha"), state.get("source_sha"))):
    shutil.copyfile(wav, src_wav)
script_text = open(script, encoding="utf-8-sig").read() if os.path.isfile(script) else ""
events = script_events(script_text) if script_text else []
has_silence = any(k == "silence" for k, _ in events)
words_source = os.path.join(P, "voice", "words_source.json")
wjson_source = words_source if (a.reuse and has_silence and os.path.exists(words_source) and cur_sha == state.get("output_sha")) else wjson

SR = 16000
def _decode(path, sr):
    return np.frombuffer(subprocess.run([FF, "-v", "error", "-i", path, "-ac", "1", "-ar", str(sr), "-f", "f32le", "-"],
                                        capture_output=True, check=True).stdout, np.float32)
audio = _decode(src_wav, SR)
dur = len(audio) / SR

def norm(s): return re.sub(r"[^a-z0-9']", "", s.lower().replace("\u2019", "'"))

if a.reuse:
    with open(wjson_source, encoding="utf-8-sig") as f: words = json.load(f)
else:
    from faster_whisper import WhisperModel
    model = WhisperModel(a.model, device="cpu", compute_type="int8")
    segs, _ = model.transcribe(audio, language="en", word_timestamps=True, vad_filter=False)
    heard = [{"w": w.word.strip(), "s": float(w.start), "e": float(w.end)} for s in segs for w in (s.words or [])]
    if not heard: sys.exit("No speech recognized.")
    words = heard
    if os.path.isfile(script):
        target = strip_silence_tags(script_text).split()
        # Keep the script's spelling so T(i) indexes match the script exactly.
        aligned = [None] * len(target)
        sm = difflib.SequenceMatcher(None, [norm(x) for x in target], [norm(x["w"]) for x in heard], autojunk=False)
        for tag, i1, i2, j1, j2 in sm.get_opcodes():
            if tag == "equal":
                for k in range(i2 - i1): aligned[i1 + k] = [heard[j1 + k]["s"], heard[j1 + k]["e"]]
            elif i2 > i1 and j2 > j1:
                # Different wording or digits: spread the heard span over the script words.
                st, en = heard[j1]["s"], heard[j2 - 1]["e"]
                n = i2 - i1
                for k in range(n): aligned[i1 + k] = [st + (en - st) * k / n, st + (en - st) * (k + 1) / n]
        i = 0
        while i < len(aligned):
            if aligned[i] is not None: i += 1; continue
            j = i
            while j < len(aligned) and aligned[j] is None: j += 1
            st = aligned[i - 1][1] if i else 0.0
            en = aligned[j][0] if j < len(aligned) else min(dur, st + 0.3 * (j - i))
            en = max(en, st)
            for k in range(i, j): aligned[k] = [st + (en - st) * (k - i) / (j - i), st + (en - st) * (k - i + 1) / (j - i)]
            i = j
        words = [{"w": w, "s": round(t[0], 3), "e": round(t[1], 3)} for w, t in zip(target, aligned)]
    with open(wjson, "w", encoding="utf-8") as f: json.dump(words, f, ensure_ascii=False, indent=2)

silences = []
if has_silence:
    with open(words_source, "w", encoding="utf-8") as f: json.dump(words, f, ensure_ascii=False, indent=2)
    probe = subprocess.run([os.environ.get("FFPROBE") or "ffprobe", "-v", "error", "-select_streams", "a:0", "-show_entries", "stream=sample_rate,channels", "-of", "csv=p=0", src_wav], capture_output=True, text=True, check=True).stdout.strip().split(",")
    NSR, NCH = int(probe[0]), int(probe[1])
    native = np.frombuffer(subprocess.run([FF, "-v", "error", "-i", src_wav, "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32).reshape(-1, NCH)
    pieces = []
    shift = 0.0
    cursor = 0.0
    spoken = 0
    new_words = [dict(w) for w in words]
    for kind, val in events:
        if kind == "words":
            spoken += val
            continue
        beat = finish_cues(dict(val, sfx=[dict(c) for c in val["sfx"]]))
        if spoken <= 0:
            cut = 0.0
        elif spoken - 1 < len(words):
            prev_end = float(words[spoken - 1]["e"])
            nxt = float(words[spoken]["s"]) if spoken < len(words) else min(dur, prev_end + 0.6)
            cut = prev_end + max(0.0, min(0.25, (nxt - prev_end) * 0.5))
        else:
            cut = dur
        cut = max(cursor, min(dur, cut))
        seg = native[int(round(cursor * NSR)):int(round(cut * NSR))].copy()
        fade = int(0.012 * NSR)
        if len(seg) > fade > 0:
            seg[-fade:] *= np.linspace(1, 0, fade)[:, None]
        pieces.append(seg)
        t_ins = cut + shift
        pieces.append(np.zeros((int(round(beat["dur"] * NSR)), NCH), np.float32))
        silences.append({
            "t": round(t_ins, 3), "dur": round(beat["dur"], 3), "end": round(t_ins + beat["dur"], 3),
            "afterWord": spoken - 1, "sfx": beat["sfx"], "visual": beat["visual"],
        })
        for w in new_words[spoken:]:
            w["s"] = round(float(w["s"]) + beat["dur"], 3); w["e"] = round(float(w["e"]) + beat["dur"], 3)
        shift += beat["dur"]
        cursor = cut
    tail = native[int(round(cursor * NSR)):].copy()
    fade = int(0.012 * NSR)
    if silences and len(tail) > fade > 0:
        tail[:fade] *= np.linspace(0, 1, fade)[:, None]
    pieces.append(tail)
    out = np.concatenate(pieces, axis=0)
    import wave
    pcm = (np.clip(out, -1, 1) * 32767).astype("<i2")
    with wave.open(wav, "wb") as wf:
        wf.setnchannels(NCH); wf.setsampwidth(2); wf.setframerate(NSR); wf.writeframes(pcm.tobytes())
    words = new_words
    with open(wjson, "w", encoding="utf-8") as f: json.dump(words, f, ensure_ascii=False, indent=2)
    audio = _decode(wav, SR)
    dur = len(out) / NSR
    write_silences(P, silences, "prepare_voice")
    json.dump({"source_sha": _sha(src_wav), "output_sha": _sha(wav)}, open(state_path, "w"))
    print(f"Inserted {len(silences)} silent beat(s): " + ", ".join(f'{x["t"]:.2f}-{x["end"]:.2f}s ({x["visual"]})' for x in silences))
else:
    if os.path.exists(src_wav) and state.get("output_sha") == cur_sha:
        shutil.copyfile(src_wav, wav)
        audio = _decode(wav, SR); dur = len(audio) / SR
    if os.path.exists(state_path): os.remove(state_path)
    if os.path.exists(os.path.join(P, "voice", "silences.json")):
        write_silences(P, [], "prepare_voice")

with open(os.path.join(P, "web", "words.js"), "w", encoding="utf-8") as f:
    f.write("export const WT=" + json.dumps([round(w["s"], 3) for w in words]) + ";\n")
    f.write("export const WE=" + json.dumps([round(w["e"], 3) for w in words]) + ";\n")
    f.write("export const DUR=" + str(round(dur, 3)) + ";\n")

ehz = 60
hop = SR // ehz
n = max(1, int(np.ceil(len(audio) / hop)))
pad = np.zeros(n * hop, np.float32); pad[:len(audio)] = audio
fr = pad.reshape(n, hop)
rms = np.sqrt(np.mean(fr ** 2, axis=1))
active = rms[rms > 0.005]
scale = float(np.percentile(active, 95)) if len(active) else 1.0
env = np.clip(rms / max(scale, 1e-6), 0, 1) ** 0.7
spec = np.abs(np.fft.rfft(fr, axis=1))
freq = np.fft.rfftfreq(hop, 1 / SR)
bri = (spec[:, freq > 2500].sum(1) / (spec.sum(1) + 1e-9)) * (env > 0.08)
env_s = "".join(str(int(round(v * 9))) for v in env)
bri_s = "".join(str(int(round(min(1, v * 3) * 9))) for v in bri)
with open(os.path.join(P, "web", "env.js"), "w", encoding="utf-8") as f:
    f.write('export const ENV="' + env_s + '",BRI="' + bri_s + '",EHZ=60;\n')
with open(os.path.join(P, "voice", "word_index.txt"), "w", encoding="utf-8") as f:
    for i, w in enumerate(words): f.write(f'{i}\t{w["s"]:.2f}\t{w["w"]}\n')
print(f"Prepared {len(words)} words, voice duration {dur:.2f} s. See voice/word_index.txt for T(i).")
if len(words) and words[0]["s"] > 0.5: print("Note: voice starts after 0.5 s. Consider trimming leading silence.")
