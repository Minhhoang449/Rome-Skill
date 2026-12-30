// Auto Shot List Planner for Alix2D What-If Kit.
// Usage: node engine/tools/plan_film.mjs <projectDir> [--era medieval|viking|japan|wildwest|ww2|rome|egypt] [--out src/10_film.js]
// Or via: node kit.mjs plan <projectDir> [--era <name>]
import fs from 'fs';
import path from 'path';
import { ERA_CATALOG, PLACES } from './era_catalog.mjs';

const args = process.argv.slice(2);
const P = path.resolve(args[0] || '.');
const opt = (k, d) => { const i = args.indexOf('--' + k); return i < 0 ? d : args[i + 1]; };

const scriptPath = path.join(P, 'script.txt');
if (!fs.existsSync(scriptPath)) {
  console.error('Missing script.txt in ' + P);
  process.exit(1);
}
const rawScript = fs.readFileSync(scriptPath, 'utf8').replace(/^\uFEFF/, '').trim();
const wordsPath = path.join(P, 'voice', 'words.json');
const words = fs.existsSync(wordsPath)
  ? JSON.parse(fs.readFileSync(wordsPath, 'utf8').replace(/^\uFEFF/, ''))
  : [];
const dlgPath = path.join(P, 'voice', 'dialogue.json');
const dlg = fs.existsSync(dlgPath)
  ? JSON.parse(fs.readFileSync(dlgPath, 'utf8').replace(/^\uFEFF/, ''))
  : null;

