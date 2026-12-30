// Comedy dialogue mode for the Alix 2D What If kit (added 30 Dec 2026).
// Adds: turn-taking character dialogue with per-line lip sync, speech bubbles / captions, exaggerated comic
// expressions, comic camera beats and freeze frames. Everything is inert unless web/dialogue.js has enabled: true,
// so narrator-led videos render exactly as before.
// Timing comes from web/dialogue.js, written by tools/prepare_dialogue.py from the per-line voice files.
import { g, W, H, TAU, CAM, clamp, lerp, ramp, smooth, easeOut, easeIn, easeIO, ovs, hsh, rgba, P, fill, rr, ell, poly, line, text, tw, FONT, ui, toScreen, screen, QC } from './core.js';
import * as C from './rig.js';
import { DIALOGUE } from './dialogue.js';

export const DLG = DIALOGUE && DIALOGUE.enabled ? DIALOGUE : { enabled: false, lines: [], beats: [], freezes: [], speakers: {} };
export const COMEDY_ON = !!DLG.enabled;
const LINES = (DLG.lines || []).slice().sort((a, b) => a.s - b.s);
const BEATS = (DLG.beats || []).slice().sort((a, b) => a.t - b.t);
const FREEZES = (DLG.freezes || []).slice().sort((a, b) => a.t0 - b.t0);
const STYLE = DLG.style || 'cloud'; // 'cloud' (default) | 'bubbles' | 'captions' | 'both' | 'none'

let TU = 0;          // true timeline time of the frame being drawn
let MARKS = {};      // speaker -> head anchor registered by talker() this frame
let FREEZE_NOW = null;

/** Freeze frames: inside [t0, t1] the picture is drawn at time "at" (default t0) while overlays use the real time. */
export function comedyTime(u) {
  TU = u; FREEZE_NOW = null; MARKS = {};
  if (!COMEDY_ON) return u;
  for (const f of FREEZES) if (u >= f.t0 && u < f.t1) { FREEZE_NOW = f; return f.at ?? f.t0; }
  return u;
}
export const comedyRealTime = () => TU;

// ---------------- timing helpers ----------------
const lineById = (id) => LINES.find((l) => l.id === id || l.n === id);
/** LS(id): start of dialogue line id (the line number in voice/dialogue.json, 0-based). Falls back to 0. */
export const LS = (id) => { const l = lineById(id); return l ? l.s : 0; };
/** LE(id): end of dialogue line id. */
export const LE = (id) => { const l = lineById(id); return l ? l.e : 0; };
/** BT(kind, n): time of the n-th beat (0-based) of this kind: 'beat','record-scratch','reaction','awkward','rimshot','freeze','boing','trombone'. */
export const BT = (kind, n = 0) => { const b = BEATS.filter((x) => x.kind === kind)[n]; return b ? b.t : 0; };
/** the line being spoken at time u (with a small tail), or null */
export function speakingLine(u = TU) {
  for (const l of LINES) if (u >= l.s - 0.02 && u < l.e + 0.12) return l;
  return null;
}
export const speakerNow = (u = TU) => { const l = speakingLine(u); return l ? l.speaker : null; };

function envOf(l, t) {
  const e = l.env; if (!e || !e.length) return 0;
  const x = clamp((t - l.s) * (l.ehz || 60), 0, e.length - 1), i = Math.floor(x), f = x - i;
  return lerp(+e[i], +e[Math.min(e.length - 1, i + 1)], f) / 9;
}
/** Lip sync for one speaker: mouth opens with that speaker's own line loudness, closes between lines. */
export function lipOf(speaker, u = TU) {
  const l = speakingLine(u);
  if (!l || l.speaker !== speaker || u > l.e + 0.04) return { lip: 0 };
  const e = Math.max(envOf(l, u + 0.02), envOf(l, u + 0.05) * 0.85, envOf(l, u - 0.02) * 0.7);
  return { lip: clamp(e * 1.25), lipW: 0.5 };
}
export const isTalking = (speaker, u = TU) => { const l = speakingLine(u); return !!l && l.speaker === speaker && u <= l.e + 0.04; };

// ---------------- expressions ----------------
// Comic expressions map onto the rig's drawn faces; extra marks (sweat drop, shock lines) are drawn on top.
const EXPR_ALIAS = { deadpan: 'skeptical', sideeye: 'side', 'side-eye': 'side', shocked: 'shock', smug: 'smug', panic: 'scared', unimpressed: 'annoyed' };
export function comicExpr(name) { return EXPR_ALIAS[name] || name; }

