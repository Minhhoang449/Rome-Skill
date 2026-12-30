# Rome-Skill

Alix 2D What If kit: patched 2D engine, Egypt example, and step-by-step guide.

- [SKILL.md](SKILL.md) — full production guide
- [README_VI.md](README_VI.md) — hướng dẫn tiếng Việt
- [CREDITS.md](CREDITS.md) — credits and licenses

## Demos

The example videos in this repository are 720p previews. Full-HD renders were too large to include.

- `examples/egypt/` — approved Ancient Egypt demo (`whatif_egypt_alix_preview_720p.mp4`)
- `examples/rome/` — Ancient Rome demo (`whatif_rome_alix_preview_720p.mp4`)
- `examples/ww2/` — WW2 D-Day morning demo (`whatif_ww2_alix_preview_720p.mp4`)
- `examples/comedy/` — comedy dialogue demo (`whatif_comedy_alix_preview_720p.mp4`)
- `examples/medieval/` — medieval era demo (`whatif_medieval_alix_preview_720p.mp4`)

## Commands

```bash
node kit.mjs new "Egypt Test" --egypt
node kit.mjs new "Rome Test" --rome
node kit.mjs new "WW2 Test" --ww2
node kit.mjs new "Comedy Test" --comedy
node kit.mjs new "Medieval Test" --era medieval
node kit.mjs new "Viking Test" --era viking
node kit.mjs new "Japan Test" --era japan
node kit.mjs new "Wild West Test" --era wildwest
node kit.mjs plan <project> [--era <medieval|viking|japan|wildwest>]
node kit.mjs qc <project>
```