const norm = (w) => String(w || '').toLowerCase().replace(/[^a-z0-9']/g, '');

// 1. Detect comedy dialogue vs narrator-only
const isComedyScript = !!(dlg && dlg.enabled && Array.isArray(dlg.lines) && dlg.lines.length)
  || /^([A-Z][A-Z0-9_ ]{1,18}):\s+/m.test(rawScript);

// 2. Detect era from --era or keyword scoring
function detectEra(text) {
  const forced = opt('era', null);
  if (forced && ERA_CATALOG[forced]) return forced;
  const low = text.toLowerCase();
  let best = 'medieval', bestScore = -1;
  for (const [k, meta] of Object.entries(ERA_CATALOG)) {
    let sc = 0;
    for (const kw of meta.keywords) {
      const m = low.match(new RegExp('\\b' + kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'g'));
      if (m) sc += m.length;
    }
    if (sc > bestScore) { bestScore = sc; best = k; }
  }
  return best;
}

const eraKey = detectEra(rawScript);
const era = ERA_CATALOG[eraKey];

// 3. Split script into beats (1 shot per sentence, splitting long sentences >14 words at clauses)
function splitLongSentence(sent) {
  const toks = sent.trim().split(/\s+/).filter(Boolean);
  if (toks.length <= 14) return [sent.trim()];
  // Try splitting on punctuation (, ; — :) near the middle
  const parts = sent.split(/(?<=[,;—:])\s+/).map(s => s.trim()).filter(Boolean);
  const merged = [];
  for (const p of parts) {
    if (merged.length && (merged[merged.length - 1].split(/\s+/).length + p.split(/\s+/).length) <= 13) {
      merged[merged.length - 1] += ' ' + p;
    } else {
      merged.push(p);
    }
  }
  // If any chunk is still >16 words, split near midpoint
  const finalParts = [];
  for (const m of merged) {
    const w = m.split(/\s+/);
    if (w.length > 16) {
      const mid = Math.floor(w.length / 2);
      finalParts.push(w.slice(0, mid).join(' '), w.slice(mid).join(' '));
    } else finalParts.push(m);
  }
  return finalParts;
}

function buildBeats() {
  if (isComedyScript && dlg && dlg.lines && dlg.lines.length) {
    return dlg.lines.map((l, idx) => ({
      idx,
      text: l.text,
      speaker: l.speaker,
      lineId: l.id ?? idx,
      t0: l.s,
      t1: l.e,
      wordIdx: null,
    }));
  }
  // Strip stage markers like [beat] and speaker prefixes if any
  const cleaned = rawScript
    .split(/\r?\n/)
    .map(l => l.trim())
    .filter(l => l && !/^\[.*\]$/.test(l))
    .join(' ');
  const sentences = cleaned.split(/(?<=[.!?])\s+/).map(s => s.trim()).filter(Boolean);
  const chunks = [];
  for (const s of sentences) {
    for (const c of splitLongSentence(s)) chunks.push(c);
  }
  // Align chunks to words.json sequentially
  let cursor = 0;
  const totalWords = words.length;
  const beats = [];
  for (let i = 0; i < chunks.length; i++) {
    const cWords = chunks[i].split(/\s+/).map(norm).filter(Boolean);
    let startIdx = cursor;
    if (totalWords > 0 && cWords.length > 0) {
      // Search ahead slightly for first matching token
      const target0 = cWords[0];
      for (let k = cursor; k < Math.min(totalWords, cursor + 8); k++) {
        if (norm(words[k].w) === target0) { startIdx = k; break; }
      }
      cursor = Math.min(totalWords - 1, startIdx + Math.max(1, cWords.length));
    }
    const t0 = totalWords > 0 && words[startIdx] ? words[startIdx].s : i * 3.5;
    beats.push({ idx: i, text: chunks[i], speaker: null, wordIdx: totalWords > 0 ? startIdx : null, t0 });
  }
  // Ensure strictly increasing t0 and merge ultra-short beats (<1.4s)
  const merged = [];
  for (const b of beats) {
    if (merged.length && (b.t0 - merged[merged.length - 1].t0) < 1.35 && merged[merged.length - 1].text.split(/\s+/).length < 18) {
      merged[merged.length - 1].text += ' ' + b.text;
    } else {
      merged.push(b);
    }
  }
  return merged;
}

const beats = buildBeats();

// 4. Keyword pickers for set, costumes, props, time-of-day, expression, mood
function pickSet(text, prevId, beatIdx) {
  const low = text.toLowerCase();
  let best = null, bestSc = 0;
  for (const s of era.sets) {
    let sc = 0;
    for (const kw of s.kw) if (low.includes(kw)) sc += 2;
    if (s.id === prevId && sc === 0) sc -= 0.5;
    if (sc > bestSc) { bestSc = sc; best = s; }
  }
  if (!best) best = era.sets[beatIdx % era.sets.length];
  return best;
}

function pickTod(text) {
  const low = text.toLowerCase();
  if (/\b(night|midnight|dark|torch|lantern|moon|stars)\b/.test(low)) return 'night';
  if (/\b(dawn|sunrise|first light|before dawn)\b/.test(low)) return 'dawn';
  if (/\b(dusk|evening|sunset|twilight)\b/.test(low)) return 'dusk';
  if (/\b(fog|mist|storm|rain|cold|grey|overcast|winter)\b/.test(low)) return 'overcast';
  if (/\b(morning|early)\b/.test(low)) return 'morning';
  return 'day';
}

function pickCast(text) {
  const low = text.toLowerCase();
  const picked = [];
  for (const c of era.costumes.cast) {
    if (c.kw.some(kw => low.includes(kw))) picked.push(c);
  }
  if (picked.length === 0) picked.push(era.costumes.cast[0]);
  return picked.slice(0, 2);
}

function pickProps(text) {
  const low = text.toLowerCase();
  const out = [];
  for (const pr of era.props) {
    if (pr.kw.some(kw => low.includes(kw))) out.push(pr);
  }
  return out.slice(0, 2);
}

function pickExpr(text) {
  const low = text.toLowerCase();
  if (/\b(shock|panic|fear|scream|suddenly|alarm|danger|attack|ambush)\b/.test(low)) return 'wow';
  if (/\b(sad|loss|hungry|cold|tired|alone|hard|tax|heavy|worry)\b/.test(low)) return 'worried';
  if (/\b(laugh|cheer|win|victory|feast|celebrate|smile|home|safe|peace)\b/.test(low)) return 'happy';
  if (/\b(plan|secret|whisper|think|wonder|why|what if|debate)\b/.test(low)) return 'think';
  if (/\b(order|demand|march|fight|stand|battle|charge|ready)\b/.test(low)) return 'determined';
  return 'neutral';
}

function pickMood(text, fallback) {
  const low = text.toLowerCase();
  if (/\b(battle|attack|danger|ambush|alarm|tense|standoff|silent|late|risky)\b/.test(low)) return 'tense';
  if (/\b(sad|loss|alone|cold|hungry|grave|wound)\b/.test(low)) return 'sad';
  if (/\b(funny|joke|laugh|goat|tray|silly|awkward)\b/.test(low)) return 'comedic';
  if (/\b(victory|win|cheer|home|triumph|safe|free)\b/.test(low)) return 'triumphant';
  if (/\b(secret|whisper|mist|shadow|ancient|mystery|night)\b/.test(low)) return 'mysterious';
  return fallback || era.mood || 'epic';
}

function findPlace(text) {
  for (const pl of PLACES) {
    if (pl.re.test(text)) return pl;
  }
  return null;
}

// 5. Generate src/10_film.js using createRhythm() from camera_presets.js
const outRel = opt('out', path.join('src', '10_film.js'));
const outPath = path.join(P, outRel);
fs.mkdirSync(path.dirname(outPath), { recursive: true });

const lines = [];
lines.push(`// Auto-generated shot list by kit.mjs plan (era: ${eraKey} — ${era.name})`);
lines.push(`// Renderable as-is; customize characters, props, or camera presets freely.`);
lines.push(`PROD.grade = '${era.grade}';`);
lines.push(`HERO = ${era.costumes.hero};`);
era.costumes.cast.forEach((c, idx) => {
  lines.push(`const CAST_${idx} = ${c.expr};`);
});
lines.push(`const RHYTHM = createRhythm({ seed: ${eraKey.length * 17 + beats.length} });`);
lines.push(`function nextPreset(kind, x, y, o = {}) {`);
lines.push(`  const p = RHYTHM.next(kind);`);
lines.push(`  if (p === 'establishingCrane') return establishingCrane(x, y, o);`);
lines.push(`  if (p === 'whipArrive') return whipArrive(x, y, { span: 380, dir: 1, ...o });`);
lines.push(`  if (p === 'parallaxTrack') return parallaxTrack(x - 180, x + 180, y, o);`);
lines.push(`  if (p === 'dollyPushBlurCrowd') return dollyPushBlurCrowd(x, y, o);`);
lines.push(`  if (p === 'rackFocus') return rackFocus(x, y, o);`);
lines.push(`  if (p === 'reactionPunch') return reactionPunch(x, y, o);`);
lines.push(`  return punchInCloseup(x, y, o);`);
lines.push(`}`);
lines.push('');

let usedGlobe = false;
let prevSetId = null;
const moodCues = [];

for (let i = 0; i < beats.length; i++) {
  const b = beats[i];
  const tExpr = i === 0 ? '0' : (b.lineId != null ? `LS(${b.lineId})` : (b.wordIdx != null ? `T(${b.wordIdx})` : b.t0.toFixed(2)));
  const place = !usedGlobe && i <= 2 ? findPlace(b.text) : null;
  const setObj = pickSet(b.text, prevSetId, i);
  prevSetId = setObj.id;
  const tod = pickTod(b.text);
  const castPicked = pickCast(b.text);
  const propsPicked = pickProps(b.text);
  const expr = pickExpr(b.text);
  const mood = pickMood(b.text, era.mood);
  if (moodCues.length === 0 || moodCues[moodCues.length - 1].mood !== mood) {
    moodCues.push({ t: +b.t0.toFixed(2), mood });
  }
  const safeComment = b.text.replace(/\s+/g, ' ').slice(0, 78);

  lines.push(`// Shot ${i + 1}: ${safeComment}`);
  if (place) {
    usedGlobe = true;
    lines.push(`{ const a = ${tExpr};`);
    lines.push(`  cshot(a, globeZoomIn(), () => {`);
    lines.push(`    MAP.map({ t0: a, style: 'globe', cam: [[a, { at: [${(place.lon - 18).toFixed(2)}, ${(place.lat - 8).toFixed(2)}], zoom: 0.98 }], [a + 1.8, { at: [${place.lon}, ${place.lat}], zoom: 2.25, dur: 2.2 }]], title: { text: '${place.label}', t0: a + 0.6 }, traffic: { ships: 3, planes: 0, cars: 0, people: 0 } });`);
    lines.push(`    actor(HERO, -640, 290, { s: 0.72, view: 0.5, expr: '${expr}', armR: 'point' });`);
    lines.push(`  }, { tr: 'fade' });`);
    lines.push(`}`);
  } else {
    const sizeCycle = i === 0 ? 'wide' : (i % 3 === 1 ? 'medium' : i % 3 === 2 ? 'close' : 'wide');
    const heroX = sizeCycle === 'close' ? 0 : -170;
    const castX = sizeCycle === 'close' ? 560 : 170;
    const camX = sizeCycle === 'close' ? 0 : 0;
    lines.push(`{ const a = ${tExpr};`);
    lines.push(`  cshot(a, nextPreset('${sizeCycle}', ${camX}, 165), ({ dof }) => {`);
    lines.push(`    ${setObj.call(tod, 'dof')};`);
    propsPicked.forEach((pr, pi) => {
      const px = pi === 0 ? -520 : 540;
      lines.push(`    ${pr.call(px, 145)};`);
    });
    lines.push(`    actor(HERO, ${heroX}, 165, { view: 0.35, expr: '${expr}', armR: ${i % 2 === 0 ? "'point'" : "'hip'"} });`);
    if (sizeCycle !== 'close') {
      const cIdx = Math.max(0, era.costumes.cast.findIndex(c => c.role === castPicked[0].role));
      lines.push(`    actor(CAST_${cIdx}, ${castX}, 160, { view: -0.45, expr: 'neutral', armL: 'hip' });`);
    }
    if (sizeCycle === 'wide' && era.costumes.cast.length > 1) {
      const cIdx2 = (i + 1) % era.costumes.cast.length;
      lines.push(`    actor(CAST_${cIdx2}, 520, 145, { view: -0.4, s: 0.94, expr: 'neutral' });`);
    }
    lines.push(`  });`);
    lines.push(`}`);
  }
}

fs.writeFileSync(outPath, lines.join('\n') + '\n');

// Also write a starter sound.json with mood cues if none exists
const soundPath = path.join(P, 'sound.json');
if (!fs.existsSync(soundPath)) {
  const soundCfg = {
    music: { mood: era.mood, sections: moodCues },
    musicDb: -16,
    duckDb: -10,
    sfx: [],
  };
  fs.writeFileSync(soundPath, JSON.stringify(soundCfg, null, 2) + '\n');
}

console.log(`Planned ${beats.length} shots for era "${eraKey}" (${era.name}) -> ${outPath}`);
console.log(`Globe intro: ${usedGlobe ? 'yes' : 'no'}, mood sections: ${moodCues.map(m => m.mood + '@' + m.t + 's').join(', ')}`);
