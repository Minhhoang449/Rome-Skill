// Generic mixer: voice + quiet procedural music + synthesized/local SFX, normalized to -14 LUFS.
// Usage (from project folder): node tools/mix_audio.mjs
// Optional sound.json in the project:
// { "music": "voice/free-music.wav", "musicDb": -20,
//   "sfx": [ { "word": 4, "name": "thud", "db": -11 }, { "t": 2.0, "file": "voice/door.wav", "db": -14 } ] }
// Without "music", a procedural pad is generated. Set "music": false to disable music.
import fs from 'fs'; import path from 'path'; import { spawnSync } from 'child_process';
import * as A from './audio.mjs';
import { synth } from './sfx_synth.mjs';

const P = path.resolve(process.argv[2] || '.');
const FF = process.env.FFMPEG || 'ffmpeg';
const cfgPath = path.join(P, 'sound.json');
const cfg = fs.existsSync(cfgPath) ? JSON.parse(fs.readFileSync(cfgPath, 'utf8').replace(/^\uFEFF/, '')) : {};
const words = JSON.parse(fs.readFileSync(path.join(P, 'voice', 'words.json'), 'utf8').replace(/^\uFEFF/, ''));
const SR = A.SR;

function decode(file) {
  const r = spawnSync(FF, ['-v','error','-i',file,'-vn','-ar',String(SR),'-ac','2','-f','f32le','-'], { maxBuffer: 1 << 30, windowsHide: true });
  if (r.error || r.status !== 0) throw new Error('ffmpeg could not decode ' + file + ': ' + (r.error?.message || r.stderr));
  const b = r.stdout;
  return new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
}
const voice = decode(path.join(P, 'voice', 'narration.wav'));
const N = Math.floor(voice.length / 2), DUR = N / SR;
const lin = db => Math.pow(10, db / 20);
const out = Float32Array.from(voice);

if (cfg.music !== false) {
  if (typeof cfg.music === 'string' && cfg.music) {
    const m = decode(path.resolve(P, cfg.music));
    const mn = Math.floor(m.length / 2);
    const g = lin(cfg.musicDb ?? -20);
    if (mn > 0) for (let i = 0; i < N; i++) {
      const fade = Math.min(1, i / SR, (N - i) / SR);
      out[2*i] += m[2*(i%mn)] * g * fade; out[2*i+1] += m[2*(i%mn)+1] * g * fade;
    }
  } else {
    const chords = [[146.83,220],[130.81,196],[110,164.81],[146.83,233.08]];
    const g = lin((cfg.musicDb ?? -17));
    const seg = 8;
    for (let i = 0; i < N; i++) {
      const t = i / SR, k = Math.floor(t / seg), local = t - k * seg;
      const [f1, f2] = chords[k % chords.length];
      // Crossfade between neighboring chord segments.
      const prev = chords[(k + chords.length - 1) % chords.length];
      const x = k === 0 ? 1 : Math.min(1, local / 1.2);
      const tone = ([a,b]) => Math.sin(2*Math.PI*a*t)*0.48 + Math.sin(2*Math.PI*b*t)*0.34 + Math.sin(2*Math.PI*a*2*t)*0.14;
      const env = Math.min(1, t, (DUR - t));
      const v = (tone([f1,f2]) * x + (x < 1 ? tone(prev) * (1-x) : 0)) * 0.11 * g * env;
      out[2*i] += v; out[2*i+1] += v * 0.95;
    }
  }
}

const cache = new Map();
for (const cue of cfg.sfx || []) {
  let t = cue.t;
  if (cue.word !== undefined) {
    if (!words[cue.word]) throw new Error('sound.json refers to missing word index ' + cue.word);
    t = words[cue.word].s + (cue.offset || 0);
  }
  if (!Number.isFinite(t)) throw new Error('SFX cue needs t or word: ' + JSON.stringify(cue));
  const key = cue.file ? 'file:' + cue.file : 'name:' + cue.name;
  if (!cache.has(key)) {
    let clip;
    if (cue.file) {
      const d = decode(path.resolve(P, cue.file)), n = Math.floor(d.length/2);
      clip = A.make(n); for (let i=0;i<n;i++){clip.L[i]=d[2*i];clip.R[i]=d[2*i+1];}
    } else clip = synth(cue.name);
    cache.set(key, clip);
  }
  const c = cache.get(key); if (!c) continue;
  const st = Math.max(0, Math.round(t * SR)), g = lin(cue.db ?? -12);
  for (let i=0; i<c.L.length && st+i<N; i++) { out[2*(st+i)] += c.L[i]*g; out[2*(st+i)+1] += c.R[i]*g; }
}

fs.mkdirSync(path.join(P, 'out'), { recursive: true });
const raw = path.join(P, 'out', 'mix_raw.f32'), dest = path.join(P, 'out', 'mix.wav');
fs.writeFileSync(raw, Buffer.from(out.buffer, out.byteOffset, out.byteLength));
try {
  const input = ['-hide_banner','-nostats','-f','f32le','-ar',String(SR),'-ac','2','-i',raw];
  const first = spawnSync(FF, [...input,'-af','loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json','-f','null','-'], { encoding:'utf8', windowsHide:true, maxBuffer:1<<26 });
  if (first.error || first.status !== 0) throw new Error('loudness measurement failed: ' + (first.error?.message || first.stderr));
  const m = first.stderr.match(/\{[^{}]*"input_i"[\s\S]*?\}/);
  let filter = 'loudnorm=I=-14:TP=-1.5:LRA=11';
  if (m) {
    const j = JSON.parse(m[0]);
    if (Number.isFinite(+j.input_i) && Number.isFinite(+j.input_tp))
      filter += ':measured_I=' + j.input_i + ':measured_TP=' + j.input_tp + ':measured_LRA=' + j.input_lra + ':measured_thresh=' + j.input_thresh + ':offset=' + j.target_offset + ':linear=true';
  }
  const second = spawnSync(FF, [...input,'-y','-af',filter,'-ar',String(SR),'-ac','2','-c:a','pcm_s16le',dest], { encoding:'utf8', windowsHide:true, maxBuffer:1<<26 });
  if (second.error || second.status !== 0) throw new Error('loudness normalization failed: ' + (second.error?.message || second.stderr));
} finally { fs.rmSync(raw, { force:true }); }
console.log('Mixed and normalized: ' + dest + ' (' + DUR.toFixed(2) + ' s)');
