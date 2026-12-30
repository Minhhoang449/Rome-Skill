// Procedural multi-mood stereo music bed synthesizer (48 kHz, zero license issues).
// Moods: epic, tense, sad, comedic, mysterious, triumphant, ambient
// Used by tools/mix_audio.mjs with per-section mood cues and automatic voice ducking.
import { SR } from './audio.mjs';

export const MOODS = ['epic', 'tense', 'sad', 'comedic', 'mysterious', 'triumphant', 'ambient'];

const midiHz = (m) => 440 * Math.pow(2, (m - 69) / 12);
const softClip = (x) => Math.tanh(x);

// Warm band-limited pad oscillator (fundamental + 2nd + 3rd harmonics with gentle stereo detune)
function warmPad(hz, t, detune = 0.0025) {
  const w1 = 2 * Math.PI * hz * t;
  const w2 = 2 * Math.PI * hz * (1 + detune) * t;
  const w3 = 2 * Math.PI * hz * (1 - detune) * t;
  const L = Math.sin(w1) * 0.52 + Math.sin(w2 * 2) * 0.22 + Math.sin(w3 * 3) * 0.08 + Math.sin(w2) * 0.18;
  const R = Math.sin(w1 + 0.4) * 0.52 + Math.sin(w3 * 2) * 0.22 + Math.sin(w2 * 3) * 0.08 + Math.sin(w3) * 0.18;
  return [L, R];
}

// Felt-piano / plucked harp envelope note
function pluckNote(hz, localT, decay = 1.6, bright = 0.35) {
  if (localT < 0) return 0;
  const env = Math.min(1, localT / 0.012) * Math.exp(-localT * decay);
  const w = 2 * Math.PI * hz * localT;
  return env * (Math.sin(w) * 0.65 + Math.sin(w * 2) * bright + Math.sin(w * 3) * (bright * 0.35));
}

// Low cinematic drum thump (timpani / taiko)
function lowDrum(localT, baseHz = 62) {
  if (localT < 0 || localT > 0.6) return 0;
  const pitch = baseHz * (1 + 1.4 * Math.exp(-localT * 28));
  const env = Math.min(1, localT / 0.004) * Math.exp(-localT * 7.5);
  return Math.sin(2 * Math.PI * pitch * localT) * env;
}

