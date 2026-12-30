// What If — on-screen text + graphics system. Everything here is drawn in the ui() layer: AFTER the grade and
// grain, so text never gets a dark vignette/shade behind it. Text uses the bundled fonts only (Latin letters + digits).
// Timing: every element takes (t0, t1) in seconds; NOW comes from setUI(u). All in/out motion is eased, never popping.
import { g, W, H, TAU, clamp, lerp, ramp, smooth, easeOut, easeIn, ovs, elastic, hsh, rng, shade, rgba, P, fill, rr, ell, poly, line, curve, glow, text, tw, FONT, toScreen, CAM, ui, QC } from './core.js';
let U = 0; export const setUI = (u) => (U = u);
const win = (t0, t1, a = 0.18, b = 0.14) => (t1 == null ? ramp(U, t0, t0 + a) : Math.min(ramp(U, t0, t0 + a), 1 - ramp(U, t1 - b, t1)));
/** TEXT PACKS — one per video (production identity). Fonts + accent colours for HUD / titles / chips / labels. */
export const PACKS = {
  classic:   { head: FONT.head, hud: FONT.mono, accent: '#f4a93c', plate: '#26211f', title: '#fff6e4', chip: '#a6ec5a' },
  cinema:    { head: FONT.cond, hud: FONT.osw, accent: '#e8c66a', plate: '#141218', title: '#f6efe0', chip: '#e8c66a', sp: 6 },
  editorial: { head: FONT.serif, hud: FONT.book, accent: '#d2453a', plate: '#f4efe4', plateText: '#1d1b22', title: '#fffaf0', chip: '#d2453a', w: 800 },
  tech:      { head: FONT.tech, hud: FONT.tech, accent: '#4fd1e5', plate: '#0e1824', title: '#e8faff', chip: '#4fd1e5', w: 700 },
  bold:      { head: FONT.anton, hud: FONT.osw, accent: '#a6ec5a', plate: '#1a1c20', title: '#ffffff', chip: '#a6ec5a', sp: 2 },
  history:   { head: FONT.roman, hud: FONT.roman, accent: '#d9a84a', plate: '#2a2016', title: '#fbefd6', chip: '#d9a84a', w: 700 },
  marker:    { head: FONT.marker, hud: FONT.type, accent: '#ff7a59', plate: '#232020', title: '#fff4dc', chip: '#ffd166' },
};
export let PK = PACKS.classic; export const setPack = (n) => (PK = typeof n === 'object' && n ? { ...PACKS.classic, ...n } : PACKS[n] || PACKS.classic);
/** a pack made for ONE video from its own world palette: makePack({ head, hud, accent, accent2, plate, title, chip }) */
export const makePack = (o) => ({ ...PACKS.classic, ...o });
export const C = { ink: '#1d1b22', paper: '#f6f2ea', cream: '#fff6e4', lime: '#a6ec5a', limeD: '#6fbf3a', orange: '#f4a93c', red: '#e2453c', navy: '#1c2340', plate: '#26211f' };

/** HUD time tag (top-left): DAY / time / place, typed on, corner brackets. lines: ['DAY 3', '5:40 PM · HOME'] */
/** UI sound hook (head connects it to reg): soft airy whoosh on text pop-ins, soft pop on stickers / bubbles */
let UIS = null; export const setUiSfx = (f) => (UIS = f); const us = (k, t, v = 0.45) => { if (UIS && t != null) UIS(k, +(+t).toFixed(2), v); };
export function hud(lines, t0, t1, o = {}) { us('air', t0 - 0.05, 0.3); us('tap', t0 + 0.35, 0.25); ui(() => {
  const a = win(t0, t1, 0.2, 0.2); if (a <= 0) return; const x = o.x ?? 56, y = o.y ?? 44, s = 1 + (1 - easeOut(ramp(U, t0, t0 + 0.25))) * 0.08;
  const w1 = tw(lines[0], 46, PK.hud, 3, PK.w || ''), w2 = lines[1] ? tw(lines[1], 26, PK.hud, 6) : 0, w = Math.max(w1, w2) + 52, h = lines[1] ? 120 : 76;
  g.translate(x, y); g.scale(s, s); g.globalAlpha = a;
  rr(0, 0, w, h, 8, rgba(PK.plate, 0.88));
  const br = (bx, by, sx, sy) => line([[bx + sx * 18, by], [bx, by], [bx, by + sy * 18]], 3.5, PK.accent, 'square'); br(-6, -6, 1, 1); br(w + 6, -6, -1, 1); br(-6, h + 6, 1, -1); br(w + 6, h + 6, -1, -1);
  const n1 = Math.floor(ramp(U, t0 + 0.08, t0 + 0.08 + lines[0].length / 24) * lines[0].length);
  text(lines[0].slice(0, n1), 26, 42, 46, PK.accent, { font: PK.hud, align: 'left', sp: 3, w: PK.w || '' });
  if (lines[1]) { const n2 = Math.floor(ramp(U, t0 + 0.3, t0 + 0.3 + lines[1].length / 28) * lines[1].length); text(lines[1].slice(0, n2), 26, 92, 26, PK.plateText || '#efe6d6', { font: PK.hud, align: 'left', sp: 6 }); }
}); }