function sweatDrop(R, t, big = 1) {
  const k = (t * 0.9) % 1, y = -R * 0.55 + k * R * 0.35, x = R * 0.86, s = R * 0.2 * big;
  g.save(); g.globalAlpha = 0.95 * (1 - k * 0.5);
  g.beginPath(); g.moveTo(x, y - s * 1.5); g.quadraticCurveTo(x + s, y - s * 0.1, x + s * 0.75, y + s * 0.45); g.quadraticCurveTo(x, y + s * 1.25, x - s * 0.75, y + s * 0.45); g.quadraticCurveTo(x - s, y - s * 0.1, x, y - s * 1.5);
  g.fillStyle = '#7fd0ff'; g.fill(); g.lineWidth = Math.max(2, R * 0.035); g.strokeStyle = '#1d3d5c'; g.stroke();
  ell(x - s * 0.25, y + s * 0.1, s * 0.2, s * 0.32, 'rgba(255,255,255,.85)');
  g.restore();
}
function shockLines(R, t) {
  g.save(); g.strokeStyle = '#fff4d6'; g.lineWidth = Math.max(3, R * 0.07); g.lineCap = 'round';
  const p = 1 + 0.08 * Math.sin(t * 30);
  for (let i = 0; i < 5; i++) { const a = -Math.PI * 0.92 + i * Math.PI * 0.21, r0 = R * 1.28 * p, r1 = R * 1.62 * p; g.beginPath(); g.moveTo(Math.cos(a) * r0, -R * 0.25 + Math.sin(a) * r0); g.lineTo(Math.cos(a) * r1, -R * 0.25 + Math.sin(a) * r1); g.stroke(); }
  g.restore();
}

/**
 * talker(actorFn, speaker, sp, x, y, o): draw a dialogue character.
 * Adds lip sync from that speaker's own lines, maps comic expression names, draws sweat drops / shock lines,
 * and registers the head position so speech bubbles point at the right character.
 * o.expr may be a comic name: 'deadpan', 'side-eye', 'shocked', 'smug', 'panic', 'sweat' (nervous + drop).
 * o.sweatDrop / o.shockLines force the extra marks. o.bubble = false hides this speaker's bubble.
 */
export function talker(actorFn, speaker, sp, x, y, o = {}) {
  const s = o.s || 1, name = typeof o.expr === 'function' ? o.expr() : o.expr;
  const lip = o.lip != null ? {} : lipOf(speaker);
  const sweat = o.sweatDrop ?? (name === 'sweat' || name === 'panic');
  const shock = o.shockLines ?? (name === 'shocked' && o.shockMarks !== false && isTalking(speaker) === false && false);
  const expr = name === 'sweat' ? 'nervous' : comicExpr(name || 'neutral');
  const G = C.geo(sp), headTop = y - (G.legL + G.shoe * 0.38 + G.torsoH + G.R * 2) * s - (o.jump || 0);
  const hc = y - (G.legL + G.shoe * 0.38 + G.torsoH + G.R) * s;
  MARKS[speaker] = { x, y: headTop, hc, s, sp, bubble: o.bubble !== false, view: o.view ?? 0 };
  actorFn(sp, x, y, { ...o, expr, ...lip });
  if (sweat || shock || o.shockLines) {
    // marks are drawn in the character layer right after the actor at the same depth
    C; // rig already imported
  }
  if (sweat || o.shockLines) MARKS[speaker].marks = { sweat: !!sweat, shock: !!o.shockLines, sp };
  return MARKS[speaker];
}

// Extra marks are drawn in screen space by the overlay pass? No: they must sit on the head in world space.
// talker() draws them through put-free direct drawing is not possible after actor sorts; instead the marks are
// drawn as part of the overlay pass using the projected head position (screen space), which keeps them on top of the head.

// ---------------- overlays: bubbles, captions, freeze cards ----------------
const SPEAKER_COL = {};
const PALETTE = ['#d9a84a', '#e0643c', '#4f9ad9', '#7cc36a', '#c77ad9', '#e0b23c'];
function speakerColor(name) {
  if (DLG.speakers && DLG.speakers[name] && DLG.speakers[name].color) return DLG.speakers[name].color;
  if (!SPEAKER_COL[name]) SPEAKER_COL[name] = PALETTE[Object.keys(SPEAKER_COL).length % PALETTE.length];
  return SPEAKER_COL[name];
}
function wrapLines(str, maxW, size, font) {
  const out = []; let cur = '';
  for (const w of String(str).split(/\s+/)) { const t = cur ? cur + ' ' + w : w; if (tw(t, size, font) > maxW && cur) { out.push(cur); cur = w; } else cur = t; }
  if (cur) out.push(cur);
  return out;
}
const displayName = (sp) => (DLG.speakers && DLG.speakers[sp] && DLG.speakers[sp].label) || sp;

function headBoxes() {
  // screen-space boxes of every registered head (with hair/helmet margin)
  const out = [];
  for (const sp of Object.keys(MARKS)) {
    const m = MARKS[sp]; const G = C.geo(m.marks?.sp || m.sp || { age: 'adult' });
    const R = G.R * m.s;
    const [cx, cy] = toScreen(m.x, m.hc);
    const r = R * CAM.z;
    out.push({ sp, cx, cy, r, x0: cx - r * 1.45, x1: cx + r * 1.45, y0: cy - r * 2.35, y1: cy + r * 1.2 });
  }
  return out;
}
const hits = (bx, by, bw, bh, boxes, pad = 10) => boxes.some((h) => bx < h.x1 + pad && bx + bw > h.x0 - pad && by < h.y1 + pad && by + bh > h.y0 - pad);

