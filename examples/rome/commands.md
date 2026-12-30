# Rome demo commands

Create a working project from the kit folder. Run audio and render commands as shown below. Edit only the working project, not this example.

The original Rome clip contains narration only. `tools/mix_audio.mjs` reproduces that audio by copying the voice WAV. A project created with `--rome` receives it as `tools/mix_rome.mjs`.

## Windows PowerShell
```powershell
$KIT = "D:\Video\Alix2D-WhatIf-Kit"
$P   = "D:\Video\Rome Test"
node "$KIT\kit.mjs" new "$P" --rome
node "$P\tools\mix_rome.mjs" "$P"
node "$KIT\kit.mjs" preview "$P"
node "$KIT\kit.mjs" render "$P" --start 714 --end 803 --workers 4
node "$KIT\kit.mjs" render "$P" --workers 4
```

## Linux / macOS
```bash
KIT="/path/to/Alix2D-WhatIf-Kit"
P="/path/to/Rome Test"
node "$KIT/kit.mjs" new "$P" --rome
node "$P/tools/mix_rome.mjs" "$P"
node "$KIT/kit.mjs" preview "$P"
node "$KIT/kit.mjs" render "$P" --start 714 --end 803 --workers 4
node "$KIT/kit.mjs" render "$P" --workers 4
```

Both platforms render 804 frames (0–803) at 1920x1080 and 30 fps without swiftshader. The full render joins and encodes `out/final.mp4`.

## Optional music, effects and loudness
The original narration measures about −15.0 LUFS and is left unchanged to reproduce the demo. For an optional mix normalized to −14 LUFS, create `<project>/sound.json` with `{"music": false}` for voice only, or add music and effects as described in SKILL.md, then run:
```
node "$P/tools/mix_audio.mjs" "$P"
```
PowerShell also accepts forward slashes in these paths.

## Optional 720p preview
From the working project, after the full render:
```
ffmpeg -v error -y -i out/final.mp4 -vf scale=1280:720:flags=lanczos -c:v libx264 -preset medium -crf 25 -maxrate 1800k -bufsize 3600k -pix_fmt yuv420p -r 30 -c:a aac -b:a 96k -t 26.8 -movflags +faststart out/whatif_rome_alix_preview_720p.mp4
```

## Voice and timing files
- `script.txt`: the nine placeholder narration lines. `voice/lines.json` records their intended start times.
- `voice/narration.wav`: Piper `en_US-ryan-high` placeholder voice, 26.8 s.
- `voice/words.json` and `voice/word_index.txt`: 68 words aligned from that WAV with faster-whisper.
- `voice/words.js` and `voice/env.js`: the original Alix sample timing and mouth envelope, kept unchanged so this demo renders exactly like the original. Those bundled timings came from unrelated sample subtitles and do not match the newer narration word for word. In Rome, `T(i)` reads these original timings.
- `render-duration.json`: extends rendering to 26.8 s. The original runtime `DUR` is 15.498 s, and the four added shots start at `DUR`, `DUR + 3.2`, `DUR + 6.2` and `DUR + 8.8`. The original last close-up also depends on this value for its camera progress.
- Do not run `prepare_voice.py` on the Rome project if you want to reproduce the original. For new episodes, create a normal project and follow the voice steps in SKILL.md.