/** speech bubble anchored to a world point (the speaker's head top). Pops with overshoot from the tail. o: side (-1/1), size, w */
export function bubble(str, wx, wy, t0, t1, o = {}) {  us('popsoft', t0, 0.4); ui(() => {
  const k = U < t0 ? 0 : U > t1 ? 1 - ramp(U, t1, t1 + 0.12) : ovs(ramp(U, t0, t0 + 0.22), 2.4); if (k <= 0.001) return;
  const [ax, ay] = toScreen(wx, wy), sd = o.side ?? 1, size = o.size ?? 36, padX = 30;
  const lines = wrap(str, o.w ?? 560, size, FONT.bub), lw = Math.max(...lines.map((l) => tw(l, size, FONT.bub))), bw = lw + padX * 2, bh = lines.length * size * 1.25 + 34;
  const bx = clamp(ax + sd * 40 - (sd > 0 ? 0 : bw), 30, W - bw - 30), by = clamp(ay - bh - 70, 24, H - bh - 30);
  const tx = clamp(ax, bx + 30, bx + bw - 30), ox = sd > 0 ? bx + 36 : bx + bw - 36;
  g.translate(ox, by + bh); g.scale(k, k); g.translate(-ox, -(by + bh)); g.globalAlpha = clamp(k * 2);
  rr(bx + 4, by + 7, bw, bh, 16, 'rgba(20,15,30,.18)');
  // tail: slim wedge toward the speaker
  P.poly([[ox - 14, by + bh - 4], [ox + 14, by + bh - 4], [ax + (ox - ax) * 0.25, ay - 30]]); fill(C.ink);
  P.poly([[ox - 9, by + bh - 6], [ox + 9, by + bh - 6], [ax + (ox - ax) * 0.25 + (sd > 0 ? 2 : -2), ay - 38]]); fill(C.paper);
  rr(bx - 3, by - 3, bw + 6, bh + 6, 18, C.ink); rr(bx, by, bw, bh, 15, C.paper); rr(ox - 10, by + bh - 4, 20, 8, 0, C.paper);
  lines.forEach((l, i) => text(l, bx + bw / 2, by + 17 + size * 0.62 + i * size * 1.25, size, C.ink, { font: FONT.bub }));
  if (typeof window !== 'undefined' && window.__QC_ON && k > 0.25) QC.bubbles.push({ kind: 'uiBubble', text: str, x0: bx, y0: by, x1: bx + bw, y1: by + bh });
}); }
export function wrap(str, maxW, size, font) { const out = []; let cur = ''; for (const w of str.split(' ')) { const t = cur ? cur + ' ' + w : w; if (tw(t, size, font) > maxW && cur) { out.push(cur); cur = w; } else cur = t; } out.push(cur); return out; }

/** headline slam: scales down from 1.45 with motion blur to rest; o.style 'cream' | 'lime' | 'wall' (painted on the set, semi-transparent) */
export function title(str, t0, t1, o = {}) {  us('air', t0 - 0.12, 0.5); us('tap', t0 + 0.18, 0.35); ui(() => {
  const k = ramp(U, t0, t0 + 0.2), a = win(t0, t1, 0.08, 0.16); if (a <= 0) return; const s = lerp(1.45, 1, easeOut(k)) * (1 + Math.sin(ramp(U, t0 + 0.2, t0 + 0.45) * Math.PI) * 0.025);
  const size = o.size ?? 128, x = o.x ?? W / 2, y = o.y ?? H * 0.42, col = o.style === 'lime' ? PK.chip : o.style === 'wall' ? 'rgba(255,255,255,.82)' : PK.title;
  g.translate(x, y); g.scale(s, s); g.globalAlpha = a; g.filter = k < 1 ? `blur(${(1 - easeOut(k)) * 10}px)` : 'none';
  const lines = str.split('\n'); lines.forEach((l, i) => { const yy = (i - (lines.length - 1) / 2) * size * 1.05; if (o.style !== 'wall') { text(l, 1.5, yy + 2.5, size, 'rgba(25,18,30,.28)', { font: PK.head, sp: PK.sp || 0, w: PK.w || '' }); } g.save(); g.shadowColor = 'rgba(20,12,26,.35)'; g.shadowBlur = 8; g.shadowOffsetY = 2; text(l, 0, yy, size, i === 1 && o.accent ? PK.accent : col, { font: PK.head, sp: PK.sp || 0, w: PK.w || '' }); g.restore(); });
  g.filter = 'none';
}); }
/** shake amount for a slam / impact at t0 (add to CAM.sx/sy in the shot) */
export const impact = (t0, d = 0.28, amp = 14) => (U > t0 && U < t0 + d ? [Math.sin(U * 83) * amp * (1 - (U - t0) / d), Math.cos(U * 71) * amp * 0.6 * (1 - (U - t0) / d)] : [0, 0]);

