# Comedy dialogue demo commands

Demo: "What if you were the worst recruit in the Roman legion?" About 60 s, narrator-led comedy with dry narration and 9 short character punchlines from CENTURION, RECRUIT and COOK. Includes speech bubbles, comic reactions, record scratch, crickets, a rimshot and a freeze-frame card. Uses the built-in Rome street and Roman characters.

Create a working project from the kit folder. Edit only the working project, not this example.

## Windows PowerShell
```powershell
$KIT = "D:\Video\Alix2D-WhatIf-Kit"
$P   = "D:\Video\Comedy Test"
node "$KIT\kit.mjs" new "$P" --comedy
py -3 "$P\tools\prepare_dialogue.py" "$P"
node "$P\tools\mix_audio.mjs" "$P"
node "$KIT\kit.mjs" preview "$P"
node "$KIT\kit.mjs" render "$P" --start 0 --end 89 --workers 4
node "$KIT\kit.mjs" render "$P" --workers 4
```

## Linux / macOS
```bash
KIT="/path/to/Alix2D-WhatIf-Kit"
P="/path/to/Comedy Test"
node "$KIT/kit.mjs" new "$P" --comedy
python3 "$P/tools/prepare_dialogue.py" "$P"
node "$P/tools/mix_audio.mjs" "$P"
node "$KIT/kit.mjs" preview "$P"
node "$KIT/kit.mjs" render "$P" --start 0 --end 89 --workers 4
node "$KIT/kit.mjs" render "$P" --workers 4
```

`prepare_dialogue.py` without `--tts` rebuilds the timeline from the per-line WAV files already in `voice/lines/`. The demo already includes its placeholder line files, so this reproduces the demo.

## Script format
`script.txt` has one spoken line per row, `SPEAKER: text`. `NARRATOR` is the voice-over and gets no bubble. Any other UPPERCASE name is a character.
Beat tags go on their own row (or at the end of a line):
- `[beat]`: short pause (0.35 s). `[beat: 3.15]` sets a custom pause in seconds, as used for the opening globe shot. `[awkward: 2.0]` also accepts a custom duration. Later lines and automatic sound cues shift automatically.
- `[record-scratch]`: record-scratch sound right after the previous line.
- `[reaction]`: marks a reaction moment for the camera (snap zoom).
- `[awkward]`: long silence (1.3 s) with crickets.
- `[rimshot]`: rimshot after the punchline.
- `[freeze: CARD TEXT]`: freeze frame with a caption card.
- Also available: `[boing]`, `[trombone]`, `[crickets]`.

## Voices: placeholders now, Muse later
- `voices.json` maps each speaker to a Piper placeholder voice: NARRATOR `en_US-ryan-high`, CENTURION `en_GB-alan-medium`, RECRUIT `en_US-joe-medium`, COOK `en_US-amy-medium` (female). Piper models are not included; put the `.onnx` and `.onnx.json` files in `voice/models/` or set `PIPER_VOICES`, then run `python tools/prepare_dialogue.py "$P" --tts`.
- To use the real voices, generate each line in Muse on Windows at the default speed 1x, one file per line, and save it over the matching placeholder with the **same file name** in `voice/lines/`, for example `03_CENTURION.wav`. Any WAV format works; it is converted automatically.
- Then rebuild the timing:
```powershell
py -3 "$P\tools\prepare_dialogue.py" "$P"
node "$P\tools\mix_audio.mjs" "$P"
```
- Timing is kept because every shot in `src/10_film.js` is tied to line and beat times, not to fixed seconds: `LS(n)` is the start of line n, `LE(n)` its end, `BT('reaction', i)` the i-th beat of that kind (0-based). When a Muse line is longer or shorter than the placeholder, later lines move and the shots move with them. `voice/dialogue.json` lists the line numbers.
- Do not rename or reorder line files. If you change the script, rerun with `--tts` (or add the new line files) and check the line numbers.
- Each character's mouth follows the loudness of that character's own line, so lip sync stays correct after the replacement.

## Bubble styles
Set `"style"` at the top level of the project's `voices.json` and rerun `prepare_dialogue.py` (without `--tts` to keep the existing voice files):
- `"cloud"`: compact white cloud bubbles beside the speaker (default).
- `"bubbles"`: original larger bubbles with a coloured name tag.
- `"none"`: no bubbles or captions; voice and mouth movement only. Freeze-frame cards remain.
- `"captions"` or `"both"`: bottom captions, alone or with the original bubbles.

## Sound
`sound.json` gets the comedy cues (record scratch, crickets, rimshot) automatically from the beat tags. `sound.json` sets `"music": "comedic"`, which the current kit's `mix_audio.mjs` uses for the background music. It normalizes the mix to about -14 LUFS.

## Optional 720p preview
```
ffmpeg -v error -y -i out/final.mp4 -vf scale=1280:720:flags=lanczos -c:v libx264 -preset medium -crf 25 -maxrate 1800k -bufsize 3600k -pix_fmt yuv420p -r 30 -c:a aac -b:a 96k -movflags +faststart out/whatif_comedy_alix_preview_720p.mp4
```
