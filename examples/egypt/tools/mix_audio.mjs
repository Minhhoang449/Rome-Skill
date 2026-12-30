// Procedural warm history underscore + SFX + Piper voice mixer (-14 LUFS)
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import * as A from './audio.mjs';
import { synth } from './sfx_synth.mjs';

const [voiceWav, wordsJson, outWav] = process.argv.slice(2);
const W = JSON.parse(fs.readFileSync(wordsJson, 'utf8'));

const pcmPath = outWav.replace(/\.wav$/, '_v48.f32');
spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', voiceWav, '-ar', String(A.SR), '-ac', '2', '-f', 'f32le', pcmPath], { stdio: 'inherit' });
const rawBuf = fs.readFileSync(pcmPath);
const f32 = new Float32Array(rawBuf.buffer, rawBuf.byteOffset, rawBuf.byteLength / 4);
const N = Math.floor(f32.length / 2);
const DUR = N / A.SR;
const voice = A.make(N);
for (let i = 0; i < N; i++) { voice.L[i] = f32[i * 2]; voice.R[i] = f32[i * 2 + 1]; }

// Warm desert/ancient string-pad underscore (D-phrygian / modal feel)
const music = A.make(N);
const segs = [
  [0, 14.5, 146.8, 220.0],   // D3 + A3
  [14.5, 21.0, 130.8, 196.0],// C3 + G3
  [21.0, 34.4, 146.8, 233.1],// D3 + Bb3 mystery
  [34.4, 47.9, 146.8, 220.0],// D3 + A3 discovery
  [47.9, DUR, 164.8, 246.9]  // E3 + B3 warm sunset payoff
];
for (const [t0, t1, f1, f2] of segs) {
  const s0 = Math.floor(t0 * A.SR), s1 = Math.min(N, Math.floor(t1 * A.SR));
  for (let i = s0; i < s1; i++) {
    const t = i / A.SR;
    const env = Math.min(1, (t - t0) / 1.0) * Math.min(1, (t1 - t) / 1.0);
    const pad = (Math.sin(2 * Math.PI * f1 * t) * 0.48 + Math.sin(2 * Math.PI * f2 * t) * 0.34 + Math.sin(2 * Math.PI * f1 * 2 * t) * 0.14) * 0.11 * env;
    const sway = 0.82 + 0.18 * Math.sin(2 * Math.PI * 0.9 * t);
    music.L[i] += pad * sway;
    music.R[i] += pad * sway * 0.95;
  }
}

// Cue-locked SFX on transitions & key beats
const sfx = A.make(N);
function place(name, tSec, db = -11) {
  const clip = synth(name);
  if (!clip) return;
  const g = Math.pow(10, db / 20);
  const st = Math.max(0, Math.floor(tSec * A.SR));
  for (let i = 0; i < clip.L.length && st + i < N; i++) {
    sfx.L[st + i] += clip.L[i] * g;
    sfx.R[st + i] += clip.R[i] * g;
  }
}
const T = i => (W[i] ? W[i].s : 0);
place('impact_big', 0.14, -9);          // Shot 1 tension pull
place('whoosh_air_short', T(5), -13);   // Shot 2 globe intro
place('ding_land', T(10), -13);         // Egypt highlight
place('whip', T(39), -12);              // Shot 6 overseer whip
place('whoosh_air_short', T(42), -14);  // Shot 7 village leak
place('thud', T(61), -11);              // Shot 11 "Wait."
place('whip', T(68), -11);              // Shot 12 whip to Giza ramp
place('whoosh_in', T(95), -12);         // Shot 17 push along ramp
place('pop0', T(106), -13);             // Shot 18 "trick"
place('whoosh_air_short', T(119), -13); // Shot 21 water pour
place('whip', T(140), -11);             // Shot 24 stone glides
place('boom', T(146), -10);             // Shot 24 massive stone
place('whoosh_air_short', T(150), -14); // Shot 25 sunset feast
place('ding_land', T(165), -12);        // Shot 26 beef dinner

const mixF32 = new Float32Array(N * 2);
const mGain = Math.pow(10, -17 / 20);
for (let i = 0; i < N; i++) {
  mixF32[i * 2] = voice.L[i] + music.L[i] * mGain + sfx.L[i];
  mixF32[i * 2 + 1] = voice.R[i] + music.R[i] * mGain + sfx.R[i];
}
const rawPath = outWav.replace(/\.wav$/, '_raw.f32');
fs.writeFileSync(rawPath, Buffer.from(mixF32.buffer));

spawnSync('ffmpeg', [
  '-v', 'error', '-y', '-f', 'f32le', '-ar', String(A.SR), '-ac', '2', '-i', rawPath,
  '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11',
  '-ar', '48000', '-ac', '2', '-c:a', 'pcm_s16le', outWav
], { stdio: 'inherit' });
console.log('Mixed audio:', outWav, 'dur:', DUR.toFixed(2), 's');