/** label chip: dark plate, coloured rim, wipes open left to right. Screen coords (or world when o.world) */
export function chip(str, x, y, t0, t1, o = {}) {  us('air', t0 - 0.05, 0.35); ui(() => {
  const a = win(t0, t1, 0.25, 0.15); if (a <= 0) return; let [sx, sy] = o.world ? toScreen(x, y) : [x, y]; const size = o.size ?? 36, w = tw(str, size, PK.head, 1, PK.w || '') + 50, h = size + 30, k = easeOut(ramp(U, t0, t0 + 0.28));
  g.globalAlpha = clamp(a * 1.5); P.rr(sx - w / 2, sy - h / 2, w * k, h, 10); g.save(); g.clip(); rr(sx - w / 2, sy - h / 2, w, h, 10, o.col || PK.chip); rr(sx - w / 2 + 4, sy - h / 2 + 4, w - 8, h - 8, 7, PK.plate); text(str, sx, sy + 2, size, o.col || PK.chip, { font: PK.head, sp: 1, w: PK.w || '' }); g.restore();
}); }

/** rubber stamp: slams from 2.4x, lands at t0+0.12 (register SFX 'stamp' there and use impact()) */
export function stamp(str, x, y, t0, o = {}) { ui(() => {
  if (U < t0) return; const k = ramp(U, t0, t0 + 0.12), s = k < 1 ? lerp(2.4, 1, easeIn(k)) : 1 + Math.sin(ramp(U, t0 + 0.12, t0 + 0.3) * Math.PI) * -0.04, a = clamp(k * 3);
  const size = o.size ?? 64, col = o.col || C.red, w = tw(str, size, FONT.head, 2) + 50, h = size + 34;
  g.translate(x, y); g.rotate(o.rot ?? -0.08); g.scale(s, s); g.globalAlpha = a * 0.92;
  g.lineWidth = 6; g.strokeStyle = col; P.rr(-w / 2, -h / 2, w, h, 8); g.stroke(); g.lineWidth = 2.5; P.rr(-w / 2 + 9, -h / 2 + 9, w - 18, h - 18, 5); g.stroke();
  text(str, 0, 3, size, col, { font: FONT.head, sp: 2 });
  g.globalCompositeOperation = 'destination-out'; const R = rng(str.length * 31); for (let i = 0; i < 60; i++) ell(-w / 2 + R() * w, -h / 2 + R() * h, 1 + R() * 3, 1 + R() * 2, 'rgba(0,0,0,.7)'); g.globalCompositeOperation = 'source-over';
}); }

/** typewriter text (notes, signs, screens). Mono, caret blinks while typing */
export function typed(str, x, y, t0, o = {}) { ui(() => { if (U < t0) return; const cps = o.cps ?? 18, n = Math.floor((U - t0) * cps), s = str.slice(0, n), size = o.size ?? 34;
  if (o.rot) { g.translate(x, y); g.rotate(o.rot); x = 0; y = 0; }
  text(s, x, y, size, o.col || C.ink, { font: o.font || FONT.mono, align: 'left', sp: o.sp ?? 1 }); if (n < str.length || Math.floor(U * 2) % 2) rr(x + tw(s, size, o.font || FONT.mono, o.sp ?? 1) + 4, y - size * 0.45, size * 0.5, size * 0.9, 2, rgba(o.col || C.ink, n < str.length ? 0.9 : 0.5)); }); }

/** big number that rolls up (stats). fmt adds commas. Lands with a little overshoot */
export function rollNum(to, x, y, t0, t1, o = {}) { ui(() => { const a = win(t0, t1, 0.2, 0.2); if (a <= 0) return; const k = easeOut(ramp(U, t0, t0 + (o.dur ?? 1.1))), v = Math.round(to * k), s = (o.pre || '') + v.toLocaleString('en-US') + (o.suf || ''), sc = ovs(ramp(U, t0, t0 + 0.3), 2);
  g.translate(x, y); g.scale(sc, sc); g.globalAlpha = a; g.filter = k < 0.25 ? `blur(${(1 - k * 4) * 6}px)` : 'none'; text(s, 4, 8, o.size ?? 180, 'rgba(10,10,20,.35)', { font: FONT.head }); text(s, 0, 0, o.size ?? 180, o.col || C.cream, { font: FONT.head }); g.filter = 'none'; }); }