function drawBubble(l, m, k, alpha) {
  const boxes = headBoxes();
  const me = boxes.find((h) => h.sp === l.speaker) || (() => { const [cx, cy] = toScreen(m.x, m.hc); return { cx, cy, r: 80, x0: cx - 100, x1: cx + 100, y0: cy - 120, y1: cy + 80 }; })();
  // try the normal size, then slightly smaller bubbles if nothing fits without covering a head
  let lay = layoutBubble(l, me, boxes, 58);
  if (!lay.clean) { const l2 = layoutBubble(l, me, boxes, 50); if (l2.clean) lay = l2; else { const l3 = layoutBubble(l, me, boxes, 44); if (l3.clean || l3.score < lay.score) lay = l3.clean ? l3 : (l2.score < lay.score ? l2 : lay); } }
  const { bx, by, bw, bh, size, lines, pick } = lay;
  const mx = me.cx, my = me.cy + me.r * 0.42; // mouth
  g.save(); screen();
  g.globalAlpha = alpha;
  // tail: from the bubble edge nearest the mouth toward the mouth, stopping short of the face
  let sx, sy;
  if (pick.where === 'above') { sx = clamp(mx, bx + 44, bx + bw - 44); sy = by + bh; }
  else if (pick.where === 'right') { sx = bx; sy = clamp(my, by + 30, by + bh - 30); }
  else { sx = bx + bw; sy = clamp(my, by + 30, by + bh - 30); }
  const dx = mx - sx, dy = my - sy, len = Math.hypot(dx, dy) || 1;
  const stop = Math.min(len * 0.8, me.r * 1.2); // end near the head edge, pointing at the mouth
  const tx = mx - dx / len * stop, ty = my - dy / len * stop;
  const nx = -dy / len, ny = dx / len, wdt = 20;
  const tail = (w, col, ext) => { g.beginPath(); g.moveTo(sx + nx * w, sy + ny * w); g.lineTo(sx - nx * w, sy - ny * w); g.lineTo(tx + dx / len * ext, ty + dy / len * ext); g.closePath(); g.fillStyle = col; g.fill(); };
  g.save(); g.translate(sx, sy); g.scale(k, k); g.translate(-sx, -sy);
  tail(wdt + 5, '#1b1620', 0);
  rr(bx + 7, by + 10, bw, bh, 26, 'rgba(15,10,20,.25)');
  rr(bx - 6, by - 6, bw + 12, bh + 12, 30, '#1b1620');
  rr(bx, by, bw, bh, 26, '#fffaf0');
  tail(wdt - 5, '#fffaf0', -6);
  const col = speakerColor(l.speaker), tag = displayName(l.speaker), tsize = Math.round(size * 0.48), tagw = tw(tag, tsize, FONT.bub) + 32;
  rr(bx + 26, by - 24, tagw, 44, 14, col);
  text(tag, bx + 26 + tagw / 2, by - 1, tsize, '#1b1620', { font: FONT.bub });
  lines.forEach((t, i) => text(t, bx + bw / 2, by + 24 + size * 0.76 + i * size * 1.2, size, '#1b1620', { font: FONT.bub }));
  g.restore();
  g.restore();
  if (typeof window !== 'undefined' && window.__QC_ON && alpha > 0.25) QC.bubbles.push({ kind: 'comedyBubble', speaker: l.speaker, text: l.text, x0: bx, y0: by - 18, x1: bx + bw, y1: by + bh });
  return { bx, by, bw, bh };
}

function layoutBubble(l, me, boxes, size) {
  const font = FONT.bub, padX = 40, padY = 24;
  const lines = wrapLines(l.text, size >= 58 ? 820 : size >= 50 ? 700 : 620, size, font);
  const lw = Math.max(...lines.map((t) => tw(t, size, font)));
  const bw = Math.max(260, lw + padX * 2), bh = lines.length * size * 1.2 + padY * 2;
  const gap = 30;
  const cands = [];
  const aboveY = me.y0 - gap - bh;
  for (const dx of [0, -bw * 0.28, bw * 0.28, -bw * 0.5, bw * 0.5, -bw * 0.75, bw * 0.75]) cands.push({ bx: me.cx - bw / 2 + dx, by: aboveY, where: 'above' });
  const sideY = me.cy - bh * 0.55;
  cands.push({ bx: me.x1 + 44, by: sideY, where: 'right' });
  cands.push({ bx: me.x0 - 44 - bw, by: sideY, where: 'left' });
  cands.push({ bx: me.x1 + 44, by: me.y0 - bh * 0.3, where: 'right' });
  cands.push({ bx: me.x0 - 44 - bw, by: me.y0 - bh * 0.3, where: 'left' });
  for (const cy0 of [44, 44 + bh * 0.9]) { cands.push({ bx: W - bw - 40, by: cy0, where: 'right' }); cands.push({ bx: 40, by: cy0, where: 'left' }); }
  let pick = null;
  for (const c of cands) {
    if (c.bx < 30 || c.bx + bw > W - 30 || c.by < 40 || c.by + bh > H - 30) continue;
    if (hits(c.bx, c.by - 22, bw, bh + 22, boxes)) continue;
    pick = c; break;
  }
  let clean = !!pick, score = 0;
  if (!pick) {
    const area = (bx, by) => boxes.reduce((acc, h) => { const ox = Math.min(bx + bw, h.x1) - Math.max(bx, h.x0), oy = Math.min(by + bh, h.y1) - Math.max(by - 22, h.y0); return acc + (ox > 0 && oy > 0 ? ox * oy : 0); }, 0);
    let best = null;
    for (const c of cands) {
      const bx = clamp(c.bx, 30, W - bw - 30), by = clamp(c.by, 40, H - bh - 30);
      const sc = area(bx, by);
      if (!best || sc < best.score) best = { ...c, bx, by, score: sc };
    }
    pick = best; score = best.score;
  }
  return { bx: pick.bx, by: pick.by, bw, bh, size, lines, pick, clean, score };
}


