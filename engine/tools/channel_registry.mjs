import { canonicalAction } from './action_schedule.mjs';
// Per-channel render history & cross-video uniqueness checker (dependency-free, Node 20+, Windows-safe).
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const DEFAULT_REGISTRY_DIR = path.resolve(HERE, '..', '..', 'channel_registry');

export function slugifyChannel(name) {
  return String(name || 'default')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'default';
}

export function registryPathFor(channelName, registryDir = DEFAULT_REGISTRY_DIR) {
  return path.join(path.resolve(registryDir), slugifyChannel(channelName) + '.json');
}

export function loadChannelHistory(channelName, registryDir = DEFAULT_REGISTRY_DIR) {
  const file = registryPathFor(channelName, registryDir);
  if (!fs.existsSync(file)) {
    return { channel: String(channelName || 'default'), slug: slugifyChannel(channelName), updatedAt: null, videos: [] };
  }
  try {
    const data = JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, ''));
    if (!Array.isArray(data.videos)) data.videos = [];
    return data;
  } catch {
    return { channel: String(channelName || 'default'), slug: slugifyChannel(channelName), updatedAt: null, videos: [] };
  }
}

export function saveChannelHistory(history, registryDir = DEFAULT_REGISTRY_DIR) {
  const dir = path.resolve(registryDir);
  fs.mkdirSync(dir, { recursive: true });
  const file = registryPathFor(history.channel || history.slug, dir);
  history.updatedAt = new Date().toISOString();
  fs.writeFileSync(file, JSON.stringify(history, null, 2) + '\n');
  return file;
}

export function readProjectConfig(projectDir) {
  const p = path.join(path.resolve(projectDir), 'project.json');
  if (!fs.existsSync(p)) return {};
  try {
    return JSON.parse(fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, ''));
  } catch {
    return {};
  }
}

export function resolveChannelName(projectDir, explicitChannel = null) {
  if (explicitChannel) return String(explicitChannel).trim();
  const cfg = readProjectConfig(projectDir);
  if (cfg.channel) return String(cfg.channel).trim();
  return null;
}