/** tally of days (|||| / ) with a label — the time-passing device */
export function tally(n, x, y, t0, o = {}) { ui(() => { if (U < t0) return; if (o.plate !== false) { const pw = (Math.min(n, 5) + Math.floor(n / 5) * 6) * 22 + (o.label ? tw(o.label, 34, FONT.head) + 40 : 0) + 60; g.globalAlpha = easeOut(ramp(U, t0, t0 + 0.2)); rr(x - 34, y - 46, pw, 100, 10, rgba(C.plate, 0.86)); g.globalAlpha = 1; } for (let i = 0; i < n; i++) { const k = easeOut(ramp(U, t0 + i * 0.08, t0 + i * 0.08 + 0.15)); if (k <= 0) continue; if ((i + 1) % 5 === 0) line([[x + (i - 4) * 22 - 8, y + 26], [x + (i - 4) * 22 - 8 + 100 * k, y - 22]], 6, o.col || C.orange); else line([[x + (i % 5 + Math.floor(i / 5) * 6) * 22, y + 30], [x + (i % 5 + Math.floor(i / 5) * 6) * 22, y + 30 - 60 * k]], 6, o.col || C.orange); } if (o.label) text(o.label, x + (Math.min(n, 5) + Math.floor(n / 5) * 6) * 22 + 20, y + 4, 34, o.col || C.orange, { font: FONT.head, align: 'left' }); }); }

/** chat panel (phones / games): messages pop from the side they belong to. msgs: [[t, side(-1 me/1 them), text, name]] */
export function chat(msgs, t0, t1, o = {}) { ui(() => { const a = win(t0, t1, 0.2, 0.2); if (a <= 0) return; g.globalAlpha = a; P.rr(0, 0, W, H, 0); const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#1b1e3a'); gr.addColorStop(1, '#141629'); g.fillStyle = gr; g.fill();
  for (let i = 0; i < 40; i++) ell(hsh(i) * W, hsh(i + 7) * H, 1.5, 1.5, 'rgba(166,236,90,.12)'); text(o.title || 'CHAT', W / 2, 40, 22, 'rgba(255,255,255,.45)', { font: FONT.mono, sp: 6 });
  let y = H - 150; const shown = msgs.filter((m) => U >= m[0]).slice(-6).reverse();
  for (const [t, side, str, name] of shown) { const k = ovs(ramp(U, t, t + 0.2), 2), size = 38, w = Math.min(1100, tw(str, size, FONT.bub) + 60), h = 76, x = side < 0 ? 120 : W - 120 - w; g.save(); const ox = side < 0 ? x : x + w; g.translate(ox, y + h); g.scale(k, k); g.translate(-ox, -(y + h)); rr(x, y, w, h, 18, side < 0 ? C.lime : C.orange); text(str, x + 30, y + h / 2 + 2, size, C.ink, { font: FONT.bub, align: 'left' }); if (name) text(name, side < 0 ? x : x + w, y - 18, 22, 'rgba(255,255,255,.55)', { font: FONT.mono, align: side < 0 ? 'left' : 'right' }); g.restore(); y -= h + 48; }
}); }

/** tick / cross badges (decision devices) */
export function mark(ok, x, y, t0, t1, s = 1) { ui(() => { const a = win(t0, t1, 0.2, 0.15); if (a <= 0) return; const k = ovs(ramp(U, t0, t0 + 0.25), 2.6) * s; g.translate(x, y); g.scale(k, k); g.globalAlpha = a; ell(4, 8, 64, 64, 'rgba(20,15,30,.25)'); ell(0, 0, 64, 64, ok ? '#5cc85a' : C.red); const p = ramp(U, t0 + 0.1, t0 + 0.35); if (ok) line([[-28, 2], [-8, 24], [30, -22]].slice(0, 1 + Math.ceil(p * 2)), 14, '#fff'); else { line([[-24, -24], [-24 + 48 * p, -24 + 48 * p]], 14, '#fff'); line([[24, -24], [24 - 48 * clamp(p * 2 - 1), -24 + 48 * clamp(p * 2 - 1)]], 14, '#fff'); } }); }