// ---------------- compact cloud bubbles (default) ----------------
const CLOUD_MAX = 25, cloudCache = new Map();
function cloudSplit(str) {
  const words = str.split(/\s+/).filter(Boolean), all = words.join(' ');
  if (!words.length) return [];
  if (all.length <= 17 || words.length === 1) return [all];
  let best = null;
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(' '), b = words.slice(i).join(' ');
    const over = Math.max(0, a.length - CLOUD_MAX) + Math.max(0, b.length - CLOUD_MAX);
    let score = Math.abs(a.length - b.length) + over * 200;
    if (/[.!?…]["']?$/.test(a) && Math.min(a.length, b.length) >= 10) score -= 6;
    else if (/[,;:]$/.test(a)) score -= 4;
    if (!best || score < best.score) best = { lines: [a, b], score };
  }
  return best.lines;
}
function cloudPages(str) {
  str = String(str || '').trim();
  if (cloudCache.has(str)) return cloudCache.get(str);
  const fits = (s) => cloudSplit(s).every((x) => x.length <= CLOUD_MAX);
  const words = [];
  for (const w of str.split(/\s+/).filter(Boolean)) {
    for (let i = 0; i < w.length; i += CLOUD_MAX) words.push(w.slice(i, i + CLOUD_MAX));
  }
  const pages = [];
  let i0 = 0;
  if (words.length && fits(words.join(' '))) pages.push(words.join(' '));
  else while (i0 < words.length) {
    let end = i0 + 1;
    while (end < words.length && fits(words.slice(i0, end + 1).join(' '))) end++;
    // prefer a sentence boundary, and leave enough text for a balanced last page
    if (end < words.length) {
      let sentence = -1;
      for (let j = i0 + 1; j <= end; j++) if (/[.!?…]$/.test(words[j - 1])) sentence = j;
      if (sentence > i0) end = sentence;
      else {
        const remaining = words.slice(i0).join(' ').length;
        const count = Math.max(2, Math.ceil(remaining / 44));
        while (end > i0 + 1 && words.slice(i0, end).join(' ').length > remaining / count + 5) end--;
      }
    }
    pages.push(words.slice(i0, end).join(' '));
    i0 = end;
  }
  const out = pages.map((p) => ({ text: p, lines: cloudSplit(p) }));
  cloudCache.set(str, out);
  return out;
}
function cloudTimeline(l, u) {
  const pages = cloudPages(l.text);
  if (!pages.length) return null;
  const idx = LINES.indexOf(l), next = LINES[idx + 1];
  const end = Math.min(l.e + 0.11, next ? next.s - 0.02 : Infinity);
  const total = pages.reduce((n, p) => n + p.text.length, 0);
  let s = l.s - 0.02, acc = 0;
  for (let i = 0; i < pages.length; i++) {
    acc += pages[i].text.length;
    const e = i === pages.length - 1 ? end : l.s + (l.e - l.s) * acc / total;
    if (u < e || i === pages.length - 1) {
      if (u >= e) return null;
      const tin = Math.min(0.14, (e - s) * 0.3), tout = Math.min(0.11, (e - s) * 0.3);
      let k = 1;
      if (u - s < tin) {
        const p = clamp((u - s) / tin);
        k = 0.2 + 0.8 * ovs(p, 1.65);
      }
      if (e - u < tout) {
        const p = clamp(1 - (e - u) / tout); // 0 -> 1
        const ko = p < 0.3 ? 1 + 0.06 * Math.sin(Math.PI * p / 0.3) : 1 - Math.pow((p - 0.3) / 0.7, 1.6);
        k = Math.min(k, ko);
      }
      return { page: pages[i], k: Math.max(0, k) };
    }
    s = e;
  }
  return null;
}
function cloudHeads() {
  return Object.keys(MARKS).map((sp) => {
    const m = MARKS[sp], G = C.geo(m.marks?.sp || m.sp || { age: 'adult' });
    const [cx, cy] = toScreen(m.x, m.hc), r = G.R * m.s * CAM.z;
    return { sp, cx, cy, r, x0: cx - r * 1.28, x1: cx + r * 1.28, y0: cy - r * 1.9, y1: cy + r * 1.16 };
  });
}
const overlapBox = (a, b, pad = 0) => a.x0 < b.x1 + pad && a.x1 > b.x0 - pad && a.y0 < b.y1 + pad && a.y1 > b.y0 - pad;

function cloudTrail(cx, cy, hw, hh, me) {
  const mx = me.cx, my = me.cy + me.r * 0.42;
  const dx = mx - cx, dy = my - cy;
  if (!dx && !dy) return [];
  const t0 = 1 / Math.max(Math.abs(dx) / Math.max(1, hw), Math.abs(dy) / Math.max(1, hh));
  const ux = dx / (Math.hypot(dx, dy) || 1), uy = dy / (Math.hypot(dx, dy) || 1);
  const sx = cx + dx * t0 + ux * 13, sy = cy + dy * t0 + uy * 13;
  // stop outside the speaker's head
  const len = Math.hypot(dx, dy), stop = Math.max(t0 * len + 13, len - me.r * 1.32);
  const ex = cx + ux * stop, ey = cy + uy * stop;
  const dist = Math.hypot(ex - sx, ey - sy);
  if (dist < 35) return [[lerp(sx, ex, 0.25), lerp(sy, ey, 0.25), 7], [lerp(sx, ex, 0.8), lerp(sy, ey, 0.8), 4.5]];
  // keep the trail short even if the cloud had to move farther away
  return [
    [lerp(sx, ex, 0.08), lerp(sy, ey, 0.08), 9.5],
    [lerp(sx, ex, 0.46), lerp(sy, ey, 0.46), 6.8],
    [lerp(sx, ex, 0.82), lerp(sy, ey, 0.82), 4.3],
  ];
}

function drawCloudBubble(l, m, page, k) {
  const heads = cloudHeads(), me = heads.find((h) => h.sp === l.speaker);
  if (!me || k <= 0.001) return;
  if (me.cx < 0 || me.cx > W || me.cy < -me.r * 0.3 || me.cy > H + me.r * 0.3) return;
  const lines = page.lines, font = FONT.bub;
  let size = 33;
  // unusually wide glyphs may reduce the font slightly, never below 30 px
  while (size > 30 && Math.max(...lines.map((t) => tw(t, size, font))) > 480) size--;
  const textW = Math.max(...lines.map((t) => tw(t, size, font)));
  const lh = size * 1.08, textH = lines.length * lh;
  const PAD_X = 30, PAD_Y = 20; // breathing room between text and the cloud outline
  const hw = Math.max(56, textW / 2 + PAD_X), hh = textH / 2 + PAD_Y;

  // A single closed outline made of soft outward scallops.
  const scallops = [];
  {
    const R = Math.min(26, hw * 0.45, hh * 0.8), dense = [];
    const corners = [[hw-R,-hh+R,-Math.PI/2],[hw-R,hh-R,0],[-hw+R,hh-R,Math.PI/2],[-hw+R,-hh+R,Math.PI]];
    for (const [cx0,cy0,a0] of corners) for (let j=0;j<=8;j++) {
      const an=a0+j/8*Math.PI/2; dense.push([cx0+Math.cos(an)*R,cy0+Math.sin(an)*R]);
    }
    dense.push(dense[0]);
    const lens=[0];
    for(let j=1;j<dense.length;j++) lens.push(lens[j-1]+Math.hypot(dense[j][0]-dense[j-1][0],dense[j][1]-dense[j-1][1]));
    const total=lens[lens.length-1], n=Math.max(7,Math.round(total/92));
    const at=(v)=>{
      v=((v%total)+total)%total;
      let j=1; while(j<lens.length-1 && lens[j]<v)j++;
      const f=(v-lens[j-1])/((lens[j]-lens[j-1])||1);
      return [lerp(dense[j-1][0],dense[j][0],f),lerp(dense[j-1][1],dense[j][1],f)];
    };
    for(let j=0;j<n;j++){
      const p0=at(j/n*total),p1=at((j+1)/n*total);
      const dx=p1[0]-p0[0],dy=p1[1]-p0[1],d=Math.hypot(dx,dy)||1;
      const dep=18+[0,4,1,5,2][j%5];
      const nx0=dy/d,ny0=-dx/d;
      scallops.push({p0,p1,c0:[p0[0]+dx*.02+nx0*dep*1.32,p0[1]+dy*.02+ny0*dep*1.32],
        c1:[p1[0]-dx*.02+nx0*dep*1.32,p1[1]-dy*.02+ny0*dep*1.32]});
    }
  }
  const boundPts=scallops.flatMap(q=>[q.p0,q.p1,q.c0,q.c1]);
  const ext=[
    Math.min(...boundPts.map(q=>q[0]))-2, Math.min(...boundPts.map(q=>q[1]))-2,
    Math.max(...boundPts.map(q=>q[0]))+2, Math.max(...boundPts.map(q=>q[1]))+2
  ];
  const bw = ext[2] - ext[0], bh = ext[3] - ext[1];
  // reserve room for the small entrance bounce so text and outline stay inside the frame
  const safe = 16, bounceX = bw * 0.045, bounceY = bh * 0.045;
  const pref = (m.view || 0) < -0.05 ? -1 : (m.view || 0) > 0.05 ? 1 : (me.cx < W / 2 ? 1 : -1);
  const cands = [];
  for (const sd of [pref, -pref]) {
    for (const extra of [0, 40, 90, 160, 250]) {
      for (const vy of [-0.55, -0.15, -0.95, 0.3, -1.35, 0.75, -1.8, 1.2, -2.3, 1.7]) {
        let cx = me.cx + sd * (me.r * 1.28 + 44 + extra + bw / 2);
        const cy = me.cy + vy * me.r;
        let shift = 0;
        // near a screen edge, slide sideways instead of jumping above or below the head
        const lo = safe + bw / 2 + bounceX, hi = W - safe - bw / 2 - bounceX;
        if ((sd > 0 && cx > hi) || (sd < 0 && cx < lo)) {
          const moved = clamp(cx, lo, hi);
          shift = Math.abs(moved - cx);
          if (shift <= 55) cx = moved;
        }
        cands.push({ cx, cy, sd, penalty: extra * 1.1 + Math.min(shift, 55) * 0.8 + Math.abs(vy + 0.55) * (vy > 0 ? 260 : 100) + (sd === pref ? 0 : 75) });
      }
    }
  }
  // upper-side positions: beside the head, above shoulders and held props
  for (const sd of [pref, -pref]) {
    for (const shift of [0, 0.18, 0.35]) {
      cands.push({ cx: me.cx + sd * (me.r * (1.05 - shift) + 38 + bw / 2),
        cy: me.cy - me.r * 1.05 - bh * 0.35 - shift * me.r * 1.5,
        sd, penalty: 155 + shift * 180 + (sd === pref ? 0 : 65) });
    }
  }
  // diagonal fallbacks only when neither side has room
  for (const sd of [pref, -pref]) for (const vd of [-1, 1]) {
    cands.push({ cx: me.cx + sd * bw * 0.28, cy: vd < 0 ? me.y0 - 58 - bh / 2 : me.y1 + 58 + bh / 2, sd, penalty: 650 + (vd > 0 ? 100 : 0) });
  }
  let best = null;
  for (const c of cands) {
    if (best && c.penalty >= best.penalty) continue;
    const box = { x0: c.cx - bw / 2, x1: c.cx + bw / 2, y0: c.cy - bh / 2, y1: c.cy + bh / 2 };
    if (box.x0 - bounceX < safe || box.x1 + bounceX > W - safe || box.y0 - bounceY < safe || box.y1 + bounceY > H - safe) continue;
    if (heads.some((h) => overlapBox(box, h, 12))) continue;
    const trail = cloudTrail(c.cx, c.cy, bw / 2 - 3, bh / 2 - 3, me);
    // don't draw the trail across another character's face
    const crossed = trail.some(([x, y, r]) => heads.some((h) => h.sp !== me.sp && overlapBox({ x0: x - r, x1: x + r, y0: y - r, y1: y + r }, h, 3)));
    if (crossed) continue;
    best = { ...c, trail };
  }
  if (!best) {
    // last resort: search the screen for the nearest free position
    for (let cy = safe + bh / 2 + bounceY; cy <= H - safe - bh / 2 - bounceY; cy += 24) {
      for (let cx = safe + bw / 2 + bounceX; cx <= W - safe - bw / 2 - bounceX; cx += 24) {
        const box = { x0: cx - bw / 2, x1: cx + bw / 2, y0: cy - bh / 2, y1: cy + bh / 2 };
        if (heads.some((h) => overlapBox(box, h, 12))) continue;
        const d = Math.hypot(cx - me.cx, (cy - me.cy) * 1.3);
        if (!best || d < best.d) best = { cx, cy, d, trail: cloudTrail(cx, cy, bw / 2 - 3, bh / 2 - 3, me) };
      }
    }
  }
  if (!best) return;

  // center the actual outline bounds on the chosen position
  const ox = (ext[0] + ext[2]) / 2, oy = (ext[1] + ext[3]) / 2;
  g.save(); screen(); g.globalAlpha = 1;
  g.translate(best.cx, best.cy); g.scale(k, k); g.translate(-ox, -oy);
  const path = new Path2D();
  path.moveTo(...scallops[0].p0);
  for (const q of scallops) path.bezierCurveTo(...q.c0, ...q.c1, ...q.p1);
  path.closePath();
  g.lineJoin = 'round'; g.lineCap = 'round';
  g.fillStyle = '#ffffff'; g.fill(path);
  g.strokeStyle = '#29232d'; g.lineWidth = 2.2; g.stroke(path);

  g.font = size + 'px ' + font; g.textAlign = 'center'; g.textBaseline = 'middle'; g.letterSpacing = '0px';
  g.fillStyle = '#29232d';
  lines.forEach((t, i) => g.fillText(t, 0, -textH / 2 + lh * (i + 0.5) + 1));
  g.restore();

  g.save(); screen(); g.globalAlpha = 1;
  // the trail shrinks and grows with the same pop, anchored at the cloud
  for (const [x, y, r] of best.trail) {
    const px = best.cx + (x - best.cx) * k, py = best.cy + (y - best.cy) * k;
    g.beginPath(); g.arc(px, py, Math.max(0.1, r * k), 0, TAU);
    g.fillStyle = '#ffffff'; g.fill(); g.strokeStyle = '#29232d'; g.lineWidth = 2.1; g.stroke();
  }
  g.restore();
  if (typeof window !== 'undefined' && window.__QC_ON && k > 0.25) QC.bubbles.push({ kind: 'comedyBubble', speaker: l.speaker, text: page.text,
    x0: best.cx - bw * k / 2, y0: best.cy - bh * k / 2, x1: best.cx + bw * k / 2, y1: best.cy + bh * k / 2 });
  if (typeof window !== 'undefined' && window.CLOUD_QC) {
    window.CLOUD_QC({ line: l.id, speaker: l.speaker, cx: best.cx, cy: best.cy, bw, bh, k, size, lines, trail: best.trail, heads });
  }
}

function drawCaption(l, k, alpha) {
  const size = 46, font = FONT.bub;
  const lines = wrapLines(l.text, 1400, size, font);
  const lw = Math.max(...lines.map((t) => tw(t, size, font)));
  const tag = displayName(l.speaker), tagw = tw(tag, 28, FONT.bub) + 30;
  const bw = Math.max(lw + 80, tagw + 80), bh = lines.length * size * 1.22 + 40;
  const bx = W / 2 - bw / 2, by = H - bh - 54;
  g.save(); screen(); g.globalAlpha = alpha;
  rr(bx, by, bw, bh, 18, 'rgba(16,12,20,.82)');
  rr(bx, by, 10, bh, 5, speakerColor(l.speaker));
  rr(bx + 26, by - 18, tagw, 36, 10, speakerColor(l.speaker));
  text(tag, bx + 26 + tagw / 2, by, 28, '#1b1620', { font });
  lines.forEach((t, i) => text(t, bx + bw / 2 + 4, by + 22 + size * 0.78 + i * size * 1.22, size, '#fffaf0', { font }));
  if (typeof window !== 'undefined' && window.__QC_ON && alpha > 0.25) QC.bubbles.push({ kind: 'caption', speaker: l.speaker, text: l.text, x0: bx, y0: by - 18, x1: bx + bw, y1: by + bh });
  g.restore();
}

function drawFreezeCard(f, u) {
  const k = ovs(ramp(u, f.t0, f.t0 + 0.18), 2.2), a = Math.min(1, ramp(u, f.t0, f.t0 + 0.06)) * (1 - ramp(u, f.t1 - 0.12, f.t1));
  if (a <= 0) return;
  g.save(); screen();
  // freeze look: thin white frame + slight desaturated vignette edges
  g.globalAlpha = a;
  g.lineWidth = 18; g.strokeStyle = '#fffaf0'; g.strokeRect(9, 9, W - 18, H - 18);
  g.lineWidth = 4; g.strokeStyle = '#1b1620'; g.strokeRect(22, 22, W - 44, H - 44);
  if (f.card) {
    const size = f.size || 92, font = FONT.anton || FONT.head;
    const lines = String(f.card).split('\n');
    const lw = Math.max(...lines.map((t) => tw(t, size, font, 2)));
    const bw = lw + 110, bh = lines.length * size * 1.05 + 50;
    const cx = f.x ?? W / 2, cy = f.y ?? H * 0.2;
    g.translate(cx, cy); g.rotate(f.rot ?? -0.035); g.scale(k, k);
    rr(-bw / 2 + 10, -bh / 2 + 12, bw, bh, 10, 'rgba(10,8,14,.35)');
    rr(-bw / 2 - 6, -bh / 2 - 6, bw + 12, bh + 12, 12, '#1b1620');
    rr(-bw / 2, -bh / 2, bw, bh, 8, f.bg || '#f3c64b');
    lines.forEach((t, i) => text(t, 0, (i - (lines.length - 1) / 2) * size * 1.05 + size * 0.34, size, f.col || '#1b1620', { font, sp: 2 }));
  }
  g.restore();
}

/** Called by 99_play.js after the shot is drawn. Draws marks, bubbles/captions and freeze cards in screen space. */
export function comedyOverlay() {
  if (!COMEDY_ON) { MARKS = {}; return; }
  const u = TU;
  // comic marks on heads
  for (const sp of Object.keys(MARKS)) {
    const m = MARKS[sp]; if (!m.marks) continue;
    const G = C.geo(m.marks.sp);
    const [hx, hy] = toScreen(m.x, m.hc);
    g.save(); screen(); g.translate(hx, hy); g.scale(CAM.z * m.s, CAM.z * m.s);
    if (m.marks.sweat) sweatDrop(G.R, u);
    if (m.marks.shock) shockLines(G.R, u);
    g.restore();
  }
  const frozen = FREEZE_NOW;
  if (!frozen && STYLE !== 'none') {
    const l = speakingLine(u);
    if (STYLE === 'cloud' && l && l.speaker !== 'NARRATOR' && l.bubble !== false) {
      const m = MARKS[l.speaker], ct = cloudTimeline(l, u);
      if (m && m.bubble && ct) drawCloudBubble(l, m, ct.page, ct.k);
    } else if (l && l.speaker !== 'NARRATOR' && l.bubble !== false && u < l.e + 0.25) {
      const k = ovs(ramp(u, l.s - 0.02, l.s + 0.16), 2.2), a = clamp(k * 2) * (1 - ramp(u, l.e + 0.12, l.e + 0.25));
      const m = MARKS[l.speaker];
      const wantBubble = (STYLE === 'bubbles' || STYLE === 'both') && m && m.bubble;
      if (wantBubble && k > 0.001) drawBubble(l, m, Math.max(0.001, k), a);
      if ((STYLE === 'captions' || STYLE === 'both' || (!wantBubble && STYLE === 'bubbles' && !m)) && k > 0.001) drawCaption(l, k, a);
    }
  }
  if (frozen) drawFreezeCard(frozen, u);
  MARKS = {};
}

// ---------------- comic camera beats (preset objects for cshot) ----------------
const MAXZ = 2.85;
const cz = (z) => clamp(z, 0.62, MAXZ);
const headY = (kind, y, s = 1) => { const hc = y - 372 * s; return kind === 'medium' ? hc + 70 * s : kind === 'full' ? y - 310 * s : hc + 42 * s; };

/** Snap zoom on a reaction: medium shot, then a fast springy jump to a close-up at time "at". */
export function snapZoomReaction(x = 0, y = 165, o = {}) {
  const s = o.s ?? 1, at = o.at ?? 0, z0 = cz(o.z0 ?? 1.7), z1 = cz(o.z1 ?? 2.55);
  const y0 = o.y0 ?? headY('medium', y, s), y1 = o.y1 ?? headY('close', y, s);
  return { name: 'snapZoomReaction', size: 'close',
    cam: (u) => { const k = u < at ? 0 : Math.min(1, 1 - Math.exp(-(u - at) * 22) * Math.cos((u - at) * 9) ); const e = clamp(k); return { x: x + (o.dx || 0), y: lerp(y0, y1, e), z: lerp(z0, z1, e) }; },
    dofAt: () => o.dof ?? 8.5,
    opts: { tr: o.tr || 'cut', drift: 0.9, punch: [], shake: o.shake === false ? [] : [[at, 0.22, 6]] } };
}

/** Awkward-pause hold: locked two-shot / medium frame, almost no movement, tiny drift. Let the silence do the joke. */
export function awkwardPauseHold(x = 0, y = 165, o = {}) {
  const s = o.s ?? 1, z = cz(o.z ?? 1.5);
  return { name: 'awkwardPauseHold', size: 'full',
    cam: (u, p) => ({ x: x + (o.dx || 0) + p * 6, y: o.cy ?? headY('full', y, s), z: z * (1 + 0.012 * p) }),
    dofAt: () => o.dof ?? 3,
    opts: { tr: o.tr || 'cut', drift: 0.75 } };
}

/** Freeze-frame shot: static frame (the freeze itself is declared in dialogue freezes). Pair with a caption card. */
export function freezeFrameShot(x = 0, y = 165, o = {}) {
  const s = o.s ?? 1, z = cz(o.z ?? 1.9);
  return { name: 'freezeFrameShot', size: 'medium', cam: () => ({ x: x + (o.dx || 0), y: o.cy ?? headY('medium', y, s), z }),
    dofAt: () => o.dof ?? 6, opts: { tr: o.tr || 'cut', drift: 0 } };
}

/** Two-shot whip pan between speakers: hold on A, fast eased pan to B at time "at", hold on B. */
export function twoShotWhipPan(xA, xB, y = 165, o = {}) {
  const s = o.s ?? 1, at = o.at ?? 0, d = o.dur ?? 0.28, z = cz(o.z ?? 1.75);
  const cy = o.cy ?? headY('medium', y, s);
  return { name: 'twoShotWhipPan', size: 'medium',
    cam: (u) => { const k = easeIO(clamp((u - at) / d)); return { x: lerp(xA, xB, k), y: cy, z }; },
    dofAt: () => o.dof ?? 6.5,
    opts: { tr: o.tr || 'cut', drift: 0.85 } };
}

/** Cutaway gag: quick punchy insert on a prop or bystander, slight push, optional boing punch. */
export function cutawayGag(x = 0, y = 165, o = {}) {
  const s = o.s ?? 1, z0 = cz(o.z0 ?? 1.6), z1 = cz(o.z1 ?? 1.85);
  return { name: 'cutawayGag', size: 'medium',
    cam: (u, p) => ({ x: x + (o.dx || 0), y: o.cy ?? headY(o.kind || 'medium', y, s), z: lerp(z0, z1, easeOut(p)) }),
    dofAt: () => o.dof ?? 5,
    opts: { tr: o.tr || 'cut', drift: 1.0, punch: o.punchAt != null ? [[o.punchAt, 0.08]] : [] } };
}

/** Dialogue two-shot: both speakers in frame, gentle push. Good for back-and-forth exchanges. */
export function dialogueTwoShot(xMid = 0, y = 165, o = {}) {
  const s = o.s ?? 1, z0 = cz(o.z0 ?? 1.28), z1 = cz(o.z1 ?? 1.4);
  return { name: 'dialogueTwoShot', size: 'full',
    cam: (u, p) => ({ x: xMid + (o.dx || 0), y: o.cy ?? headY('full', y, s), z: lerp(z0, z1, smooth(p)) }),
    dofAt: () => o.dof ?? 2.5, opts: { tr: o.tr || 'cut', drift: 0.95 } };
}