export function stripScriptTags(raw) {
  return String(raw || '')
    .replace(/\[silence:[^\]]*\]/gi, ' ')
    .replace(/\[(beat|awkward)(:[^\]]*)?\]/gi, ' ')
    .replace(/^[A-Z][A-Z0-9_ ]{0,18}:\s*/gm, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function splitSentences(text) {
  return String(text || '')
    .split(/(?<=[.!?])\s+|\n+/)
    .map(s => s.trim())
    .filter(Boolean);
}

export function normalizeSentence(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s']/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function hashSentence(norm) {
  return crypto.createHash('sha1').update(norm).digest('hex').slice(0, 12);
}

export function classifyTitlePattern(title) {
  const t = String(title || '').trim().toLowerCase();
  if (!t) return 'unknown';
  if (/^what if\b/.test(t)) return 'what_if';
  if (/^why\b/.test(t)) return 'why_question';
  if (/^how\b/.test(t)) return 'how_explainer';
  if (/\b(worst|deadliest|craziest|strangest|dumbest|most absurd)\b/.test(t)) return 'superlative_list';
  if (/^the\s+(real|true|hidden|untold|bizarre|insane)\b/.test(t)) return 'the_adj_story';
  if (/\b(myth|lie|wrong|fake|never happened)\b/.test(t)) return 'myth_debunk';
  if (/\b(day in the life|woke up|survive|living as)\b/.test(t)) return 'pov_survival';
  if (/\bvs\.?\b/.test(t)) return 'versus';
  return 'narrative_custom';
}

function titleTokens(title) {
  const stop = new Set(['the', 'a', 'an', 'of', 'in', 'to', 'and', 'or', 'for', 'on', 'at', 'with', 'how', 'why', 'what', 'if', 'you', 'your', 'was', 'were', 'is', 'are', 'that', 'this']);
  return new Set(
    String(title || '')
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter(w => w.length > 2 && !stop.has(w))
  );
}

function jaccard(a, b) {
  if (!a.size || !b.size) return 0;
  let inter = 0;
  for (const x of a) if (b.has(x)) inter++;
  const uni = a.size + b.size - inter;
  return uni > 0 ? inter / uni : 0;
}

/** Extract sets, B-roll, action scenes, shot order, music, variation knobs, and sentence hashes from a project. */
export function extractVideoFingerprint(projectDir, explicitChannel = null) {
  const P = path.resolve(projectDir);
  const cfg = readProjectConfig(P);
  const channel = explicitChannel || cfg.channel || 'default';
  const id = cfg.id || path.basename(P);
  const title = cfg.title || path.basename(P);

  // Variation file written by plan_film.mjs (if present)
  const varPath = path.join(P, 'out', 'plan_variation.json');
  let variation = {};
  if (fs.existsSync(varPath)) {
    try { variation = JSON.parse(fs.readFileSync(varPath, 'utf8').replace(/^\uFEFF/, '')); } catch {}
  }

  // Parse src/10_film.js
  const filmPath = path.join(P, 'src', '10_film.js');
  const filmSrc = fs.existsSync(filmPath) ? fs.readFileSync(filmPath, 'utf8') : '';
  const shotSequence = [];
  const sets = new Set();
  const broll = new Set();
  const actionScenes = new Set();

  // Parse shots, ignoring camera helpers and location-card overlays.
  const shotChunks = filmSrc.split(/\bc?shot\s*\(/).slice(1);
  const actionSequence = [];
  for (const chunk of shotChunks) {
    const body = chunk.split(/\n\s*\/\/ (?:Shot \d+:|\[SILENCE\])/)[0];
    if (/MAP\.map\s*\(/.test(body)) {
      const m = body.match(/locationCard\(\s*['"]([^'"]+)['"]|title:\s*\{\s*text:\s*['"]([^'"]+)['"]/);
      const label = (m && (m[1] || m[2])) ? (m[1] || m[2]) : 'GLOBE';
      shotSequence.push('globe:' + label);
      broll.add('globe:' + label);
      continue;
    }
    const direct = body.match(/\b(?:BROLL\.|actionKit\.)?action\s*\(\s*['"]([^'"]+)['"]/);
    const silence = body.match(/\b(?:BROLL\.)?silenceBeat\s*\(([\s\S]*)/);
    let actionId = direct ? direct[1] : null;
    if (!actionId && silence) {
      const visual = silence[1].match(/(?:^|[\s,{])['"]?visual['"]?\s*:\s*['"]([^'"]+)['"]/);
      actionId = visual ? visual[1] : null;
    }
    if (actionId) {
      const id = canonicalAction(actionId);
      shotSequence.push('action:' + id);
      actionScenes.add(id);
      actionSequence.push(id);
      continue;
    }
    const brM = [...body.matchAll(/BROLL\.([a-zA-Z0-9_]+)(?:\.([a-zA-Z0-9_]+))?\s*\(/g)]
      .find(m => !['locationCard','actionKit','silenceShakes'].includes(m[1]));
    if (brM) {
      const key = brM[0].replace(/\s*\($/, '');
      shotSequence.push(key);
      broll.add(key);
      continue;
    }
    const histM = body.match(/\bERA\.history\s*\(\s*['"]([^'"]+)['"]/);
    if (histM) {
      const key = 'ERA.history:' + histM[1];
      shotSequence.push(key);
      sets.add(key);
      continue;
    }
    const setM = body.match(/\b(MEDIEVAL|VIKING|JAPAN|WILDWEST|WW2|SET|S|HIST|ERA\.[A-Z0-9_]+|HISTORY\.[a-zA-Z0-9_]+)\.([a-zA-Z0-9_]+)\s*\(/);
    if (setM) {
      const key = setM[1] + '.' + setM[2];
      shotSequence.push(key);
      sets.add(key);
      continue;
    }
    const legacy = body.match(/\bhistoryScene\s*\(\s*['"]([^'"]+)['"]/);
    if (legacy) {
      shotSequence.push('history:' + legacy[1]);
      sets.add('history:' + legacy[1]);
      continue;
    }
    shotSequence.push('custom');
  }

  // Parse sound.json
  const soundPath = path.join(P, 'sound.json');
  let musicMoods = [];
  let musicTrack = 'unknown';
  if (fs.existsSync(soundPath)) {
    try {
      const s = JSON.parse(fs.readFileSync(soundPath, 'utf8').replace(/^\uFEFF/, ''));
      const primary = s.music?.mood || 'epic';
      const variant = s.music?.variant ?? 0;
      const sections = Array.isArray(s.music?.sections) ? s.music.sections.map(x => x.mood) : [primary];
      musicMoods = [...new Set(sections)];
      musicTrack = primary + ':v' + variant;
    } catch {}
  }

  // Parse script.txt sentence hashes (>= 8 words)
  const scriptPath = path.join(P, 'script.txt');
  const sentenceHashes = [];
  const sentenceSample = {};
  if (fs.existsSync(scriptPath)) {
    const clean = stripScriptTags(fs.readFileSync(scriptPath, 'utf8').replace(/^\uFEFF/, ''));
    for (const s of splitSentences(clean)) {
      const norm = normalizeSentence(s);
      if (norm.split(' ').length >= 8) {
        const h = hashSentence(norm);
        sentenceHashes.push(h);
        if (!sentenceSample[h]) sentenceSample[h] = s.slice(0, 120);
      }
    }
  }

  const gradeM = filmSrc.match(/PROD\.grade\s*=\s*['"]([^'"]+)['"]/);
  const packM = filmSrc.match(/PROD\.pack\s*=\s*['"]([^'"]+)['"]/);

  return {
    id,
    projectDir: P,
    recordedAt: new Date().toISOString(),
    channel,
    title,
    titlePattern: classifyTitlePattern(title),
    era: cfg.era || variation.era || 'unknown',
    structure: cfg.structure || variation.structure || 'unspecified',
    angle: cfg.angle || cfg.thesis || '',
    seed: variation.seed ?? cfg.seed ?? null,
    introVariant: variation.introVariant || 'default',
    cameraMix: variation.cameraMix || 'default',
    grade: variation.grade || (gradeM ? gradeM[1] : 'default'),
    pack: variation.pack || (packM ? packM[1] : 'default'),
    transitionStyle: variation.transitionStyle || 'default',
    chapterStyle: variation.chapterStyle || 'default',
    musicMoods,
    musicTrack,
    sets: [...sets],
    broll: [...broll],
    actionScenes: [...actionScenes],
    actionSequence,
    openingShots: shotSequence.slice(0, 3),
    shotSequence,
    sentenceHashes: [...new Set(sentenceHashes)],
    sentenceSample,
  };
}

function bigrams(seq) {
  const out = new Set();
  for (let i = 0; i + 1 < seq.length; i++) out.add(seq[i] + '->' + seq[i + 1]);
  return out;
}

/** Check a project against the channel's previous videos. */
export function checkUniqueness(projectDir, opts = {}) {
  const P = path.resolve(projectDir);
  const channel = resolveChannelName(P, opts.channel || null);
  const registryDir = opts.registryDir || readProjectConfig(P).registryDir || DEFAULT_REGISTRY_DIR;
  const lookback = Number(opts.lookback ?? 8);
  const fp = extractVideoFingerprint(P, channel || 'default');
  const issues = [];

  if (!channel) {
    issues.push({
      severity: 'WARN',
      code: 'NO_CHANNEL_SET',
      detail: 'No channel configured (set "channel" in project.json or pass --channel <name>) — cross-video uniqueness check skipped.',
    });
    return { status: 'WARN', channel: null, comparedCount: 0, fingerprint: fp, overlaps: [], issues };
  }

  const hist = loadChannelHistory(channel, registryDir);
  const prior = hist.videos.filter(v => v.id !== fp.id).slice(-lookback);
  if (prior.length === 0) {
    return { status: 'PASS', channel, comparedCount: 0, fingerprint: fp, overlaps: [], issues };
  }

  const curBigrams = bigrams(fp.shotSequence);
  const curAllShots = new Set(fp.shotSequence);
  const curTitleToks = titleTokens(fp.title);
  const overlaps = [];

  for (const prev of prior) {
    const prevSeq = Array.isArray(prev.shotSequence) ? prev.shotSequence : [];
    const prevBigrams = bigrams(prevSeq);
    const prevAllShots = new Set(prevSeq);
    let sharedBg = 0;
    for (const bg of curBigrams) if (prevBigrams.has(bg)) sharedBg++;
    const bgOverlap = curBigrams.size > 0 ? sharedBg / curBigrams.size : 0;

    let sharedShots = 0;
    for (const s of curAllShots) if (prevAllShots.has(s)) sharedShots++;
    const setOverlap = curAllShots.size > 0 ? sharedShots / curAllShots.size : 0;

    const sameOpening3 = fp.openingShots.length >= 3 &&
      Array.isArray(prev.openingShots) &&
      prev.openingShots.length >= 3 &&
      fp.openingShots.every((s, idx) => prev.openingShots[idx] === s);
    const sameOpening2 = fp.openingShots.length >= 2 &&
      Array.isArray(prev.openingShots) &&
      prev.openingShots.length >= 2 &&
      fp.openingShots[0] === prev.openingShots[0] &&
      fp.openingShots[1] === prev.openingShots[1];

    const titleSim = jaccard(curTitleToks, titleTokens(prev.title));

    overlaps.push({
      videoId: prev.id,
      title: prev.title,
      shotRunOverlapPct: +(bgOverlap * 100).toFixed(1),
      assetOverlapPct: +(setOverlap * 100).toFixed(1),
      sameOpening3,
      sameMusic: fp.musicTrack !== 'unknown' && fp.musicTrack === prev.musicTrack,
      titleSimilarity: +titleSim.toFixed(2),
    });

    if ((bgOverlap > 0.55 && curBigrams.size >= 6) || (bgOverlap > 0.75 && curBigrams.size >= 3)) {
      issues.push({
        severity: 'ERROR',
        code: 'SHOT_SEQUENCE_CLONE',
        detail: `Shot-run overlap with "${prev.id}" is ${(bgOverlap * 100).toFixed(0)}% (>55% limit). Re-plan with --channel "${channel}" and a fresh --seed.`,
      });
    } else if (bgOverlap > 0.40 && curBigrams.size >= 3) {
      issues.push({
        severity: 'WARN',
        code: 'SHOT_SEQUENCE_OVERLAP',
        detail: `Shot-run overlap with "${prev.id}" is ${(bgOverlap * 100).toFixed(0)}% (>40% warning threshold).`,
      });
    }

    if (sameOpening3) {
      issues.push({
        severity: fp.musicTrack === prev.musicTrack ? 'ERROR' : 'WARN',
        code: 'SAME_OPENING_SHOTS',
        detail: `First 3 shots match "${prev.id}" (${fp.openingShots.join(' -> ')}).`,
      });
    } else if (sameOpening2 && prev === prior[prior.length - 1]) {
      issues.push({
        severity: 'WARN',
        code: 'SAME_OPENING_AS_PREV',
        detail: `First 2 shots match the immediately previous video "${prev.id}".`,
      });
    }

    if (titleSim >= 0.60) {
      issues.push({
        severity: 'WARN',
        code: 'NEAR_DUPLICATE_TOPIC',
        detail: `Title "${fp.title}" is very close to previous video "${prev.title}" (similarity ${(titleSim * 100).toFixed(0)}%). Avoid batch-producing near-identical topics.`,
      });
    }
  }

  // Repeated action scenes across consecutive videos of the same channel.
  const previousActions = new Set((prior[prior.length - 1]?.actionScenes || []).map(canonicalAction));
  const repeatedActions = fp.actionScenes.filter(a => previousActions.has(canonicalAction(a)));
  if (fp.actionScenes.length >= 2 && repeatedActions.length / fp.actionScenes.length > 0.4) {
    issues.push({
      severity: 'WARN',
      code: 'REPEATED_ACTION_SCENES',
      detail: 'Action scenes repeated from previous video "' + prior[prior.length - 1].id + '": ' + repeatedActions.join(', ') + '. Re-plan with --channel "' + channel + '" to prefer less recently used action scenes.',
    });
  }

  // Check consecutive music / structure / titlePattern streaks against recent videos
  const last = prior[prior.length - 1];
  if (last && fp.musicTrack !== 'unknown' && fp.musicTrack === last.musicTrack) {
    issues.push({
      severity: 'WARN',
      code: 'REPEATED_MUSIC_TRACK',
      detail: `Same music track/variant (${fp.musicTrack}) as previous video "${last.id}".`,
    });
  }
  if (last && fp.grade !== 'default' && fp.grade === last.grade && fp.introVariant === last.introVariant) {
    issues.push({
      severity: 'WARN',
      code: 'REPEATED_VISUAL_TEMPLATE',
      detail: `Same colour grade (${fp.grade}) and intro variant (${fp.introVariant}) as previous video "${last.id}".`,
    });
  }

  const last2 = prior.slice(-2);
  if (last2.length === 2 && fp.structure !== 'unspecified' && last2.every(v => v.structure === fp.structure)) {
    issues.push({
      severity: 'WARN',
      code: 'REPEATED_STRUCTURE_STREAK',
      detail: `Script structure "${fp.structure}" used 3 videos in a row. Rotate to another structure from SKILL.md.`,
    });
  }
  if (last2.length === 2 && fp.titlePattern !== 'unknown' && fp.titlePattern !== 'narrative_custom' && last2.every(v => v.titlePattern === fp.titlePattern)) {
    issues.push({
      severity: 'WARN',
      code: 'REPEATED_TITLE_PATTERN',
      detail: `Title pattern "${fp.titlePattern}" used 3 videos in a row. Vary title framing.`,
    });
  }

  const hasError = issues.some(i => i.severity === 'ERROR');
  const hasWarn = issues.some(i => i.severity === 'WARN');
  return {
    status: hasError ? 'FAIL' : (hasWarn ? 'WARN' : 'PASS'),
    channel,
    comparedCount: prior.length,
    fingerprint: fp,
    overlaps,
    issues,
  };
}

/** Return recency/usage maps so plan_film.mjs prefers least-recently-used sets, B-roll, action scenes, and variation knobs. */
export function getLruUsageCounts(channelName, registryDir = DEFAULT_REGISTRY_DIR, lookback = 6, excludeId = null) {
  const empty = {
    setCounts: new Map(),
    brollCounts: new Map(),
    actionCounts: new Map(),
    actionLastUsed: new Map(),
    recentGrades: [],
    recentIntroVariants: [],
    recentCameraMixes: [],
    recentTransitions: [],
    recentChapterStyles: [],
    recentMusicTracks: [],
    recentSentences: new Map(), // hash -> videoId
    videoCount: 0,
  };
  if (!channelName) return empty;
  const hist = loadChannelHistory(channelName, registryDir);
  const recent = hist.videos.filter(v => excludeId == null || v.id !== excludeId).slice(-lookback);
  empty.videoCount = recent.length;
  recent.forEach((v, idx) => {
    const recencyWeight = idx + 1; // newer videos weigh more heavily so LRU avoids them first
    for (const s of v.sets || []) empty.setCounts.set(s, (empty.setCounts.get(s) || 0) + recencyWeight);
    for (const b of v.broll || []) empty.brollCounts.set(b, (empty.brollCounts.get(b) || 0) + recencyWeight);
    const ids = new Set((v.actionScenes || []).map(canonicalAction));
    for (const shot of v.shotSequence || []) if (typeof shot === 'string' && shot.startsWith('action:')) ids.add(canonicalAction(shot.slice(7)));
    for (const a of ids) {
      empty.actionCounts.set(a, (empty.actionCounts.get(a) || 0) + recencyWeight);
      empty.actionLastUsed.set(a, idx + 1);
    }
    if (v.grade) empty.recentGrades.push(v.grade);
    if (v.introVariant) empty.recentIntroVariants.push(v.introVariant);
    if (v.cameraMix) empty.recentCameraMixes.push(v.cameraMix);
    if (v.transitionStyle) empty.recentTransitions.push(v.transitionStyle);
    if (v.chapterStyle) empty.recentChapterStyles.push(v.chapterStyle);
    if (v.musicTrack) empty.recentMusicTracks.push(v.musicTrack);
    for (const h of v.sentenceHashes || []) empty.recentSentences.set(h, v.id);
  });
  return empty;
}

/** Record a rendered video into the channel's registry JSON (upserts by video id). */
export function recordRender(projectDir, opts = {}) {
  const P = path.resolve(projectDir);
  const channel = resolveChannelName(P, opts.channel || null);
  if (!channel) return null;
  const registryDir = opts.registryDir || readProjectConfig(P).registryDir || DEFAULT_REGISTRY_DIR;
  const fp = extractVideoFingerprint(P, channel);
  const hist = loadChannelHistory(channel, registryDir);
  const compact = { ...fp };
  delete compact.sentenceSample; // keep registry compact
  const idx = hist.videos.findIndex(v => v.id === compact.id);
  if (idx >= 0) hist.videos[idx] = compact;
  else hist.videos.push(compact);
  // Keep last 100 videos per channel
  if (hist.videos.length > 100) hist.videos = hist.videos.slice(-100);
  const file = saveChannelHistory(hist, registryDir);
  return { file, channel, id: compact.id, totalVideos: hist.videos.length };
}