// ===================================================================================================
// THE CLICK CARD — our own explainer identity (replaces the old gold-ring-on-dark look).
// Ink-indigo desk with a drifting lime dot grid; a cursor glides in and CLICKS; ripple rings burst from the click;
// a rounded "window" card pops open (title bar with three dots + whatifuclick tab), content builds inside.
// No vignette, no golden ring. Use as a full shot: shot(t, null, () => clickCard({...}))
// o: { t0, t1, tag:'REAL STUDY', big:'47%' | num:28886, line:'ALMOST HALF ...', src:'Journal · 1971', bar:0.39, icon(fn) }
// ===================================================================================================
export function clickCard(o) { ui(() => {
  const t0 = o.t0, k = ramp(U, t0, t0 + 0.6), out = o.t1 ? ramp(U, o.t1 - 0.25, o.t1) : 0;
  // backdrop
  P.rr(0, 0, W, H, 0); const gr = g.createRadialGradient(W * 0.5, H * 0.42, 50, W * 0.5, H * 0.5, W * 0.75); gr.addColorStop(0, '#2a2f5a'); gr.addColorStop(1, '#161935'); g.fillStyle = gr; g.fill();
  const dr = (U * 14) % 48; for (let x = -48; x < W + 48; x += 48) for (let y = -48; y < H + 48; y += 48) ell(x + dr, y + dr * 0.5, 2.2, 2.2, 'rgba(166,236,90,.10)');
  // click point and cursor flight
  const cx = W * 0.5 + (o.cx ?? 0), cy = H * 0.5 + (o.cy ?? 0), fly = easeOut(ramp(U, t0, t0 + 0.35));
  const curX = lerp(W * 0.86, cx + 210, fly), curY = lerp(H * 0.92, cy + 150, fly), press = U > t0 + 0.35 && U < t0 + 0.47 ? 0.85 : 1;
  for (let i = 0; i < 3; i++) { const r = ramp(U, t0 + 0.38 + i * 0.07, t0 + 0.95 + i * 0.07); if (r > 0 && r < 1) { g.globalAlpha = (1 - r) * 0.8; g.beginPath(); g.arc(cx + 210, cy + 150, 20 + easeOut(r) * 260, 0, TAU); g.lineWidth = 8 * (1 - r) + 1; g.strokeStyle = C.lime; g.stroke(); g.globalAlpha = 1; } }
  // card
  const pk = ovs(ramp(U, t0 + 0.4, t0 + 0.72), 1.6) * (1 - easeIn(out)), cw = o.w ?? 1240, ch = o.h ?? 700;
  if (pk > 0.01) { g.save(); g.translate(cx, cy + Math.sin(U * 1.6) * 6); g.rotate(Math.sin(U * 0.9) * 0.004); g.scale(pk, pk); g.globalAlpha = clamp(pk * 1.6);
    rr(-cw / 2 + 10, -ch / 2 + 22, cw, ch, 34, 'rgba(5,5,20,.35)'); rr(-cw / 2, -ch / 2, cw, ch, 34, '#20254a'); rr(-cw / 2, -ch / 2, cw, 74, 34, '#2b315e'); rr(-cw / 2, -ch / 2 + 40, cw, 34, 0, '#2b315e');
    ['#ff6b5e', '#f4c04a', C.lime].forEach((c, i) => ell(-cw / 2 + 46 + i * 36, -ch / 2 + 37, 11, 11, c));
    rr(-cw / 2 + 170, -ch / 2 + 18, 280, 40, 20, '#20254a'); text('whatifuclick', -cw / 2 + 310, -ch / 2 + 39, 22, 'rgba(255,255,255,.6)', { font: FONT.mono, sp: 1 });
    const c1 = ramp(U, t0 + 0.6, t0 + 0.9);
    if (o.tag) { const w = tw(o.tag, 26, FONT.mono, 5) + 50; g.globalAlpha = c1; rr(-w / 2, -ch / 2 + 116, w, 48, 24, C.lime); text(o.tag, 0, -ch / 2 + 141, 26, C.ink, { font: FONT.mono, sp: 5 }); g.globalAlpha = 1; }
    if (o.icon) { g.save(); g.translate(0, -40); o.icon(ramp(U, t0 + 0.7, t0 + 1.2)); g.restore(); }
    const kb = ramp(U, t0 + 0.75, t0 + 1.05);
    if (o.big != null || o.num != null) { const s = o.big ?? Math.round(o.num * easeOut(ramp(U, t0 + 0.75, t0 + 1.9))).toLocaleString('en-US'); g.save(); g.translate(0, o.icon ? 120 : -10); const sc = lerp(1.25, 1, easeOut(kb)); g.scale(sc, sc); g.globalAlpha = kb; g.filter = kb < 1 ? `blur(${(1 - kb) * 8}px)` : 'none'; text(s, 0, 0, o.bigSize ?? 200, '#ffffff', { font: FONT.head }); g.filter = 'none'; g.restore(); const uw = tw(s, o.bigSize ?? 200, FONT.head) * easeOut(ramp(U, t0 + 1.0, t0 + 1.4)); rr(-uw / 2, (o.icon ? 120 : -10) + (o.bigSize ?? 200) * 0.5, uw, 14, 7, C.lime); glow(0, (o.icon ? 120 : -10) + (o.bigSize ?? 200) * 0.5 + 7, uw * 0.5, C.lime, 0.12 + 0.08 * Math.sin(U * 4)); }
    if (o.line) { const n = Math.floor(ramp(U, t0 + 1.1, t0 + 1.1 + o.line.length / 30) * o.line.length); text(o.line.slice(0, n), 0, ch / 2 - 170, 34, '#eef0ff', { font: FONT.mono, sp: 4 }); }
    if (o.bar != null) { const bw = cw * 0.6, p = easeOut(ramp(U, t0 + 1.4, t0 + 2.4)) * o.bar; rr(-bw / 2, ch / 2 - 120, bw, 26, 13, 'rgba(255,255,255,.1)'); rr(-bw / 2, ch / 2 - 120, Math.max(26, bw * p), 26, 13, C.orange); text(Math.round(p * 100) + '%', -bw / 2 + bw * p + 50, ch / 2 - 106, 30, C.orange, { font: FONT.head }); }
    if (o.src) text(o.src, 0, ch / 2 - 46, 22, 'rgba(255,255,255,.42)', { font: FONT.mono, sp: 2 });
    g.restore(); }
  // the cursor itself (on top)
  if (fly > 0 && out < 1) { g.save(); g.translate(curX, curY); g.scale(press * 1.5, press * 1.5); g.globalAlpha = 1 - out; poly([[0, 0], [0, 46], [12, 36], [21, 56], [30, 52], [21, 33], [37, 33]], 'rgba(0,0,0,.35)'); g.translate(-3, -3); poly([[0, 0], [0, 46], [12, 36], [21, 56], [30, 52], [21, 33], [37, 33]], '#ffffff'); poly([[4, 9], [4, 36], [12, 29], [20, 46], [24, 44], [16, 28], [28, 28]], C.lime); g.restore(); }
}); }

