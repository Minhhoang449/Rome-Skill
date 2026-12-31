// Focused checks for planner rhythm, QC imports, and named SFX file lookup.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ctx = new Proxy({}, { get: (t, k) => (k === 'canvas' ? {} : (typeof k === 'string' ? () => ctx : undefined)), set: () => true });
globalThis.document = { getElementById: () => ({ getContext: () => ctx, width: 1920, height: 1080 }), createElement: () => ({ getContext: () => ctx, width: 1920, height: 1080 }) };
globalThis.window = globalThis;

const { createRhythm } = await import('../web/camera_presets.js');
const a = createRhythm({ seed: 7 });
const b = createRhythm({ seed: 7 });
const namesA = [], namesB = [];
for (const beat of ['establish', 'travel', 'detail', 'establish', 'travel', 'detail', 'establish', 'travel']) {
  const pa = a.next(beat, 0, 165);
  const pb = b.next(beat, 0, 165);
  assert.equal(typeof pa, 'object');
  assert.equal(pa.name, pb.name);
  namesA.push(pa.name);
  namesB.push(pb.name);
}
assert.ok(new Set(namesA).size >= 2, 'seeded rhythm should vary presets: ' + namesA.join(','));
assert.ok(namesA.filter(n => n === 'punchInCloseup').length < namesA.length, 'rhythm should not be only punchInCloseup');

const qc = fs.readFileSync(new URL('./qc.mjs', import.meta.url), 'utf8');
assert.match(qc, /import \{ lintScript \} from '\.\/script_lint\.mjs'/);
assert.match(qc, /import \{ checkUniqueness \} from '\.\/channel_registry\.mjs'/);
assert.match(qc, /process\.exitCode = 1/);

const mix = fs.readFileSync(new URL('./mix_audio.mjs', import.meta.url), 'utf8');
assert.match(mix, /findSfx\(cue\.name\)/);
assert.match(mix, /falling back to synth/);

const here = path.dirname(fileURLToPath(import.meta.url));
assert.ok(fs.existsSync(path.resolve(here, '..', '..', 'assets', 'sfx', 'war_horn.wav')));
console.log('test_bugfixes: ok', namesA.join(','));