// Mood sample generators at time t (seconds) -> [L, R]
const GEN = {
  // 1. EPIC: D minor orchestral brass/strings + deep rhythmic pulse
  epic(t) {
    const chords = [[50, 57, 62, 65], [46, 53, 58, 62], [41, 48, 53, 57], [48, 55, 60, 64]]; // Dm, Bb, F, C
    const bar = 3.2, idx = Math.floor(t / bar), loc = t - idx * bar;
    const ch = chords[idx % chords.length];
    const prev = chords[(idx + chords.length - 1) % chords.length];
    const xf = idx === 0 ? 1 : Math.min(1, loc / 0.45);
    let L = 0, R = 0;
    for (let k = 0; k < ch.length; k++) {
      const [aL, aR] = warmPad(midiHz(ch[k]), t, 0.003);
      L += aL * xf * 0.24; R += aR * xf * 0.24;
      if (xf < 1) {
        const [pL, pR] = warmPad(midiHz(prev[k]), t, 0.003);
        L += pL * (1 - xf) * 0.24; R += pR * (1 - xf) * 0.24;
      }
    }
    // Deep bass octave + timpani on beats 1 and 3
    const beat = 0.8, bt = t % beat, bNum = Math.floor(t / beat) % 4;
    const bass = Math.sin(2 * Math.PI * midiHz(ch[0] - 12) * t) * 0.34;
    const drum = (bNum === 0 ? 0.55 : bNum === 2 ? 0.36 : 0) * lowDrum(bt, 58);
    // Subtle heroic horn motif
    const mNote = ch[(Math.floor(t / 1.6) + 2) % ch.length] + 12;
    const horn = pluckNote(midiHz(mNote), t % 1.6, 0.9, 0.22) * 0.16;
    return [softClip((L + bass + drum + horn) * 0.72), softClip((R + bass + drum + horn * 0.9) * 0.72)];
  },

  // 2. TENSE: C minor suspense ostinato + high eerie shimmer + subtle tick
  tense(t) {
    const roots = [36, 36, 39, 38]; // C, C, Eb, D
    const bar = 4.0, idx = Math.floor(t / bar);
    const root = roots[idx % roots.length];
    const step = 0.25, st = t % step, sIdx = Math.floor(t / step) % 8;
    const ostNotes = [root + 12, root + 19, root + 15, root + 19, root + 12, root + 20, root + 19, root + 15];
    const ost = pluckNote(midiHz(ostNotes[sIdx]), st, 9.5, 0.18) * 0.34;
    const [dL, dR] = warmPad(midiHz(root), t, 0.004);
    const [shL, shR] = warmPad(midiHz(root + 31), t, 0.006); // high tense fifth
    const breath = 0.5 + 0.5 * Math.sin(t * 0.7);
    const tick = (st < 0.015 && sIdx % 2 === 0) ? Math.sin(2 * Math.PI * 1650 * st) * Math.exp(-st * 220) * 0.14 : 0;
    const L = dL * 0.38 + ost * 0.85 + shL * 0.08 * breath + tick;
    const R = dR * 0.38 + ost * 0.95 + shR * 0.08 * (1 - breath) - tick * 0.5;
    return [softClip(L * 0.78), softClip(R * 0.78)];
  },

  // 3. SAD: A minor gentle felt piano arpeggio + warm low cello
  sad(t) {
    const chords = [[57, 60, 64, 69], [53, 57, 60, 65], [48, 52, 55, 60], [55, 59, 62, 67]]; // Am, F, C, G
    const bar = 4.0, idx = Math.floor(t / bar);
    const ch = chords[idx % chords.length];
    const step = 0.5, st = t % step, sIdx = Math.floor(t / step) % 4;
    const piano = pluckNote(midiHz(ch[sIdx]), st, 1.35, 0.14) * 0.44;
    const [cL, cR] = warmPad(midiHz(ch[0] - 12), t, 0.002);
    const [hL, hR] = warmPad(midiHz(ch[2]), t, 0.0025);
    const L = cL * 0.36 + hL * 0.16 + piano * 0.92;
    const R = cR * 0.36 + hR * 0.16 + piano * 1.0;
    return [softClip(L * 0.76), softClip(R * 0.76)];
  },

  // 4. COMEDIC: C major bouncy pizzicato + quirky woodwind/marimba plucks
  comedic(t) {
    const chords = [[48, 60, 64, 67], [43, 59, 62, 67], [45, 57, 60, 64], [41, 57, 60, 65]]; // C, G, Am, F
    const bar = 2.0, idx = Math.floor(t / bar);
    const ch = chords[idx % chords.length];
    const beat = 0.25, bt = t % beat, bIdx = Math.floor(t / beat) % 8;
    // Bouncy bass pizzicato on beats 0, 4
    const bassPluck = (bIdx === 0 || bIdx === 4) ? pluckNote(midiHz(ch[0] + (bIdx === 4 ? 7 : 0)), bt, 11, 0.25) * 0.52 : 0;
    // Off-beat chord chop on 2, 6
    let chop = 0;
    if (bIdx === 2 || bIdx === 6) {
      chop = (pluckNote(midiHz(ch[1]), bt, 14, 0.3) + pluckNote(midiHz(ch[2]), bt, 14, 0.3) + pluckNote(midiHz(ch[3]), bt, 14, 0.3)) * 0.18;
    }
    // Quirky marimba melody on 1, 3, 5, 7
    const melPattern = [0, 2, 0, 3, 0, 1, 0, 2];
    const mel = (bIdx % 2 === 1) ? pluckNote(midiHz(ch[melPattern[bIdx]] + 12), bt, 12, 0.1) * 0.26 : 0;
    return [softClip((bassPluck + chop * 0.8 + mel * 1.1) * 0.78), softClip((bassPluck + chop * 1.1 + mel * 0.8) * 0.78)];
  },

  // 5. MYSTERIOUS: E Dorian resonant harp/chime + misty drone
  mysterious(t) {
    const scale = [52, 54, 55, 59, 62, 64, 66, 69]; // E Dorian
    const [dL, dR] = warmPad(midiHz(40), t, 0.004);
    const [fL, fR] = warmPad(midiHz(47), t, 0.005);
    const step = 0.75, st = t % step, sIdx = Math.floor(t / step);
    const note = scale[(sIdx * 3 + Math.floor(sIdx / 4)) % scale.length] + 12;
    const harp = pluckNote(midiHz(note), st, 1.8, 0.32) * 0.32;
    const pan = 0.5 + 0.35 * Math.sin(t * 0.4);
    const L = dL * 0.3 + fL * 0.2 + harp * (1 - pan);
    const R = dR * 0.3 + fR * 0.2 + harp * pan;
    return [softClip(L * 0.76), softClip(R * 0.76)];
  },

  // 6. TRIUMPHANT: G major bright uplifting anthem + steady pulse
  triumphant(t) {
    const chords = [[55, 59, 62, 67], [50, 54, 57, 62], [52, 55, 59, 64], [48, 52, 55, 60]]; // G, D, Em, C
    const bar = 2.8, idx = Math.floor(t / bar), loc = t - idx * bar;
    const ch = chords[idx % chords.length];
    let L = 0, R = 0;
    for (let k = 0; k < ch.length; k++) {
      const [aL, aR] = warmPad(midiHz(ch[k]), t, 0.003);
      L += aL * 0.24; R += aR * 0.24;
    }
    const beat = 0.7, bt = t % beat, bNum = Math.floor(t / beat) % 4;
    const drum = (bNum === 0 ? 0.45 : bNum === 2 ? 0.3 : 0) * lowDrum(bt, 68);
    const arp = pluckNote(midiHz(ch[bNum % 4] + 12), bt, 2.2, 0.28) * 0.22;
    const env = Math.min(1, loc / 0.15);
    return [softClip((L * env + drum + arp * 0.9) * 0.74), softClip((R * env + drum + arp * 1.1) * 0.74)];
  },

  // 7. AMBIENT: Ultra-smooth neutral storytelling fifths pad
  ambient(t) {
    const chords = [[50, 57, 62], [48, 55, 60], [45, 52, 57], [46, 53, 58]]; // D5, C5, A5, Bb5
    const bar = 6.0, idx = Math.floor(t / bar), loc = t - idx * bar;
    const ch = chords[idx % chords.length];
    const prev = chords[(idx + chords.length - 1) % chords.length];
    const xf = idx === 0 ? 1 : Math.min(1, loc / 1.4);
    let L = 0, R = 0;
    for (let k = 0; k < ch.length; k++) {
      const [aL, aR] = warmPad(midiHz(ch[k]), t, 0.002);
      L += aL * xf * 0.32; R += aR * xf * 0.32;
      if (xf < 1) {
        const [pL, pR] = warmPad(midiHz(prev[k]), t, 0.002);
        L += pL * (1 - xf) * 0.32; R += pR * (1 - xf) * 0.32;
      }
    }
    return [L * 0.7, R * 0.7];
  },
};