/** in-scene callout lens: a rounded-square "screen" with a lime frame zooming into a point, joined by a dotted lead */
export function lens(fromW, at, t0, t1, draw, o = {}) { ui(() => { const a = win(t0, t1, 0.3, 0.2); if (a <= 0) return; const [fx, fy] = toScreen(fromW[0], fromW[1]), k = ovs(ramp(U, t0, t0 + 0.35), 1.8), s = o.size ?? 360;
  g.globalAlpha = a; g.setLineDash([6, 10]); line([[fx, fy], [at[0], at[1]]], 4, C.lime); g.setLineDash([]); ell(fx, fy, 26, 26, rgba(C.lime, 0.25)); g.beginPath(); g.arc(fx, fy, 22, 0, TAU); g.lineWidth = 4; g.strokeStyle = C.lime; g.stroke();
  g.translate(at[0], at[1]); g.scale(k, k); rr(-s / 2 - 10, -s / 2 - 10, s + 20, s + 20, 46, C.lime); P.rr(-s / 2, -s / 2, s, s, 38); g.save(); g.clip(); draw(s); g.restore(); }); }

/** RULES panel (from the reference): dark navy board on the left, orange typed title with underline, numbered rings that light up
 *  as each rule is spoken; rule text types on in white with small mono sub-lines. items: [{ t, text, sub: ['...'] , icon?(x,y,on) }]
 *  Put the speaker on the right half and blur the set (dof) while the board is up. */
export function rules(head, items, t0, t1, o = {}) { ui(() => {
  const a = win(t0, t1, 0.25, 0.2); if (a <= 0) return; const x = o.x ?? 48, y = o.y ?? 120, w = o.w ?? 800, h = o.h ?? 832, sl = (1 - easeOut(ramp(U, t0, t0 + 0.3))) * -40;
  g.globalAlpha = a; g.translate(sl, 0);
  rr(x, y, w, h, 12, 'rgba(16,22,58,.93)'); rr(x, y, w, h, 12, 'rgba(255,255,255,0)');
  const n = Math.floor(ramp(U, t0 + 0.15, t0 + 0.15 + head.length / 16) * head.length), hs = head.slice(0, n);
  text(hs, x + 44, y + 76, 58, C.orange, { font: FONT.head, align: 'left', sp: 1 }); if (n < head.length || Math.floor(U * 2.4) % 2) rr(x + 50 + tw(hs, 58, FONT.head, 1), y + 52, 22, 46, 2, C.orange);
  rr(x + 44, y + 116, Math.min(tw(head, 58, FONT.head, 1), (U - t0) * 900), 3, 1, C.orange);
  const gap = (h - 200) / Math.max(items.length, 4);
  items.forEach((it, i) => { const cy = y + 200 + i * gap, on = U >= it.t, k = easeOut(ramp(U, it.t, it.t + 0.25));
    g.beginPath(); g.arc(x + 70, cy, 26, 0, TAU); g.lineWidth = 3; g.strokeStyle = on ? C.orange : 'rgba(246,238,222,.45)'; g.stroke();
    if (on) { g.save(); g.globalAlpha *= k; ell(x + 70, cy, 26 * k, 26 * k, C.orange); g.restore(); }
    if (it.icon) it.icon(x + 70, cy, on); else text(String(i + 1), x + 70, cy + 2, 26, on ? C.navy : 'rgba(246,238,222,.55)', { font: FONT.mono });
    if (on) { const m = Math.floor(ramp(U, it.t + 0.05, it.t + 0.05 + it.text.length / 28) * it.text.length); text(it.text.slice(0, m), x + 120, cy + 2, 32, '#ffffff', { font: FONT.head, align: 'left' });
      (it.sub || []).forEach((s, j) => { const ts = it.t + 0.35 + j * 0.25, q = Math.floor(ramp(U, ts, ts + s.length / 34) * s.length); if (q > 0) text('• ' + s.slice(0, q), x + 124, cy + 40 + j * 30, 20, 'rgba(246,238,222,.78)', { font: FONT.mono, align: 'left', sp: 1 }); }); }
  });
}); }


