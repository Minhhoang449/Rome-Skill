// Reproduce the original Rome audio: narration only, no music or added sound effects.
// Usage from a working project: node tools/mix_rome.mjs [project]
import fs from 'node:fs';
import path from 'node:path';
const P = path.resolve(process.argv[2] || '.');
const src = path.join(P, 'voice', 'narration.wav');
const dest = path.join(P, 'out', 'mix.wav');
if (!fs.existsSync(src)) { console.error('Missing voice file: ' + src); process.exit(1); }
fs.mkdirSync(path.dirname(dest), { recursive: true });
if (path.resolve(src) !== path.resolve(dest)) fs.copyFileSync(src, dest);
console.log('Rome voice-only audio: ' + dest);