/**
 * Render a stereo Float32Array (interleaved L,R, length = N*2) for a duration of N samples
 * with optional per-section mood cues: [{ t: 0, mood: 'epic' }, { t: 12.5, mood: 'tense' }, ...].
 * Smooth 1.5-second crossfades between mood changes.
 */
export function renderMusicBed(N, sections = [{ t: 0, mood: 'ambient' }]) {
  const clean = (sections && sections.length ? sections : [{ t: 0, mood: 'ambient' }])
    .map(s => ({ t: Math.max(0, Number(s.t) || 0), mood: GEN[s.mood] ? s.mood : 'ambient' }))
    .sort((a, b) => a.t - b.t);
  if (clean[0].t > 0) clean.unshift({ t: 0, mood: clean[0].mood });

  const out = new Float32Array(N * 2);
  const dur = N / SR;
  const xfade = 1.5;
  let secIdx = 0;

  for (let i = 0; i < N; i++) {
    const t = i / SR;
    while (secIdx + 1 < clean.length && clean[secIdx + 1].t <= t) secIdx++;
    const cur = clean[secIdx];
    const [cL, cR] = GEN[cur.mood](t);
    let L = cL, R = cR;
    // Crossfade from previous section over xfade seconds
    if (secIdx > 0 && t - cur.t < xfade) {
      const prev = clean[secIdx - 1];
      if (prev.mood !== cur.mood) {
        const k = Math.max(0, Math.min(1, (t - cur.t) / xfade));
        const [pL, pR] = GEN[prev.mood](t);
        L = pL * (1 - k) + cL * k;
        R = pR * (1 - k) + cR * k;
      }
    }
    const edgeFade = Math.min(1, t / 0.8, (dur - t) / 1.2);
    out[2 * i] = L * edgeFade;
    out[2 * i + 1] = R * edgeFade;
  }
  return out;
}
