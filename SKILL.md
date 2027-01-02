---
name: alix2d-whatif-history
description: Make 16:9 2D/2.5D history "What If / Imagine you wake up in…" videos in the approved Alix style, on a CPU-only machine.
---

# Alix 2D history What If videos

Follow this guide in order. The engine, characters and camera come from **AlixAutomation/What-If-Skill** (https://github.com/AlixAutomation/What-If-Skill). This kit uses only its 2D canvas mode. Do not switch to 3D: the target machine is weak.

## Channel profiles

Before writing any script, read `docs/channels/README.md` and the matching profile in `docs/channels/<slug>.md`. Always pass `--channel "<Channel Name>"` to `new`, `plan`, `lint-script`, `audit`, and `render`. The six channels are Goofball History, Botched Battles, Dropped In Then, Pantheon Loom, Textbook Myths, and Throne Oddities. List them with `node kit.mjs channels` and print one with `node kit.mjs channel <slug>`. Profiles do not include a narration voice; the user chooses the voice separately.

Keep these rules on every channel: no added overlay text signs; documentary B-roll without the character at 35–50%; silent beats with SFX; a slow globe intro; comedy dialogue only when the topic calls for it, never a forced number of lines; small cloud bubbles or none; no partisan framing; every figure sourced in `sources.md`.

Before starting, watch `examples/egypt/whatif_egypt_alix_preview_720p.mp4` and read `examples/egypt/src/05_world.js` and `examples/egypt/src/10_film.js`. The 720p file is a preview of the approved full-HD Egypt render, which was too large to include in this repository. These are the approved reference. The second demo, `examples/rome/`, shows the original Alix Rome sample and four extra camera moves. The other demos (`examples/ww2/`, `examples/comedy/`, `examples/medieval/`) also ship as 720p previews. Reuse the engine and the structure, but write a new story and build new sets, costumes and props for every video.

See **The three demos** at the end of section 1 for all three examples.

## 0. Install once

Requirements: **Node.js 20 or newer**, **Google Chrome**, **FFmpeg** (ffmpeg and ffprobe on PATH), and **Python 3.9+** with faster-whisper, numpy and scipy.

Windows PowerShell:
```powershell
winget install --id OpenJS.NodeJS.LTS -e
winget install --id Google.Chrome -e
winget install --id Gyan.FFmpeg -e
winget install --id Python.Python.3.12 -e
```
Close and reopen PowerShell after installing so PATH updates. Then:
```powershell
Set-Location "D:\Video\Alix2D-WhatIf-Kit"
npm install --prefix .\engine
py -3 -m pip install faster-whisper numpy scipy
```
The kit uses `playwright-core`, which drives the installed Chrome. You do not need to download a separate Playwright browser. Chrome is found automatically in its usual Windows locations. If it is installed elsewhere:
```powershell
$env:CHROME = "C:\Program Files\Google\Chrome\Application\chrome.exe"
```

Linux/macOS: install the same tools, run `npm install --prefix engine`, and use `python3 -m pip install faster-whisper numpy scipy`.

If pip or PowerShell blocks something, do not change system security settings; run `npm.cmd` instead of `npm` if PowerShell refuses the npm script, or use a Python virtual environment.

### Windows path rules
- Put double quotes around every path, especially paths with spaces: `"D:\My Videos\egypt 01"`.
- In PowerShell, set environment variables with `$env:CHROME = "..."`, not `CHROME=... command` or `export`.
- Use the Node commands below. Do not rely on bash commands such as `cat src/*.js > web/shots.js`, trailing backslash line continuations, or `&` to launch parallel jobs.
- In PowerShell 5.1, separate commands with `;` rather than `&&`.
- Save text files as UTF-8. Do not create scripts with redirections that write UTF-16 in older PowerShell.

## 1. Create a working project

Run from the kit folder. Keep the kit itself clean and edit only the new project.

PowerShell:
```powershell
$KIT = "D:\Video\Alix2D-WhatIf-Kit"
$P   = "D:\Video\Viking Episode 01"
node "$KIT\kit.mjs" new "$P"
```
A new project starts with simple placeholder shots in `src/05_world.js` and `src/10_film.js`. Replace both with original scenes for the episode.

To reproduce one of the demos instead:
```powershell
node "$KIT\kit.mjs" new "D:\Video\Egypt Test" --egypt
node "$KIT\kit.mjs" new "D:\Video\Rome Test" --rome
node "$KIT\kit.mjs" new "D:\Video\WW2 Test" --ww2
```
A new project is a copy of `engine/` and uses the dependencies installed in `engine/`. If you move the kit folder, run `node "$KIT\kit.mjs" link "$P"`. Alternatively run `npm install` inside the project itself.

Linux: same commands with Linux paths, for example `node kit.mjs new "/tmp/my episode"`.

### The three demos

| Demo | Contents | Use it for |
|---|---|---|
| `examples/egypt/` | Approved 55.4 s Ancient Egypt video, 26 shots, with newly built costumes, sets and props, music and sound effects. 720p preview of the full-HD render: `whatif_egypt_alix_preview_720p.mp4` (the full-HD file was too large for this repository). | The main reference for new episodes. |
| `examples/rome/` | 26.8 s Ancient Rome video, 9 shots: Alix's 5 original Rome sample shots followed by 4 added camera-test shots. Includes a 720p preview, `whatif_rome_alix_preview_720p.mp4`. | Studying the globe intro, built-in Roman characters and the camera moves. |
| `examples/ww2/` | 60.7 s WW2 D-Day morning video, 26 shots, built exclusively with `camera_presets.js` and the neutral `WW2` setting library. Includes a 720p preview, `whatif_ww2_alix_preview_720p.mp4`. | Reference for WW2 episodes and mandatory camera preset usage. |

Both examples have the same layout: `src/`, `script.txt`, `voice/`, `tools/`, `frame_sheet.jpg` and `render_timing.txt`.

Rome uses `src/10_film.js` for all shots. It has no separate `src/05_world.js` because its street, characters and props are built into the engine: `SET.rome({ tod, doorX, dof })` in `engine/web/sets.js` and `C.roman(seed, role)` in `engine/web/rig.js`. Shots 6–9 show a whip arrival with lateral tracking, a dolly push-in with a blurred crowd, a rack-focus change, and a close-up with a punch-in.

Render Rome by creating a project with `--rome`, then run:
```powershell
node "$P\tools\mix_rome.mjs" "$P"
node "$KIT\kit.mjs" render "$P" --workers 4
```
All commands, including Linux equivalents, are in `examples/rome/commands.md`. The original Rome audio is narration only. Its full original render used the old, slow swiftshader renderer; the kit renders it without swiftshader.

Rome is for reproducing that test. In new episodes, follow the style rules below instead: the Rome sample opens on the globe and uses floating labels and kinetic text, which new videos should not copy. Also, the Rome sample's original animation timings are preserved in `examples/rome/voice/words.js` and `env.js`, separately from the actual narration alignment in `voice/words.json`. See `examples/rome/commands.md` before changing its timing. For a new episode, create a fresh project without `--rome` or `--egypt`.

## 2. Write the script

Save only the narration to `<project>/script.txt`, UTF-8.

- Original English, for a broad US history audience. **Second person: "you".**
- About 150–170 spoken words for one minute. Generate the voice and measure it; Muse's natural pace may differ. The Egypt example is 169 words and 55.4 s with its placeholder voice.
- **First frame: the main character is in tension**, in the middle of an action or problem. Never open on an empty landscape or an empty prop.
- **Within 10 seconds:** land the premise. Where and when did you wake up, and what do you see, hear or smell? Follow the tension shot with the globe/map zoom-in.
- **By about 0:20–0:30:** ask the story question that keeps the viewer watching.
- Use concrete sensory period details: smells, sounds, textures, food, tools, weather.
- **Be historically accurate.** Check clothing, technology, food, dates and architecture. Do not present popular myths as facts. Use cautious wording for estimates or disputed details.
- No partisan framing and no "expert advice" persona. Write a distinct story for each episode.

## 3. Voice, word alignment and lip sync

1. Generate the narration with **Muse TTS at its default speed 1x** (Muse's standard pace). Use the channel's fixed male voice. Do not change the speed.
2. Save the WAV as `<project>/voice/narration.wav` (Muse output is typically 24 kHz mono; other WAV formats are converted automatically). Include a short tail after the last word. The video length equals the audio length.
3. Align the words:
```powershell
py -3 "$P\tools\prepare_voice.py" "$P" --model base.en
```
Linux: `python3 "$P/tools/prepare_voice.py" "$P" --model base.en`.

The first run downloads the faster-whisper model and needs internet. The script matches the recognized words to `script.txt` and writes:
- `voice/words.json`: array of `{"w": word, "s": start, "e": end}`, in seconds.
- `voice/word_index.txt`: readable index list. In shot code, `T(i)` is the start of word `i` (zero-based), and `TE(i)` is its end.
- `web/words.js`: `WT`, `WE`, `DUR`.
- `web/env.js`: 60 Hz mouth envelope used for lip sync.

Use `--reuse` to rebuild `words.js` and `env.js` from an existing `voice/words.json` without transcribing again.

Only the narrator on the globe/map uses automatic lip sync, through `presenter()`. In story scenes the hero is a character and does not narrate on camera. For a short quoted line by another character, use `...say(T(i), TE(j))`.

## 4. Build the film

Project files are joined in filename order into `web/shots.js`:
- `src/00_head.js`: imports and helpers. Keep it.
- `src/05_world.js`: **new** costumes, sets and props.
- `src/10_film.js`: **new** cast and shots.
- `src/99_play.js`: camera and transition engine. Keep it.

Do not put backups or notes with numbered `.js` names in `src/`; they would be included and cause duplicate-name errors. Always edit `src/`, never `web/shots.js`. Build with:
```powershell
node "$KIT\kit.mjs" build "$P"
```
The preview and render commands also rebuild automatically.

### Visual rules
- Flat 2D characters with **ink-black round heads**, drawn facial features, simple mitten hands and soft contact shadows. Use the built-in rig in `web/rig.js`. Do not replace them with AI images or 3D models.
- Keep the main character consistent in every shot by reusing one character object.
- Draw with code. Do not make the video from AI-generated still images.
- **Cuts every 1.5–3 seconds**, about **25–35 shots per minute**. Mostly hard cuts on word boundaries, with a special transition roughly every 3–5 shots.
- Vary wide, full, medium, close-up and insert shots. Every shot should contain the character or the action being narrated.
- Crowds: 4–6 individually varied people in the middle ground, with different heights, depths, expressions and poses.
- **No captions, subtitles, HUD labels or floating explanations.** Only small diegetic text written on an object in the scene (a shop sign, a clock face). The globe intro may show the place name, as in the approved example.
- **No channel branding**, logos, watermarks or subscribe graphics.

### Costumes
Pattern: `egyptian(seed, role)` and the `HERO` override in `examples/egypt/src/05_world.js`. Start from `extra(seed)` and override clothing:
```javascript
function viking(seed, role = 'farmer') {
  const b = extra(seed + 40);
  return {
    ...b,
    age: b.age === 'kid' ? 'adult' : b.age,
    top: { kind: 'tunic', col: role === 'leader' ? '#8a3a32' : '#6f7f68', belt: '#5a3a22' },
    legs: { kind: 'pants', col: '#5b5046' },
    shoes: { kind: 'boot', col: '#4a3020' },
    acc: [],            // e.g. 'headband', 'scarf', 'cap', 'necklace', 'backpack'
    band: '#a8743e'
  };
}
HERO = { ...viking(1), top: { kind: 'tunic', col: '#3f78a8', belt: '#c99a3a' }, acc: ['headband'], band: '#2e8b8a' };
```
Available tops include `tunic`, `toga`, `fur`, `hide`, `apron`, `coat`, `dress`, `shirt`, `vest`, `jacket`. Legs include `bare`, `pants`, `shorts`, `skirt`, `furskirt`. Shoes include `sandal`, `bare`, `wrap`, `boot`. Set `hat: '#color'` when using `cap`. Build crowds with different seeds: `[1,2,3,4,5,6].map(s => viking(s * 11))`. See `web/rig.js` for more options.

### Sets and parallax
Pattern: `gizaVillage()`, `gizaRamp()` and `gizaBakery()` in the same file. The ground line is usually `y = 0`; negative y goes upward. Characters stand on the ground at about `y = 120` to `180`.

```javascript
function myVillage(o = {}) {
  ST.tint = o.tod === 'sunset' ? '#d98f6a' : null;   // set explicitly; begin() resets each shot
  dof(o.dof || 0);
  back(() => { P.rr(-4000,-2600,8000,2700,0); vgrad(-2600,0,'#2b6cb0','#d6d4be'); ell(800,-1000,120,120,'#fff4cc'); }, { par: 0.2 }); // sky
  back(() => { /* distant mountains, landmark */ }, { par: 0.45 });
  back(() => { /* buildings */ }, { par: 0.88 });
  back(() => { P.rr(-4000,-10,8000,1300,0); vgrad(-10,900,'#d8ba88','#b5905c'); }, { par: 1.0 });
  if (o.fg !== false) front(() => { ell(-1280,320,260,180,'#4a6b3a'); }, { par: 1.25, blur: 12 });
  rays(-1000,-1500,0.5,5,2200,'#fff2c4',0.14,U);
}
```
- `back(fn, {par})`: background, drawn before characters.
- `put(y, fn)`: object standing on the ground. Use its ground/feet y as the depth. Characters use `actor()`, which sorts itself the same way. Larger y is nearer.
- `front(fn, {par, blur})`: blurred foreground at the frame edges. Do not cover faces.
- `glowL(fn)`: light sources, e.g. `glowL(() => glow(x, y, 260, '#ff9c3b', 0.45))`.
- Make every set much wider than the screen (extend to about x = ±3000) so camera moves never reveal an edge.

### Props
Pattern: `clayJar()`, `limestoneSledge()`, `breadOven()` and `mudbrickHouse()`. Write a function that saves and restores the transform, draws around a ground origin, and registers depth:
```javascript
function crate(x, y, s = 1) {
  put(y, () => {
    g.save(); g.translate(x, y); g.scale(s, s);
    cshadow(0, 4, 120, 0.28);
    rr(-60, -100, 120, 100, 5, '#8f633c');
    line([[-50,-80],[50,-80]], 4, '#6e4626');
    g.restore();
  });
}
```
Drawing helpers: `rr(x,y,w,h,r,color)`, `ell(x,y,rx,ry,color)`, `poly([[x,y],...],color)`, `blob([[x,y],...],color)`, `line([[x,y],...],width,color)`, `curve(start,control,end,width,color)`, `vgrad(y0,y1,c0,c1)`, `shade(color,k)`, `rgba(color,a)`, `glow(x,y,r,color,a)`. Diegetic text: `text('BAKERY', x, y, 34, '#f2dfb8')`, drawn inside the prop.

### Characters in a shot
```javascript
actor(HERO, -160, 175, {
  view: 0.5,                       // -1 facing left, 0 front, 1 facing right
  expr: ex([[a, 'neutral'], [T(31), 'wow']]),
  armL: 'relax',
  armR: [[a, 'down'], [T(31), 'point']],
  headTilt: -0.06,
  s: 1
});

const w = walkTo(HERO, -540, -140, a, { speed: 190, endView: 0.5 });
actor(HERO, w.x, 175, { walk: w.walk, view: w.view, expr: 'happy' });
```
Expressions: `neutral, happy, joy, laugh, angry, furious, worried, sad, cry, shock, scared, wow, sleepy, suspicious, annoyed, determined, think, dizzy, smug, nervous, skeptical, grin, grimace, tired`. Arm poses include `down, relax, point, show, open, hold, carry, cross, hip, think, face, clap, cheer`. Check `web/rig.js` if a different pose does not show as expected.

## 5. Camera kit (MANDATORY PRESETS)

**RULE: Every shot MUST use `cshot(a, preset, ({ dof }) => ...)` with a named preset from `engine/web/camera_presets.js`.**
Do NOT write raw static `fr('medium', x, y)` calls or hand-rolled camera objects. Raw `fr()` only creeps 3% linearly and looks dead. The presets below are calibrated to the approved Rome demo, clamp all values safely under `MAXZ = 3`, keep handheld drift always on, keep heads uncropped, and auto-scale easing and depth-of-field to shot progress `p` (0..1) regardless of shot duration.

### Named presets (one-line usage)

| Preset | Beat / Use | One-line call | What it does |
|---|---|---|---|
| `globeZoomIn(o)` | Location intro (shot 2) | `globeZoomIn()` | Sets `cam: null` for `MAP.map({ style: 'globe' })` + `presenter()`. |
| `whipArrive(x, y, o)` | New location / energy jump | `whipArrive(0, 175, { span: 540, dir: 1 })` | Whip-pan transition (`tr: 'whip'`) into a wide lateral parallax track. |
| `dollyPushBlurCrowd(x, y, o)` | Tension, focus on hero in crowd | `dollyPushBlurCrowd(-160, 175, { z0: 1.2, z1: 1.75 })` | Strong eased dolly push-in (+45–65% zoom) while background blur grows (`dof: 3.5 → 8.5`). |
| `parallaxTrack(x0, x1, y, o)` | Walking, sweeping a street/beach | `parallaxTrack(-420, 260, 175, { z: 1.12 })` | Smooth lateral pan across 5-layer parallax set with subtle zoom breathe. |
| `rackFocus(x, y, o)` | Shifting attention bg ↔ fg | `rackFocus(140, 175, { dir: 'in' })` | Auto-scaled focus pull (`dof: 2 → 9` for `'in'`, `9 → 2` for `'out'`) over shot progress `p`. |
| `punchInCloseup(x, y, o)` | Key reveal, story question | `punchInCloseup(-120, 175, { punchAt: T(i) })` | Head-safe close-up (`z: 2.38 → 2.60`), `dof: 9`, spring beat punch. |
| `establishingCrane(x, y, o)` | Time-of-day / wide reveal | `establishingCrane(-120, 170, { tr: 'fade' })` | High wide crane descent into the set (`z: 0.78 → 0.92`). |
| `reactionPunch(x, y, o)` | Emotional beat, impact | `reactionPunch(-80, 175, { punchAt: T(i), shakeAt: T(i) })` | Medium-close (`z: 1.88 → 2.12`), `dof: 8.2`, crisp beat punch + optional impact shake. |
| `handheldDrift(o)` | Always on | Baked into every preset | Keeps organic handheld float active (`drift: 0.95–1.25`) on every story shot. |
| `createRhythm()` | Auto-varied sequence | `const R = createRhythm(); R.next('travel', x, y)` | Picks varied `wide → medium → close` presets and never repeats the same move twice in a row. |

### Beat-to-preset recipe (follow in order)
1. **Shot 1 (0:00 tension):** `dollyPushBlurCrowd` with `punchAt` and `shakeAt` on the opening action.
2. **Shot 2 (within 10 s):** `globeZoomIn` with `MAP.map({ style: 'globe' })` + `presenter()`.
3. **Establish new place / time:** `establishingCrane` (with `tr: 'fade'` or `'leak'`) or `whipArrive`.
4. **Action / walking / crowd:** alternate `parallaxTrack` and `dollyPushBlurCrowd`.
5. **Prop / sensory detail:** `rackFocus` (`dir: 'in'` or `'out'`).
6. **Story question (0:20–0:30) & reveals:** `punchInCloseup` or `reactionPunch` with `punchAt: T(wordIndex)`.
7. **Impact / climax:** `reactionPunch` with `shakeAt: T(i), shakeAmt: 9`, then `whipArrive` into the next beat.
8. **Payoff / ending:** `establishingCrane` (`tr: 'leak'`) → `dollyPushBlurCrowd` → `punchInCloseup`.

### Cut rhythm & Do / Don't
- **Cut every 1.5–3.0 s** (~25–35 shots per minute) on exact word boundaries `T(i)`.
- **Alternate shot sizes:** `wide → full/medium → close → wide/medium`. Never put 3 shots of the same size back-to-back.
- **DO** pass `({ dof })` from `cshot` straight into your set call: `mySet({ tod: 'day', dof })`.
- **DO** build sets with at least 4–5 parallax layers (`par: 0.2, 0.45, 0.88, 1.0` + blurred `front(..., { par: 1.25 })`) so tracks and dollies show real 2.5D depth.
- **DON'T** use raw `fr(...)` without a preset, or timid zooms smaller than +0.15.
- **DON'T** repeat the same preset twice in a row.
- **DON'T** hardcode `(U - a) / 2.0` for `dof` — let `dollyPushBlurCrowd` and `rackFocus` drive `dof` automatically from `p`.
- **DON'T** add `shake` to calm shots — save shake for real physical impacts.

### Copy-paste shot template
```javascript
// Story shot with preset + auto-scaled DOF
{ const a = T(42);
  cshot(a, dollyPushBlurCrowd(-140, 175, { z0: 1.18, z1: 1.72, punchAt: T(45) }), ({ dof }) => {
    mySet({ tod: 'morning', dof });
    actor(HERO, -140, 175, { view: 0.4, expr: ex([[a, 'neutral'], [T(45), 'wow']]), armR: 'point' });
  });
}

// Globe intro shot
{ const a = T(12);
  cshot(a, globeZoomIn(), () => {
    MAP.map({
      t0: a, style: 'globe',
      cam: [[a, { at: [-20, 38], zoom: 0.98 }], [T(21), { at: [-0.8, 49.35], zoom: 2.25, dur: T(22) - a }]],
      highlight: [{ c: 'France', t0: T(21), col: '#ffd23f', label: false }],
      cities: [{ at: 'Paris', cap: 1, t0: T(21) }],
      traffic: { ships: 5, planes: 0, cars: 0, people: 0 }
    });
    presenter(a + 0.08, T(27), { side: 'L', expr: () => 'wow' });
  });
}
```

### Camera QC checklist (check on `preview_sheet.jpg` before full render)
- [ ] Every story shot uses `cshot` + a named preset (zero bare `fr()` calls).
- [ ] No two consecutive shots use the same preset; wide / medium / close alternate clearly.
- [ ] Heads and helmets stay completely inside the frame on every close-up and reaction shot.
- [ ] Multi-layer parallax sets have sky (`0.2`), distant horizon (`0.45`), midground (`0.88`), ground (`1.0`), and blurred foreground (`1.25`).
- [ ] Rack-focus and dolly-push shots pass `dof` into the set function.
- [ ] Impact shake is used only on impact beats, and special transitions (`whip`, `leak`, `fade`, `push`) appear every 3–5 shots, not on every cut.

### Built-in WW2 setting library (`WW2`)
For World War II episodes, `engine/web/ww2_world.js` is pre-imported as `WW2` in `src/00_head.js`. Keep all WW2 videos **historically accurate, neutral, non-partisan, and free of gore or Nazi symbols**.
- **6 multi-layer parallax sets:** `WW2.trench(o)`, `WW2.bombedVillage(o)`, `WW2.beachLanding(o)`, `WW2.armyCamp(o)`, `WW2.homeFront(o)` (1940s kitchen with glowing radio), `WW2.mapRoom(o)`. All accept `{ tod: 'dawn'|'morning'|'day'|'overcast'|'dusk'|'night', dof }`.
- **6 costumes:** `WW2.gi(seed, { pack })`, `WW2.tommy(seed)`, `WW2.german(seed)` (generic field-grey, no symbols), `WW2.officer(seed, 'allied'|'british')`, `WW2.nurse(seed)`, `WW2.civilian(seed)`.
- **Props & FX:** `WW2.helmet`, `WW2.rifle` (non-detailed silhouette), `WW2.sandbags`, `WW2.barbedWire`, `WW2.jeep`, `WW2.landingCraft`, `WW2.radio`, `WW2.rationTin`, `WW2.letter`, `WW2.searchlight`, `WW2.smokePlume`, `WW2.explosionFX`, `WW2.dustDrift`.
- See `examples/ww2/src/05_world.js` and `examples/ww2/src/10_film.js` for the full working pattern.

Set the overall look at the top of `05_world.js`: `PROD.pack = 'history'; PROD.grade = 'golden';` (or `'film'` for WW2).

## 6. Music, sound effects and loudness

Use only free local audio or procedural sound. No paid assets.

The generic mixer creates a quiet procedural music bed and adds effects listed in an optional `<project>/sound.json`:
```json
{
  "musicDb": -17,
  "sfx": [
    { "word": 4, "name": "thud", "db": -11 },
    { "t": 2.04, "name": "whoosh_air_short", "db": -13 },
    { "t": 12.5, "file": "voice/free-door.wav", "db": -14 }
  ]
}
```
- `word` uses the same zero-based index as `T(i)`; `t` is absolute seconds.
- Built-in effects: `whoosh_in`, `whoosh_air`, `whoosh_air_short`, `whip`, `thud`, `boom`, `impact_big`, `ding_land`, `pop0`–`pop2`, `crash`, `swish0`–`swish2`. See `tools/sfx_synth.mjs`.
- `{ "name": "war_horn" }` plays `assets/sfx/war_horn.wav` when that file exists. An explicit `"file"` path still wins. If no file exists, the mixer falls back to synth and prints a warning. `db` or `gainDb` sets the level.
- `plan` and `preview` write scene `reg()` / `mus()` / `amb()` declarations to `out/sound_decl.json`, and the mixer merges those cues.
- To use a free local music file, add `"music": "voice/music.wav"`. Set `"music": false` for no music.
- Use effects sparingly. Do not add a whoosh to every cut.

```powershell
node "$P\tools\mix_audio.mjs" "$P"
ffmpeg -hide_banner -nostats -i "$P\out\mix.wav" -af ebur128 -f null -
```
The mixer uses two-pass loudness normalization to **about −14 LUFS**, true peak −1.5 dBTP. Check the final integrated loudness (I) in the `ebur128` summary; it should be between about −15 and −13 LUFS.

The original approved Egypt mixer is `examples/egypt/tools/mix_audio.mjs`. A project created with `--egypt` copies it to `tools/mix_egypt.mjs`:
```powershell
node "$P\tools\mix_egypt.mjs" "$P\voice\narration.wav" "$P\voice\words.json" "$P\out\mix.wav"
```
Its music sections and effect cues are timed specifically to the Egypt script.

## 7. Preview and QC before the full render

```powershell
node "$KIT\kit.mjs" preview "$P"
```
This renders frame 0 and the middle of every shot into `out/preview/`, plus `out/preview_sheet.jpg` and `out/preview/shots.txt`. Open the contact sheet and inspect full-size images wherever something looks wrong. For extra frames:
```powershell
cd "$P"
node .\render.mjs ".\out\check" "0,45,120"
cd "$KIT"
```
Enter comma-separated frame numbers without spaces.

### QC checklist
- [ ] **Broken bodies:** every character has a complete torso and connected arms and legs. If bodies disappear, check the `innerShade` patch.
- [ ] **Clipping:** characters and props do not pass through each other, walls or the ground; no black edges appear during camera moves.
- [ ] **Floating props:** objects rest on the ground or furniture and have contact shadows. Held objects touch the hands; ropes meet hands and loads.
- [ ] **Small characters in wide shots:** the main subject is still readable. Raise camera zoom (usually 1.0 or higher) or move the character closer.
- [ ] **Empty frames:** no frame is blank, black, or a transition showing an empty set.
- [ ] **Cropped heads:** heads stay inside the frame unless a deliberate close insert hides the whole head.
- [ ] Foreground blur does not hide the main character.
- [ ] First frame shows tension; hook within 10 s; story question by 0:20–0:30.
- [ ] No captions or branding; historical details match the period.

Fix problems and preview again before rendering the full video.

## 8. Final render, join and encode

Default: **2 workers on systems with up to 8 GiB physical RAM, 4 otherwise**, **1920x1080**, **30 fps**, **without swiftshader**.

```powershell
node "$KIT\kit.mjs" render "$P" --workers 4
```
The command builds the film, splits all frames across workers, checks that no frame is missing, joins the frames with `out/mix.wav`, encodes H.264/AAC (`yuv420p`, fast start), and writes:
- `out/final.mp4`
- `out/frame_sheet.jpg`
- `out/render_timing.txt`

Options:
- `--start 0 --end 89`: render only part of the film (90 frames = 3 seconds).
- `--resume`: keep existing frames after an interruption. Do not resume after changing the visuals; delete the old frames by running without `--resume`.
- `--audio "D:\path\mix.wav"`: use another audio file.
- `--workers 2`: use fewer workers if the PC runs out of memory. Dropping below 4 is safe; playback speed of the video does not change.

Manual equivalent for a short range, from the project folder:
```powershell
node .\build.mjs
$jobs = @()
$jobs += Start-Process node -ArgumentList 'render.mjs','frames','0-22' -WorkingDirectory $P -NoNewWindow -PassThru
$jobs += Start-Process node -ArgumentList 'render.mjs','frames','23-45' -WorkingDirectory $P -NoNewWindow -PassThru
$jobs += Start-Process node -ArgumentList 'render.mjs','frames','46-67' -WorkingDirectory $P -NoNewWindow -PassThru
$jobs += Start-Process node -ArgumentList 'render.mjs','frames','68-89' -WorkingDirectory $P -NoNewWindow -PassThru
$jobs | Wait-Process
ffmpeg -y -framerate 30 -start_number 0 -i ".\frames\f%04d.jpg" -i ".\out\mix.wav" -map 0:v -map 1:a -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -t 3 -movflags +faststart ".\out\manual.mp4"
```
Prefer `kit.mjs`, which handles errors and missing frames.

After encoding, check `ffprobe` output and look at the final contact sheet:
```powershell
ffprobe -v error -show_entries format=duration:stream=codec_type,width,height,r_frame_rate -of compact "$P\out\final.mp4"
```
JPEG frames use a lot of disk space. Delete only the project's `frames/` folder after the final video is approved.

## 9. Measured speed

Approved Egypt clip on the Linux test box (8 CPU cores, no GPU used): 55.43 s of video, 1,663 frames, 4 parallel workers, no swiftshader.
- Frame rendering: **211.78 s = 3.82 min per video minute**.
- Including audio mixing and encoding: **246.01 s = 4.44 min per video minute** (about **4.4**).

Earlier Alix render with the old swiftshader flags: 35.3 min per video minute with 4 workers. Your Windows PC may be slower or faster than the test box; time a short range to estimate it.

For an 8–20 minute episode, split the story into chapter-sized projects, render each chapter, and join the finished chapter videos. This limits memory, disk use and lost work if one render fails.

## 10. Known pitfalls

- **Never enable swiftshader.** Do not add `--use-angle=swiftshader`, `--enable-unsafe-swiftshader` or `--ignore-gpu-blocklist`. They make this 2D canvas render many times slower.
- **Keep `innerShade()` disabled** in `web/core.js`. In Chrome 157 its even-odd shadow fill erased character bodies, leaving only heads and arms. The patch makes clothing slightly flatter but keeps bodies intact. Do not restore the duplicate unpatched files from elsewhere.
- If you edit `web/shots.js`, the next build overwrites it. Edit `src/`.
- All files in `src/` share one scope. Give every top-level function and constant a unique name.
- `curve()` takes three points: start, control, end. The Egypt palm-tree helper passes an extra array as its first argument; the approved image still renders, but use the documented three-point form in new code.
- The Egypt example has a few known framing flaws: in shot 21 the water-pourer's head is cropped at the top, and some ropes end in front of or behind characters. Match its style, but avoid repeating those flaws.
- Frame files are padded to at least 4 digits. The supplied renderer and encoder use the same naming; split very long videos into chapters.
- If the page fails to load, read the `ERR` line printed by the renderer. A missing favicon is harmless.
- If Chrome is not found after installation, set `CHROME` to the full executable path.
- If you change the voice, rerun word alignment and check every shot's `T(i)`.


## 11. Comedy mode (dialogue comedy)

Comedy mode adds spoken dialogue between characters on top of the narrator. Create a comedy project with:
```powershell
node "$KIT\kit.mjs" new "D:\Video\Comedy Episode 01" --comedy
```
This copies the comedy demo (`examples/comedy/`, "What if you were the worst recruit in the Roman legion?", about 60 s). Watch its 720p preview `examples/comedy/whatif_comedy_alix_preview_720p.mp4` and read `examples/comedy/commands.md`, `src/10_film.js` and `script.txt` before writing a new episode. For a new comedy episode, keep the structure and timing helpers but write a new script and new shots. The narrator-led mode is unchanged: projects created without `--comedy` keep comedy switched off.

### What comedy mode adds
- **Turn-taking dialogue.** Each character's mouth follows the loudness of that character's own line (`talker('RECRUIT', RECRUIT, x, y, {...})`). Only the speaking character's mouth moves.
- **Cloud speech bubbles (default).** Compact white clouds with soft scalloped edges and a thin dark outline sit beside the speaker's head without covering faces. A small trail of circles shows who is speaking; there is no name tag. Text is 30–36 px at 1080p, in at most two short lines; longer dialogue is split into successive clouds. Clouds pop in and out with a small bounce.
  Choose the style at the top level of the project's `voices.json`, then rerun `python tools/prepare_dialogue.py <project>`:
  - `"style": "cloud"`: compact cloud bubbles (default for comedy).
  - `"style": "bubbles"`: the original larger rounded-rectangle bubbles with a coloured name tag.
  - `"style": "none"`: no speech bubbles or captions; only the voice and mouth movement remain. Freeze-frame cards still appear.
  - `"style": "captions"` or `"style": "both"`: bottom captions, alone or together with the original bubbles.
  The comedy demo already sets `"style": "cloud"`. Keep an explicit `"style"` in `voices.json` when writing a new episode. To switch an existing project immediately, change `"style"` in its `web/dialogue.js` as well.
- **Comic expressions:** `deadpan`, `side-eye`, `shocked`, `smug`, `sweat` (nervous plus a sweat drop), `panic`, plus all normal expressions. `shockLines: true` draws comic shock lines.
- **Comic camera presets** for `cshot`: `snapZoomReaction(x, y, { at })` (fast springy zoom on a reaction), `awkwardPauseHold(x, y)` (locked frame, let the silence work), `freezeFrameShot(x, y)`, `twoShotWhipPan(xA, xB, y, { at })` (fast pan from one speaker to the other), `cutawayGag(x, y)` (quick insert on a prop, animal or bystander), `dialogueTwoShot(xMid, y)` (both speakers in frame).
- **Freeze frame with a caption card:** the tag `[freeze: MEANWHILE, IN THE THIRD ROW...]` holds the picture and shows a card.
- **Comic sound effects** made in code (no downloads): `record_scratch`, `crickets`, `boing`, `rimshot`, `sad_trombone`. Beat tags add them to `sound.json` automatically.

### Script format
One spoken line per row: `SPEAKER: text`. `NARRATOR:` is the voice-over (no bubble). Other names in capitals are characters, for example `CENTURION:`, `RECRUIT:`. Beat tags go on their own row: `[beat]`, `[record-scratch]`, `[reaction]`, `[awkward]`, `[rimshot]`, `[freeze: CARD TEXT]`, and optionally `[boing]`, `[trombone]`, `[crickets]`.

Timing helpers in shot code: `LS(n)` = start of line n, `LE(n)` = end of line n (n is the 0-based line number in `voice/dialogue.json`), `BT('reaction', i)` = time of the i-th beat of that kind. Always time shots with these, never with fixed seconds, so the film follows the voices when they are replaced.

### Script rules
- **Natural dialogue amount (no quota):** the narrator usually carries the story with dry, deadpan narration, and characters speak only where a line is genuinely funnier or more natural than narration. **Never force a fixed number of character lines** — let each topic decide: a story built on banter can have many lines, another may need only a few. Only avoid wall-to-wall back-and-forth that crowds the video; keep lines short and separate them with narration or action. While the narrator speaks, show the characters performing the action, with varied camera shots and reaction beats.
- **Joke density:** about one laugh every 8–12 seconds. Every scene is setup, punchline, reaction.
- **Rule of three:** two normal beats, then a twist on the third (missed the target, the fence, and somehow a cloud).
- **Deadpan narrator vs panicking character:** the narrator stays calm and dry; the characters overreact. The contrast is the joke.
- **Reactions and awkward pauses:** after a punchline, cut to a reaction (`[reaction]` + `snapZoomReaction`) or hold an awkward silence (`[awkward]`, crickets). Do not rush to the next line.
- **Callbacks:** plant an object or phrase early (the goat, the lunch tray) and bring it back at the end. End on a callback punchline.
- Keep it tasteful: no gore, no hateful jokes, no mocking real victims, no political framing. Keep history accurate even in jokes.
- Lines should be short. Long speeches kill comic timing.

### Voices
The demo uses Piper placeholder voices, one per speaker (`voices.json`). Replace each file in `voice/lines/` (`NN_SPEAKER.wav`) with the same line recorded in Muse at default speed 1x, keeping the file name, then run `python tools/prepare_dialogue.py <project>` (without `--tts`) and `node tools/mix_audio.mjs <project>`. See `examples/comedy/commands.md`.

### Captions exception
The visual rules in section 4 say **no captions, subtitles or floating labels**. **Comedy mode is the exception:** speech bubbles, captions and freeze-frame caption cards are part of the comedy style and are allowed in comedy projects only. Narrator-led videos keep the no-captions rule. Channel branding is still not allowed.

### Comedy checklist
- [ ] Every punchline is followed by a reaction, an awkward pause or a sound gag.
- [ ] The ending calls back to an earlier joke.
- [ ] If bubbles are enabled, they are compact and readable, sit beside the speaker, stay inside the frame, and never cover a face or another bubble.
- [ ] Heads stay inside the frame, also in snap zooms.
- [ ] Only the speaking character's mouth moves.
- [ ] Props that carry a joke (tray, goat, helmet) are clearly readable.
- [ ] Shot timing uses `LS`, `LE` and `BT`.
- [ ] Render without swiftshader, as for the other demos.


## Upgrades 2–6 (Auto Planner, Era Libraries, Safe Clothing Shading, Auto QC, Music Library)

### 2. Auto Shot List (`node kit.mjs plan <project>`)
Generates a ready-to-render `src/10_film.js` (and starter `sound.json`) from `script.txt` (narrator-only or comedy dialogue) plus `voice/words.json`:
```bash
node kit.mjs plan my-video --era medieval
```
- Splits long sentences (>14 words) at clause boundaries so every shot runs ~2–5 s.
- Selects era sets, costumes, props, expressions, and time-of-day by keyword.
- Rotates camera presets via `createRhythm()` from `engine/web/camera_presets.js` (wide/medium/close, no consecutive repeats) and inserts a `globeZoomIn` + `MAP.map` intro when the script names a place.

### 3. Era Set Library (`engine/web/era_worlds.js`)
Four additional neutral, flat-2D eras are included alongside Egypt, Rome, and WW2:
- `medieval` — 4 sets (`castleCourtyard`, `tavern`, `villageSquare`, `battlefieldCamp`), 4 costumes (`knight`, `peasant`, `lord`, `monk`), 4 props (`sword`, `shield`, `banner`, `woodenCart`).
- `viking` — 3 sets (`fjordShore`, `longhouse`, `raidBeach`), 4 costumes (`raider`, `jarl`, `villager`, `skald`), 4 props (`longship`, `roundShield`, `beardedAxe`, `meadBarrel`).
- `japan` — 4 sets (`castleGate`, `tatamiHall`, `bambooPath`, `villageBridge`), 4 costumes (`samurai`, `ronin`, `merchant`, `farmer`), 4 props (`katana`, `stoneLantern`, `toriiGate`, `teaTable`).
- `wildwest` — 4 sets (`dustyMainStreet`, `saloonInterior`, `canyonTrail`, `railroadDepot`), 4 costumes (`cowboy`, `sheriff`, `outlaw`, `townsfolk`), 4 props (`hitchingPost`, `wagonWheel`, `wantedPoster`, `cactus`).

Create a starter project for any era:
```bash
node kit.mjs new my-medieval --era medieval
```

### 4. Safe 2D Clothing Shading (`innerShade` in `engine/web/core.js`)
Re-implemented `innerShade()` with 3 subtle translucent strokes clipped inside `pathFn()` using `source-over` (never even-odd fills or `destination-out`, no slow `shadowBlur`).
- Disable in code: `SHADE.on = 0` or `setShade(0)` (or `window.NO_INNER_SHADE = true`).
- Disable on CLI: `node kit.mjs render <project> --no-shade`.

### 5. Auto QC (`node kit.mjs qc <project>`)
Samples 3 frames per shot using engine telemetry (`window.__QC`) and canvas pixel stats, plus `ffprobe` / `ffmpeg volumedetect` on audio:
```bash
node kit.mjs qc my-video
```
Checks: heads cropped at top, characters cut at frame edges in close shots, speech bubbles overlapping faces/each other or off-screen, static shots (<5% camera motion, excluding animated globes), black/blank frames, audio/video duration mismatch, and audio clipping. Writes `out/qc_report.json`, `out/qc_report.txt`, and an annotated `out/qc_sheet.jpg`. Exit code is 1 when the verdict is `FAIL` (`errors>0`), and 0 for `PASS` and `PASS_WITH_WARNINGS`.

### 6. Music Bed Library (`engine/tools/music_synth.mjs` + `mix_audio.mjs`)
Seven royalty-free procedural stereo moods: `epic`, `tense`, `sad`, `comedic`, `mysterious`, `triumphant`, `ambient`.
- Configure in `sound.json` with a single mood (`"music": "epic"`) or per-section cues (`"music": { "mood": "epic", "sections": [{ "t": 0, "mood": "epic" }, { "word": 24, "mood": "tense" }] }`).
- Auto-ducks smoothly under the voice (`"duckDb": -9`, set `0` to disable).
- **Drop in your own tracks:** put any WAV/MP3/OGG file inside your project (e.g. `music/my_track.mp3`) and set `"music": "music/my_track.mp3"` in `sound.json`; it loops cleanly with fades and still gets voice auto-ducking and `-14 LUFS` normalization.


## Documentary rhythm (B-roll & environment shots)

Long-form 15–30 minute history videos quickly feel repetitive if every shot frames characters standing center-screen. Real history documentaries alternate character beats with **no-character (or incidental-only) environment cutaways, establishing pans, map inserts, and close-up object inserts**.

### Pacing rules
- **Target 35–50% B-roll / environment shots** in narrator-led documentary videos.
- **Never run more than 2–3 character shots in a row.** Break up character sequences with a landscape track, sky/weather pass, operations map with moving arrows, or macro object insert (a letter, radio, pocket watch, helmet in mud, wax-sealed scroll).
- **Use real camera motion on every B-roll shot** via the 5 B-roll camera presets in `engine/web/camera_presets.js` (all guarantee >12% motion so QC never flags `STATIC_SHOT`):
  - `slowLateralTrack(x0, x1, y, opts)` — wide documentary tracking pan along trenches, streets, aqueducts, or landscapes.
  - `skyTilt(x, y0, y1, opts)` — vertical tilt between clouds/planes/searchlights and the horizon.
  - `insertPush(x, y, opts)` — slow macro push-in with growing DOF on close-up object inserts.
  - `horizonHold(x, y, opts)` — contemplative wide hold with slow creeping zoom on seas, skylines, or distant artillery.
  - `flyover(x0, x1, y, opts)` — sweeping aerial arc for plane formations, cities, and battlefields.
- **Auto-planner & QC:** `node kit.mjs plan <project>` automatically alternates character shots with era-matched B-roll (35–50%, max 2–3 character shots in a row) based on script keywords (`plane`, `trench`, `sea`, `battle`, `letter`, `map`, `radio`, `night`, `rain`, `pyramid`, `castle`, etc.). `node kit.mjs qc <project>` warns on `LOW_BROLL_RATIO` (<25% in narrator films) and `CONSECUTIVE_CHAR_SHOTS` (>3 in a row).

### B-roll library (`engine/web/broll.js`, imported as `BROLL`)
Every shot accepts `{ tod, weather, motion, dof, location, sub }` (`weather`: `rain`, `snow`, `fog`, `smoke`, `dust`, `embers`).
- **Generic (every era):** `BROLL.landscapePan`, `BROLL.skyPass` (supports `timelapse: true`), `BROLL.mapInsert` (reuses `maps.js` with animated arrows, no presenter), `BROLL.objectInsert` (`object`: `letter`, `watch`, `radio`, `helmet`, `scroll`, `compass`, `sword`), plus `BROLL.weatherOverlay` and `BROLL.locationCard`.
- **WW2 (neutral, no gore, no Nazi symbols, no national insignia):** `BROLL.ww2.trenchTrack`, `BROLL.ww2.planesFormation`, `BROLL.ww2.shipsAtSea`, `BROLL.ww2.artilleryHorizon`, `BROLL.ww2.ruinedStreet`, `BROLL.ww2.searchlightsSky`, `BROLL.ww2.insert`.
- **Rome:** `BROLL.rome.aqueductPan`, `BROLL.rome.forumColumns`, `BROLL.rome.galleysAtSea`, `BROLL.rome.romanRoad`.
- **Egypt:** `BROLL.egypt.pyramidsDawn`, `BROLL.egypt.nileBoats`, `BROLL.egypt.templePillars`, `BROLL.egypt.desertDunes`.
- **Medieval:** `BROLL.medieval.castleFog`, `BROLL.medieval.torchWall`, `BROLL.medieval.marketDistance`, `BROLL.medieval.rainyFields`.
- **Viking / Japan / Wild West:** `BROLL.viking.{longshipsFjord,snowyMountains,meadHallFire}`, `BROLL.japan.{toriiMist,pagodaBlossoms,bambooWind}`, `BROLL.wildwest.{canyonHorizon,dustyMainStreet,desertSunset}`.

### History scenes and Ancient Greece

Create a Greek starter with `node kit.mjs new "my-athens" --era greece`. For existing stories, `node kit.mjs plan "my-athens" --era greece` rewrites the shot list. Keep manual edits separately. The starter uses synthetic timing and has no recording.

Each scene below can be an empty cutaway or a set. Use `BROLL.greece.olympus({ dof })` for the former and `ERA.history('olympus', { dof, x: 325 })` with an actor at x = −170 for the latter. Use the named preset `horizonHold(0, -60)` for wide shots. The Greek costume is `ERA.GREECE.citizen(seed, tunicColor)`. The catalogue in `engine/web/history_catalog.js` lists English keyword patterns. Myth scenes require matching keywords or a direct call.

| Topic | Scene IDs by era |
|---|---|
| Odd jobs and laws | medieval.pillory, rome.fullery, greece.court |
| Military mishaps and legends | ww2.mudJeep, medieval.siegeFail, greece.woodenHorse |
| Survival | egypt.desertWell, viking.winterCamp, japan.floodBridge |
| Mythology | greece.olympus, greece.labyrinth, egypt.duat, viking.bifrost |
| Daily work | rome.bakery, greece.pottery, egypt.brewery |
| Royal life and early technology | medieval.royalBath, medieval.throne, medieval.icehouse |

Use myth and comedy imagery as illustrations. Check any claim about a real event, law or historical practice separately. Older projects contain engine copies. Start a fresh project and migrate the story files to pick up the new modules and the extra details on existing sets. Preserve custom project assets.

### Example B-roll shots
For a WW2 night raid, use `BROLL.ww2.nightRaid({ dof })` inside a `horizonHold(0, -60)` shot. Bombers cross above a clock tower, sweeping searchlights, flak and rooftop fires. The planner recognizes “night raid” and “night bombing”. For a quieter blackout skyline, use `BROLL.ww2.searchlightsSky`.

```js
// Empty muddy trench lateral track
cshot(T(75), slowLateralTrack(-420, 420, -30), ({ dof }) => {
  BROLL.ww2.trenchTrack({ tod: 'dawn', weather: 'smoke', beachTraps: true, dof });
});

// Close-up object insert with soft DOF & warm lamp flicker
cshot(T(40), insertPush(0, 0), ({ dof }) => {
  BROLL.objectInsert({ object: 'letter', surface: 'wood', tod: 'dawn', flicker: true, dof, text: { salutation: 'Dear Tom,', body: 'Come home safe to us.', signature: 'Love, Mom' } });
});

// Operations map insert with animated campaign arrows (no presenter)
cshot(T(59), globeZoomIn(), () => {
  BROLL.mapInsert({ t0: T(59), style: 'war', from: 'London', to: 'Normandy', title: 'OPERATION OVERLORD' });
});
```

### Text in videos: documents, sets and location cards
**Rule:** keep the original built-in labels on sets and vehicles, such as **MESS** on the army tent. Apart from those, use real, readable text only on **featured document inserts**, such as letters, scrolls, postcards and typed notes. Write text that matches the narration and the era; never imitate writing with grey lines or bars.
- **No added text signs:** preserve the original built-in labels, but do not add text signs, shop signs, boards, labelled crates or road markers to sets or B-roll. Too much lettering clutters the frame. The extra sign helpers are off by default, and the planner does not add signs.
- **Location card:** keep `BROLL.locationCard(place, date)` small in the **bottom-left corner**, which is its default position. B-roll shots show the same card with `location` and `sub`. By default in every era, the card uses a hand-drawn rounded frame with a dark outline, a flat warm-dark fill, a yellow accent, and Caveat cartoon lettering. Keep the entrance calm (a fade or gentle pop), with no strong bounce. Map inserts keep their standard map title.

#### Document inserts
`BROLL.objectInsert` and each era's `insert` (`BROLL.ww2.insert`, `BROLL.rome.insert`, `BROLL.egypt.insert`, `BROLL.medieval.insert`, `BROLL.viking.insert`, `BROLL.japan.insert`, `BROLL.wildwest.insert`) accept `text`.

- Document types: `letter`, `postcard`, `scroll`, `papyrus`, `note`, `typed`, `telegram`, `parchment`.
- `text` can be a string, an array of lines, or `{ date, title, salutation, body, closing, signature }`.
- Letters use bold Caveat handwriting. Use `typed: true` or `object: 'typed'` / `'telegram'` for Special Elite. Optional: `font`, `ink`, `angle`, `fontSize`.
- Text wraps automatically. Keep to about 4–6 short lines so it stays readable on a phone at 720p.
- `writeOn: true` reveals the document line by line during the shot; `writeOn: { delay, duration }` sets the timing in seconds. Without it, the whole document is visible immediately.
- The planner puts an excerpt of the narration on generated documents. Review it and rewrite it as a period-appropriate document before rendering.

```js
BROLL.ww2.insert({
  object: 'letter',
  text: {
    date: 'June 3, 1944',
    salutation: 'Dear Tom,',
    body: ['We are all thinking of you.', 'Come home safe to us.'],
    signature: 'Love, Mom',
  },
  writeOn: { delay: 0, duration: 0.85 },
});

BROLL.ww2.shipsAtSea({ location: 'ENGLISH CHANNEL', sub: 'JUNE 6, 1944' }); // small bottom-left card
```

The optional manual helpers `BROLL.sceneSign`, `BROLL.sceneCrate` and `BROLL.drawPlaque` remain in the engine for exceptional cases only. They are off unless called explicitly and are not used in the demos or by the planner.

## 12. Documentary silent beats

A silent beat pauses the narration and lets sound effects and a matching visual carry the moment. Use about one per 60–90 seconds, usually 3–6 seconds long. Approved examples: `examples/silence/demo_ww2_silence.mp4` and `examples/silence/demo_egypt_silence.mp4`.

Put the tag in `script.txt` between sentences:
```text
[silence: 5 sfx=name@offset:gain, name@offset:gain]
```
- Duration and offsets are in seconds. Offsets are relative to the start of the silent beat; gain is in dB.
- If offsets are omitted, a single effect starts at 0 and several effects are spread across the beat.
- Give explicit offsets when the timing matters. Use default gains unless the mix needs adjustment.

```text
Bombers:
[silence: 5 sfx=bomber_flyover@0, bomb_whistle@2.0, explosion_near@3.4]

Firefight:
[silence: 4 sfx=firefight_ambience@0, rifle_volley@0.8, machine_gun_burst@2.0]

Stone drag:
[silence: 5 sfx=stone_drag@0, rope_creak@0.2, crowd_heave@0.3, heavy_breathing@1.2]
```
Write only the tag lines in the script, not the labels above.

The narrator must read the text without the tags. Prepare the voice as usual with `prepare_voice.py`, which inserts the pauses into the narration and writes `voice/silences.json` and `web/silences.js`. For comedy dialogue, put the silence tag on its own row and run `prepare_dialogue.py`. Then build the shots with `plan`, mix with the generic `tools/mix_audio.mjs` (the dedicated example mixers are not the generic silent-beat mixer), and run `qc`.
```powershell
py -3 "$P\tools\prepare_voice.py" "$P" --reuse
node "$KIT\kit.mjs" plan "$P" --era ww2
```
Use the project's own era option when planning, or omit the option. This example uses `--reuse` for narration that has already been prepared; for a new recording, omit `--reuse`. Planning rewrites `src/10_film.js`, so preserve any manual edits first.

**Visuals.** Each beat uses its explicit visual, a matching cue sequence, or the first recognized sound. Legacy `battle` selects `battle_ancient`, `sea` selects `sea_storm`, and `wind` shows a windswept grove. Use `[silence: 5 visual=sea_monster]` for a complete preset. The outdoor action list below includes the other presets.

**Planner suggestions.** `node "$KIT\kit.mjs" plan "$P"` detects dramatic narration and writes suggestions to `out/silence_suggestions.json` and as comments in the planned film. Suggestions are not inserted automatically. Add a suitable tag to `script.txt`, rerun voice preparation, and plan again.

**Sound library (72 recipes).** Run `node "$KIT\kit.mjs" sfx list` for descriptions and loudness targets.
- **WW2:** `artillery_distant`, `artillery_incoming`, `bomb_whistle`, `bomber_flyover`, `explosion_far`, `explosion_near`, `firefight_ambience`, `grenade`, `machine_gun_burst`, `morse`, `mortar`, `plane_pass`, `radio_static`, `rifle_volley`, `siren_air_raid`, `tank_tracks`
- **Naval:** `cannon_ship`, `oars`, `ship_horn`
- **Early modern:** `musket_volley`
- **Medieval:** `catapult`, `chains`, `gong`, `hammer_anvil`, `sword_draw`
- **Ancient:** `arrows_volley`, `chariot`, `chisel_stone`, `horse_neigh`, `marching_legion`, `market_bustle`, `quill_scratch`, `shield_wall_clash`, `temple_bell`, `torch_ignite`, `war_drums`, `war_horn`
- **Industrial:** `clock_tick`, `typewriter`
- **Nature:** `birds_morning`, `campfire`, `crickets`, `owl_night`, `rain`, `river`, `sand_wind`, `thunder`
- **General:** `boat_engine`, `coin_drop`, `crowd_battle_cry`, `crowd_cheer`, `crowd_heave`, `crowd_murmur`, `door_creak`, `fire_crackle`, `footsteps_march`, `grunts`, `gulp`, `heartbeat`, `heavy_breathing`, `horse_gallop`, `paper_rustle`, `rope_creak`, `sea_waves`, `shovel_dig`, `splash`, `stone_drag`, `sword_clash`, `wind`
- **Comedy:** `boing`, `pop`, `slide_whistle`

All of these sounds are synthesized in-house; see `assets/sfx/LICENSES.md`.

**Music ducking.** During a silent beat, music drops by 14 dB, starting 0.35 seconds before the beat, and swells back over 0.9 seconds afterwards. Override per project in `sound.json`:
```json
{ "silence": { "musicDropDb": -14, "fadeIn": 0.35, "swellBack": 0.9, "sfxDb": 0 } }
```
`sfxDb` changes the level of all silent-beat effects. Set `"sfx": false` inside `silence` to disable them.

**QC.** `node "$KIT\kit.mjs" qc "$P"` writes the results to `out/qc_report.txt`.
- `SILENCE_SFX_MISSING` is an error: create or build the missing sound, or choose the closest recipe named in the message.
- Warnings: `SILENCE_TOO_LONG` (over 6 seconds), `SILENCE_TOO_SHORT` (under 1.5 seconds), `SILENCE_NO_SFX`, `SILENCE_SFX_OUTSIDE` (an effect starts after the beat ends), and `SILENCE_TOO_FREQUENT`.
- Review warnings and adjust the script if needed. Rerun voice preparation and planning after changing tags.

### How to make a new SFX

When a `[silence: ... sfx=X]` tag names a missing sound, QC reports `SILENCE_SFX_MISSING` and names the closest existing recipe. Muse should then create that sound itself:

1. From the kit folder, copy the closest recipe under the exact missing name:
```powershell
cd "$KIT"
node kit.mjs sfx list
node kit.mjs sfx new wagon_wheels --from chariot
```
2. Edit `assets/sfx/recipes/wagon_wheels.json` in UTF-8 JSON. Change the description, duration, layers, pitch, timing or seed. Keep the sound synthesized; do not download recordings.
3. Build and check it:
```powershell
node kit.mjs sfx build wagon_wheels
node kit.mjs sfx preview wagon_wheels
node kit.mjs sfx preview wagon_wheels --play
```
Building writes `assets/sfx/<name>.wav`, normalizes loudness, and registers the sound in `assets/sfx/index.json` and `assets/sfx/LICENSES.md`. The tag can then use the new name unchanged.
4. Remix the project with `node "$P\tools\mix_audio.mjs" "$P"` and rerun QC.

Other commands:
- `node kit.mjs sfx build` builds only missing WAV files.
- `node kit.mjs sfx build wagon_wheels --seed 123` makes a variation. Save that `seed` in the recipe to reproduce it later; the command-line override does not rewrite the recipe.
- `node kit.mjs sfx build --all` rebuilds every sound, including the original approved ones. Normally rebuild only the sound you edited.
- The same commands work as `py -3 "$KIT\assets\sfx\make_sfx.py" list` (Windows) or `python3 assets/sfx/make_sfx.py list`.
- Generating sounds requires numpy and scipy: `py -3 -m pip install numpy scipy`. The prebuilt WAV files are included in the kit.

**Loudness targets**
| Type | Individual WAV |
| --- | --- |
| Explosions and heavy impacts | −16 to −18 LUFS |
| Actions, weapons, footsteps, comedy | −18 to −22 LUFS (default −20) |
| Ambience and quiet details | −23 to −26 LUFS |

Keep each WAV at or below −2 dBTP with no clipped samples. These are source levels; the silent beat adds its cue gain (usually −3 to −9 dB). The finished mix should be **−14 to −16 LUFS integrated**, true peak **−1 dBTP or lower**. Check the final encoded video too, because encoding can raise peaks:
```powershell
ffmpeg -hide_banner -nostats -i "$P\out\mix.wav" -af loudnorm=I=-15:TP=-1.5:LRA=11:print_format=json -f null -
```
If a very sparse sound is distorted by limiting, lower its recipe `lufs` by 2–3 LU and rebuild.

**Recipe reference.** Times are seconds, frequencies are Hz. A number is constant; an array such as `[900, 300, 120]` changes gradually across the layer.
- Recipe: `description`, `category`, `duration`, `seed`, `variation` (random pitch change in octaves, e.g. 0.02), `lufs`, optional `visual`, `layers`, optional `reverb` (`size` in seconds, `mix` from 0 to 1, `damping` Hz).
- Common layer fields: `type`, `at` (start offset), `dur`, `gain` (dB, 0 or negative), `pitch` (multiplier), `pan` (−1 left to 1 right, or a moving array).
- `noise`: `color` = `white`, `pink`, `brown`, `blue`, `violet`.
- `osc`: `wave` = `sine`, `triangle`, `saw`, `square`, `pulse`; `freq` can fall to make a pitch drop. Optional `vibrato`: `{"rate": 5, "depth": 0.02}`.
- `fm`: `freq`, `ratio`, `index`; metallic bells, coins and ringing impacts.
- `impulse`: `freqs` and `ring` (decay time); one hit on wood, stone or metal.
- `granular` (or `debris`): `density` grains per second, `range` [low, high] Hz, `grain` length, optional `tone: true`.
- `group`: nested `layers`, useful for repeating a combination. `morse`: `text`, `freq`, `unit`. `legacy`: reuses one of the original sounds by `sound` name.
- `env`: `shape` = `exp`, `linear`, `flat`, `swell`; `attack`, `hold`, `decay`, `release`.
- `filter`: one object or an array with `type` = `lowpass`, `highpass`, `bandpass`, `peak`; `freq`, optional `end` frequency for a sweep, and `q` for bandpass/peak. Alternatively `freq` can be an array.
- `am`: volume modulation with `rate`, `depth` (0–1), optional `wave`. `drive` adds distortion.
- `doppler`: `{"center": 0.5, "amount": 0.08, "width": 0.2, "far": 0.45}`. Combine with a changing `pan` for a pass-by.
- `repeat`: `count`, `interval`, optional `jitter` (seconds), `pitch_var` and `transpose` (semitones), `decay_db` (per repetition), `accents` (array of volume multipliers), `pan_spread`.

**Example 1: passing carriage on a dirt road**
```json
{
  "description": "Wooden carriage passing on a dirt road",
  "category": "ancient",
  "duration": 3,
  "seed": 12,
  "variation": 0.02,
  "lufs": -21,
  "visual": "gallop",
  "layers": [
    {"type": "noise", "color": "brown", "dur": 3, "filter": [{"type": "lowpass", "freq": [300, 900, 300]}], "env": {"shape": "swell"}, "doppler": {"amount": 0.06}, "pan": [-0.8, 0.8]},
    {"type": "impulse", "dur": 0.15, "freqs": [150, 320, 650], "ring": 0.04, "gain": -5, "pan": [-0.8, 0.8], "repeat": {"count": 12, "interval": 0.23, "jitter": 0.015, "pitch_var": 1}}
  ],
  "reverb": {"size": 0.8, "mix": 0.15}
}
```

**Example 2: wooden gate slam**
```json
{
  "description": "Heavy wooden gate slam",
  "category": "medieval",
  "duration": 1.8,
  "seed": 21,
  "lufs": -18,
  "layers": [
    {"type": "osc", "wave": "sine", "freq": [130, 65, 40], "dur": 0.6, "env": {"shape": "exp", "attack": 0.002, "decay": 0.15}},
    {"type": "noise", "color": "pink", "dur": 0.4, "filter": [{"type": "bandpass", "freq": 700, "q": 1}], "env": {"shape": "exp", "decay": 0.07}, "gain": -3},
    {"type": "fm", "at": 0.06, "dur": 0.8, "freq": 520, "ratio": 1.41, "index": [2, 0], "env": {"shape": "exp", "decay": 0.2}, "gain": -12},
    {"type": "granular", "at": 0.15, "dur": 0.9, "density": [30, 3], "range": [400, 2500], "grain": 0.025, "gain": -16}
  ],
  "reverb": {"size": 1.2, "mix": 0.25}
}
```

**Example 3: desert insects**
```json
{
  "description": "Quiet insects in the desert at night",
  "category": "nature",
  "duration": 3,
  "seed": 35,
  "variation": 0.02,
  "lufs": -26,
  "visual": "wind",
  "layers": [
    {"type": "noise", "color": "pink", "dur": 3, "filter": [{"type": "lowpass", "freq": 600}], "env": {"shape": "swell"}, "gain": -12},
    {"type": "osc", "wave": "sine", "freq": 3800, "dur": 0.25, "env": {"shape": "swell"}, "am": {"rate": 35, "depth": 0.9}, "repeat": {"count": 5, "interval": 0.55, "jitter": 0.04, "pan_spread": 0.6}}
  ]
}
```

**Updating an existing project.** Projects contain copies of the engine. After installing this update into the kit, copy the changed files from the kit's `engine/tools` into the project's `tools`, and copy `engine/web/silence.js`, `engine/web/broll.js` and `engine/web/sets.js` into the project's `web` folder, preserving any project-specific edits. Then run `node "$KIT\kit.mjs" link "$P"`. New sounds built in the kit are found through that link.

## Thirteen history batches

Use ERA.history with the ID after the dot for actor sets, or BROLL followed by the qualified name for cutaways. Options include tod (dawn, day, dusk, night) and weather (none, rain, snow, fog). See docs/SCENE_BACKLOG.md for roles. Run node engine/tools/review_batch.mjs 01 from the kit root to reproduce a batch review.

- Batch 01 — rome.waterCourt, medieval.tollGate, greece.agora, egypt.grainStore, france.palaceKitchen, ww1.fieldKitchen, victoria.streetDrain, napoleon.wagonAxle, greece.harborCrane, medieval.millGears.
- Batch 02 — greece.symposium, rome.bathHall, victoria.lodgingHouse, ww2.rationQueue, viking.boatYard, renaissance.printShop, france.washStand, egypt.canalGate, ww1.bootMud, greece.stormCape.
- Batch 03 — medieval.forge, rome.insula, greece.shrine, napoleon.aidTent, wildwest.waterStop, japan.fishAuction, victoria.pumpHandle, rome.sewerMouth, greece.styxFerry, ww2.supplyDrop.
- Batch 04 — france.dressingRoom, egypt.scribeBench, ww1.railPlatform, medieval.townCourt, greece.delphi, viking.smokeHouse, napoleon.bridgeJam, renaissance.waxSeal, japan.fireWatch, greece.prometheusFire.
- Batch 05 — victoria.laundry, rome.latrine, greece.gymnasium, egypt.quarry, ww2.blackoutCellar, medieval.apothecary, wildwest.telegraphKey, france.perfumeBench, greece.pandoraJar, ww1.messageWire.
- Batch 06 — japan.checkpoint, renaissance.anatomyHall, viking.assembly, napoleon.bivouac, ww2.fieldHospital, greece.minosHall, egypt.tombLatch, medieval.drawbridge, victoria.gasLamp, greece.icarusWings.
- Batch 07 — wildwest.jail, france.petitionLine, renaissance.bankDesk, victoria.factoryFloor, rome.barracks, greece.cyclopsCave, ww2.decoyTank, viking.ravenPost, napoleon.frozenRoad, japan.waterClock.
- Batch 08 — medieval.nightSoil, victoria.chimneySweep, ww1.dugout, france.wigShop, greece.forgeOfGods, egypt.ferryLanding, rome.oilLamp, viking.runestone, renaissance.clockTower, ww2.blackoutStreet.
- Batch 09 — napoleon.courierDesk, renaissance.shipyard, wildwest.claimOffice, japan.bathHouse, viking.feastHall, greece.sirenRocks, ww1.noMansLand, egypt.sunBoat, france.fountainPump, victoria.iceDelivery.
- Batch 10 — egypt.palaceAudience, greece.theater, rome.bathFurnace, victoria.sewerWalk, ww2.radarHut, viking.worldTree, medieval.siegePantry, wildwest.runawayCart, napoleon.signalFlags, renaissance.lensBench.
- Batch 11 — renaissance.dyeVat, france.royalBed, medieval.falconYard, ww1.pigeonLoft, greece.hadesGate, viking.lokiNet, egypt.scarabDawn, japan.riceHuller, victoria.mailChute, ww2.floatingHarbor.
- Batch 12 — napoleon.hatRoom, japan.courierInn, wildwest.barberChair, victoria.photoStudio, france.chamberPot, ww1.craterStretcher, viking.frostHammer, greece.goldenFleece, rome.arenaLift, renaissance.siegeSketch.
- Batch 13 — egypt.reedWorkshop, greece.olivePress, rome.fishSauce, ww1.listeningPost, ww2.parachuteLoft, japan.sandalShop, greece.oracleSmoke, viking.frozenKeel, napoleon.abandonedDrum, france.candleGallery.

## History extension · Batches 14–23

See docs/SCENE_BACKLOG.md and docs/SCENE_BACKLOG_01-13.md. Run node engine/tools/review_batch.mjs 14 for 16 time and weather variants per scene.

- Batch 14 — medieval.guildScales, rome.streetKitchen, greece.cargoHold, egypt.waterLift, ww2.billetRoom, france.serviceStairs, victoria.meterCoins, napoleon.fordPosts, greece.waxTablet, ww1.soakedRations.
- Batch 15 — wildwest.stageDepot, japan.ferryToll, viking.repairSail, renaissance.customsShed, medieval.hostelLoft, rome.courierStable, greece.aeolusBag, egypt.sandBurial, ww2.railSwitch, france.luggageLift.
- Batch 16 — victoria.waterVendor, egypt.linenYard, france.combTable, rome.bathLocker, ww1.delousingLine, medieval.soapBoiler, greece.narcissusPool, renaissance.rainCistern, japan.wellChain, viking.frozenLaundry.
- Batch 17 — napoleon.messLedger, ww2.wrongCrates, ww1.trenchJunction, greece.oarDeck, medieval.gateWinch, wildwest.wagonCircle, rome.shieldRain, viking.looseMooring, victoria.wrongClock, egypt.cartRut.
- Batch 18 — greece.heraGarden, greece.midasTable, greece.sisyphusSlope, viking.dwarfWorkshop, egypt.reedFields, renaissance.maskShop, greece.goldenThread, greece.medusaShield, viking.gjallarhorn, egypt.solarEclipse.
- Batch 19 — france.tastingRoom, medieval.bellowsPit, rome.wineTester, victoria.knockerRoute, japan.paperScreen, wildwest.undertakerShop, renaissance.lostPigment, egypt.reedTrap, ww1.ratRun, greece.crackedLyre.
- Batch 20 — renaissance.observatory, victoria.dentalPedal, napoleon.balloonGround, ww1.telephoneExchange, ww2.projectionBooth, japan.woodblockPrint, medieval.candleClock, france.mechanicalBird, greece.waterOrgan, wildwest.windPump.
- Batch 21 — egypt.floodRefuge, viking.turfHouse, ww2.stationShelter, wildwest.dustCellar, rome.fireBucket, greece.shipwreckCove, napoleon.thawingCamp, japan.quakeShelf, ww1.gasGong, medieval.frozenMoat.
- Batch 22 — france.privateMenagerie, france.gardenMaze, egypt.crownCloset, medieval.royalHunt, renaissance.banquetMachine, victoria.servantsHall, rome.purpleCloth, napoleon.crownCase, greece.laurelWreath, viking.mimirWell.
- Batch 23 — greece.odysseusBow, greece.persephoneGate, viking.fenrirChain, egypt.osirisChest, ww2.dummyAirfield, ww1.listeningTunnel, greece.achillesArmor, greece.sirenWax, viking.fimbulwinter, egypt.maatFeather.

## Scene revisions
- Use four-engine glass-nose bombers in WW2 formations.
- Redraw the dummy airfield aircraft with a plywood fuselage and tail.
- Recede timber arches into the WW1 listening tunnel and add a geophone.
- Vary interior materials, windows, floors and staging across 18 sets.
- Detail the Prometheus hearth, Viking mead table and WW1 boot cutaway.
- Avoid reusing the last three character sets and cutaways in film plans.

## Outdoor action beats

Use [silence: 5 visual=gallop] for a 4–8 second beat with automatic effects or override with sfx=. Pass tod, weather and era to BROLL.silenceBeat. Copy web/actions.json and web/outdoor_actions.js with silence.js when updating projects. Run node engine/tools/review_batch.mjs --actions 1 for six demos and a contact sheet.

- Batch 1 · battle_ancient, gallop, sea_storm, naval_battle, arrow_volley, siege.
- Batch 2 · city_burning, ww1_trench_charge, tank_advance, dogfight, paratroopers, beach_landing.
- Batch 3 · musket_volley, longship_raid, stagecoach_chase, samurai_duel_wind, chariot_race, volcano_eruption.
- Batch 4 · flood_rush, plague_street, zeus_lightning, titan_clash, sea_monster, thor_storm.

## Outdoor action components

Copy the full `web/action/` directory and `tools/action_schedule.mjs` when updating a project. `BROLL.action('gallop', {u,dof,era:'medieval'})` uses the current shot timing. Use `BROLL.actionKit.compose({id,kind,draw}, options)` with 4–8 seconds of motion. The draw function receives `{t,p,duration,tod,weather,era}` and returns callbacks named sky, distance, middle, ground and foreground. Animate at least two planes independently. Use `actionCamera('pan'|'push'|'follow', {target,shake})` with a world-space target function for tracking. Weather supports none, rain, snow, fog, storm and sand.

The planner reserves tagged action beats first. A repeated ID or alias within 180 seconds keeps its audio over a landscape cutaway. Automatic action B-roll uses matching 4–8 second narration slots. Suggestions share the same cooldown.

## Outdoor action library

Use [silence: 5 visual=desert_axle] or BROLL.action with a catalog ID. See docs/ACTION_BACKLOG.md. Run node engine/tools/review_batch.mjs --library NN from the kit root with Python, Pillow, NumPy and SciPy for ten 720p previews and a labelled sheet in review/action-NN/. Keep previous review folders for cumulative perceptual hashing every fifth batch.
- 01 · desert_axle, caravan_whiteout, nile_ferry_break, colossus_sled, tomb_threshold, locust_canopy, obelisk_rise, reed_hunt, canal_shaduf, barque_procession
- 02 · phalanx_pivot, trireme_ram, trojan_gate_jam, stadium_torch, marathon_relay, reef_wreck, agora_ballots, delphi_fissure, harbor_amphora, olive_press
- 03 · testudo_roof, circus_turn, arena_net, pompeii_awning, rome_firebreak, galley_cadence, alpine_elephants, aqueduct_breach, velarium_snap, triumph_spill
- 04 · fjord_crosswind, shore_beaching, shield_corridor, funeral_drift, aurora_fjord, portage_rollers, ice_fishing_line, thing_spears, bog_iron, cod_racks
- 05 · counterweight_misfire, gate_ram, joust_splinters, longbow_stakes, ladder_push, quarantine_rope, thatch_bucket, desert_crusade, mill_runaway, drawbridge_cart
- 06 · yabusame_targets, nagashino_screen, keep_embers, fleet_typhoon, moon_rooftops, rice_dike, palanquin_bend, fire_hooks, cormorant_boats, kite_tangle
- 07 · atlantic_reefing, gunport_recoil, square_bonfire, dome_keystone, drydock_launch, mirror_signal, bell_cast, canal_lock, fountain_start, reef_sounding
- 08 · bastille_chains, pike_march, paving_barricade, flight_checkpoint, bread_stampede, versailles_mud, statue_topple, wig_gust, carriage_splash, semaphore_arms
- 09 · square_defense, limber_turn, cuirass_glint, winter_retreat, trafalgar_cut, pontoon_break, powder_rain, courier_swap, eagle_recovery, field_kitchen
- 10 · coach_luggage, train_robbery, cattle_split, high_noon, dust_devil, gold_rush, rope_bridge, water_tower, telegraph_repair, wagon_river
- 11 · night_express, factory_whistle, gaslight_round, liner_list, balloon_wedding, iron_bridge, sewer_flush, penny_farthing, ice_delivery, dock_crane
- 12 · trench_ladder_snap, gas_lowland, mark_trench_span, biplane_spiral, zeppelin_drop, rail_gun, pigeon_release, crater_stretcher, observation_tether, armistice_silence
- 13 · surf_obstacles, parachute_roof, rubble_corner, carrier_launch, torpedo_wake, sub_dive, convoy_ice, blackout_block, flak_crossfire, pontoon_rescue
- 14 · zeus_oak, titan_boulder, kraken_anchor, medusa_frieze, hydra_regrowth, thor_serpent, ra_sun_boat, anubis_balance, icarus_wax, world_tree_bridge
- 15 · fault_market, tsunami_drawback, tornado_roof, wildfire_crown, pyroclastic_front, empty_granary, hail_orchard, avalanche_pass, mudslide_terraces, sinkhole_well

---

## 13. Globe Intro Timing (Slow, Readable World-Map Intros)

Viewers need time to register the world map and destination. The engine's `MAP.buildGlobeCam()` and `plan_film.mjs` now default to a calm **8.0 s** globe intro instead of a fast 1.8 s spin:

| Phase | Default | Behavior |
|---|---:|---|
| Lead-in | 0.6 s | Whole Earth establishing view (`zoom: 0.95`) |
| Eased spin | 2.6 s | Calm quintic-blended rotation across the globe (no whip spin) |
| Slow zoom-in | 2.3 s | Smooth zoom into destination (`zoom: 2.25`) with pulsing city pin |
| Destination hold | 2.5 s | Steady hold with the small bottom-left cartoon location card visible |
| **Total** | **8.0 s** | Planner automatically merges opening beats so narration stays 100% synced |

**Override per project** in `project.json`:
```json
{
  "globe": { "duration": 9.0, "spin": 2.8, "zoom": 2.4, "hold": 3.0 }
}
```
Or on the CLI: `node kit.mjs plan <dir> --era rome --globe-dur 9 --globe-hold 3`.

---

## 14. Anti-Mass-Production & Human Value Rules (for Muse)

YouTube's **Inauthentic Content** policy (renamed from "repetitious content" in July 2025) demonetizes channels whose videos feel templated, generic, or interchangeable across episodes. Every video Muse produces must carry real educational/entertainment substance and visibly vary from the channel's recent uploads.

### Required per-episode files

1. **`sources.md`** — at least 2 verifiable historical sources, primary accounts, archives, or scholarly references used for this episode.
2. **`project.json`** — declares channel identity, angle, and structure:
   ```json
   {
     "channel": "Goofball History",
     "title": "Why Napoleon Lost a Battle to 3,000 Rabbits in 1807",
     "era": "france",
     "structure": "cold-open-blunder",
     "angle": "How Berthier bought tame farm rabbits instead of wild hares, turning a victory hunt into a stampede."
   }
   ```

### Script specificity rules (enforced by `kit.mjs lint-script`)

- **No AI cliché/filler**: avoid *"throughout history"*, *"little did they know"*, *"in this video we will"*, *"let's dive in"*, *"fast forward"*, *"it's important to note"*, *"since the dawn of time"*, *"delve into"*, etc.
- **Concrete specificity density**: include at least **3.5 verifiable specifics per 150 words** (error below 2.0) — named people, places, exact years/centuries, concrete numbers/measurements, and primary-source citations (*"according to"*, *"Pliny wrote"*, *"the 1348 ledger"*).
- **Hook in the first 15 seconds (~38 words)**: drop straight into a vivid historical moment or concrete fact; never open with greetings or meta-intros.
- **Vary sentence rhythm**: never repeat the same 2-word sentence opener >= 20% of the script or 3+ identical first words in a row.
- **Never recycle lines** verbatim from previous episodes on the same channel.

### Rotating script structures (5–6 per channel — never use the same one 3 times in a row)

- **Goofball History** (comedy absurd history): `cold-open-blunder`, `escalation-chain`, `two-fools-rivalry`, `bureaucracy-backfire`, `eyewitness-diary`, `fake-plan-vs-reality`.
- **Botched Battles** (military blunders): `order-gone-wrong`, `map-misread`, `logistics-collapse`, `friendly-fire-cascade`, `hubris-vs-terrain`, `hour-by-hour-unraveling`.
- **Dropped In Then** (2nd-person survival): `dawn-to-midnight`, `first-hour-shock`, `three-mistakes-you-make`, `payday-and-taxes`, `storm-or-crisis-test`, `rank-shift-contrast`.
- **Pantheon Loom** (world mythology): `origin-riddle`, `bargain-with-a-catch`, `hubris-and-punishment`, `rival-gods-wager`, `mortal-outsmarts-god`, `two-cultures-compared`.
- **Textbook Myths** (myths debunked & daily life): `myth-vs-artifact`, `who-invented-the-lie`, `follow-the-money`, `daily-routine-audit`, `archaeology-twist`, `primary-source-trial`.
- **Throne Oddities** (insane kings, royal hygiene, before X existed): `court-etiquette-trap`, `before-modern-fix`, `royal-doctor-prescription`, `palace-budget-audit`, `heir-survival-guide`, `one-bizarre-law`.

### Topic & packaging discipline

- **Never batch near-identical topics back-to-back** (e.g. do not make 5–10 *"Worst Jobs in X"* episodes in a row). Alternate eras, angles, title formulas, and thumbnail compositions.
- **Cross-video uniqueness**: pass `--channel "<Name>"` to `new`, `plan`, `lint-script`, `audit`, and `render`. Read `docs/channels/<slug>.md` before writing the script. Audit warns if the era is outside the channel profile or the structure is not allowed. After each full render, `kit.mjs` updates `channel_registry/<channel>.json` with sets, B-roll, action scenes, opening shots, music variant, colour grade, intro variant, and sentence hashes. The planner automatically prefers **least-recently-used** sets/B-roll and rotates variation knobs (globe approach arc, camera mix, colour grade, transition style, chapter card style, music variant).

### New CLI commands & render gate

```bash
# Plan with per-channel LRU rotation + seeded variation knobs + slow globe
node kit.mjs plan <dir> --era rome --channel "Textbook Myths"

# Lint script specificity & clichés
node kit.mjs lint-script <dir> --channel "Textbook Myths"

# Full PASS / WARN / FAIL anti-mass-production audit (script + uniqueness + sources + QC)
node kit.mjs audit <dir> --channel "Textbook Myths"

# Render automatically runs audit first and REFUSES on FAIL (override with --force for scratch tests)
node kit.mjs render <dir> --channel "Textbook Myths"

# Manually record an existing project into channel_registry/<channel>.json
node kit.mjs record <dir> --channel "Textbook Myths"
```

### Action scenes across a channel
The channel registry records action scenes from both narrative cutaways (`BROLL.action`) and silent beats (`BROLL.silenceBeat`) in `actionScenes` and `actionSequence`; aliases are stored under their main id. With `--channel`, automatic cutaways and suggested silent beats prefer the least recently used matching action that fits the era. An explicit `[silence: N visual=...]` keeps the scene you named. The 180-second cooldown within one video still applies first, and a repeated tagged action still becomes an environment cutaway that is not recorded as that action. When updating an existing copy of the kit, copy `engine/tools/channel_registry.mjs`, `script_lint.mjs`, `audit.mjs` and `action_schedule.mjs` together.

## 15. Character Motion (baseline auto motion + QC check)

**The problem this fixes.** The rig supports real character motion (`walkTo()`, arm keyframes, `ex()` expression timelines, `headTilt`, yawns), and the hand-built Egypt/Rome examples use it. The auto planner (`kit.mjs plan`), however, used to place every character in one fixed pose, and QC only measured camera motion, so a film where people stood like statues still passed.

**Motion follows the line.** The planner uses English action cues and word times, following the Rome example. Characters approach a queue before reacting, look down to read, or respond to danger. Listeners react after the action. If there is no specific action, keep the hands at rest. Only add manual pointing when the viewer can see the intended target. See `out/plan_motion.json` for the intent, pose and planned offset. The generated `MOTION.hero` and `MOTION.cast` helpers use the project's word clock when available. B-roll, globe and silence shots are unchanged.

For shots of at least 1.9 seconds, English cues can stage a coin pickup and handoff, opening a door, lifting and carrying a sack, hammering iron, or a staggered escape. Try “You pick up a coin and pay the merchant.” Check `marks` in seconds from the cut and optional `response` for a second clause such as “then celebrate”. B-roll can still take priority.

See [100 Muse moves](docs/MUSE_MOVES.md) for English and Vietnamese trigger phrases. On character beats lasting at least 1.9 seconds the earliest matching library cue wins. Separate independent actions into separate beats. Confirm `intent` and shot-local `marks.cue` in `out/plan_motion.json`. Rendering existing demo sources preserves their own direction.

For manual interaction, pass stage coordinates to `actor` as `lookAt:[x,y]`, `gripL:[x,y,weight]` and `gripR:[x,y,weight]`. Grip weight and `crouch` range from 0 to 1. For existing films, generate the new plan in a working copy and merge the desired beats. The planner rewrites the shot list. Sync `tools/direct_motion.mjs`, `tools/acting_plan.mjs`, `tools/move_catalog.mjs`, `tools/era_catalog.mjs` alongside the planner and update `web/acting.js`, `web/moves.js`, `web/rig.js`, and `web/action/` from the engine.

**Muse still directs the key beats.** The baseline only stops characters from standing like statues. For the moments that matter (a reaction, an entrance, a confrontation), replace the `MOTION.*` call with your own direction using the manual API, for example:
```javascript
// walk in, then point
const w = walkTo(HERO, -540, -140, a, { speed: 170, endView: 0.5 });
actor(HERO, w.x, 175, { walk: w.walk, view: w.view, expr: 'neutral' });

// gestures and expression changes timed to the line
actor(HERO, -170, 165, {
  view: 0.35,
  expr: ex([[a, 'neutral'], [a + 1.4, 'wow'], [a + 3.0, 'suspicious']]),
  armR: [[a, 'relax'], [a + 1.4, 'point'], [a + 3.0, 'shrug']],
  armL: [[a, 'relax'], [a + 2.2, 'open']],
  headTilt: U > a + 2.2 ? -0.06 : 0.02,
});
```
Manual direction always wins: `plan` only writes motion into the file it generates, and anything you edit afterwards stays as you wrote it.

**Deliberate still shots (opt out).**
- Whole project: `"motion": "none"` in `project.json`, or `node kit.mjs plan <dir> --motion none` (plans the old static poses).
- Per shot, in `project.json` (shot numbers are the render order, the same `S01, S02...` numbers QC prints):
  ```json
  { "scenes": [ { "shot": 4, "motion": "none" }, { "shot": 7, "static": true }, { "t": 23.2, "static": true }, { "shot": 5, "motion": "patrol" } ] }
  ```
  `"staticShots": [4, 7]` also works. A scene rule may also force a motion kind: `walkIn`, `approach`, `patrol`, `gesture`, `react`.
- In code: call `stillShot();` inside a shot to mark it as a deliberate still.
- `out/plan_motion.json` lists the motion chosen for each character shot.

**QC character-motion check.** `node kit.mjs qc <dir>` samples each shot about every 0.3 s and reads per-character telemetry (world position, walk cycle, arm poses, expression, head tilt, facing). Mouth flaps, blinking and the rig's built-in breathing sway do not count. A character shot of at least 2.0 s is STATIC when its characters only move their mouths. Projects whose own `web/rig.js` predates the telemetry get the same telemetry injected while QC serves the page.
- Each static character shot is listed as `[WARN] STATIC_CHARACTERS`.
- If more than 30% of evaluated character shots are static: `[WARN] CHARACTER_MOTION_LOW` (PASS_WITH_WARNINGS).
- If more than 60% are static (and at least 2 were evaluated): `[ERROR] CHARACTER_MOTION_STATIC`, QC verdict `FAIL`, exit code 1.
- Deliberate stills (above) are excluded. B-roll and shots without main characters are ignored.
- Configure with `"qc": { "characterMotion": { "warnShare": 0.3, "failShare": 0.6, "minShotSec": 2.0 } }` in `project.json`, or `node kit.mjs qc <dir> --motion-warn 0.3 --motion-fail 0.6`.
- The result is in `out/qc_report.json` under `characterMotion` and on the `Character motion:` line of `out/qc_report.txt`.
- `node kit.mjs audit <dir>` reads the QC report, so a character-motion FAIL makes the audit FAIL, and `node kit.mjs render <dir>` refuses unless `--force` is passed.

## 16. Date / Event Captions

The auto planner uses the dark cartoon time tag `hud(["1215", "MAGNA CARTA"], t0, t1)` from `engine/web/ui.js` for story scenes and B-roll: a dark plate with gold corner brackets and typed-on text.

- **Globe / world-map scenes only:** use the white rounded top-centre label of the Rome example, through the `title` option of `MAP.map` in `engine/web/maps.js`: a bold dark uppercase place name with a small time-ago subtitle, e.g. ENGLAND / about 960 years ago. The auto globe highlights the destination country or region in yellow and marks it with a place label. The destination comes from `project.json` (`"place": "Hastings"`, or `{"name": "Pompeii", "country": "Italy", "lon": 14.48, "lat": 40.75}`), otherwise from the script. `"date"` or `"year"` in `project.json` overrides the date used for the globe subtitle.

- **Detection.** `node kit.mjs plan <dir>` scans each shot's script line for years and eras (`In 80 AD`, `26 A.D.`, `1348`, `the 1340s`), centuries (`fourteenth-century`, `5th century BC`), day/night/year counts (`Day 3`), calendar dates (`June 6, 1944`), named events (`The Great Fire`, `Black Death`, `Battle of Hastings`, `World War II`, ...) and times of day (`at dusk`). `out/plan_captions.json` lists what was detected and what was emitted.
- **Placement.** A caption is a short noun-phrase label: the date with a known event name from the same line (for example 1215 / MAGNA CARTA), otherwise the date with a place name (1066 / ENGLAND), or the date alone. The planner never cuts a sentence into a fragment. It stays on screen about 2–4 s. Captions are at least 20 s AND 3 shots apart, so not every shot gets one. They may sit over B-roll. The position of in-scene captions is seeded between top-left (Rome default) and top-right, never bottom-left, so they do not clash with the location card.
- **Title-card text only.** Captions are screen-space title text. Do not add in-world signs, boards or labelled crates to sets.
- **Overrides.** `"captions": "none"` in `project.json`, or `node kit.mjs plan <dir> --captions none`, turns them off. An explicit list replaces the automatic choice:
  ```json
  { "captions": [ { "shot": 3, "text": "DAY 3 | GRAIN FOR THE CAMP" }, { "t": 33, "text": ["1348", "THE BLACK DEATH"] } ] }
  ```
  Shot numbers follow render order (the `S01, S02...` numbers QC prints). `text` is one line, two lines separated by `|`, or an array of two strings.
- **Manual captions.** Muse should supply good, specific captions in the captions list of project.json for the key moments, and add or adjust other captions by judgement, e.g. `hud(['DAY 3', '5:40 AM · CAMP'], a + 0.15, a + 3.5);` or with `{ x, y }` for the top-right.
- **QC.** If `script.txt` mentions dates or events but `src/10_film.js` has no caption call (`hud`, `lowerThird`, `stamp`, `kinetic`, `title`, or a globe `title:`), QC warns `CAPTIONS_MISSING`. It is a warning only, and it is skipped when `"captions": "none"`.


## Render options for Muse

Keep the channel, QC and audit steps above. Add one option to `node kit.mjs render <project> --channel "<Channel Name>"`.

- Use `--draft` to review timing and framing, preferably with `--start` and `--end`. The draft samples every other original frame and exports 720p at 30 fps with repeated frames. Audio stays at normal speed. It writes a separate draft MP4 and does not register a published episode.
- Use `--fast` for faster 1080p at 30 fps. This distributes frames across workers and uses intermediate JPEG quality 0.93 and x264 veryfast. Compression and output size can change. Standard rendering remains the default.
- All render modes enforce a two-worker maximum on machines with up to 8 GiB physical RAM, even with an explicit higher request. Use `--workers 1` under memory pressure. Keep `engine/tools/render_workers.mjs` with the CLI. Use `--resume` only for unchanged inputs, range and mode. Optimized frames are cached separately in `out/fast-frames` or `out/draft-frames`. Test timings include worker startup and encoding and exclude the contact sheet.
