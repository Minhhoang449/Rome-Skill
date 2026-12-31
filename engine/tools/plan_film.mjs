// Auto Shot List Planner for Alix2D What-If Kit.
// Usage: node engine/tools/plan_film.mjs <projectDir> [--era medieval|viking|japan|wildwest|ww2|rome|egypt|greece] [--out src/10_film.js]
// Or via: node kit.mjs plan <projectDir> [--era <name>]
import fs from 'fs';
import { spawnSync as plannerSpawnSync } from 'child_process';
function execFileSyncSafe(cmd, args) { const r = plannerSpawnSync(cmd, args, { maxBuffer: 1 << 28 }); return r.status === 0 ? r.stdout : null; }

import path from 'path';
import { ERA_CATALOG, PLACES } from './era_catalog.mjs';
import { historyScenes } from '../web/history_catalog.js';
import { rooms } from '../web/room_layouts.js';
import { actions, actionSchedule, supportsEra, canonicalAction, orderByChannelLru } from './action_schedule.mjs';
import { DEFAULT_REGISTRY_DIR, getLruUsageCounts, resolveChannelName } from './channel_registry.mjs';
import { resolveChannelProfile } from './channel_profiles.mjs';

const args = process.argv.slice(2);
const P = path.resolve(args[0] || '.');
const opt = (k, d) => { const i = args.indexOf('--' + k); return i < 0 ? d : args[i + 1]; };
const projectCfgPath = path.join(P, 'project.json');
const projectCfg = fs.existsSync(projectCfgPath)
  ? JSON.parse(fs.readFileSync(projectCfgPath, 'utf8').replace(/^\uFEFF/, ''))
  : {};
function resolveGlobeCfg(overrides = {}) {
  const src = { ...(projectCfg.globe || {}), ...overrides };
  const cliDur = opt('globe-dur', null);
  const cliHold = opt('globe-hold', null);
  const cliSpin = opt('globe-spin', null);
  const cliZoom = opt('globe-zoom', null);
  const hold = Math.max(1.2, Number(cliHold ?? src.hold ?? 2.5));
  const rawLead = Math.max(0.2, Number(src.leadIn ?? 0.6));
  const rawSpin = Math.max(1.0, Number(cliSpin ?? src.spin ?? 2.6));
  const rawZoom = Math.max(1.0, Number(cliZoom ?? src.zoom ?? 2.3));
  const baseMove = rawLead + rawSpin + rawZoom;
  let duration = Number(cliDur ?? src.duration ?? (baseMove + hold));
  if (!Number.isFinite(duration) || duration < hold + 2.4) duration = baseMove + hold;
  const moveBudget = Math.max(2.4, duration - hold);
  const scale = moveBudget / baseMove;
  const leadIn = +(rawLead * scale).toFixed(2);
  const spin = +(rawSpin * scale).toFixed(2);
  const zoom = +(moveBudget - leadIn - spin).toFixed(2);
  const arriveAt = +(leadIn + spin + zoom).toFixed(2);
  const cardAt = +(leadIn + spin + zoom * 0.55).toFixed(2);
  return { duration: +(arriveAt + hold).toFixed(2), leadIn, spin, zoom, hold: +hold.toFixed(2), arriveAt, cardAt };
}
const GLOBE_CFG = resolveGlobeCfg();

