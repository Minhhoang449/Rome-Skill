// Script Specificity & Anti-Generic Lint for Alix2D What-If Kit (Node 20+, zero deps).
// Usage: node engine/tools/script_lint.mjs <projectDir> [--channel <name>] [--registry <dir>] [--strict]
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  DEFAULT_REGISTRY_DIR,
  readProjectConfig,
  resolveChannelName,
  stripScriptTags,
  splitSentences,
  normalizeSentence,
  hashSentence,
  getLruUsageCounts,
} from './channel_registry.mjs';

export const CLICHE_PHRASES = [
  'throughout history',
  'little did they know',
  'in this video we will',
  'in this video we are going to',
  "in today's video",
  "let's dive in",
  'let us dive in',
  'fast forward',
  "it's important to note",
  'it is important to note',
  'it is worth noting',
  "it's worth noting",
  'needless to say',
  'at the end of the day',
  'since the dawn of time',
  'have you ever wondered',
  'believe it or not',
  'as we all know',
  'changed the course of history',
  'the rest is history',
  'buckle up',
  'without further ado',
  'in conclusion',
  'to sum up',
  'in summary',
  'plays a crucial role',
  'delve into',
  'tapestry of',
  'testament to',
  'game changer',
  'double-edged sword',
  'more than meets the eye',
  'hidden truth',
  'dark secret',
  'untold story',
  'welcome back to',
  "don't forget to subscribe",
  'smash that like',
];

