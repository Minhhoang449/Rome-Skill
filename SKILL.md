---
name: alix2d-whatif-history
description: Make 16:9 2D/2.5D history "What If / Imagine you wake up in…" videos in the approved Alix style, on a CPU-only machine.
---

# Alix 2D history What If videos

Follow this guide in order. The engine, characters and camera come from **AlixAutomation/What-If-Skill** (https://github.com/AlixAutomation/What-If-Skill). This kit uses only its 2D canvas mode. Do not switch to 3D: the target machine is weak.

Before starting, watch `examples/egypt/whatif_egypt_alix_preview_720p.mp4` and read `examples/egypt/src/05_world.js` and `examples/egypt/src/10_film.js`. The 720p file is a preview of the approved full-HD Egypt render, which was too large to include in this repository. These are the approved reference. The second demo, `examples/rome/`, shows the original Alix Rome sample and four extra camera moves. The other demos (`examples/ww2/`, `examples/comedy/`, `examples/medieval/`) also ship as 720p previews. Reuse the engine and the structure, but write a new story and build new sets, costumes and props for every video.

See **The three demos** at the end of section 1 for all three examples.

## 0. Install once

Requirements: **Node.js 20 or newer**, **Google Chrome**, **FFmpeg** (ffmpeg and ffprobe on PATH), and **Python 3.9+** with faster-whisper and numpy.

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
py -3 -m pip install faster-whisper numpy
```
The kit uses `playwright-core`, which drives the installed Chrome. You do not need to download a separate Playwright browser. Chrome is found automatically in its usual Windows locations. If it is installed elsewhere:
```powershell
$env:CHROME = "C:\Program Files\Google\Chrome\Application\chrome.exe"
```

Linux/macOS: install the same tools, run `npm install --prefix engine`, and use `python3 -m pip install faster-whisper numpy`.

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

Default: **4 parallel chunk workers**, **1920x1080**, **30 fps**, **without swiftshader**.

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
Checks: heads cropped at top, characters cut at frame edges in close shots, speech bubbles overlapping faces/each other or off-screen, static shots (<5% camera motion, excluding animated globes), black/blank frames, audio/video duration mismatch, and audio clipping. Writes `out/qc_report.json`, `out/qc_report.txt`, and an annotated `out/qc_sheet.jpg`.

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
- **Generic (every era):** `BROLL.landscapePan`, `BROLL.skyPass` (supports `timelapse: true`), `BROLL.mapInsert` (reuses `maps.js` with animated arrows, no presenter), `BROLL.objectInsert` (`object`: `letter`, `postcard`, `scroll`, `papyrus`, `note`, `typed`, `telegram`, `parchment`, `watch`, `radio`, `helmet`, `compass`, `sword`, `crate`, `sign`), plus `BROLL.weatherOverlay` and `BROLL.locationCard`.
- **WW2 (neutral, no gore, no Nazi symbols, no national insignia):** `BROLL.ww2.trenchTrack`, `BROLL.ww2.planesFormation`, `BROLL.ww2.shipsAtSea`, `BROLL.ww2.artilleryHorizon`, `BROLL.ww2.ruinedStreet`, `BROLL.ww2.searchlightsSky`, `BROLL.ww2.insert`.
- **Rome:** `BROLL.rome.aqueductPan`, `BROLL.rome.forumColumns`, `BROLL.rome.galleysAtSea`, `BROLL.rome.romanRoad`.
- **Egypt:** `BROLL.egypt.pyramidsDawn`, `BROLL.egypt.nileBoats`, `BROLL.egypt.templePillars`, `BROLL.egypt.desertDunes`.
- **Medieval:** `BROLL.medieval.castleFog`, `BROLL.medieval.torchWall`, `BROLL.medieval.marketDistance`, `BROLL.medieval.rainyFields`.
- **Viking / Japan / Wild West:** `BROLL.viking.{longshipsFjord,snowyMountains,meadHallFire}`, `BROLL.japan.{toriiMist,pagodaBlossoms,bambooWind}`, `BROLL.wildwest.{canyonHorizon,dustyMainStreet,desertSunset}`.

### Example B-roll shots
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

### Readable text on document inserts
**Rule:** every insert or scene surface that shows writing must carry real, readable words that fit the script and the era. Never use grey lines, bars, or scribbles to imitate writing.

BROLL.objectInsert and every era insert — BROLL.ww2.insert, BROLL.rome.insert, BROLL.egypt.insert, BROLL.medieval.insert, BROLL.viking.insert, BROLL.japan.insert, BROLL.wildwest.insert — accept `text`.

- Document types: `letter`, `postcard`, `scroll`, `papyrus`, `note`, `typed`, `telegram`, `parchment`. Check the era defaults: Rome uses `scroll`, Egypt `papyrus`, medieval and Viking `parchment`, Japan `scroll`, and Wild West `note`. Override with `object`.
- `text` (alias `label`) can be a string, an array of lines, or an object: `{ date, title, salutation, body, closing, signature }`. `body` can be a string or an array; `lines` is an alias for `body`.
- Letters use bold Caveat handwriting. Typed notes and telegrams, or any document with `typed: true`, use Special Elite. Override with `font` (for example `'hand'`, `'type'`, `'book'`), `ink`, `angle` (radians, default `-0.035`), or `fontSize`.
- Text wraps automatically and rotates with the paper. Keep it to about 4–6 short lines so it stays readable on a phone at 720p.
- `writeOn: true` reveals the text line by line in sync with the shot. Use `writeOn: { delay: 0.1, duration: 1.5 }` (seconds from the start of the shot) to control timing. Without `writeOn`, the full text is visible immediately.
- With no text, the paper stays blank and the console warns; no fake writing is drawn.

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

BROLL.ww2.insert({ object: 'typed', text: { title: 'ORDERS', body: 'Report to the supply depot at dawn.' } });
BROLL.rome.insert({ text: ['Salve, Marce.', 'Meet me at the forum before noon.'] });
```

Other objects such as a radio show a custom `text` or `label` as a card above them. `BROLL.objectInsert({ object: 'crate', text: 'RATIONS' })` and `BROLL.objectInsert({ object: 'sign', text: 'SUPPLY DEPOT' })` draw the words directly on the object.

`node kit.mjs plan` fills generated document inserts with an excerpt from the narration. Review those inserts and rewrite the excerpt as a period-appropriate document before rendering.

### In-scene signs, shops, boards and crates
Every era's land B-roll and character sets include short default signs or labels in real words. Seas and skies stay clear unless you add a sign. Change the words with `text` or `label`, or use `sign` to change both the words and the position.

```js
WW2.armyCamp({ text: 'MESS HALL', crate: 'RATIONS' });
WW2.armyCamp({ sign: 'SUPPLY DEPOT', tentSigns: { '-1': 'AMMUNITION', '1': 'FIRST AID' } });
WW2.beachLanding({ text: 'DANGER MINES' });
BROLL.ww2.trenchTrack({ label: 'DUGOUT →', crate: { x: 650, y: 250, text: 'BLANKETS' } });
BROLL.ww2.ruinedStreet({
  shopSigns: ['CAFÉ', 'BOULANGERIE', 'ÉPICERIE', 'PHARMACIE', 'HÔTEL', 'LIBRAIRIE'],
  sign: { text: 'RUE DU MARCHÉ', x: 300, y: 450, height: 150 },
});
BROLL.rome.romanRoad({ text: 'VIA APPIA' });
SET.rome({ shopSign: 'PISTRINVM', roadSign: 'AD FORVM' });
```

- `sign: false` hides the main sign; `signs: false` hides all added signs and crates in that scene; `crate: false` hides the crate.
- Additional shop and stall labels: `shopSigns` (modern `SET.street`, `WW2.bombedVillage`, `BROLL.ww2.ruinedStreet`, Wild West), `stallSigns` (medieval market).
- Place your own: `BROLL.sceneSign(x, y, 'TEXT', { style, w, h, height })` stands a sign with its foot at `(x, y)`; `BROLL.sceneCrate(x, y, 'TEXT')` draws a labelled crate; `BROLL.drawPlaque(x, y, 'TEXT', { style })` draws a plaque immediately and must be called inside `back()` or `put()`. Styles: `wood`, `stone`, `metal`, `danger`, `paper`, `dark`.
- The same three helpers are exported from `sets.js` and `ww2_world.js` as `sceneSign`, `sceneCrate`, and `drawPlaque`, and from each historical era library as `signboard`, `crate`, and `plaque`.
- Modern props: `SET.street({ text: 'MAIN STREET' })`; `S.sign(x, y, '7', { text: '...' })`; `S.poster(x, y, w, h, color, kind, { text: 'READ BOOKS' })`; `S.boxes(x, y, 2, { text: 'FILES' })`; `S.building(x, w, h, color, { shop: 'BAKERY' })`.
- WW2 props: `WW2.rationTin(x, y, s, { text: 'BEANS' })` and `WW2.letter(x, y, s, angle, { text: 'To Tom' })`. Wild West: `WILDWEST.wantedPoster(x, y, s, { text: 'WANTED', reward: '$50 REWARD' })`.
- Keep signs short, neutral, and appropriate to the era: French in a French street, Latin in Rome, and no national insignia or hate symbols. Check a preview frame to make sure a sign is not hidden behind a character or cut off by the camera.

In a ruined street or medieval market with a `location` card, the default standing sign is omitted so it does not collide with the card; the shop and stall signs remain.

### Cartoon location cards and map titles
`BROLL.locationCard(place, date, options)` draws a large, slightly wobbly warm-paper tag with a thick dark outline and bold Caveat lettering. It slides in with a short bounce and stays inside a safe margin.

```js
BROLL.locationCard('English Channel', 'June 6, 1944');
BROLL.ww2.shipsAtSea({ tod: 'dawn', location: 'English Channel', sub: '05:30 — June 6, 1944' });
BROLL.locationCard('Thebes', '1250 BC', { pos: 'tl', style: 'wood' });

BROLL.mapInsert({
  style: 'war', from: 'London', to: 'Normandy',
  title: 'Operation Overlord', sub: 'Normandy Coast — June 6, 1944',
});
```

- Options: `pos` (`bl` default, `tl`, `tr`, `top`, `center`), `style` (`paper` default or `wood`), `size`, `animate: false`, `t0`.
- `BROLL.mapInsert` uses the same tag for `title` and `sub`. Change it with `titlePos`, `titleSize`, or `titleStyle`. Medium-case or title-case words usually read better in Caveat than long all-capital phrases.
- Map arrows draw across almost the whole shot. Give map inserts about 2.5–3 seconds or more. Customize arrows with `arrowDur`, `arrowEnd` (default `0.92`), and `arrowW`; enlarge individual city labels with `cities: [{ at: 'London', name: 'LONDON', size: 58, dx: 26, dy: -8 }]`.