// ===================== more text devices (diversity) =====================
/** callout label: dot on a world point, a leader line that draws out, and a tag that wipes open */
export function label(str, wx, wy, t0, t1, o = {}) {  us('air', t0 - 0.05, 0.3); ui(() => { const a = win(t0, t1, 0.25, 0.2); if (a <= 0) return; const [px, py] = toScreen(wx, wy), dx = o.dx ?? 140, dy = o.dy ?? -110, k = easeOut(ramp(U, t0, t0 + 0.3)), k2 = easeOut(ramp(U, t0 + 0.2, t0 + 0.5));
  g.globalAlpha = a; ell(px, py, 10, 10, PK.accent); g.beginPath(); g.arc(px, py, 10 + 12 * ((U * 1.2) % 1), 0, TAU); g.lineWidth = 2; g.strokeStyle = rgba(PK.accent, 1 - ((U * 1.2) % 1)); g.stroke();
  const ex = px + dx * k, ey = py + dy * k; line([[px, py], [ex, ey]], 3, PK.accent); const size = o.size ?? 34, w = tw(str, size, PK.head, 1, PK.w || '') + 40, sd = dx >= 0 ? 0 : -w;
  g.save(); P.rr(ex + sd, ey - size * 0.8, w * k2, size * 1.6, 6); g.clip(); rr(ex + sd, ey - size * 0.8, w, size * 1.6, 6, rgba(PK.plate, 0.92)); rr(ex + sd, ey + size * 0.8 - 4, w, 4, 0, PK.accent); text(str, ex + sd + w / 2, ey + 2, size, PK.title, { font: PK.head, sp: 1, w: PK.w || '' }); g.restore(); }); }
/** handwritten note on a torn paper scrap with tape */
export function note(str, x, y, t0, t1, o = {}) {  us('rustle', t0, 0.3); ui(() => { const a = win(t0, t1, 0.25, 0.2); if (a <= 0) return; const k = ovs(ramp(U, t0, t0 + 0.3), 1.6); g.translate(x, y); g.rotate(o.rot ?? -0.04); g.scale(k, k); g.globalAlpha = a; const lines = str.split('\n'), w = Math.max(...lines.map((l) => tw(l, 48, FONT.hand, 0, '700'))) + 80, h = lines.length * 56 + 50;
  g.save(); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 18; g.shadowOffsetY = 8; P.poly([[-w / 2, -h / 2], [w / 2, -h / 2 + 4], [w / 2 - 6, h / 2], [-w / 2 + 4, h / 2 - 3]]); fill(o.paper || '#fdf6d8'); g.restore(); rr(-50, -h / 2 - 16, 100, 30, 3, 'rgba(230,220,180,.75)');
  lines.forEach((l, i) => { const n = Math.floor(ramp(U, t0 + 0.2 + i * 0.3, t0 + 0.2 + i * 0.3 + l.length / 22) * l.length); text(l.slice(0, n), 0, -h / 2 + 52 + i * 56, 48, o.ink || '#22304a', { font: FONT.hand, w: '700' }); }); }); }
/** neon sign: glowing tube letters that flicker on */
export function neon(str, x, y, t0, t1, o = {}) {  us('sparkle2', t0, 0.3); ui(() => { const a = win(t0, t1, 0.1, 0.2); if (a <= 0) return; const fl = U - t0 < 0.5 ? (hsh(Math.floor(U * 30)) > 0.4 ? 1 : 0.2) : 0.92 + 0.08 * Math.sin(U * 60); const col = o.col || '#ff5aa8', size = o.size ?? 110;
  g.globalAlpha = a * fl; g.save(); g.shadowColor = col; g.shadowBlur = 40; text(str, x, y, size, col, { font: o.font || FONT.cond, sp: 6 }); g.shadowBlur = 12; text(str, x, y, size, '#fff4fa', { font: o.font || FONT.cond, sp: 6 }); g.restore(); }); }
