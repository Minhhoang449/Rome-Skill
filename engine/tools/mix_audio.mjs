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
import { fileURLToPath } from 'url';
import * as A from './audio.mjs';
import { sfxDirs, missingSfxMessage } from './sfx_lookup.mjs';
import { synth } from './sfx_synth.mjs';
import { MOODS, renderMusicBed } from './music_synth.mjs';

const P = path.resolve(process.argv[2] || '.');
const TOOLS = path.dirname(fileURLToPath(import.meta.url));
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

// Documentary silent beats written by prepare_voice.py / prepare_dialogue.py
const silPath = path.join(P, 'voice', 'silences.json');
const silences = fs.existsSync(silPath) ? (JSON.parse(fs.readFileSync(silPath, 'utf8').replace(/^\uFEFF/, '')).silences || []) : [];
const silenceCfg = cfg.silence || {};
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
    // Music drops during silent beats and swells back afterwards.
    const silGain = new Float32Array(N).fill(1);
    const dropDb = silenceCfg.musicDropDb ?? -14;
    const fin = silenceCfg.fadeIn ?? 0.35, fout = silenceCfg.swellBack ?? 0.9;
    for (const sb of silences) {
      const a = Math.max(0, sb.t - fin), b = sb.t, c = sb.end ?? (sb.t + sb.dur), d = c + fout;
      const low = lin(sb.musicDropDb ?? dropDb);
      for (let i = Math.max(0, Math.floor(a * SR)); i < Math.min(N, Math.ceil(d * SR)); i++) {
        const t = i / SR;
        let g = 1;
        if (t < b) { const k = (t - a) / Math.max(1e-3, b - a); g = 1 - (1 - low) * (0.5 - 0.5 * Math.cos(Math.PI * k)); }
        else if (t < c) g = low;
        else { const k = (t - c) / Math.max(1e-3, d - c); g = low + (1 - low) * (0.5 - 0.5 * Math.cos(Math.PI * k)); }
        silGain[i] = Math.min(silGain[i], g);
      }
    }
    for (let i = 0; i < N; i++) {
      const g = baseG * duckG[i] * silGain[i];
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

// Silent-beat SFX from assets/sfx (project copy first, then the kit next to these tools).
function findSfx(name) {
  const dirs = sfxDirs(P);
  for (const d of dirs) for (const ext of ['.wav', '.ogg', '.mp3', '.flac']) {
    const f = path.join(d, name + ext);
    if (fs.existsSync(f)) return f;
  }
  return null;
}
if (silences.length && silenceCfg.sfx !== false) {
  const clips = new Map();
  const mixBuf = decode(dest);
  const total = Math.floor(mixBuf.length / 2);
  const missing = [];
  let placed = 0;
  for (const sb of silences) {
    for (const cue of sb.sfx || []) {
      const file = cue.file ? path.resolve(P, cue.file) : findSfx(cue.name);
      if (!file || !fs.existsSync(file)) { missing.push(cue.name || cue.file); console.error(missingSfxMessage(P, cue)); continue; }
      if (!clips.has(file)) clips.set(file, decode(file));
      const c = clips.get(file);
      const st = Math.max(0, Math.round((sb.t + (cue.offset || 0)) * SR));
      const gdb = (cue.db ?? -9) + (silenceCfg.sfxDb ?? 0);
      const gg = lin(gdb);
      const cn = Math.floor(c.length / 2);
      for (let i = 0; i < cn && st + i < total; i++) {
        mixBuf[2 * (st + i)] += c[2 * i] * gg;
        mixBuf[2 * (st + i) + 1] += c[2 * i + 1] * gg;
      }
      placed++;
    }
  }
  // gentle peak safety, then write back (the mix was already loudness-normalized)
  let peak = 0;
  for (let i = 0; i < mixBuf.length; i++) peak = Math.max(peak, Math.abs(mixBuf[i]));
  const limit = lin(-1.0);
  const scale = peak > limit ? limit / peak : 1;
  const pcm = Buffer.alloc(total * 2 * 2);
  for (let i = 0; i < total * 2; i++) pcm.writeInt16LE(Math.round(Math.max(-1, Math.min(1, mixBuf[i] * scale)) * 32767), i * 2);
  const hdr = Buffer.alloc(44);
  hdr.write('RIFF', 0); hdr.writeUInt32LE(36 + pcm.length, 4); hdr.write('WAVE', 8); hdr.write('fmt ', 12);
  hdr.writeUInt32LE(16, 16); hdr.writeUInt16LE(1, 20); hdr.writeUInt16LE(2, 22); hdr.writeUInt32LE(SR, 24);
  hdr.writeUInt32LE(SR * 4, 28); hdr.writeUInt16LE(4, 32); hdr.writeUInt16LE(16, 34); hdr.write('data', 36); hdr.writeUInt32LE(pcm.length, 40);
  fs.writeFileSync(dest, Buffer.concat([hdr, pcm]));
  if (missing.length) process.exitCode = 1;
  console.log('Silent beats: ' + silences.length + ', SFX cues placed: ' + placed + (missing.length ? ', MISSING: ' + [...new Set(missing)].join(', ') : ''));
}
