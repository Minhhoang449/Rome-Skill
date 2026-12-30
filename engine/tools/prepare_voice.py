#!/usr/bin/env python3
"""Word-align a voice WAV and create Alix timing + lip-sync files.
Usage: python tools/prepare_voice.py <project> [--model base.en] [--reuse]
Reads  <project>/voice/narration.wav and <project>/script.txt (script is optional but recommended).
Writes <project>/voice/words.json, voice/word_index.txt, web/words.js, web/env.js.
"""
import argparse, difflib, json, os, re, subprocess, sys
import numpy as np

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
SR = 16000
audio = np.frombuffer(subprocess.run([FF, "-v", "error", "-i", wav, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                                     capture_output=True, check=True).stdout, np.float32)
dur = len(audio) / SR

def norm(s): return re.sub(r"[^a-z0-9']", "", s.lower().replace("\u2019", "'"))

if a.reuse:
    with open(wjson, encoding="utf-8-sig") as f: words = json.load(f)
else:
    from faster_whisper import WhisperModel
    model = WhisperModel(a.model, device="cpu", compute_type="int8")
    segs, _ = model.transcribe(audio, language="en", word_timestamps=True, vad_filter=False)
    heard = [{"w": w.word.strip(), "s": float(w.start), "e": float(w.end)} for s in segs for w in (s.words or [])]
    if not heard: sys.exit("No speech recognized.")
    words = heard
    if os.path.isfile(script):
        with open(script, encoding="utf-8-sig") as f: target = f.read().split()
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