/** lower third: name / role bar that slides in from the left (for people, places, sources) */
export function lowerThird(name, role, t0, t1, o = {}) {  us('air', t0 - 0.05, 0.35); ui(() => { const a = win(t0, t1, 0.3, 0.25); if (a <= 0) return; const k = easeOut(ramp(U, t0, t0 + 0.4)), k2 = easeOut(ramp(U, t0 + 0.15, t0 + 0.55)), x = 90, y = H - 230, w = Math.max(tw(name, 54, PK.head, 1, PK.w || ''), tw(role || '', 26, PK.hud, 4)) + 90;
  g.globalAlpha = a; g.save(); P.rr(x, y, w * k, 74, 4); g.clip(); rr(x, y, w, 74, 4, rgba(PK.plate, 0.94)); text(name, x + 40, y + 40, 54, PK.title, { font: PK.head, align: 'left', sp: 1, w: PK.w || '' }); g.restore(); rr(x, y, 10, 74, 2, PK.accent);
  if (role) { g.save(); P.rr(x + 10, y + 78, (w - 10) * k2, 44, 3); g.clip(); rr(x + 10, y + 78, w - 10, 44, 3, PK.accent); text(role, x + 34, y + 101, 26, PK.plate, { font: PK.hud, align: 'left', sp: 4 }); g.restore(); } }); }
/** kinetic words: key words pop in on their own word times (keep 1-4 words). words: [[t, 'WORD'], ...] */
export function kinetic(words, x, y, t1, o = {}) {  for (const w of words) us('air', w[0] - 0.08, 0.3); ui(() => { const shown = words.filter((w) => U >= w[0]); if (!shown.length || U > t1 + 0.2) return; const a = 1 - ramp(U, t1, t1 + 0.2), size = o.size ?? 120, gap = 28, ws = shown.map((w) => tw(w[1], size, PK.head, PK.sp || 0, PK.w || '')), tot = ws.reduce((p, c) => p + c, 0) + gap * (ws.length - 1); let cx = x - tot / 2;
  shown.forEach((w, i) => { const k = ovs(ramp(U, w[0], w[0] + 0.18), 2.2), hot = i === shown.length - 1 && o.hot !== false, rot = (hsh(w[0] * 13.1 + i) - 0.5) * (o.jit ?? 0.07); g.save(); g.translate(cx + ws[i] / 2, y + (hsh(w[0] * 7.3) - 0.5) * size * 0.08); g.rotate(rot); g.scale(k, k); g.globalAlpha = a; text(w[1], 0, 0, size, hot ? PK.accent : PK.title, { font: PK.head, sp: PK.sp || 0, w: PK.w || '' });
    if (hot && o.under !== false) { const u = easeOut(ramp(U, w[0] + 0.15, w[0] + 0.5)), uw = ws[i] * 0.98; g.beginPath(); for (let q = 0; q <= 24 * u; q++) { const xx = -uw / 2 + uw * q / 24, yy = size * 0.56 + Math.sin(q * 0.7 + w[0] * 3) * size * 0.025 + (q / 24) * size * 0.04; q ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.lineCap = 'round'; g.lineWidth = Math.max(4, size * 0.07); g.strokeStyle = PK.accent2 || PK.chip; g.stroke(); }
    g.restore(); cx += ws[i] + gap; }); }); }
/** round sticker / badge that slaps on with a wobble */
export function sticker(str, x, y, t0, t1, o = {}) {  us('popsoft', t0, 0.45); ui(() => { const a = win(t0, t1, 0.1, 0.2); if (a <= 0) return; const k = ovs(ramp(U, t0, t0 + 0.25), 3), r = o.r ?? 120; g.translate(x, y); g.rotate((o.rot ?? 0.12) + Math.sin(ramp(U, t0, t0 + 0.6) * Math.PI * 3) * 0.05 * (1 - ramp(U, t0, t0 + 0.6))); g.scale(k, k); g.globalAlpha = a;
  g.save(); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 16; g.shadowOffsetY = 8; ell(0, 0, r, r, '#ffffff'); g.restore(); ell(0, 0, r - 10, r - 10, o.col || PK.accent); const lines = str.split('\n'); lines.forEach((l, i) => text(l, 0, (i - (lines.length - 1) / 2) * r * 0.42, r * 0.38, '#ffffff', { font: PK.head, w: PK.w || '' })); }); }
