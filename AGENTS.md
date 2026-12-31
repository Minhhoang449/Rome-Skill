# AGENTS.md: Alix2D What If kit

Read `SKILL.md` (and `README_VI.md`) before any change; they are the source of truth.

Before writing any script, read `docs/channels/<slug>.md` for the target channel. Always pass `--channel "<Channel Name>"`. Profiles live in `docs/channels/` and `engine/channels.json`. Do not put a narration voice in a channel profile.

## Where things live

- Sets: `engine/web/sets.js`, `engine/web/era_worlds.js`, `engine/web/ww2_world.js`
- Vehicles and their built-in labels: `engine/web/vehicles.js`
- B-roll shots (no character): `engine/web/broll.js`
- Silent-beat scenes: `engine/web/silence.js`
- Characters/rig: `engine/web/rig.js`
- Camera presets: `engine/web/camera_presets.js`
- Planner / QC / audio: `engine/tools/plan_film.mjs`, `engine/tools/qc.mjs`, `engine/tools/mix_audio.mjs`
- Planner catalog: `engine/tools/era_catalog.mjs`
- SFX: `assets/sfx/recipes/` (72 recipes). New sound: `node kit.mjs sfx new <name> --from <similar>`, edit the recipe, then `node kit.mjs sfx build <name>`. Synthesized only; listed in `assets/sfx/LICENSES.md`.
- Examples: `examples/egypt/`, `examples/rome/`, `examples/ww2/`, `examples/comedy/`, `examples/medieval/`, `examples/silence/`

When adding a scene, copy the style and structure of an existing one in the same file.

## Hard rules

- Style is 2.5D: flat 2D cartoon art (thick dark outlines, round-head characters) arranged in 4–5 parallax layers (sky 0.2, horizon 0.45, midground 0.88, ground 1.0, blurred foreground 1.25) so camera tracks and dollies show depth — see SKILL.md "Sets and parallax". Every new set must use these layers. No true 3D, no heavy shaders, no large particle counts (the user's PC is weak). Never enable swiftshader.
- No overlay text signs, boards or labelled crates. Labels drawn into set art (for example the `MESS` tent) are OK. Real readable text only on featured documents (letters, scrolls).
- Location card: small, bottom-left, cartoon style (hand-drawn frame, Caveat). Don't restyle it.
- Comedy bubbles: small cloud style with padding, or none. Never force a fixed number of dialogue lines.
- Keep B-roll at about 35–50% of shots, with no more than 3 character shots in a row.
- Globe intro must not spin fast.
- Silent beats: `[silence: N sfx=...]`; stylized SFX are fine.
- Don't change existing scenes, camera presets, audio or the location card unless asked.
- Register new shots so the planner can use them: add a keyword rule in `engine/tools/plan_film.mjs` (`BROLL_RULES`) and, for a new set, in `engine/tools/era_catalog.mjs`, with a short description.

## Before you commit

1. Create a project and use the new scene:
   - Demo copy: `node kit.mjs new <dir> --egypt`, `--rome`, `--ww2`, or `--comedy`
   - Era starter: `node kit.mjs new <dir> --era <medieval|viking|japan|wildwest|rome|egypt|ww2>`
2. Mix audio if the project has narration (`node <dir>/tools/mix_audio.mjs <dir>`), then `node kit.mjs qc <dir>`. Require `errors=0` in `out/qc_report.txt`. `node kit.mjs qc` exits 1 on `FAIL` and 0 on `PASS` or `PASS_WITH_WARNINGS`.
3. Render only a short range. `--start` and `--end` are frame numbers at 30 fps (`--start 0 --end 89` is 3 seconds): `node kit.mjs render <dir> --start <startFrame> --end <endFrame>`. If there is no mix yet, pass `--silent`.
4. Show 2–3 stills of the new work to the user before committing.
5. Briefly document the change in `SKILL.md` and `README_VI.md`.
6. Clear commit message. Never commit render outputs, frames or temp projects. `.gitignore` already covers `node_modules/`, `frames/`, `frames-preview-range/`, `renders/`, `out/`, `*.log` and `.cache/`.

## Anti-Mass-Production & Globe Intro Guard (Muse)

- **Globe intro timing**: default is **8.0 s** (0.6 s lead-in + 2.6 s calm eased spin + 2.3 s slow zoom-in + 2.5 s destination hold with bottom-left cartoon location card). Configure in `project.json` (`"globe": { "duration": 8.0, "hold": 2.5 }`) or `--globe-dur` / `--globe-hold`.
- **Required per-episode files**: `sources.md` (>= 2 verifiable historical sources/primary accounts) and `project.json` (`channel`, `title`, `angle`, `structure`).
- **Always pass `--channel "<Channel Name>"`** when running `new`, `plan`, `lint-script`, `audit`, and `render`. The channel profile sets the default era and allowed structures. Audit warns if the era is outside that channel's scope or the structure is not allowed. The planner also rotates least-recently-used sets/B-roll/music/grades and logs to `channel_registry/<channel>.json`.
- Read `docs/channels/<slug>.md` before writing the script. Keep the channel's scope: do not borrow another channel's niche.
- **Run `node kit.mjs audit <dir>` before rendering**: `kit.mjs render` refuses if the audit status is `FAIL` (override only for scratch tests with `--force`).
- **Action scenes and channel history**: preserve the 180-second cooldown. Channel LRU applies to automatic action cutaways and silence suggestions; respect explicit silence visuals.

## Character motion (Muse)

- `kit.mjs plan` adds seeded baseline character motion (walk-ins, approaches, patrols, gestures, expression changes, head motion) to every character shot. Muse must still direct the key motion beats per scene with the manual API (`walkTo`, arm keyframes `[[t,'pose']]`, `ex([[t,'expr']])`, `headTilt`).
- Deliberate stills: `"motion": "none"` in `project.json` or `plan --motion none`; per shot `"scenes": [{"shot": N, "motion": "none"}]`, `{"shot": N, "static": true}`, `"staticShots": [N]`, or `stillShot();` in the shot. Shot numbers follow render order.
- QC flags character shots of at least 2.0 s where characters only move their mouths: WARN above 30% static character shots, FAIL above 60%. `audit` fails and `render` refuses unless `--force`.

## Date / event captions (Muse)

- `kit.mjs plan` adds baseline cartoon date/event captions in the dark in-scene `hud()` style (years, centuries, `Day 3`, calendar dates, named events), at least 20 s and 3 shots apart, top-left or top-right, never over the bottom-left location card. Automatic captions use a known event name, a place plus date, or the date alone. Muse should supply good, specific captions in project.json for key moments and can add or adjust others with `hud([...], t0, t1)`. Only globe/world-map scenes use the white top-centre Rome globe title with a time-ago subtitle; the auto globe highlights the destination country or region and labels the place (project.json `place` overrides the script).
- Overrides: `"captions": "none"` in `project.json` or `plan --captions none`; explicit list `"captions": [{"shot": N | "t": seconds, "text": "MAIN | SUB"}]`. QC warns `CAPTIONS_MISSING` when the script has dates/events but the film has no captions. Captions are title text only; never add in-world signs or boards.