const INTRO_FILLER_RE = /\b(welcome back|in this video|today we(?:'re| are) going to|before we begin|don't forget to subscribe|throughout history|since the dawn of time|have you ever wondered|without further ado|let's dive in)\b/i;

const DATE_RE = /\b(?:\d{3,4}\s*(?:BC|BCE|AD|CE)?|\d{1,2}(?:st|nd|rd|th)\s+century|(?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth)[-\s]century|(?:january|february|march|april|may|june|july|august|september|october|november|december)\s+\d{1,2}|\d+\s+(?:thousand|hundred)\s+years\s+ago|four\s+thousand|five\s+hundred)\b/gi;

const NUMBER_RE = /\b(?:\d[\d,.]*(?:%|\s*(?:percent|tons?|miles?|feet|meters?|kilometers?|ships?|men|soldiers?|workers?|years?|months?|days?|hours?|minutes?|pounds?|ounces?|denarii|talents?|francs?|shillings?|franc|livres?|gallons?|liters?|yards?|acres?|legions?|regiments?|cannons?|horses?|boats?|blocks?))|(?:two|three|four|five|six|seven|eight|nine|ten|twelve|fifteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|million)[-\s]+(?:ton|foot|mile|year|day|hour|thousand|hundred|man|ship|block|pound|horse|gun|cannon|soldier|worker)s?)\b/gi;

const SOURCE_MARKER_RE = /\b(according to|wrote|diary|chronicle|letter|inscription|tablet|edict|ledger|archive|excavation|archaeolog(?:y|ist|ical)|museum|papyrus|manuscript|memoir|court record|census|treaty|recorded by|reported by|historian|herodotus|pliny|tacitus|plutarch|suetonius|thucydides|xenophon|livy|josephus|froissart|pepys|procopius)\b/gi;

const COMMON_CAP_IGNORE = new Set([
  'The', 'This', 'That', 'These', 'Those', 'There', 'Their', 'They', 'Then', 'When', 'Where', 'What', 'Why', 'How',
  'Who', 'Which', 'While', 'With', 'Without', 'Within', 'After', 'Before', 'During', 'Until', 'Unless', 'Because',
  'Since', 'Although', 'Though', 'Even', 'Every', 'Each', 'Some', 'Many', 'Most', 'More', 'Much', 'Very', 'Just',
  'Only', 'Also', 'Still', 'Here', 'Now', 'Today', 'Tonight', 'Tomorrow', 'Yesterday', 'Imagine', 'Picture',
  'Wait', 'Look', 'Listen', 'Watch', 'Follow', 'Brace', 'Instead', 'Suddenly', 'Finally', 'Meanwhile', 'However',
  'Yet', 'But', 'And', 'For', 'Nor', 'Yet', 'Not', 'Nobody', 'Nothing', 'Everyone', 'Everything', 'Someone', 'You', 'Your', 'We', 'Our', 'He', 'She', 'It', 'His', 'Her', 'Its', 'One', 'Two', 'Three', 'Four', 'Five',
]);

function countNamedEntities(text) {
  const found = new Set();
  const sentences = splitSentences(text);
  for (const s of sentences) {
    const tokens = s.match(/\b[A-Z][a-z']{2,}(?:\s+[A-Z][a-z']{2,})*/g) || [];
    tokens.forEach((tok, idx) => {
      const firstWord = tok.split(/\s+/)[0];
      if (COMMON_CAP_IGNORE.has(tok) || (idx === 0 && s.startsWith(tok) && COMMON_CAP_IGNORE.has(firstWord))) return;
      if (idx === 0 && s.startsWith(tok) && tok.split(/\s+/).length === 1) {
        // Single capitalized word at sentence start: only count if it appears mid-sentence or looks like a known proper noun
        return;
      }
      found.add(tok);
    });
  }
  return found;
}

export function lintScript(projectDir, opts = {}) {
  const P = path.resolve(projectDir);
  const scriptPath = path.join(P, 'script.txt');
  const issues = [];

  if (!fs.existsSync(scriptPath)) {
    return {
      status: 'FAIL',
      projectDir: P,
      metrics: { words: 0, sentences: 0, cliches: 0, specificsPer150: 0, introSpecifics: 0, recycledSentences: 0 },
      issues: [{ severity: 'ERROR', code: 'MISSING_SCRIPT', detail: 'Missing script.txt in ' + P }],
    };
  }

  const raw = fs.readFileSync(scriptPath, 'utf8').replace(/^\uFEFF/, '');
  const clean = stripScriptTags(raw);
  const words = clean.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const sentences = splitSentences(clean);
  const low = clean.toLowerCase();

  // 1. Cliché & AI filler phrases
  const clicheHits = [];
  for (const phrase of CLICHE_PHRASES) {
    const re = new RegExp('\\b' + phrase.replace(/[.*+?^$()|[\]\\]/g, '\\$&') + '\\b', 'gi');
    const m = low.match(re);
    if (m && m.length) clicheHits.push({ phrase, count: m.length });
  }
  const totalCliches = clicheHits.reduce((a, b) => a + b.count, 0);
  const clichesPer150 = wordCount > 0 ? (totalCliches / wordCount) * 150 : 0;
  if (totalCliches >= 4 || (wordCount >= 80 && clichesPer150 >= 2.0)) {
    issues.push({
      severity: 'ERROR',
      code: 'EXCESSIVE_CLICHES',
      detail: `Found ${totalCliches} cliché/filler phrases (${clicheHits.slice(0, 5).map(c => '"' + c.phrase + '"').join(', ')}). Rewrite with concrete historical facts.`,
    });
  } else if (totalCliches >= 2 || (wordCount >= 80 && clichesPer150 >= 1.0)) {
    issues.push({
      severity: 'WARN',
      code: 'CLICHE_PHRASES',
      detail: `Found ${totalCliches} cliché/filler phrase(s): ${clicheHits.map(c => '"' + c.phrase + '"').join(', ')}.`,
    });
  }

  // 2. Concrete specificity density per 150 words
  const dates = clean.match(DATE_RE) || [];
  const numbers = clean.match(NUMBER_RE) || [];
  const sourceMarkers = clean.match(SOURCE_MARKER_RE) || [];
  const entities = countNamedEntities(clean);
  const totalSpecifics = dates.length + numbers.length + sourceMarkers.length + entities.size;
  const specificsPer150 = wordCount > 0 ? +(totalSpecifics / wordCount * 150).toFixed(2) : 0;

  if (wordCount >= 50 && specificsPer150 < 2.0) {
    issues.push({
      severity: 'ERROR',
      code: 'LOW_SPECIFICITY',
      detail: `Only ${specificsPer150} concrete specifics per 150 words (need >= 2.0; target >= 4.0). Found ${entities.size} named entities, ${dates.length} dates, ${numbers.length} measurements, ${sourceMarkers.length} source cues.`,
    });
  } else if (wordCount >= 50 && specificsPer150 < 3.5) {
    issues.push({
      severity: 'WARN',
      code: 'MODERATE_SPECIFICITY',
      detail: `${specificsPer150} concrete specifics per 150 words (target >= 3.5 for strong educational value).`,
    });
  }

  // 3. Repeated sentence openers
  const openerCounts = new Map();
  let maxConsecFirstWord = 1, curConsec = 1, prevFirst = '';
  for (const s of sentences) {
    const toks = normalizeSentence(s).split(' ').filter(Boolean);
    if (!toks.length) continue;
    const first = toks[0];
    if (first === prevFirst) {
      curConsec++;
      if (curConsec > maxConsecFirstWord) maxConsecFirstWord = curConsec;
    } else {
      curConsec = 1;
      prevFirst = first;
    }
    if (toks.length >= 2) {
      const pair = toks[0] + ' ' + toks[1];
      openerCounts.set(pair, (openerCounts.get(pair) || 0) + 1);
    }
  }
  let topOpener = null, topOpenerCount = 0;
  for (const [k, v] of openerCounts) if (v > topOpenerCount) { topOpener = k; topOpenerCount = v; }
  const topOpenerRatio = sentences.length > 0 ? topOpenerCount / sentences.length : 0;

  if ((topOpenerCount >= 3 && topOpenerRatio >= 0.30) || maxConsecFirstWord >= 4) {
    issues.push({
      severity: 'ERROR',
      code: 'REPEATED_OPENERS',
      detail: `Repetitive sentence rhythm: opener "${topOpener}" used ${topOpenerCount}/${sentences.length} times (${(topOpenerRatio * 100).toFixed(0)}%), max consecutive same first word = ${maxConsecFirstWord}.`,
    });
  } else if ((topOpenerCount >= 3 && topOpenerRatio >= 0.20) || maxConsecFirstWord >= 3) {
    issues.push({
      severity: 'WARN',
      code: 'REPEATED_OPENERS',
      detail: `Repeated sentence opener "${topOpener}" (${topOpenerCount}x) or ${maxConsecFirstWord} consecutive sentences with the same first word.`,
    });
  }

  // 4. Hook / padded intro check (first ~15 s ≈ first 38 words)
  const introText = words.slice(0, 38).join(' ');
  const introFiller = introText.match(INTRO_FILLER_RE);
  const introSpecifics =
    (introText.match(DATE_RE) || []).length +
    (introText.match(NUMBER_RE) || []).length +
    (introText.match(SOURCE_MARKER_RE) || []).length +
    countNamedEntities(introText).size;

  if (introFiller) {
    issues.push({
      severity: 'ERROR',
      code: 'PADDED_INTRO',
      detail: `Opening 15 s contains meta/filler phrase "${introFiller[0]}". Hook must land immediately with a vivid moment or concrete fact.`,
    });
  } else if (wordCount >= 40 && introSpecifics === 0) {
    issues.push({
      severity: 'WARN',
      code: 'WEAK_INTRO_HOOK',
      detail: 'First ~15 s (~38 words) has 0 named places/people, dates, or concrete numbers. Ground the hook faster.',
    });
  }

  // 5. Recycled lines across the channel's previous scripts
  const channel = resolveChannelName(P, opts.channel || null);
  const registryDir = opts.registryDir || readProjectConfig(P).registryDir || DEFAULT_REGISTRY_DIR;
  const recycled = [];
  if (channel) {
    const lru = getLruUsageCounts(channel, registryDir, 12);
    const curId = readProjectConfig(P).id || path.basename(P);
    for (const s of sentences) {
      const norm = normalizeSentence(s);
      if (norm.split(' ').length < 8) continue;
      const h = hashSentence(norm);
      const fromId = lru.recentSentences.get(h);
      if (fromId && fromId !== curId) {
        recycled.push({ fromId, excerpt: s.slice(0, 90) });
      }
    }
    const recycledRatio = sentences.length > 0 ? recycled.length / sentences.length : 0;
    if (recycled.length >= 3 || (sentences.length >= 6 && recycledRatio >= 0.15)) {
      issues.push({
        severity: 'ERROR',
        code: 'RECYCLED_SCRIPT_LINES',
        detail: `${recycled.length} sentence(s) recycled verbatim from previous "${channel}" videos (e.g. "${recycled[0].fromId}"). Write original narration.`,
      });
    } else if (recycled.length >= 1) {
      issues.push({
        severity: 'WARN',
        code: 'RECYCLED_SCRIPT_LINES',
        detail: `${recycled.length} sentence(s) match previous "${channel}" video "${recycled[0].fromId}".`,
      });
    }
  }

  // 6. Sources & human-value metadata
  const sourcesPath = path.join(P, 'sources.md');
  let sourceEntries = 0;
  if (fs.existsSync(sourcesPath)) {
    const sLines = fs.readFileSync(sourcesPath, 'utf8').split(/\r?\n/)
      .map(l => l.trim())
      .filter(l => l.length > 8 && !l.startsWith('#') && !/^[-=]+$/.test(l));
    sourceEntries = sLines.length;
  }
  const strict = !!opts.strict;
  if (!fs.existsSync(sourcesPath) || sourceEntries < 2) {
    issues.push({
      severity: strict ? 'ERROR' : 'WARN',
      code: 'MISSING_SOURCES',
      detail: fs.existsSync(sourcesPath)
        ? `sources.md has only ${sourceEntries} source entry; list at least 2 verifiable historical sources.`
        : 'Missing sources.md (list at least 2 verifiable historical sources/primary accounts used for this script).',
    });
  }

  const cfg = readProjectConfig(P);
  if (!cfg.angle && !cfg.thesis) {
    issues.push({
      severity: 'WARN',
      code: 'MISSING_THESIS',
      detail: 'No distinct "angle" / "thesis" recorded in project.json. State what makes this episode different.',
    });
  }

  const errors = issues.filter(i => i.severity === 'ERROR');
  const warns = issues.filter(i => i.severity === 'WARN');
  const status = errors.length > 0 ? 'FAIL' : (warns.length > 0 ? 'WARN' : 'PASS');

  const report = {
    status,
    projectDir: P,
    channel: channel || null,
    metrics: {
      words: wordCount,
      sentences: sentences.length,
      cliches: totalCliches,
      clicheHits,
      specificsTotal: totalSpecifics,
      specificsPer150,
      namedEntities: [...entities].slice(0, 20),
      datesCount: dates.length,
      numbersCount: numbers.length,
      sourceCuesCount: sourceMarkers.length,
      introSpecifics,
      recycledSentences: recycled.length,
      sourceEntries,
    },
    issues,
  };

  fs.mkdirSync(path.join(P, 'out'), { recursive: true });
  fs.writeFileSync(path.join(P, 'out', 'script_lint.json'), JSON.stringify(report, null, 2) + '\n');
  return report;
}

// CLI entrypoint
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const target = args[0];
  if (!target) {
    console.error('Usage: node engine/tools/script_lint.mjs <projectDir> [--channel <name>] [--registry <dir>] [--strict]');
    process.exit(1);
  }
  const opt = (k, d = null) => { const i = args.indexOf('--' + k); return i < 0 ? d : args[i + 1]; };
  const rep = lintScript(target, {
    channel: opt('channel'),
    registryDir: opt('registry'),
    strict: args.includes('--strict'),
  });
  console.log(`Script Lint [${rep.status}]: ${path.basename(rep.projectDir)} (${rep.metrics.words} words, ${rep.metrics.specificsPer150} specifics/150w, ${rep.metrics.cliches} clichés, ${rep.metrics.sourceEntries} sources)`);
  for (const i of rep.issues) console.log(`  [${i.severity}] ${i.code}: ${i.detail}`);
  process.exit(rep.status === 'FAIL' ? 1 : 0);
}
