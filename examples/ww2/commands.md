# WW2 D-Day Morning demo commands

Create a working project from the kit folder. Edit only the working project, not this example.

## Windows PowerShell
```powershell
$KIT = "D:\Video\Alix2D-WhatIf-Kit"
$P   = "D:\Video\WW2 Test"
node "$KIT\kit.mjs" new "$P" --ww2
node "$P\tools\mix_audio.mjs" "$P"
node "$KIT\kit.mjs" preview "$P"
node "$KIT\kit.mjs" render "$P" --start 0 --end 89 --workers 4
node "$KIT\kit.mjs" render "$P" --workers 4
```

## Linux / macOS
```bash
KIT="/path/to/Alix2D-WhatIf-Kit"
P="/path/to/WW2 Test"
node "$KIT/kit.mjs" new "$P" --ww2
node "$P/tools/mix_audio.mjs" "$P"
node "$KIT/kit.mjs" preview "$P"
node "$KIT/kit.mjs" render "$P" --start 0 --end 89 --workers 4
node "$KIT/kit.mjs" render "$P" --workers 4
```

## Audio & loudness
- `voice/narration.wav`: Piper `en_US-ryan-high` placeholder voice (replace with Muse TTS at 1x for new episodes).
- `sound.json`: procedural underscore + cue-locked SFX, normalized to −14.0 LUFS by `tools/mix_audio.mjs`.
