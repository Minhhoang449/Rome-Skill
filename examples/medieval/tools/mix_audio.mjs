// Generic mixer: voice + multi-mood procedural or custom music bed (with auto-ducking) + SFX, normalized to -14 LUFS.
// Usage (from project folder): node tools/mix_audio.mjs [projectDir]
// Optional sound.json in the project:
//   {
//     "music": "epic",                         // mood name: epic|tense|sad|comedic|mysterious|triumphant|ambient
//                                              // OR object: { "mood": "epic", "sections": [{ "t": 0, "mood": "epic" }, { "word": 20, "mood": "tense" }] }
//                                              // OR file path: "music/my_track.mp3" (drop in your own WAV/MP3/OGG)
//                                              // OR false to disable music
//     "musicDb": -16,                          // base music volume (default -16 dB)
//     "duckDb": -9,                            // extra attenuation while voice is speaking (default -9 dB; set 0 to disable)
//     "sfx": [ { "word": 4, "name": "thud", "db": -11 }, { "t": 2.0, "file": "voice/door.wav", "db": -14 } ]
//   }
import fs from 'fs'; import path from 'path'; import { spawnSync } from 'child_process';
import * as A from './audio.mjs';
import { synth } from './sfx_synth.mjs';
import { MOODS, renderMusicBed } from './music_synth.mjs';

const P = path.resolve(process.argv[2] || '.');
const FF = process.env.FFMPEG || 'ffmpeg';
const cfgPath = path.join(P, 'sound.json');
const cfg = fs.existsSync(cfgPath) ? JSON.parse(fs.readFileSync(cfgPath, 'utf8').replace(/^\uFEFF/, '')) : {};
const wordsPath = path.join(P, 'voice', 'words.json');
const words = fs.existsSync(wordsPath) ? JSON.parse(fs.readFileSync(wordsPath, 'utf8').replace(/^\uFEFF/, '')) : [];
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

// Compute smooth voice activity envelope for auto-ducking (~40ms attack, ~320ms release)
function buildDuckGain(voiceBuf, nSamples, duckDb) {
  const gain = new Float32Array(nSamples);
  if (!duckDb || duckDb >= 0) { gain.fill(1); return gain; }
  const minGain = lin(duckDb);
  const atk = Math.exp(-1 / (0.04 * SR));
  const rel = Math.exp(-1 / (0.32 * SR));
  let env = 0, curG = 1;
  const gAtk = Math.exp(-1 / (0.06 * SR));
  const gRel = Math.exp(-1 / (0.35 * SR));
  for (let i = 0; i < nSamples; i++) {
    const amp = 0.5 * (Math.abs(voiceBuf[2 * i]) + Math.abs(voiceBuf[2 * i + 1]));
    env = amp > env ? atk * env + (1 - atk) * amp : rel * env + (1 - rel) * amp;
    const speech = Math.max(0, Math.min(1, (env - 0.012) / 0.035));
    const target = 1 - speech * (1 - minGain);
    curG = target < curG ? gAtk * curG + (1 - gAtk) * target : gRel * curG + (1 - gRel) * target;
    gain[i] = curG;
  }
  return gain;
}

if (cfg.music !== false) {
  const baseG = lin(cfg.musicDb ?? -16);
  const duckG = buildDuckGain(voice, N, cfg.duckDb ?? -9);
  let bed = null;

  if (typeof cfg.music === 'string' && cfg.music && !MOODS.includes(cfg.music)) {
    // Custom user music file (WAV / MP3 / OGG / FLAC), looped cleanly with fade
    const m = decode(path.resolve(P, cfg.music));
    const mn = Math.floor(m.length / 2);
    if (mn > 0) {
      bed = new Float32Array(N * 2);
      for (let i = 0; i < N; i++) {
        const fade = Math.min(1, i / SR, (N - i) / SR);
        bed[2 * i] = m[2 * (i % mn)] * fade;
        bed[2 * i + 1] = m[2 * (i % mn) + 1] * fade;
      }
    }
  } else {
    // Synthesized mood bed (single mood string, object with sections, or default 'ambient')
    let sections = [{ t: 0, mood: 'ambient' }];
    if (typeof cfg.music === 'string' && MOODS.includes(cfg.music)) {
      sections = [{ t: 0, mood: cfg.music }];
    } else if (cfg.music && typeof cfg.music === 'object') {
      const defMood = cfg.music.mood || 'ambient';
      if (Array.isArray(cfg.music.sections) && cfg.music.sections.length) {
        sections = cfg.music.sections.map(s => {
          let t = Number(s.t);
          if (s.word !== undefined && words[s.word]) t = words[s.word].s + (s.offset || 0);
          return { t: Number.isFinite(t) ? t : 0, mood: s.mood || defMood };
        });
      } else {
        sections = [{ t: 0, mood: defMood }];
      }
    }
    bed = renderMusicBed(N, sections);
  }

  if (bed) {
    for (let i = 0; i < N; i++) {
      const g = baseG * duckG[i];
      out[2 * i] += bed[2 * i] * g;
      out[2 * i + 1] += bed[2 * i + 1] * g;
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
      const d = decode(path.resolve(P, cue.file)), n = Math.floor(d.length / 2);
      clip = A.make(n); for (let i = 0; i < n; i++) { clip.L[i] = d[2 * i]; clip.R[i] = d[2 * i + 1]; }
    } else clip = synth(cue.name);
    cache.set(key, clip);
  }
  const c = cache.get(key); if (!c) continue;
  const st = Math.max(0, Math.round(t * SR)), g = lin(cue.db ?? -12);
  for (let i = 0; i < c.L.length && st + i < N; i++) { out[2 * (st + i)] += c.L[i] * g; out[2 * (st + i) + 1] += c.R[i] * g; }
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