// Seeded PRNG + per-video variation knobs + per-channel LRU history
function strHash(s) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function mulberry32(a) {
  return function() {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const channelName = resolveChannelName(P, opt('channel', null));
const channelProfile = resolveChannelProfile(channelName);
const registryDir = opt('registry', projectCfg.registryDir || DEFAULT_REGISTRY_DIR);
const lru = getLruUsageCounts(channelName, registryDir, 6, projectCfg.id || path.basename(P));
const seedArg = opt('seed', null);
const VIDEO_PLAN_SEED = seedArg !== null
  ? (Number(seedArg) || strHash(String(seedArg)))
  : (projectCfg.seed != null ? Number(projectCfg.seed) : (strHash(path.basename(P) + '|' + (projectCfg.title || '') + '|' + (channelName || '') + '|' + lru.videoCount) % 99991) + 1);
const prng = mulberry32(VIDEO_PLAN_SEED);
function pickVaried(pool, avoidList = []) {
  const recent = new Set(avoidList.slice(-2));
  const fresh = pool.filter(x => !recent.has(x));
  const src = fresh.length ? fresh : pool;
  return src[Math.floor(prng() * src.length)];
}
const INTRO_VARIANTS = {
  west_arc:    { dLon: -22, dLat: -10, ships: 3 },
  east_arc:    { dLon: +22, dLat: -8,  ships: 2 },
  north_sweep: { dLon: -14, dLat: +14, ships: 4 },
  south_rise:  { dLon: +16, dLat: -14, ships: 2 },
};
const VARIATION = {
  seed: VIDEO_PLAN_SEED,
  channel: channelName || null,
  introVariant: pickVaried(Object.keys(INTRO_VARIANTS), lru.recentIntroVariants),
  cameraMix: pickVaried(['documentary_steady', 'cinematic_push', 'parallax_sweep', 'intimate_cut'], lru.recentCameraMixes),
  grade: null, // filled after era is resolved
  pack: pickVaried(['classic', 'cinema', 'editorial', 'history', 'bold'], []),
  todBias: pickVaried(['day', 'morning', 'dusk'], []),
  transitionStyle: pickVaried(['clean_cut', 'editorial_fade', 'whip_accent', 'dissolve_drift'], lru.recentTransitions),
  chapterStyle: 'cartoon_bl',
  musicVariant: 0,
};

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

// Older projects (including the Rome starter) can carry a shorter, stale web/words.js.
// Sync it to voice/words.json when the narration confirms the longer timeline.
{
  const webWords = path.join(P, 'web', 'words.js');
  const narr = path.join(P, 'voice', 'narration.wav');
  if (words.length && fs.existsSync(webWords) && fs.existsSync(narr)) {
    const text = fs.readFileSync(webWords, 'utf8');
    const m = text.match(/export\s+const\s+WT\s*=\s*(\[[\s\S]*?\])/);
    let wt = null;
    try { wt = m ? JSON.parse(m[1]) : null; } catch {}
    if (Array.isArray(wt) && wt.length < words.length) {
      const probe = execFileSyncSafe(process.env.FFMPEG || 'ffmpeg', ['-v', 'error', '-i', narr, '-ac', '1', '-ar', '6000', '-f', 'f32le', '-']);
      if (probe) {
        const count = Math.floor(probe.length / 4);
        const duration = count / 6000;
        if (duration + 0.05 >= words[words.length - 1].e) {
          const backup = webWords + '.before-sync';
          if (!fs.existsSync(backup)) fs.copyFileSync(webWords, backup);
          fs.writeFileSync(webWords,
            'export const WT=' + JSON.stringify(words.map(w => +Number(w.s).toFixed(3))) + ';\n' +
            'export const WE=' + JSON.stringify(words.map(w => +Number(w.e).toFixed(3))) + ';\n' +
            'export const DUR=' + (+duration.toFixed(3)) + ';\n');
          const vals = [];
          for (let i = 0; i < count; i += 100) {
            let sum = 0; const end = Math.min(count, i + 100);
            for (let j = i; j < end; j++) { const v = probe.readFloatLE(j * 4); sum += v * v; }
            vals.push(Math.sqrt(sum / Math.max(1, end - i)));
          }
          const active = vals.filter(v => v > 0.005).sort((a, b) => a - b);
          const scale = active.length ? active[Math.floor((active.length - 1) * 0.95)] : 1;
          const env = vals.map(v => String(Math.round(Math.pow(Math.min(1, v / (scale || 1)), 0.7) * 9))).join('');
          const envPath = path.join(P, 'web', 'env.js');
          if (fs.existsSync(envPath) && !fs.existsSync(envPath + '.before-sync')) fs.copyFileSync(envPath, envPath + '.before-sync');
          fs.writeFileSync(envPath, 'export const ENV="' + env + '",BRI="' + env + '",EHZ=60;\n');
          console.log('Synced stale web/words.js to voice/words.json (' + words.length + ' words).');
        }
      }
    }
  }
}

// 1. Detect comedy dialogue vs narrator-only
const isComedyScript = !!(dlg && dlg.enabled && Array.isArray(dlg.lines) && dlg.lines.length)
  || /^([A-Z][A-Z0-9_ ]{1,18}):\s+/m.test(rawScript);

// 2. Detect era from --era or keyword scoring
function detectEra(text) {
  const forced = opt('era', null) || projectCfg.era || null;
  if (forced && ERA_CATALOG[forced]) return forced;
  if (!forced && channelProfile?.defaultEra && ERA_CATALOG[channelProfile.defaultEra]) return channelProfile.defaultEra;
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
    .replace(/\[\s*silence\b[^\]]*\]/gi, ' ')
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

// ---- LY-170 character motion planning -------------------------------------------------------
// Seeded, varied baseline motion for every planned character shot. project.json can override:
//   "motion": "none"                      -> plan the old static poses everywhere
//   "scenes": [{ "shot": 4, "motion": "none" }] or [{ "shot": 4, "static": true }]
//   "scenes": [{ "t": 12.5, "static": true }]   (match by shot start time, seconds)
//   "scenes": [{ "shot": 5, "motion": "walkIn"|"approach"|"patrol"|"gesture"|"react" }]
//   "staticShots": [4, 7]
const MOTION_OFF = projectCfg.motion === 'none' || projectCfg.motion === false || opt('motion', null) === 'none';
const motionRng = mulberry32((VIDEO_PLAN_SEED ^ 0x5bd1e995) >>> 0);
const sceneRules = Array.isArray(projectCfg.scenes) ? projectCfg.scenes : [];
const staticShotList = new Set((Array.isArray(projectCfg.staticShots) ? projectCfg.staticShots : []).map(Number));
const emittedShots = []; // { t, kind: 'char'|'other', line } line index of the shot block start
function sceneRuleFor(shotNo, t) {
  if (staticShotList.has(shotNo)) return { motion: 'none' };
  for (const r of sceneRules) {
    if (!r || typeof r !== 'object') continue;
    if (r.shot != null && Number(r.shot) === shotNo) return r;
    if (r.t != null && Math.abs(Number(r.t) - t) < 0.35) return r;
  }
  return null;
}
const GESTURE_BY_EXPR = {
  wow: ['open', 'pointUp', 'show'], worried: ['shrug', 'open', 'think'], happy: ['open', 'show', 'cheer'],
  think: ['think', 'open', 'point'], determined: ['fist', 'point', 'hip'], neutral: ['open', 'point', 'show', 'shrug'],
};
const REACT_BY_EXPR = { wow: 'shock', worried: 'sad', happy: 'grin', think: 'suspicious', determined: 'determined', neutral: 'think' };
let prevMotionSig = '';
const motionLog = [];
function planMotion(text, size) {
  const low = text.toLowerCase();
  const patrol = /\b(guard|guards|patrol|patrolling|sentry|sentries|watchman|night watch|keeps? watch|on duty)\b/.test(low);
  const enter = /\b(enter|enters|entered|arrive|arrives|arrived|walk|walks|walked|come|comes|came|approach|approaches|step|steps|march|marches|return|returns)\b/.test(low);
  let pool = size === 'close' ? ['gesture', 'react', 'gesture'] : ['walkIn', 'gesture', 'approach', 'react', 'gesture'];
  if (patrol && size !== 'close') pool = ['patrol', 'patrol', 'gesture'];
  else if (enter && size !== 'close') pool = ['walkIn', 'approach', 'walkIn'];
  let kind = pool[Math.floor(motionRng() * pool.length)];
  let ph = +(motionRng()).toFixed(2);
  let sig = kind + '|' + Math.round(ph * 4);
  for (let tries = 0; tries < 6 && sig === prevMotionSig; tries++) {
    kind = pool[Math.floor(motionRng() * pool.length)];
    ph = +(motionRng()).toFixed(2);
    sig = kind + '|' + Math.round(ph * 4);
  }
  prevMotionSig = sig;
  return { kind, ph, patrol };
}

// 4. Keyword pickers for set, costumes, props, time-of-day, expression, mood
const localSetUses = new Map();
function setRegistryKey(s) {
  try {
    const sample = String(s.call('day', 'dof', 'none'));
    const hist = sample.match(/\bERA\.history\s*\(\s*['"]([^'"]+)['"]/);
    if (hist) return 'ERA.history:' + hist[1];
    const m = sample.match(/\b((?:MEDIEVAL|VIKING|JAPAN|WILDWEST|WW2|SET|S|HIST|ERA\.[A-Z0-9_]+|HISTORY\.[a-zA-Z0-9_]+)\.[a-zA-Z0-9_]+)\s*\(/);
    return m ? m[1] : s.id;
  } catch { return s.id; }
}
function channelSetUses(set) {
  return (lru.setCounts.get(setRegistryKey(set)) || 0) + localWeight(set);
}
function localWeight(set) { return (localSetUses.get(set.id) || 0) * 2; }

// Remember emitted shots only. Cutaways never consume a character location.
function remember(recent, value) {
  recent.push(value);
  if (recent.length > 3) recent.shift();
}

function lruSet(candidates, beatIdx = 0) {
  let best = candidates[0], bestScore = Infinity;
  candidates.forEach((set, idx) => {
    // Rotate ties deterministically, then prefer the channel's least recent sets.
    const score = channelSetUses(set) + ((idx - beatIdx) % candidates.length + candidates.length) % candidates.length * 0.001;
    if (score < bestScore) { best = set; bestScore = score; }
  });
  return best;
}

function pickSet(text, beatIdx) {
  const low = text.toLowerCase();
  const available = era.sets.filter(set => !recentSets.includes(set.id));
  let chosen;
  if (!available.length) {
    // Short catalogs wrap to the least recently used set.
    chosen = era.sets.find(set => set.id === recentSets[0]);
  } else {
    const matches = era.sets.filter(set => set.specific && set.re.test(low));
    const exact = matches.filter(set => available.includes(set));
    if (exact.length) chosen = lruSet(exact, 0);

    if (!chosen) {
      let bestScore = 0;
      for (const set of available) {
        if (set.specific) continue;
        const score = set.kw.filter(kw => low.includes(kw)).length;
        if (score > bestScore) bestScore = score;
      }
      if (bestScore > 0) {
        // Keep the strongest story match; use channel history to break ties.
        chosen = lruSet(available.filter(set => !set.specific && set.kw.filter(kw => low.includes(kw)).length === bestScore), 0);
      }
    }
    if (!chosen) {
      const setting = settings.get(matches[0]?.id);
      const similar = setting ? available.filter(set => settings.get(set.id) === setting) : [];
      if (similar.length) chosen = lruSet(similar, 0);
    }
    if (!chosen) {
      const defaults = available.filter(set => !set.specific || set.id === era.defaultSet);
      const pool = defaults.length ? defaults : available;
      chosen = lruSet(pool, beatIdx + (VIDEO_PLAN_SEED % pool.length));
    }
  }
  if (chosen) localSetUses.set(chosen.id, (localSetUses.get(chosen.id) || 0) + 1);
  return chosen;
}

function pickTod(text) {
  const low = text.toLowerCase();
  if (/\b(night|midnight|dark|torch|lantern|moon|stars)\b/.test(low)) return 'night';
  if (/\b(dawn|sunrise|first light|before dawn)\b/.test(low)) return 'dawn';
  if (/\b(dusk|evening|sunset|twilight)\b/.test(low)) return 'dusk';
  if (/\b(fog|mist|storm|rain|cold|grey|overcast|winter)\b/.test(low)) return 'overcast';
  if (/\b(morning|early)\b/.test(low)) return 'morning';
  return VARIATION.todBias || 'day';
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


// Globe destinations: display name, longitude, latitude, highlighted countries, matching words.
const GLOBE_DEST = [
 ['Athens',23.73,37.98,['Greece'],'athens'],
 ['Greece',23.73,37.98,['Greece'],'ancient greece|greek|greeks'],
 ['Sparta',22.43,37.07,['Greece'],'sparta'],
 ['Normandy',-0.88,49.37,['France'],'normandy|omaha|d-day|english channel'],
 ['Egypt',30.8,27.5,['Egypt'],'egyptian|pyramid|pyramids'],
 ['Nile',31.2,27.8,['Egypt'],'nile'],
 ['Giza',31.13,29.98,['Egypt'],'giza'],
 ['Cairo',31.24,30.04,['Egypt'],'cairo'],
 ['Alexandria',29.92,31.20,['Egypt'],'alexandria'],
 ['Thebes',32.64,25.70,['Egypt'],'thebes|luxor'],
 ['Rome',12.50,41.90,['Italy'],'rome|roman|romans|colosseum|forum'],
 ['Pompeii',14.48,40.75,['Italy'],'pompeii'],
 ['England',-1.5,52.2,['United Kingdom'],'england'],
 ['Britain',-1.8,53.0,['United Kingdom'],'britain|great britain'],
 ['London',-0.13,51.51,['United Kingdom'],'london'],
 ['York',-1.08,53.96,['United Kingdom'],'york'],
 ['Hastings',0.57,50.86,['United Kingdom'],'hastings'],
 ['Runnymede',-0.56,51.44,['United Kingdom'],'runnymede'],
 ['Lindisfarne',-1.80,55.68,['United Kingdom'],'lindisfarne'],
 ['Scotland',-4.2,56.8,['United Kingdom'],'scotland'],
 ['Paris',2.35,48.85,['France'],'paris'],
 ['Scandinavia',8.5,60.5,['Norway','Sweden','Denmark'],'scandinavia|viking|vikings|fjord|north sea'],
 ['Japan',138.0,36.2,['Japan'],'shogun|samurai'],
 ['Kyoto',135.77,35.01,['Japan'],'kyoto'],
 ['Edo',139.69,35.68,['Japan'],'edo'],
 ['Tokyo',139.69,35.68,['Japan'],'tokyo'],
 ['Osaka',135.50,34.69,['Japan'],'osaka'],
 ['Texas',-99.0,31.0,['United States of America'],'texas'],
 ['Arizona',-111.65,35.2,['United States of America'],'arizona'],
 ['Tombstone',-110.07,31.71,['United States of America'],'tombstone'],
 ['Dodge City',-100.02,37.75,['United States of America'],'dodge city'],
 ['Kansas',-98.5,38.5,['United States of America'],'kansas'],
 ['Nevada',-116.6,39.3,['United States of America'],'nevada'],
 ['California',-119.5,37.2,['United States of America'],'california'],
 ['New York',-74.0,40.71,['United States of America'],'new york'],
 ['Boston',-71.06,42.36,['United States of America'],'boston'],
 ['Philadelphia',-75.17,39.95,['United States of America'],'philadelphia'],
 ['Western Frontier',-111.65,35.2,['United States of America'],'frontier|wild west|western frontier'],
 ['America',-98,39,['United States of America'],'america|united states'],
 ['Persia',53,32,['Iran'],'persia'],
 ['Babylon',44.42,32.54,['Iraq'],'babylon'],
 ['Constantinople',28.98,41.01,['Turkey'],'constantinople|byzantium|byzantine'],
 ['Carthage',10.32,36.85,['Tunisia'],'carthage'],
 ['Troy',26.24,39.96,['Turkey'],'troy'],
 ['Jerusalem',35.23,31.78,['Israel'],'jerusalem'],
 ['Moscow',37.62,55.75,['Russia'],'moscow'],
 ['Berlin',13.40,52.52,['Germany'],'berlin'],
 ['Madrid',-3.70,40.42,['Spain'],'madrid'],
 ['Warsaw',21.01,52.23,['Poland'],'warsaw'],
 ['Vienna',16.37,48.21,['Austria'],'vienna'],
 ['Peru',-72.54,-13.16,['Peru'],'machu picchu|incas'],
 ['Tenochtitlan',-99.13,19.43,['Mexico'],'tenochtitlan|aztec|aztecs'],
];
const EUROPE_COUNTRIES = ['France','Germany','Italy','Spain','Poland','Austria','United Kingdom','Belgium','Czechia','Netherlands','Switzerland','Hungary'];
GLOBE_DEST.push(['Europe',10,48.5,EUROPE_COUNTRIES,'europe']);

let globeGeo = { geo: null, countries: [] };
try {
  const { pathToFileURL } = await import('url');
  const { fileURLToPath } = await import('url');
  const web = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../web');
  const geo = await import(pathToFileURL(path.join(web, 'lib', 'geo.js')).href);
  const t = JSON.parse(fs.readFileSync(path.join(web, 'data', 'countries-50m.json'), 'utf8'));
  globeGeo = { geo, countries: geo.feature(t, t.objects.countries).features };
} catch {}
const BIG_COUNTRY_CENTRES = { Russia:[90,60], Canada:[-98,56], France:[2.35,46.8], Norway:[8.5,61.5], Indonesia:[116,-2], Chile:[-71,-33], 'United States of America':[-98,39] };
for (const f of globeGeo.countries) {
  const n = f.properties.name;
  const c = BIG_COUNTRY_CENTRES[n] || globeGeo.geo.geoCentroid(f);
  GLOBE_DEST.push([n, +c[0].toFixed(2), +c[1].toFixed(2), [n], n.toLowerCase()]);
}
const globeEsc = (x) => x.replace(/[.*+?^$|()[\]\\]/g, '\\$&').replace(/[{}]/g, '\\$&');
const GLOBE_MATCHERS = GLOBE_DEST.map((d, idx) => ({
  d,
  re: new RegExp('\\b(?:' + d[4].split('|').map(globeEsc).join('|') + ')\\b', 'i'),
}));
const COUNTRY_COUNT_START = GLOBE_DEST.length - globeGeo.countries.length;

function findDestination(text, explicit = false) {
  const t = String(text || '');
  let best = null;
  GLOBE_MATCHERS.forEach(({ d, re }, idx) => {
    const m = re.exec(t);
    if (!m) return;
    // Country names in narration are proper nouns ("turkey" can be an ordinary word).
    if (!explicit && idx >= COUNTRY_COUNT_START && m[0][0] !== m[0][0].toUpperCase()) return;
    if (!best || m.index < best.index || (m.index === best.index && m[0].length > best.length)) best = { index: m.index, length: m[0].length, d };
  });
  return best ? { name: best.d[0], lon: best.d[1], lat: best.d[2], countries: [...best.d[3]] } : null;
}
function projectPlaceName() {
  const raw = projectCfg.place || projectCfg.location || projectCfg.country;
  if (typeof raw === 'string') return raw.trim();
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) return String(raw.name || raw.label || raw.country || '').trim();
  return '';
}
function configuredGlobeDestination() {
  const raw = projectCfg.place || projectCfg.location || projectCfg.country;
  if (!raw) return null;
  const obj = typeof raw === 'object' && !Array.isArray(raw) ? raw : null;
  const name = projectPlaceName();
  let d = name ? findDestination(name, true) : null;
  if (obj && obj.lon != null && obj.lat != null && Number.isFinite(+obj.lon) && Number.isFinite(+obj.lat)) {
    const lon = +obj.lon, lat = +obj.lat;
    const f = globeGeo.countries.find(c => globeGeo.geo.geoContains(c, [lon, lat]));
    d = { name: name || (f ? f.properties.name : ''), lon, lat, countries: f ? [f.properties.name] : [] };
  }
  const co = (obj && obj.country) || projectCfg.country;
  if (typeof co === 'string' && co.trim()) {
    const cd = findDestination(co, true);
    if (cd) {
      if (!d) d = { ...cd };
      else d.countries = cd.countries;
    }
  }
  if (d && name) d.name = name;
  return d;
}
const CONFIGURED_GLOBE = configuredGlobeDestination();
function globePlace(b, i) {
  if (CONFIGURED_GLOBE) return { ...CONFIGURED_GLOBE, label: CONFIGURED_GLOBE.name.toUpperCase() };
  const base = findPlace(b.text);
  let d = findDestination(b.text);
  if (!base) return null;
  if (!d || d.name === 'Europe') {
    for (let j = i + 1; j < beats.length; j++) {
      const next = findDestination(beats[j].text);
      if (next && next.name !== 'Europe') { d = next; break; }
    }
  }
  if (d) return { ...base, ...d, name: d.name, label: d.name.toUpperCase() };
  const fallback = {
    GREECE:['Greece'], NORMANDY:['France'], GIZA:['Egypt'], ROME:['Italy'], EUROPE:EUROPE_COUNTRIES,
    SCANDINAVIA:['Norway','Sweden','Denmark'], KYOTO:['Japan'], 'WESTERN FRONTIER':['United States of America']
  };
  const name = base.label.toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
  return { ...base, name, countries: fallback[base.label] || [] };
}

// 5. Generate src/10_film.js using createRhythm() from camera_presets.js
const outRel = opt('out', path.join('src', '10_film.js'));
const outPath = path.join(P, outRel);
fs.mkdirSync(path.dirname(outPath), { recursive: true });

const lines = [];
lines.push(`// Auto-generated shot list by kit.mjs plan (era: ${eraKey} — ${era.name})`);
lines.push(`// Renderable as-is; customize characters, props, or camera presets freely.`);
VARIATION.era = eraKey;
VARIATION.grade = pickVaried([era.grade, 'warm', 'golden', 'film', 'teal', 'dusk'], lru.recentGrades);
const recentMusicNums = lru.recentMusicTracks.map(t => Number(String(t).split(':v')[1])).filter(Number.isFinite);
VARIATION.musicVariant = pickVaried([0, 1, 2, 3], recentMusicNums);
lines.push(`// Variation knobs: seed=${VARIATION.seed} intro=${VARIATION.introVariant} camera=${VARIATION.cameraMix} grade=${VARIATION.grade} tr=${VARIATION.transitionStyle} chapter=${VARIATION.chapterStyle} music=v${VARIATION.musicVariant}`);
lines.push(`PROD.grade = '${VARIATION.grade}';`);
lines.push(`PROD.pack = '${VARIATION.pack}';`);
lines.push(`HERO = ${era.costumes.hero};`);
era.costumes.cast.forEach((c, idx) => {
  lines.push(`const CAST_${idx} = ${c.expr};`);
});
if (!MOTION_OFF) lines.push(...["// ---- Baseline character motion (generated by kit.mjs plan). Edit freely: manual direction wins. ----", "// MOTION.hero / MOTION.cast draw one planned character with walk-ins, gestures timed to the lines,", "// expression changes and idle head motion. stillShot() marks a deliberate still shot so QC skips it.", "const MOTION = (() => {", "  const stillShot = () => { if (typeof window !== \"undefined\" && window.__QC) window.__QC.still = true; };", "  const hero = (sp, x, y, o = {}) => {", "    const a = o.a ?? 0, d = Math.max(0.6, o.d ?? 4), end = a + d, ph = o.ph ?? 0;", "    const view0 = o.view ?? 0.35, base = o.expr || \"neutral\", react = o.react || base;", "    let px = x, walk, view = view0, walking = false, arrive = a;", "    if (o.walk) {", "      const from = o.walk === \"patrol\" ? x - 230 : o.walk === \"approach\" ? x - 250 : x - 430;", "      const to = o.walk === \"patrol\" ? x + 230 : x;", "      const w = walkTo(sp, from, to, a + 0.05 + ph * 0.3, { speed: o.walk === \"patrol\" ? 95 : 135, startView: o.walk === \"patrol\" ? 1 : 0, endView: view0 });", "      px = w.x; walk = w.walk; view = w.view; walking = walk != null; arrive = w.arrive;", "    }", "    const g0 = Math.max(a + 0.3 + ph * 0.45, Math.min(arrive + 0.15, end - 0.9));", "    const span = Math.max(0.9, end - 0.25 - g0);", "    const beats = Math.max(1, Math.min(4, Math.round(span / (2.3 + ph * 0.6))));", "    const gs = o.gestures && o.gestures.length ? o.gestures : [\"point\", \"open\", \"show\"];", "    const rest = o.armR && o.armR !== \"point\" ? o.armR : \"relax\";", "    const armR = [[a, rest]];", "    for (let k = 0; k < beats; k++) {", "      const t = g0 + span * (k + 0.12) / beats;", "      armR.push([+t.toFixed(2), gs[k % gs.length]]);", "      if (k < beats - 1 || beats === 1) armR.push([+(t + Math.min(1.5, span / beats * 0.62)).toFixed(2), k % 2 ? \"relax\" : rest]);", "    }", "    const e1 = Math.min(end - 0.3, g0 + span * (0.3 + ph * 0.25));", "    const expr = ex([[0, base], [+e1.toFixed(2), react === base ? (base === \"neutral\" ? \"think\" : \"neutral\") : react]]);", "    const nodAt = a + d * (0.3 + ph * 0.3), nd = U - nodAt;", "    let headTilt = Math.sin(U * 0.9 + ph * 6) * 0.028;", "    if (nd >= 0 && nd < 0.7) headTilt += Math.sin(nd / 0.7 * Math.PI * 2) * 0.075;", "    if (o.tilt) headTilt += o.tilt;", "    actor(sp, px, y, { view, expr, armR: walking ? \"relax\" : armR, armL: o.armL || \"relax\", headTilt, walk, s: o.s });", "  };", "  const cast = (sp, x, y, o = {}) => {", "    const a = o.a ?? 0, d = Math.max(0.6, o.d ?? 4), end = a + d, ph = o.ph ?? 0.5;", "    const view0 = o.view ?? -0.45;", "    let px = x, walk, view = view0, walking = false;", "    if (o.walk) {", "      const w = walkTo(sp, o.walk === \"patrol\" ? x + 220 : x + 380, x, a + 0.2 + ph * 0.4, { speed: o.walk === \"patrol\" ? 90 : 125, endView: view0 });", "      px = w.x; walk = w.walk; view = w.view; walking = walk != null;", "    }", "    const t1 = a + d * (0.32 + ph * 0.2), t2 = a + d * (0.66 + ph * 0.12);", "    const g = o.gesture || \"open\";", "    const armL = walking ? \"relax\" : [[a, o.armL || \"relax\"], [+t1.toFixed(2), g], [+Math.min(end - 0.1, t2 + 0.9).toFixed(2), o.armL || \"relax\"]];", "    const expr = ex([[0, o.expr || \"neutral\"], [+t2.toFixed(2), o.react || \"neutral\"]]);", "    let headTilt = Math.sin(U * 0.8 + ph * 5 + 1.7) * 0.03;", "    const nd = U - (a + d * (0.5 + ph * 0.2));", "    if (nd >= 0 && nd < 0.6) headTilt += Math.sin(nd / 0.6 * Math.PI) * 0.06 * (o.nod ?? 1);", "    actor(sp, px, y, { view, expr, armL, armR: o.armR, headTilt, walk, s: o.s });", "  };", "  return { hero, cast, still: stillShot };", "})();", "const stillShot = MOTION.still;"]);
lines.push(`const RHYTHM = createRhythm({ seed: ${(VIDEO_PLAN_SEED + eraKey.length * 17 + beats.length) % 100000} });`);
lines.push(`function nextPreset(kind, x, y, o = {}) {`);
lines.push(`  const beat = kind === 'wide' ? 'establish' : kind === 'close' ? 'detail' : kind === 'medium' ? 'travel' : kind;`);
lines.push(`  return RHYTHM.next(beat, x, y, o);`);
lines.push(`}`);
lines.push('');


// 4b. Documentary B-roll keyword + era selector (targets 35-50% environment shots, never >2-3 char shots in a row)
const BROLL_RULES = {
  ww2: [
    // Searchlights, flak and bombers over a burning city at night.
    { re: /\b(night(?:time)? (?:air )?raids?|night bombing|blitz over|air raids? (?:at night|over the city)|bombers? over the city|city under bombardment)\b/, preset: 'horizonHold', call: (tod, weather, dof) => `BROLL.ww2.nightRaid({ dof: ${dof} })` },
    { re: /\b(plane|bomber|fighter|air|overhead|sky|fly|wing|squadron)\b/, preset: 'flyover', call: (tod, weather, dof) => `BROLL.ww2.planesFormation({ tod: '${tod}', count: 7, flak: true, dof: ${dof} })` },
    { re: /\b(ship|boat|sea|ocean|surf|water|beach|ramp|shore|fleet|convoy|tide|landing)\b/, preset: 'horizonHold', call: (tod, weather, dof) => `BROLL.ww2.shipsAtSea({ tod: '${tod}', weather: '${weather}', landingCraft: true, dof: ${dof} })` },
    { re: /\b(trench|mud|wire|barbed|sandbag|trap|obstacle|frontline|dugout)\b/, preset: 'slowLateralTrack', call: (tod, weather, dof) => `BROLL.ww2.trenchTrack({ tod: '${tod}', weather: '${weather}', dof: ${dof} })` },
    { re: /\b(shell|artillery|ridge|blast|explode|erupt|cannon|bomb|horizon|fire|battle)\b/, preset: 'horizonHold', call: (tod, weather, dof) => `BROLL.ww2.artilleryHorizon({ tod: '${tod}', flashes: true, smoke: true, dof: ${dof} })` },
    { re: /\b(street|village|ruin|shattered|town|jeep|supply|rubble|city)\b/, preset: 'slowLateralTrack', call: (tod, weather, dof) => `BROLL.ww2.ruinedStreet({ tod: '${tod}', weather: '${weather}', jeep: true, dof: ${dof} })` },
    { re: /\b(searchlight|midnight|night sky|radar|blackout)\b/, preset: 'skyTilt', call: (tod, weather, dof) => `BROLL.ww2.searchlightsSky({ tod: 'night', planes: true, dof: ${dof} })` },
    { re: /\b(letter|envelope|pocket|note|home)\b/, preset: 'insertPush', call: (tod, weather, dof) => `BROLL.objectInsert({ object: 'letter', surface: 'wood', tod: '${tod}', flicker: true, dof: ${dof} })` },
    { re: /\b(radio|broadcast|message|signal|news)\b/, preset: 'insertPush', call: (tod, weather, dof) => `BROLL.objectInsert({ object: 'radio', surface: 'wood', tod: '${tod}', flicker: true, dof: ${dof} })` },
    { re: /\b(helmet|gear|steel)\b/, preset: 'insertPush', call: (tod, weather, dof) => `BROLL.objectInsert({ object: 'helmet', surface: 'mud', tod: '${tod}', weather: '${weather}', dof: ${dof} })` },
    { re: /\b(map|coast|plan|route|pin|strategy|invasion)\b/, preset: 'globeZoomIn', call: (tod, weather, dof, tExpr) => `BROLL.mapInsert({ t0: ${tExpr}, style: 'war', from: 'London', to: 'Normandy', title: 'OPERATIONS MAP' })` },
  ],
  rome: [
    { re: /\b(aqueduct|water|valley|hill|bridge)\b/, preset: 'slowLateralTrack', call: (tod, w, dof) => `BROLL.rome.aqueductPan({ tod: '${tod}', weather: '${w}', dof: ${dof} })` },
    { re: /\b(forum|senate|temple|marble|pillar|column|law|debate)\b/, preset: 'slowLateralTrack', call: (tod, w, dof) => `BROLL.rome.forumColumns({ tod: '${tod}', dof: ${dof} })` },
    { re: /\b(sea|ship|galley|fleet|mediterranean|port|sail)\b/, preset: 'horizonHold', call: (tod, w, dof) => `BROLL.rome.galleysAtSea({ tod: '${tod}', dof: ${dof} })` },
    { re: /\b(road|march|travel|journey|empire|mile)\b/, preset: 'slowLateralTrack', call: (tod, w, dof) => `BROLL.rome.romanRoad({ tod: '${tod}', dof: ${dof} })` },
    { re: /\b(scroll|letter|decree|edict|tax|record)\b/, preset: 'insertPush', call: (tod, w, dof) => `BROLL.objectInsert({ object: 'scroll', surface: 'stone', tod: '${tod}', dof: ${dof} })` },
  ],
  egypt: [
    { re: /\b(pyramid|giza|monument|tomb|stone|pharaoh)\b/, preset: 'horizonHold', call: (tod, w, dof) => `BROLL.egypt.pyramidsDawn({ tod: '${tod}', dof: ${dof} })` },
    { re: /\b(nile|river|boat|water|flood|reed|sail)\b/, preset: 'slowLateralTrack', call: (tod, w, dof) => `BROLL.egypt.nileBoats({ tod: '${tod}', dof: ${dof} })` },
    { re: /\b(temple|pillar|hall|priest|god|carve)\b/, preset: 'slowLateralTrack', call: (tod, w, dof) => `BROLL.egypt.templePillars({ tod: '${tod}', dof: ${dof} })` },
    { re: /\b(desert|sand|dune|heat|sun|dry)\b/, preset: 'slowLateralTrack', call: (tod, w, dof) => `BROLL.egypt.desertDunes({ tod: '${tod}', dof: ${dof} })` },
    { re: /\b(scroll|scribe|papyrus|record|write)\b/, preset: 'insertPush', call: (tod, w, dof) => `BROLL.objectInsert({ object: 'scroll', surface: 'stone', tod: '${tod}', dof: ${dof} })` },
  ],
  medieval: [
    { re: /\b(castle|fortress|tower|king|lord|wall|siege)\b/, preset: 'horizonHold', call: (tod, w, dof) => `BROLL.medieval.castleFog({ tod: '${tod}', weather: '${w || "fog"}', dof: ${dof} })` },
    { re: /\b(night|torch|guard|watch|dark|gate|rampart)\b/, preset: 'slowLateralTrack', call: (tod, w, dof) => `BROLL.medieval.torchWall({ tod: 'night', dof: ${dof} })` },
    { re: /\b(market|town|village|trade|coin|bread|crowd|street)\b/, preset: 'slowLateralTrack', call: (tod, w, dof) => `BROLL.medieval.marketDistance({ tod: '${tod}', dof: ${dof} })` },
    { re: /\b(field|farm|rain|harvest|mud|peasant|mill|crop)\b/, preset: 'slowLateralTrack', call: (tod, w, dof) => `BROLL.medieval.rainyFields({ tod: '${tod}', weather: '${w || "rain"}', dof: ${dof} })` },
    { re: /\b(scroll|decree|tax|letter|charter)\b/, preset: 'insertPush', call: (tod, w, dof) => `BROLL.objectInsert({ object: 'scroll', surface: 'wood', tod: '${tod}', dof: ${dof} })` },
  ],
  viking: [
    { re: /\b(ship|longship|sea|fjord|sail|raid|coast)\b/, preset: 'horizonHold', call: (tod, w, dof) => `BROLL.viking.longshipsFjord({ tod: '${tod}', dof: ${dof} })` },
    { re: /\b(snow|winter|mountain|cold|ice|north)\b/, preset: 'slowLateralTrack', call: (tod, w, dof) => `BROLL.viking.snowyMountains({ tod: '${tod}', weather: 'snow', dof: ${dof} })` },
    { re: /\b(sword|blade|hall|fire|weapon|battle)\b/, preset: 'insertPush', call: (tod, w, dof) => `BROLL.viking.meadHallFire({ tod: '${tod}', dof: ${dof} })` },
  ],
  japan: [
    { re: /\b(shrine|gate|torii|mist|fog|spirit|mountain)\b/, preset: 'horizonHold', call: (tod, w, dof) => `BROLL.japan.toriiMist({ tod: '${tod}', dof: ${dof} })` },
    { re: /\b(temple|pagoda|castle|blossom|city|kyoto|edo)\b/, preset: 'slowLateralTrack', call: (tod, w, dof) => `BROLL.japan.pagodaBlossoms({ tod: '${tod}', dof: ${dof} })` },
    { re: /\b(forest|bamboo|wind|road|path|travel)\b/, preset: 'slowLateralTrack', call: (tod, w, dof) => `BROLL.japan.bambooWind({ tod: '${tod}', dof: ${dof} })` },
  ],
  wildwest: [
    { re: /\b(canyon|desert|mesa|horizon|ride|trail)\b/, preset: 'horizonHold', call: (tod, w, dof) => `BROLL.wildwest.canyonHorizon({ tod: '${tod}', dof: ${dof} })` },
    { re: /\b(town|street|saloon|dust|sheriff|bank)\b/, preset: 'slowLateralTrack', call: (tod, w, dof) => `BROLL.wildwest.dustyMainStreet({ tod: '${tod}', dof: ${dof} })` },
    { re: /\b(sunset|dusk|evening|sky|night)\b/, preset: 'skyTilt', call: (tod, w, dof) => `BROLL.wildwest.desertSunset({ tod: 'dusk', dof: ${dof} })` },
  ],
};

for (const { era, id, re, role } of [...historyScenes].reverse()) {
  if(role==='N') continue;
  (BROLL_RULES[era] ??= []).unshift({
    re, preset: 'horizonHold', specific: true,
    call: (tod, weather, dof) => `BROLL.${era}.${id}({ tod: '${tod}', weather: '${weather}', dof: ${dof} })`,
  });
}

const GENERIC_BROLL = [
  { re: /\b(sky|dawn|dusk|sunset|sunrise|cloud|hours|day|night)\b/, preset: 'skyTilt', call: (tod, w, dof) => `BROLL.skyPass({ tod: '${tod}', weather: '${w}', dof: ${dof} })` },
  { re: /\b(watch|clock|time|hour|minute|wait)\b/, preset: 'insertPush', call: (tod, w, dof) => `BROLL.objectInsert({ object: 'watch', surface: 'wood', tod: '${tod}', dof: ${dof} })` },
  { re: /\b(compass|north|south|east|west|navigate|voyage)\b/, preset: 'insertPush', call: (tod, w, dof) => `BROLL.objectInsert({ object: 'compass', surface: 'wood', tod: '${tod}', dof: ${dof} })` },
  { re: /\b(land|hill|valley|river|rain|storm|snow|fog|mist|wind)\b/, preset: 'slowLateralTrack', call: (tod, w, dof) => `BROLL.landscapePan({ tod: '${tod}', weather: '${w}', dof: ${dof} })` },
];

function actionWeather(text, fallback, library=false) {
  if (/\b(sandstorm|sand storm|dust storm)\b/i.test(text)) return 'sand';
  if (/\b(storm|thunderstorm)\b/i.test(text)) return 'storm';
  const weather=pickWeather(text);
  if(library && weather==='smoke') return 'fog';
  if(library && weather==='dust') return 'sand';
  return weather==='none' ? fallback : weather;
}

function pickWeather(text) {
  const low = text.toLowerCase();
  if (/\b(rain|storm|wet|mud|drizzle)\b/.test(low)) return 'rain';
  if (/\b(snow|winter|frost|blizzard)\b/.test(low)) return 'snow';
  if (/\b(fog|mist|haze)\b/.test(low)) return 'fog';
  if (/\b(smoke|fire|burn|ash|shell|ruin)\b/.test(low)) return 'smoke';
  if (/\b(dust|desert|sand|dry)\b/.test(low)) return 'dust';
  return 'none';
}

const localBrollUses = new Map();
function brollKey(r) {
  try {
    const s = String(r.call('day', 'none', 'dof', '0'));
    const m = s.match(/BROLL\.[a-zA-Z0-9_]+(?:\.[a-zA-Z0-9_]+)?/);
    return m ? m[0] : s.slice(0, 32);
  } catch { return 'broll'; }
}
function pickLeastUsedRule(candidates) {
  let best = candidates[0], bestSc = -Infinity;
  for (const r of candidates) {
    const k = brollKey(r);
    const sc = -((localBrollUses.get(k) || 0) * 2.5) - Math.min(4.0, (lru.brollCounts.get(k) || 0) * 0.6) + prng() * 0.25;
    if (sc > bestSc) { bestSc = sc; best = r; }
  }
  const bk = brollKey(best);
  localBrollUses.set(bk, (localBrollUses.get(bk) || 0) + 1);
  return best;
}
function pickBrollRule(text, eraName, fallbackIdx) {
  const low = text.toLowerCase();
  const eraRules = BROLL_RULES[eraName] || [];
  const matches = [...eraRules, ...GENERIC_BROLL].filter(rule => rule.re.test(low));
  const freshEra = eraRules.filter(rule => rule.re.test(low) && !recentBroll.includes(rule));
  const fresh = matches.filter(rule => !recentBroll.includes(rule));
  if (fresh.length) return { rule: pickLeastUsedRule(freshEra.length ? freshEra : fresh), matched: true };
  const pool = [...eraRules.filter(rule => !rule.specific), ...GENERIC_BROLL]
    .filter(rule => !recentBroll.includes(rule));
  if (!pool.length) {
    const all = [...eraRules.filter(rule => !rule.specific), ...GENERIC_BROLL];
    const oldest = recentBroll.find(rule => all.includes(rule)) || all[0];
    return { rule: pickLeastUsedRule([oldest]), matched: matches.length > 0 };
  }
  return { rule: pickLeastUsedRule(pool), matched: matches.length > 0 };
}

function brollPresetExpr(presetName, dir) {
  if (presetName === 'globeZoomIn') return 'globeZoomIn()';
  if (presetName === 'flyover') return `flyover(${dir > 0 ? '-460, 460' : '460, -460'}, -120)`;
  if (presetName === 'skyTilt') return 'skyTilt(0, -240, -30)';
  if (presetName === 'insertPush') return 'insertPush(0, 0)';
  if (presetName === 'horizonHold') return `horizonHold(0, -60, { dx: ${dir > 0 ? 140 : -140} })`;
  return `slowLateralTrack(${dir > 0 ? '-420, 420' : '420, -420'}, -30)`;
}

const silPath = path.join(P, 'voice', 'silences.json');
const taggedSilences = fs.existsSync(silPath)
  ? (JSON.parse(fs.readFileSync(silPath, 'utf8').replace(/^\uFEFF/, '')).silences || [])
  : [];
const schedule = actionSchedule(taggedSilences, lru.actionLastUsed);
let usedGlobe = false;
const recentSets = [];
const recentBroll = [];
const settings = new Map(historyScenes.filter(s => s.era === eraKey).map(s => [s.id,s.setting]));
let charRun = 0;
let brollRun = 0;
let brollCount = 0;
let brollFallbackIdx = 0;
const moodCues = [];

for (let i = 0; i < beats.length; i++) {
  const b = beats[i];
  const shotLineStart = lines.length;
  const shotsBefore = emittedShots.length;
  const tExpr = i === 0 ? '0' : (b.lineId != null ? `LS(${b.lineId})` : (b.wordIdx != null ? `T(${b.wordIdx})` : b.t0.toFixed(2)));
  const place = !usedGlobe && i <= 2 ? globePlace(b, i) : null;

  const tod = pickTod(b.text);
  const weather = pickWeather(b.text);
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
    brollCount++;
    charRun = 0;
    brollRun++;
    // Allot enough narration timeline for the full slow globe intro (default 8.0 s: calm spin + zoom + 2.5 s hold),
    // merging subsequent beats into the globe shot while keeping at least 2 story shots on very short clips.
    let endIdx = i + 1;
    const minRemaining = Math.min(2, Math.max(0, beats.length - i - 1));
    const maxEndIdx = Math.max(i + 1, beats.length - minRemaining);
    while (endIdx < maxEndIdx && (beats[endIdx].t0 - b.t0) < GLOBE_CFG.duration - 0.35) {
      endIdx++;
    }
    const nextT = endIdx < beats.length ? beats[endIdx].t0 : (words.length ? words[words.length - 1].e + 0.6 : b.t0 + GLOBE_CFG.duration);
    const allotted = Math.max(3.6, +(nextT - b.t0).toFixed(2));
    const gTiming = allotted < GLOBE_CFG.duration - 0.25
      ? resolveGlobeCfg({ duration: allotted, hold: Math.min(GLOBE_CFG.hold, Math.max(1.5, allotted * 0.32)) })
      : GLOBE_CFG;
    const iv = INTRO_VARIANTS[VARIATION.introVariant] || INTRO_VARIANTS.west_arc;
    const fromLon = +(place.lon + iv.dLon).toFixed(2);
    const fromLat = +Math.max(-60, Math.min(72, place.lat + iv.dLat)).toFixed(2);
    lines.push(`// Globe intro allotted ${allotted.toFixed(2)}s (lead ${gTiming.leadIn}s + spin ${gTiming.spin}s + zoom ${gTiming.zoom}s + hold ${gTiming.hold}s)`);
    emittedShots.push({ t: b.t0, kind: 'other', line: shotLineStart });
    lines.push(`{ const a = ${tExpr};`);
    lines.push(`  cshot(a, globeZoomIn(), () => {`);
    lines.push(`    MAP.map({ t0: a, style: 'globe', cam: MAP.buildGlobeCam(a, [${fromLon}, ${fromLat}], [${place.lon}, ${place.lat}], { duration: ${gTiming.duration}, leadIn: ${gTiming.leadIn}, spin: ${gTiming.spin}, zoom: ${gTiming.zoom}, hold: ${gTiming.hold} }), cities: [{ at: [${place.lon}, ${place.lat}], name: ${JSON.stringify(place.name || '')}, cap: 1, t0: a + ${gTiming.arriveAt} }], highlight: ${JSON.stringify((place.countries || []).map(c => ({ c, col: '#ffd23f', label: false })))}, traffic: { ships: ${iv.ships}, planes: 0, cars: 0, people: 0 } });`);
    lines.push(`    BROLL.locationCard(${JSON.stringify(place.label)}, '', { pos: 'bl', alpha: ramp(U, a + ${gTiming.cardAt}, a + ${+(gTiming.cardAt + 0.45).toFixed(2)}) });`);
    lines.push(`  }, { tr: 'fade' });`);
    lines.push(`}`);
    i = endIdx - 1;
  } else {
    // Documentary rhythm in narrator mode: target ~42% B-roll (35-50%), max 2-3 character shots in a row
    const brPick = pickBrollRule(b.text, eraKey, brollFallbackIdx);
    const nextTag = taggedSilences.find(tag => tag.t >= b.t0);
    const span = Math.min(beats[i+1]?.t0 ?? Infinity,nextTag?.t ?? Infinity) - b.t0;
    const action = schedule.pick(b.text,eraKey,b.t0,span);
    const curRatio = i > 0 ? brollCount / i : 0;
    const mustBroll = !isComedyScript && charRun >= 2 && (charRun >= 3 || curRatio < 0.44);
    const wantBroll = !isComedyScript && brollRun < 2 && (
      mustBroll ||
      (brPick.matched && curRatio < 0.50 && i > 0) ||
      (i === 0 && brPick.matched) || (action && curRatio < .5)
    );

    if (wantBroll) {
      emittedShots.push({ t: b.t0, kind: 'other', line: shotLineStart });
      brollCount++;
      brollFallbackIdx++;
      charRun = 0;
      brollRun++;
      const dir = brollCount % 2 === 0 ? -1 : 1;
      if(action){
        schedule.reserve(action.id,b.t0);
        const options = {era:eraKey,tod:tod==='day'?action.tod:tod,weather:actionWeather(b.text,action.weather,action.batch)};
        const cues = action.sfx.map(([name,offset])=>({name,offset:offset*span/5}));
        lines.push(`{ const a = ${tExpr};`);
        lines.push(`  cshot(a, BROLL.actionKit.actionCamera('${action.camera || 'pan'}',{dir:${dir}}), ({u,dof}) => {`);
        lines.push(`    BROLL.action('${action.id}',{...${JSON.stringify(options)},u,dof});`);
        lines.push(`  },{shake:BROLL.silenceShakes(${JSON.stringify(cues)},a)}); }`);
        continue;
      }
      remember(recentBroll, brPick.rule);
      const presetExpr = brollPresetExpr(brPick.rule.preset, dir);
      lines.push(`{ const a = ${tExpr};`);
      lines.push(`  cshot(a, ${presetExpr}, ({ dof }) => {`);
      let generatedBroll = brPick.rule.call(tod, weather, 'dof', 'a');
      if (/object: '(letter|scroll|papyrus|note|typed|telegram|parchment|postcard)'/.test(generatedBroll)) {
        // Generated documents contain actual narration; rewrite them as period-appropriate text.
        const words = String(b.text || '').trim().split(/\s+/).filter(Boolean);
        const chosen = [];
        for (const word of words) {
          if (chosen.length && (chosen.join(' ') + ' ' + word).length > 110) break;
          chosen.push(word);
        }
        while (chosen.length > 1 && chosen.length < words.length && /^(a|an|the|and|or|of|to|in|into|as|with|your)$/i.test(chosen[chosen.length - 1])) chosen.pop();
        let docText = chosen.join(' ');
        if (docText && !/[.!?]$/.test(docText)) docText = docText.replace(/[,;:]+$/, '') + '.';
        const typed = /\b(typed|telegram|telegraph)\b/i.test(b.text);
        const eraInsert = { rome: 'rome', egypt: 'egypt', medieval: 'medieval', viking: 'viking', japan: 'japan', wildwest: 'wildwest' }[eraKey];
        const end = generatedBroll.lastIndexOf('}');
        generatedBroll = generatedBroll.slice(0, end) + ', text: ' + JSON.stringify(docText) + (typed ? ', typed: true' : '') + ' });';
        if (eraInsert) {
          generatedBroll = generatedBroll.replace('BROLL.objectInsert', 'BROLL.' + eraInsert + '.insert');
          if (eraKey === 'rome') generatedBroll = generatedBroll.replace("object: 'scroll'", "object: 'scroll'");
          if (eraKey === 'egypt') generatedBroll = generatedBroll.replace("object: 'scroll'", "object: 'papyrus'");
          if (eraKey === 'medieval') generatedBroll = generatedBroll.replace("object: 'scroll'", "object: 'parchment'");
        }
        lines.push('    ' + generatedBroll);
      } else {
        lines.push('    ' + generatedBroll + ';');
      }
      lines.push(`  });`);
      lines.push(`}`);
    } else {
      const setObj = pickSet(b.text, i);
      remember(recentSets, setObj.id);
      charRun++;
      brollRun = 0;
      const sizeCycle = i === 0 ? 'wide' : (i % 3 === 1 ? 'medium' : i % 3 === 2 ? 'close' : 'wide');
      const room = rooms[setObj.id];
      const heroX = sizeCycle === 'close' ? 0 : room?.actorX ?? -170;
      const cameraX = sizeCycle === 'wide' ? room?.cameraX ?? 0 : 0;
      const cameraY = sizeCycle === 'wide' && room ? room.cameraY + 60 : 165;
      const castX = sizeCycle === 'close' ? 560 : 170;
      lines.push(`{ const a = ${tExpr};`);
      lines.push(`  cshot(a, nextPreset('${sizeCycle}', ${cameraX}, ${cameraY}), ({ dof }) => {`);
      lines.push(`    ${setObj.call(tod, 'dof', weather)};`);
      propsPicked.forEach((pr, pi) => {
        const px = pi === 0 ? -520 : 540;
        lines.push(`    ${pr.call(px, 145)};`);
      });
      const nextBeatT = beats[i + 1]?.t0 ?? (words.length ? words[words.length - 1].e + 0.6 : b.t0 + 4);
      const shotDur = Math.max(1.0, +(nextBeatT - b.t0).toFixed(2));
      const cIdx = Math.max(0, era.costumes.cast.findIndex(c => c.role === castPicked[0].role));
      const cIdx2 = (i + 1) % Math.max(1, era.costumes.cast.length);
      const staticLines = [
        `    actor(HERO, ${heroX}, 165, { view: 0.35, expr: '${expr}', armR: ${i % 2 === 0 ? "'point'" : "'hip'"} });`,
      ];
      if (sizeCycle !== 'close') staticLines.push(`    actor(CAST_${cIdx}, ${castX}, 160, { view: -0.45, expr: 'neutral', armL: 'hip' });`);
      if (sizeCycle === 'wide' && era.costumes.cast.length > 1) staticLines.push(`    actor(CAST_${cIdx2}, 520, 145, { view: -0.4, s: 0.94, expr: 'neutral' });`);
      const m = planMotion(b.text, sizeCycle);
      const heroWalk = (m.kind === 'walkIn' || m.kind === 'approach' || m.kind === 'patrol') && sizeCycle !== 'close' ? m.kind : null;
      const gestures = GESTURE_BY_EXPR[expr] || GESTURE_BY_EXPR.neutral;
      const react = REACT_BY_EXPR[expr] || 'think';
      const castWalk = m.kind === 'patrol' ? "'patrol'" : (m.kind === 'approach' && motionRng() < 0.5 ? "'enter'" : 'null');
      const castGesture = ['open', 'show', 'shrug', 'point'][Math.floor(motionRng() * 4)];
      const castReact = ['neutral', 'happy', 'think', 'suspicious', 'worried'][Math.floor(motionRng() * 5)];
      const motionLines = [
        `    // motion: ${m.kind} (baseline; replace with your own direction if the scene needs it)`,
        `    MOTION.hero(HERO, ${heroX}, 165, { a, d: ${shotDur}, view: 0.35, expr: '${expr}', react: '${react}', armR: ${i % 2 === 0 ? "'point'" : "'hip'"}, gestures: ${JSON.stringify(gestures)}, walk: ${heroWalk ? `'${heroWalk}'` : 'null'}, ph: ${m.ph} });`,
      ];
      if (sizeCycle !== 'close') motionLines.push(`    MOTION.cast(CAST_${cIdx}, ${castX}, 160, { a, d: ${shotDur}, view: -0.45, expr: 'neutral', react: '${castReact}', armL: 'hip', gesture: '${castGesture}', walk: ${castWalk}, ph: ${+(1 - m.ph).toFixed(2)} });`);
      if (sizeCycle === 'wide' && era.costumes.cast.length > 1) motionLines.push(`    MOTION.cast(CAST_${cIdx2}, 520, 145, { a, d: ${shotDur}, view: -0.4, s: 0.94, expr: 'neutral', react: '${castReact === 'happy' ? 'grin' : 'neutral'}', gesture: '${castGesture === 'open' ? 'show' : 'open'}', ph: ${+((m.ph + 0.37) % 1).toFixed(2)} });`);
      const blockStart = lines.length;
      lines.push(...(MOTION_OFF ? staticLines : motionLines));
      emittedShots.push({ t: b.t0, kind: 'char', line: shotLineStart, blockStart, blockEnd: lines.length, staticLines, motionLines, motion: m.kind, text: b.text });
      lines.push(`  });`);
      lines.push(`}`);
    }
  }
}

// ---- Documentary silent beats -------------------------------------------------
// Tagged beats come from voice/silences.json (written by prepare_voice.py / prepare_dialogue.py).
// Each becomes its own shot that starts at the silence and shows the matching visual.
const filmDuration = (() => {
  try {
    const m = fs.readFileSync(path.join(P, 'web', 'words.js'), 'utf8').match(/DUR\s*=\s*([\d.]+)/);
    return m ? Number(m[1]) : (words.length ? words[words.length - 1].e + 1 : 0);
  } catch { return 0; }
})();

function contextBefore(t) {
  let best = beats[0] ? beats[0].text : '';
  for (const b of beats) if (b.t0 <= t + 0.05) best = b.text;
  return best || '';
}

for (const sb of taggedSilences) {
  const cues = (sb.sfx || []).map(c => ({ name: c.name, t: +(sb.t + (c.offset || 0)).toFixed(3) }));
  const visual = sb.visual || 'wind';
  const action = actions.find(a => a.id === visual || (visual==='sea' && a.id==='sea_storm'));
  const context = contextBefore(sb.t);
  const time = pickTod(context);
  const weather = pickWeather(context);
  const tod = time==='day' && action && !/\bday\b/i.test(context) ? action.tod : time;
  const conditions = action ? actionWeather(context,action.weather,action.batch) : weather;
  lines.push('');
  emittedShots.push({ t: sb.t, kind: 'other', line: lines.length });
  lines.push('// [SILENCE] ' + sb.t.toFixed(2) + '-' + sb.end.toFixed(2) + ' s: narrator pauses; SFX ' + ((sb.sfx || []).map(c => c.name).join(', ') || 'none') + '; visual ' + visual);
  lines.push('{ const a = ' + sb.t.toFixed(3) + ';');
  const camera = action?.camera ? `BROLL.actionKit.actionCamera('${action.camera}')` : 'horizonHold(0, -40, { dx: 120 })';
  lines.push(`  cshot(a, ${camera}, ({ u, dof }) => {`);
  if(schedule.repeats.has(sb)){
    console.warn('Repeated visual '+visual+' at '+sb.t+'s: using an environment cutaway with the original audio.');
    lines.push('    BROLL.landscapePan({ ...'+JSON.stringify({tod,weather:conditions})+', dof });');
  } else {
    lines.push('    BROLL.silenceBeat({ ...' + JSON.stringify({dur:sb.dur,visual,cues,tod,weather:conditions,era:eraKey}) + ', t0:a, u, dof });');
  }
  lines.push("  }, { tr: 'cut', shake: BROLL.silenceShakes(" + JSON.stringify(cues) + ", a) });");
  lines.push('}');
}

// Suggestions: dramatic moments without a tagged silence, about one per 60-90 s.
const DRAMATIC = [
  ...actions.filter(a=>!a.batch || supportsEra(a,eraKey)).reverse().map(action => ({
    re: action.re,
    tag: '[silence: 5 visual=' + action.id + ' sfx=' + action.sfx.map(([name,t]) => name+'@'+t).join(',') + ']',
    visual: action.id,
  })),
  { re: /\b(bombers?|air raid|bombing|bombs? (fall|drop)|planes overhead)\b/i, tag: '[silence: 5 sfx=bomber_flyover,bomb_whistle,explosion_near]', visual: 'bomber' },
  { re: /\b(gunfire|firefight|machine guns?|rifles?|volley|under fire|battle rages|exchange fire)\b/i, tag: '[silence: 4 sfx=firefight_ambience,rifle_volley,machine_gun_burst]', visual: 'firefight' },
  { re: /\b(drag(ged|ging)?|haul(ed|ing)?|pull(ed|ing)? (the )?(ropes?|stones?|blocks?)|sledges?|limestone blocks?)\b/i, tag: '[silence: 5 sfx=stone_drag,rope_creak,crowd_heave,heavy_breathing]', visual: 'stone' },
  { re: /\b(artillery|shelling|barrage|cannons?)\b/i, tag: '[silence: 4 sfx=artillery_distant,explosion_far]', visual: 'artillery' },
  { re: /\b(march(ed|ing)?|columns? of soldiers|boots)\b/i, tag: '[silence: 4 sfx=footsteps_march,wind]', visual: 'march' },
  { re: /\b(cavalry|gallop|horses charge)\b/i, tag: '[silence: 4 sfx=horse_gallop]', visual: 'gallop' },
  { re: /\b(swords?|clash|battle cry|charge)\b/i, tag: '[silence: 4 sfx=crowd_battle_cry,sword_clash]', visual: 'battle' },
  { re: /\b(storm|waves|open sea)\b/i, tag: '[silence: 4 sfx=sea_waves,wind]', visual: 'sea' },
];
const suggestions = [];
{
  const spacing = 75;
  let lastT = -spacing;
  const ordered = [...beats].sort((a, b) => a.t0 - b.t0);
  for (let i = 0; i < ordered.length; i++) {
    const b = ordered[i];
    const ancient = ['rome','greece','medieval','viking','egypt'].includes(eraKey);
    const dramatic = orderByChannelLru(DRAMATIC, lru.actionLastUsed, d => canonicalAction(d.visual));
    let rule = dramatic.find(d => d.re.test(b.text));
    if (ancient && (!rule || rule.visual === 'firefight' || rule.visual === 'battle')) {
      if (/\bvolley\b/i.test(b.text)) rule = DRAMATIC.find(d => d.visual === 'arrow_volley');
      else if (/\b(battle|charge|clash|combat)\b/i.test(b.text)) rule = DRAMATIC.find(d => d.visual === 'battle_ancient');
    }
    if (!rule) continue;
    const at = i + 1 < ordered.length ? ordered[i + 1].t0 : (filmDuration || b.t0 + 4);
    if (taggedSilences.some(sb => Math.abs(sb.t - at) < 8)) continue;
    if (at - lastT < 60) continue;
    if (taggedSilences.length && taggedSilences.some(sb => Math.abs(sb.t - at) < spacing)) continue;
    if (filmDuration && at > filmDuration - 3) continue;
    if (!schedule.available(rule.visual,at)) continue;
    schedule.reserve(rule.visual,at);
    suggestions.push({ after: b.text.slice(0, 90), t: +at.toFixed(2), tag: rule.tag, visual: rule.visual });
    lastT = at;
  }
}
if (suggestions.length) {
  lines.push('');
  lines.push('// Suggested silent beats (not inserted automatically). Add the tag to script.txt after the sentence,');
  lines.push('// then rerun prepare_voice.py (or prepare_dialogue.py) and plan:');
  for (const sg of suggestions) lines.push('//   ~' + sg.t.toFixed(2) + ' s after "' + sg.after.replace(/\s+/g, ' ') + '": ' + sg.tag);
}
fs.mkdirSync(path.join(P, 'out'), { recursive: true });
fs.writeFileSync(path.join(P, 'out', 'silence_suggestions.json'), JSON.stringify({ tagged: taggedSilences, suggestions }, null, 2) + '\n');

// LY-170: resolve per-scene motion overrides now that every shot (including silences) is known.
// Shot numbers follow render order (shots sorted by start time).
{
  const order = emittedShots.map((s, k) => ({ ...s, k })).sort((x, y) => (x.t - y.t) || (x.k - y.k));
  const edits = [];
  order.forEach((s, n) => {
    if (s.kind !== 'char') return;
    const shotNo = n + 1;
    const rule = sceneRuleFor(shotNo, s.t);
    const wantStatic = MOTION_OFF || (rule && (rule.motion === 'none' || rule.static === true));
    const entry = { shot: shotNo, t: +s.t.toFixed(2), motion: wantStatic ? 'none' : s.motion, source: rule ? 'project.json' : (MOTION_OFF ? 'motion-off' : 'auto') };
    if (wantStatic && !MOTION_OFF) edits.push({ s, lines: ['    stillShot(); // deliberate still shot (project.json)', ...s.staticLines] });
    else if (!wantStatic && rule && typeof rule.motion === 'string' && ['walkIn', 'approach', 'patrol', 'gesture', 'react'].includes(rule.motion)) {
      const repl = s.motionLines.map(l => l.replace(/\/\/ motion: \w+/, '// motion: ' + rule.motion + ' (project.json)'));
      repl[1] = repl[1].replace(/walk: (?:'\w+'|null)/, 'walk: ' + (['walkIn', 'approach', 'patrol'].includes(rule.motion) ? "'" + rule.motion + "'" : 'null'));
      edits.push({ s, lines: repl });
      entry.motion = rule.motion;
    }
    motionLog.push(entry);
  });
  for (const e of edits.sort((x, y) => y.s.blockStart - x.s.blockStart)) lines.splice(e.s.blockStart, e.s.blockEnd - e.s.blockStart, ...e.lines);
}
// ---- LY-171: cartoon date / event captions (same hud() time tag as the hand-built Rome example) ----
const captionLog = [];
{
  const capCfg = projectCfg.captions;
  const capOff = capCfg === 'none' || capCfg === false || opt('captions', null) === 'none';
  const capRng = mulberry32((VIDEO_PLAN_SEED ^ 0x27d4eb2f) >>> 0);
  const blocks = [];
  lines.forEach((l, idx) => { if (/^\{ const a = /.test(l)) blocks.push(idx); });
  const order = emittedShots.map((s, k) => ({ ...s, k })).sort((x, y) => (x.t - y.t) || (x.k - y.k));
  const aligned = blocks.length === emittedShots.length;
  if (!aligned) console.warn('Captions: ' + blocks.length + ' shot blocks vs ' + emittedShots.length + ' planned shots; captions skipped.');
  const shotNoOf = new Map();
  order.forEach((s, n) => shotNoOf.set(s.k, n + 1));
  const blockOfShot = new Map();
  emittedShots.forEach((s, k) => blockOfShot.set(shotNoOf.get(k), blocks[k]));
  const endOfShot = (n) => (n < order.length ? order[n].t : (filmDuration || order[n - 1].t + 4));

  const NUMW = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };
  const ORD = '(?:\\d{1,2}(?:st|nd|rd|th)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth)';
  const MON = '(?:January|February|March|April|May|June|July|August|September|October|November|December)';
  const EVENTS = /\b(?:the\s+)?(Magna Carta|Declaration of Independence|D-Day|D Day|Boston Massacre|Great Fire(?:\s+of\s+[A-Z][a-z]+)?|Black Death|Black Plague|Great Plague|French Revolution|Industrial Revolution|American Revolution|Civil War|World War (?:One|Two|I|II|1|2)|Great Depression|Gold Rush|Boston Tea Party|Gunpowder Plot|Hundred Years'? War|Trojan War|Punic Wars?|Crusades?|Reformation|Renaissance|Middle Ages|Bronze Age|Iron Age|Stone Age|Ice Age|Dark Ages|Fall of (?:Rome|Constantinople)|Siege of [A-Z][a-z]+|Battle of [A-Z][a-z]+(?:\s+[A-Z][a-z]+)?|Norman Conquest|Salem Witch Trials|Dust Bowl)\b/;
  function detectCaption(text) {
    const t = String(text || '');
    let m;
    if ((m = t.match(/\b(\d{1,4})\s*(A\.?\s?D\.?|B\.?\s?C\.?(?:E\.?)?|C\.?\s?E\.?)(?![a-z])/))) {
      const era = m[2].replace(/[.\s]/g, '').toUpperCase();
      return { main: m[1] + ' ' + (era === 'AD' ? 'A.D.' : era === 'BC' ? 'B.C.' : era === 'BCE' ? 'B.C.E.' : 'C.E.'), kind: 'year' };
    }
    if ((m = t.match(new RegExp('\\b(' + ORD + ')[- ]century(\\s+B\\.?C\\.?(?:E\\.?)?)?(?![a-z])', 'i')))) {
      return { main: m[1].toUpperCase() + ' CENTURY' + (m[2] ? ' B.C.' : ''), kind: 'century' };
    }
    if ((m = t.match(/\b(\d{3,4})s\b/)) && +m[1] >= 500) return { main: m[1] + 's', kind: 'year' };
    if ((m = t.match(/\b(?:in|by|around|year)\s+(\d{3,4})\b/i)) || (m = t.match(/\b(1\d{3}|20[0-2]\d)\b/))) {
      const y = +m[1];
      if (y >= 500 && y <= 2029) return { main: String(y), kind: 'year' };
    }
    if ((m = t.match(/\b(Day|Night|Year)\s+(\d{1,3}|one|two|three|four|five|six|seven|eight|nine|ten)\b/i))) {
      const n = /^\d+$/.test(m[2]) ? m[2] : NUMW[m[2].toLowerCase()];
      return { main: m[1].toUpperCase() + ' ' + n, kind: 'day' };
    }
    if ((m = t.match(new RegExp('\\b' + MON + '\\s+\\d{1,2}(?:st|nd|rd|th)?(?:,?\\s+\\d{3,4})?'))) || (m = t.match(new RegExp('\\b\\d{1,2}(?:st|nd|rd|th)?\\s+(?:of\\s+)?' + MON + '(?:,?\\s+\\d{3,4})?')))) {
      return { main: m[0].toUpperCase(), kind: 'date' };
    }
    if ((m = t.match(EVENTS))) return { main: m[0].replace(/^the\s+/i, '').toUpperCase(), kind: 'event' };
    if ((m = t.match(/\b(?:at|by|before|after)\s+(dawn|dusk|midnight|sunrise|sunset|nightfall|noon)\b/i))) return { main: m[1].toUpperCase(), kind: 'time' };
    return null;
  }
  // Short noun-phrase captions only. Never cut a sentence into a verb fragment.
  const PLACE_NAMES = ['Athens','Greece','Normandy','Omaha Beach','England','London','York','Paris','France','Rome','Italy','Pompeii','Herculaneum','Giza','Egypt','Cairo','Memphis','Alexandria','Thebes','Europe','Scandinavia','Norway','Denmark','Sweden','Iceland','Lindisfarne','Japan','Kyoto','Edo','Tokyo','Osaka','Texas','Arizona','Tombstone','Dodge City','Kansas','Nevada','California','China','India','Persia','Baghdad','Constantinople','Byzantium','Jerusalem','Turkey','Russia','Moscow','Germany','Berlin','Spain','Madrid','Portugal','Poland','Warsaw','Austria','Vienna','Babylon','Carthage','Troy','Sparta','Mycenae','Crete','Runnymede','Hastings','Agincourt','Waterloo','Britain','Scotland','Ireland','Wales','America','New York','Boston','Philadelphia','Washington','Mexico','Peru','Machu Picchu','Tenochtitlan','Vietnam','Korea','Australia','Africa','Asia','Nile','Thames'];
  const NOT_PLACES = new Set(['january','february','march','april','may','june','july','august','september','october','november','december','monday','tuesday','wednesday','thursday','friday','saturday','sunday','king','queen','emperor','pharaoh','lord','sir','day','night','year','ad','bc','the']);
  function placeOf(text) {
    // Prefer the first actual place mentioned, using known names.
    let best = null;
    for (const name of PLACE_NAMES) {
      const m = new RegExp('\\b' + name + '\\b', 'i').exec(text);
      if (m && (!best || m.index < best.index)) best = { index: m.index, name };
    }
    if (best) return best.name.toUpperCase();
    // Otherwise a capitalized name directly after a location preposition.
    const re = /\b(?:in|at|near|across|through|toward|towards|into|on to|outside|inside|around)\s+(?:the\s+)?([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)/g;
    let m;
    while ((m = re.exec(text))) {
      const words = m[1].split(/\s+/);
      if (NOT_PLACES.has(words[0].toLowerCase())) continue;
      return m[1].toUpperCase();
    }
    const pl = projectCfg.place || projectCfg.location;
    return projectPlaceName().toUpperCase();
  }
  function captionLines(c) {
    const text = String(c.text || '');
    const ev = text.match(EVENTS);
    const place = placeOf(text);
    if (ev) {
      const name = ev[1].toUpperCase();
      if (c.kind !== 'event' && c.kind !== 'time') return [c.main, name];
      return place ? [name, place] : [name];
    }
    // Rome style: "DAWN" / "ROMA · 26 A.D."; for a year: year first, place below.
    return place ? [c.main, place] : [c.main];
  }

  const beatTextAt = (t) => { let best = beats[0] ? beats[0].text : ''; for (const b of beats) if (b.t0 <= t + 0.05) best = b.text; return best; };
  let chosen = [];
  let detected = [];
  if (aligned && !capOff) {
    if (Array.isArray(capCfg)) {
      for (const c of capCfg) {
        if (!c || !c.text) continue;
        let n = c.shot != null ? Number(c.shot) : null;
        if (n == null && c.t != null) {
          n = 1;
          order.forEach((s, i) => { if (s.t <= Number(c.t) + 0.05) n = i + 1; });
        }
        if (!n || n < 1 || n > order.length) continue;
        const parts = Array.isArray(c.text) ? c.text : String(c.text).split(/\s*\|\s*/);
        chosen.push({ shot: n, lines: parts.map(x => String(x).toUpperCase()).slice(0, 2), source: 'project.json' });
      }
    } else {
      order.forEach((s, i) => {
        const n = i + 1;
        const text = s.kind === 'char' && s.text ? s.text : beatTextAt(s.t);
        const d = detectCaption(text);
        if (d) detected.push({ shot: n, t: s.t, ...d, text });
      });
      let lastT = -Infinity, lastShot = -Infinity;
      for (const c of detected) {
        if (c.t - lastT < 20 || c.shot - lastShot < 3) continue;
        chosen.push({ shot: c.shot, t: c.t, lines: captionLines(c), source: 'auto', kind: c.kind });
        lastT = c.t; lastShot = c.shot;
      }
    }
  }
  // Map scenes use the Rome globe's own white title label. Other scenes keep the dark hud.
  const nowYear = new Date().getFullYear();
  const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  function timeAgo(text) {
    const t = String(text ?? '');
    const rel = t.match(/\b(?:about\s+|around\s+)?(\d[\d,]*)\s+years\s+ago\b/i);
    if (rel) return rel[0].toLowerCase();
    const d = detectCaption(t);
    if (!d) {
      if (/^\d{1,4}$/.test(t.trim())) return ago(+t.trim());
      return '';
    }
    if (d.kind === 'year') {
      const m = d.main.match(/^(\d+)(?:\s+(A\.D\.|B\.C\.|B\.C\.E\.|C\.E\.))?$/);
      if (m) return ago(+m[1], /B/.test(m[2] || ''));
      const decade = d.main.match(/^(\d+)s$/);
      if (decade) return decade[1] + 's';
    }
    if (d.kind === 'century') return d.main.toLowerCase().toUpperCase().replace(/\s*B\.C\.$/, ' B.C.').replace(' CENTURY',' century');
    if (d.kind === 'date') {
      const y = d.main.match(/\b(1\d{3}|20\d{2})\b/);
      if (y) return ago(+y[1]);
    }
    return '';
  }
  function ago(year, bc = false) {
    const diff = bc ? nowYear + year - 1 : nowYear - year;
    if (diff <= 0) return String(year) + (bc ? ' B.C.' : '');
    let rounded = diff;
    const step = diff >= 1000 ? 100 : diff >= 100 ? 10 : diff >= 20 ? 5 : 1;
    rounded = Math.round(diff / step) * step;
    return rounded + 0 === diff ? fmt(diff) + (diff === 1 ? ' year ago' : ' years ago') : 'about ' + fmt(rounded) + ' years ago';
  }
  for (let n = 1; n <= (aligned ? order.length : 0); n++) {
    const start = blockOfShot.get(n);
    if (start == null) continue;
    let end = lines.length;
    for (let j = start + 1; j < lines.length; j++) if (/^\{ const a = /.test(lines[j]) || /^\/\/ \[SILENCE\]/.test(lines[j])) { end = j; break; }
    const mi = lines.findIndex((l, j) => j > start && j < end && /^\s*MAP\.map\(\{/.test(l));
    if (mi < 0) continue;
    const l = lines[mi];
    const city = l.match(/cities: \[\{ at: \[[^\]]+\], name: ("(?:[^"\\]|\\.)*"), cap: 1, t0: a \+ ([\d.]+) \}\]/);
    const explicit = chosen.find(c => c.shot === n && c.source === 'project.json');
    const shotStart = order[n - 1].t, shotEnd = endOfShot(n);
    const projectTime = projectCfg.date ?? projectCfg.year ?? projectCfg.period ?? '';
    let sub = '';
    if (projectTime !== '') sub = timeAgo(String(projectTime)) || String(projectTime);
    if (!sub) {
      const merged = beats.filter(bt => bt.t0 >= shotStart - 0.05 && bt.t0 < shotEnd - 0.05);
      for (const bt of merged) { sub = timeAgo(bt.text); if (sub) break; }
    }
    if (!sub) {
      for (const bt of beats) { sub = timeAgo(bt.text); if (sub) break; }
    }
    if (explicit) {
      const parts = explicit.lines;
      const datePart = parts.find(x => timeAgo(x));
      const namePart = parts.find(x => x !== datePart);
      if (parts.length === 2) {
        const firstDate = timeAgo(parts[0]);
        const secondDate = timeAgo(parts[1]);
        explicit.globe = firstDate && !secondDate
          ? { text: parts[1], sub: firstDate }
          : { text: parts[0], sub: secondDate || parts[1] };
      } else {
        explicit.globe = { text: namePart || parts[0], sub: namePart ? timeAgo(datePart) : sub };
      }
    }
    const timing = city ? +city[2] : 0;
    const placeName = city ? JSON.parse(city[1]) : '';
    let next = l.replace(/highlight: (\[.*?\]), traffic:/, (all, arr) => {
      try {
        const hs = JSON.parse(arr);
        const when = Math.max(0, +(timing - 1).toFixed(2));
        return 'highlight: [' + hs.map(h => '{ c: ' + JSON.stringify(h.c) + ', t0: a + ' + when + ", col: '#ffd23f', label: false }").join(', ') + '], traffic:';
      } catch { return all; }
    });
    if (!capOff && (explicit || (!Array.isArray(capCfg) && placeName))) {
      const title = explicit ? explicit.globe : { text: placeName.toUpperCase(), sub };
      next = next.replace('traffic: {', 'title: { text: ' + JSON.stringify(title.text.toUpperCase()) + (title.sub ? ', sub: ' + JSON.stringify(title.sub) : '') + ', t0: a + ' + timing + ' }, traffic: {');
    }
    lines[mi] = next;
  }

  // Seeded placement within the Rome hud() look: top-left (Rome default) or top-right. Never bottom-left (location card).
  const inserts = [];
  for (const c of chosen) {
    const start = blockOfShot.get(c.shot);
    if (start == null) continue;
    let end = lines.length;
    for (let j = start + 1; j < lines.length; j++) if (/^\{ const a = /.test(lines[j]) || /^\/\/ \[SILENCE\]/.test(lines[j])) { end = j; break; }
    let close = -1;
    for (let j = end - 1; j > start; j--) { if (/^\s*\}\s*[,)]/.test(lines[j])) { close = j; break; } }
    if (close < 0) continue;
    const right = capRng() < 0.45;
    const y = 40 + Math.floor(capRng() * 3) * 8;
    const s0 = order[c.shot - 1];
    if (lines.slice(start, close).some(l => /^\s*MAP\.map\(\{/.test(l) && /title: \{ text:/.test(l)) ||
        (capOff === false && lines.slice(start, close).some(l => /^\s*MAP\.map\(\{ t0: a, style: 'globe'/.test(l)))) {
      const mapLine = lines.slice(start, close).find(l => /^\s*MAP\.map\(\{/.test(l));
      const tm = mapLine.match(/title: \{ text: ("(?:[^"\\]|\\.)*")(?:, sub: ("(?:[^"\\]|\\.)*"))?/);
      captionLog.push({ shot: c.shot, t: +s0.t.toFixed(2), lines: tm ? [JSON.parse(tm[1]), ...(tm[2] ? [JSON.parse(tm[2])] : [])] : c.lines, position: 'top-center', style: 'globe-white', source: c.source });
      continue;
    }
    const dur = Math.max(1.6, Math.min(4.0, endOfShot(c.shot) - s0.t - 0.2));
    const width = Math.round(Math.max(...c.lines.map(l => l.length)) * 34 + 52);
    const opt = right ? ', { x: ' + Math.max(1000, 1864 - width) + ', y: ' + y + ' }' : (y !== 44 ? ', { y: ' + y + ' }' : '');
    const codeLine = '    hud(' + JSON.stringify(c.lines) + ', a + 0.15, a + ' + (dur + 0.15).toFixed(2) + opt + '); // caption (Rome hud style)' + (c.source === 'project.json' ? ' from project.json' : '');
    inserts.push({ at: close, code: codeLine });
    captionLog.push({ shot: c.shot, t: +s0.t.toFixed(2), lines: c.lines, position: right ? 'top-right' : 'top-left', source: c.source });
  }
  for (const ins of inserts.sort((x, y) => y.at - x.at)) lines.splice(ins.at, 0, ins.code);
  fs.mkdirSync(path.join(P, 'out'), { recursive: true });
  fs.writeFileSync(path.join(P, 'out', 'plan_captions.json'), JSON.stringify({ captions: capOff ? 'none' : (Array.isArray(capCfg) ? 'project.json' : 'auto'), detected: detected.map(d => ({ shot: d.shot, t: +d.t.toFixed(2), text: d.main, kind: d.kind })), emitted: captionLog }, null, 2) + '\n');
}
fs.writeFileSync(outPath, lines.join('\n') + '\n');

// Also write a starter sound.json with mood cues if none exists
const soundPath = path.join(P, 'sound.json');
if (!fs.existsSync(soundPath)) {
  const soundCfg = {
    music: { mood: era.mood, variant: VARIATION.musicVariant, seed: VARIATION.seed, sections: moodCues },
    musicDb: -16,
    duckDb: -10,
    sfx: [],
  };
  fs.writeFileSync(soundPath, JSON.stringify(soundCfg, null, 2) + '\n');
} else if (channelName || seedArg !== null) {
  try {
    const existing = JSON.parse(fs.readFileSync(soundPath, 'utf8').replace(/^\uFEFF/, ''));
    existing.music = { ...(existing.music || { mood: era.mood }), variant: VARIATION.musicVariant, seed: VARIATION.seed };
    fs.writeFileSync(soundPath, JSON.stringify(existing, null, 2) + '\n');
  } catch {}
}

fs.mkdirSync(path.join(P, 'out'), { recursive: true });
fs.writeFileSync(path.join(P, 'out', 'plan_variation.json'), JSON.stringify({ ...VARIATION, globe: GLOBE_CFG }, null, 2) + '\n');
fs.writeFileSync(path.join(P, 'out', 'plan_motion.json'), JSON.stringify({ motion: MOTION_OFF ? 'none' : 'auto', shots: motionLog }, null, 2) + '\n');
const brollPct = beats.length > 0 ? ((brollCount / beats.length) * 100).toFixed(1) : '0.0';
console.log(`Planned ${beats.length} shots for era "${eraKey}" (${era.name}) -> ${outPath}`);
console.log(`Variation: seed=${VARIATION.seed} intro=${VARIATION.introVariant} grade=${VARIATION.grade} camera=${VARIATION.cameraMix} music=${era.mood}:v${VARIATION.musicVariant}${channelName ? ' (channel=' + channelName + ', prior=' + lru.videoCount + ')' : ''}`);
console.log(`Documentary B-roll: ${brollCount}/${beats.length} (${brollPct}%), Globe intro: ${usedGlobe ? 'yes' : 'no'}, mood sections: ${moodCues.map(m => m.mood + '@' + m.t + 's').join(', ')}`);
