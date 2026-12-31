// What If — core: canvas, maths, colour, camera, depth-sorted stage, depth-of-field, grade + grain.
// Style rules baked in: NO outlines anywhere, soft shading, contact shadows, film grain, UI drawn after the grade (never darkened).
export const W = 1920, H = 1080, FPS = 30, TAU = Math.PI * 2;
export const cv = document.getElementById('c'); export let g = cv.getContext('2d');
/** draw into another 2D context (character cards for the 3D world): withCtx(ctx, () => C.chr(...)) */
export const withCtx = (ctx, fn) => { const o = g; g = ctx; try { fn(); } finally { g = o; } };

// ---------- maths ----------
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const ramp = (u, a, b) => clamp((u - a) / Math.max(1e-6, b - a));
export const smooth = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
export const easeOut = (t) => 1 - Math.pow(1 - clamp(t), 3);
export const easeIn = (t) => Math.pow(clamp(t), 3);
export const easeIO = (t) => { t = clamp(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
export const ovs = (t, s = 1.9) => { t = clamp(t) - 1; return 1 + (s + 1) * t * t * t + s * t * t; };
export const elastic = (t) => { t = clamp(t); return t === 0 || t === 1 ? t : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * (TAU / 3)) + 1; };
export const bounce = (t) => { t = clamp(t); const n = 7.5625, d = 2.75; if (t < 1 / d) return n * t * t; if (t < 2 / d) return n * (t -= 1.5 / d) * t + 0.75; if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + 0.9375; return n * (t -= 2.625 / d) * t + 0.984375; };
export const rng = (s) => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
export const hsh = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const wob = (u, sp = 1, sd = 0) => Math.sin(u * sp * 2.1 + sd) * 0.6 + Math.sin(u * sp * 3.7 + sd * 1.7) * 0.4;

// ---------- colour ----------
const h2r = (h) => { h = h.replace('#', ''); if (h.length === 3) h = [...h].map((c) => c + c).join(''); const n = parseInt(h, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const r2h = (r) => '#' + r.map((v) => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('');
/** shade('#88cc44', -0.2) darker, +0.2 lighter (mixes toward a warm black / warm white, never pure grey) */
export const shade = (c, k) => { const a = h2r(c), t = k < 0 ? [24, 18, 30] : [255, 250, 240]; return r2h(a.map((v, i) => lerp(v, t[i], Math.abs(k)))); };
export const mixc = (a, b, t) => { const A = h2r(a), B = h2r(b); return r2h(A.map((v, i) => lerp(v, B[i], t))); };
export const rgba = (c, a) => { const r = h2r(c); return `rgba(${r[0]},${r[1]},${r[2]},${a})`; };

// ---------- primitives (fill only — the style has no ink lines) ----------
export const P = {
  rr(x, y, w, h, r) { r = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2); g.beginPath(); g.roundRect(x, y, w, h, r); },
  ell(x, y, rx, ry, rot = 0) { g.beginPath(); g.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); },
  poly(pts) { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); },
  /** smooth closed blob through points (quadratic midpoints) */
  blob(pts) { const n = pts.length; g.beginPath(); const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; let s = m(pts[n - 1], pts[0]); g.moveTo(s[0], s[1]); for (let i = 0; i < n; i++) { const e = m(pts[i], pts[(i + 1) % n]); g.quadraticCurveTo(pts[i][0], pts[i][1], e[0], e[1]); } g.closePath(); },
};
export const fill = (c) => { g.fillStyle = c; g.fill(); };
export const rr = (x, y, w, h, r, c) => { P.rr(x, y, w, h, r); fill(c); };
export const ell = (x, y, rx, ry, c, rot = 0) => { P.ell(x, y, rx, ry, rot); fill(c); };
export const poly = (pts, c) => { P.poly(pts); fill(c); };
export const blob = (pts, c) => { P.blob(pts); fill(c); };
export const line = (pts, w, c, cap = 'round') => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.lineWidth = w; g.strokeStyle = c; g.lineCap = cap; g.lineJoin = 'round'; g.stroke(); };
export const curve = (a, c, b, w, col) => { g.beginPath(); g.moveTo(a[0], a[1]); g.quadraticCurveTo(c[0], c[1], b[0], b[1]); g.lineWidth = w; g.strokeStyle = col; g.lineCap = 'round'; g.stroke(); };
/** vertical gradient fill of the current path */
/** vertical gradient with eased stops (no banding, soft S-curve falloff instead of a flat linear blend) */
export const vgrad = (y0, y1, c0, c1) => { const gr = g.createLinearGradient(0, y0, 0, y1); if (c0.startsWith('#') && c1.startsWith('#')) for (let i = 0; i <= 6; i++) { const t = i / 6; gr.addColorStop(t, mixc(c0, c1, t * t * (3 - 2 * t))); } else { gr.addColorStop(0, c0); gr.addColorStop(1, c1); } g.fillStyle = gr; g.fill(); };
export const hgrad = (x0, x1, c0, c1) => { const gr = g.createLinearGradient(x0, 0, x1, 0); gr.addColorStop(0, c0); gr.addColorStop(1, c1); g.fillStyle = gr; g.fill(); };
/** soft radial glow / light pool (additive look without blending modes) */
export const glow = (x, y, r, c, a = 0.5) => { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, rgba(c, a)); gr.addColorStop(1, rgba(c, 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); };
/** soft contact shadow under anything that touches the ground */
export const SHADOW = { dx: 0.14 };
export const cshadow = (x, y, w, a = 0.28) => { if (g.__card) return; g.save(); g.translate(x + SHADOW.dx * w, y); g.scale(1, 0.16); const gr = g.createRadialGradient(0, 0, 0, 0, 0, w); gr.addColorStop(0, `rgba(20,14,28,${a})`); gr.addColorStop(0.6, `rgba(20,14,28,${a * 0.55})`); gr.addColorStop(1, 'rgba(20,14,28,0)'); g.fillStyle = gr; g.fillRect(-w, -w, w * 2, w * 2); g.restore(); };
/** clip to the current path, run fn, restore (used for shading bands inside shapes) */
export const within = (pathFn, fn) => { g.save(); pathFn(); g.clip(); fn(); g.restore(); };
/** flat shaded volume: base fill + soft side shade + top light + faint light rim (replaces outlines) */
export function vol(pathFn, base, o = {}) {
  const { x0 = -100, x1 = 100, y0 = -100, y1 = 100, side = 1, sh = 0.16, hl = 0.1, rim = 0.22 } = o;
  pathFn(); fill(base);
  within(pathFn, () => {
    const gs = g.createLinearGradient(side > 0 ? x0 : x1, 0, side > 0 ? x1 : x0, 0); gs.addColorStop(0, rgba(shade(base, 0.6), 0)); gs.addColorStop(0.58, rgba(shade(base, -0.5), 0)); gs.addColorStop(1, rgba(shade(base, -0.55), sh * 2.2)); g.fillStyle = gs; g.fillRect(x0 - 50, y0 - 50, x1 - x0 + 100, y1 - y0 + 100);
    const gt = g.createLinearGradient(0, y0, 0, y1); gt.addColorStop(0, rgba(shade(base, 0.7), hl)); gt.addColorStop(0.35, rgba(shade(base, 0.7), 0)); gt.addColorStop(1, rgba(shade(base, -0.5), sh * 0.7)); g.fillStyle = gt; g.fillRect(x0 - 50, y0 - 50, x1 - x0 + 100, y1 - y0 + 100);
  });
  if (o.edge !== 0) innerShade(pathFn, rgba(shade(base, -0.72), o.edge ?? 0.38), o.edgeBlur ?? Math.max(8, Math.min(40, (x1 - x0) * 0.07)));
  if (rim) { g.save(); pathFn(); g.clip(); g.translate(1.5, 2); pathFn(); g.lineWidth = 3; g.strokeStyle = rgba(shade(base, 0.6), rim); g.stroke(); g.restore(); }
  ink(pathFn, base, o);
  if (o.gloss) { g.save(); pathFn(); g.clip(); g.globalAlpha = o.gloss; poly([[x0 + (x1 - x0) * 0.12, y0], [x0 + (x1 - x0) * 0.3, y0], [x0 + (x1 - x0) * 0.1, y1], [x0 - (x1 - x0) * 0.08, y1]], '#ffffff'); g.restore(); }
}
/** colour grades (per video / per scene mood). Applied in post, BEFORE the ui layer */
export const GRADES = {
  none: null,
  warm: () => { blend('soft-light', 'rgba(255,170,90,.22)'); },
  golden: () => { blend('soft-light', 'rgba(255,180,80,.3)'); const gr = g.createRadialGradient(W * 0.15, -H * 0.1, 0, W * 0.15, -H * 0.1, W * 0.9); gr.addColorStop(0, 'rgba(255,200,120,.35)'); gr.addColorStop(1, 'rgba(255,200,120,0)'); g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore(); },
  cool: () => { blend('soft-light', 'rgba(80,130,220,.2)'); },
  teal: () => { blend('soft-light', 'rgba(40,140,150,.2)'); const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, 'rgba(255,170,90,.3)'); gr.addColorStop(1, 'rgba(255,170,90,0)'); g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore(); },
  film: () => { blend('soft-light', 'rgba(240,200,150,.18)'); g.save(); g.fillStyle = 'rgba(40,30,50,.06)'; g.fillRect(0, 0, W, H); g.restore(); },
  vivid: () => { blend('soft-light', 'rgba(255,240,220,.16)'); },
  dusk: () => { blend('soft-light', 'rgba(200,110,170,.22)'); },
};
function blend(op, col) { g.save(); g.globalCompositeOperation = op; g.fillStyle = col; g.fillRect(0, 0, W, H); g.restore(); }
export const setGrade = (name) => (ST.grade = GRADES[name] || null);
/** volumetric light shafts (god rays) + floating dust: drawn over everything in the scene with 'screen', so characters crossing them light up */
export function rays(x, y, ang = 0.45, n = 5, len = 1600, col = '#fff2cc', a = 0.16, t = 0) {
  ST.l.push(() => { g.save(); g.globalCompositeOperation = 'screen';
    for (let i = 0; i < n; i++) { const w = 60 + hsh(i * 3.3) * 120, ox = x + i * 150 + Math.sin(t * 0.3 + i) * 12, k = a * (0.6 + 0.4 * Math.sin(t * 0.7 + i * 1.7));
      const dx = Math.sin(ang) * len, dy = Math.cos(ang) * len, gr = g.createLinearGradient(ox, y, ox + dx, y + dy); gr.addColorStop(0, rgba(col, k)); gr.addColorStop(1, rgba(col, 0));
      g.fillStyle = gr; g.beginPath(); g.moveTo(ox, y); g.lineTo(ox + w, y); g.lineTo(ox + w * 2.2 + dx, y + dy); g.lineTo(ox + dx, y + dy); g.closePath(); g.fill(); }
    for (let i = 0; i < 40; i++) { const px = x + hsh(i) * len * 0.9 + Math.sin(t * 0.4 + i) * 30, py = y + ((hsh(i + 7) * len * 0.8 + t * 12 * (0.5 + hsh(i))) % (len * 0.8)); g.globalAlpha = 0.5 * Math.abs(Math.sin(t * 0.8 + i)); g.fillStyle = col; g.beginPath(); g.arc(px, py, 1.5 + hsh(i + 3) * 2, 0, TAU); g.fill(); }
    g.restore(); });
}
/** inner edge shade: darkens the inside of a shape along its border, fading toward the middle (the reference's soft cloth/object edges) */
/** thin ink outline (darker tone of the fill, never pure black). OUT.on = 0 turns it off; width is screen-constant */
export const OUT = { on: 1, w: 1.3, a: 0.55, k: 0.55 };
export function ink(pathFn, base, o = {}) { if (!OUT.on || o.ink === 0) return; g.save(); pathFn(); const m = g.getTransform(), sc = Math.hypot(m.a, m.b) || 1; g.lineWidth = (o.w ?? OUT.w) / sc; g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = rgba(mixc(base.startsWith('#') ? base : '#444444', '#140c18', o.k ?? OUT.k), o.a ?? OUT.a); g.stroke(); g.restore(); }
/** Clothing & shape inner shading flag. Set SHADE.on = 0 (or window.NO_INNER_SHADE = true) to disable. */
export const SHADE = { on: 1, strength: 0.65 };
export function setShade(on = 1, strength = 0.65) { SHADE.on = on ? 1 : 0; if (Number.isFinite(strength)) SHADE.strength = strength; }
export function innerShade(pathFn, col = 'rgba(20,12,30,.5)', blur = 18, off = [0, 0]) {
  if (!SHADE.on || (typeof window !== 'undefined' && window.NO_INNER_SHADE)) return;
  const b = Math.max(2, Math.min(48, Number(blur) || 12));
  const ox = (off && off[0]) || 0, oy = (off && off[1]) || 0;
  const prevAlpha = g.globalAlpha;
  g.save();
  pathFn();
  g.clip();
  g.lineJoin = 'round';
  g.lineCap = 'round';
  g.strokeStyle = col;
  if (ox || oy) g.translate(ox, oy);
  // Three subtle layered strokes inside the clip (drawn on top with source-over, never even-odd / destination-out)
  g.globalAlpha = prevAlpha * 0.16 * SHADE.strength;
  g.lineWidth = b * 1.6;
  pathFn(); g.stroke();
  g.globalAlpha = prevAlpha * 0.24 * SHADE.strength;
  g.lineWidth = Math.max(2, b * 0.9);
  pathFn(); g.stroke();
  g.globalAlpha = prevAlpha * 0.32 * SHADE.strength;
  g.lineWidth = Math.max(1.5, b * 0.42);
  pathFn(); g.stroke();
  g.restore();
}
/** thin rim light on the side facing the light: a soft bright edge inside the shape */
export function rimLight(pathFn, col = 'rgba(255,244,220,.55)', side = -1, w = 3) {
  g.save(); pathFn(); g.clip(); g.translate(-side * w * 1.2, w * 0.4); pathFn(); g.lineWidth = w * 2; g.strokeStyle = col; g.shadowColor = col; g.shadowBlur = w * 2; g.stroke(); g.restore();
}
/** fabric grain: a tiny speckle pattern clipped to a shape (the clothing texture in the reference) */
let FAB = null;
export function fabric(pathFn, a = 0.06) {
  if (!FAB) { const c = document.createElement('canvas'); c.width = c.height = 96; const x = c.getContext('2d'); const R = rng(7); for (let i = 0; i < 900; i++) { x.fillStyle = R() < 0.5 ? 'rgba(255,255,255,1)' : 'rgba(0,0,0,1)'; x.globalAlpha = 0.15 + R() * 0.5; x.fillRect(R() * 96, R() * 96, 1 + R() * 1.6, 1 + R() * 1.6); } for (let i = 0; i < 14; i++) { x.globalAlpha = 0.18; x.fillStyle = '#000'; x.fillRect(0, R() * 96, 96, 1); } FAB = g.createPattern(c, 'repeat'); }
  within(pathFn, () => { g.globalAlpha = a; g.fillStyle = FAB; g.fillRect(-2000, -2000, 4000, 4000); g.globalAlpha = 1; });
}

// ---------- text (fonts are bundled in web/fonts and loaded before window.ready) ----------
export const FONT = { head: '"Archivo Black"', bub: '"Poppins Bold"', mono: '"Mono Bold"', hand: '"Caveat"', marker: '"Permanent Marker"', type: '"Special Elite"', cond: '"Bebas Neue"', osw: '"Oswald"', serif: '"Playfair"', tech: '"Orbitron"', roman: '"Cinzel"', anton: '"Anton"', book: '"Crimson Bold"' };
export async function loadFonts() {
  const L = [['Archivo Black', 'ArchivoBlack-Regular.ttf'], ['Poppins Bold', 'Poppins-Bold.ttf'], ['Mono Bold', 'DejaVuSansMono-Bold.ttf'], ['Caveat', 'Caveat.ttf', '400 700'], ['Permanent Marker', 'PermanentMarker.ttf'], ['Special Elite', 'SpecialElite.ttf'], ['Bebas Neue', 'BebasNeue.ttf'], ['Oswald', 'Oswald.ttf', '200 700'], ['Playfair', 'Playfair.ttf', '400 900'], ['Orbitron', 'Orbitron.ttf', '400 900'], ['Cinzel', 'Cinzel.ttf', '400 900'], ['Anton', 'Anton.ttf'], ['Crimson Bold', 'CrimsonBold.ttf']];
  await Promise.all(L.map(async ([n, u, wr]) => { const b = await (await fetch('fonts/' + u)).arrayBuffer(); const f = new FontFace(n, b, wr ? { weight: wr } : {}); await f.load(); document.fonts.add(f); }));
}
/** TEXT LOOK (v9): every text gets a THIN stroke (darker/lighter twin of its fill) + a LIGHT soft shadow. o.stroke:false / o.shadow:false to skip. */
export const TS = { stroke: 1, shadow: 1, k: 0.045, sa: 0.3 };
const lumOf = (c) => { if (typeof c !== 'string') return 0.5; let r, g2, b; if (c[0] === '#') { const h = c.length === 4 ? c.slice(1).split('').map((x) => x + x).join('') : c.slice(1, 7); r = parseInt(h.slice(0, 2), 16); g2 = parseInt(h.slice(2, 4), 16); b = parseInt(h.slice(4, 6), 16); } else { const m = c.match(/[\d.]+/g); if (!m) return 0.5; [r, g2, b] = m.map(Number); } return (0.299 * r + 0.587 * g2 + 0.114 * b) / 255; };
export function text(s, x, y, size, col, o = {}) {
  const { font = FONT.head, align = 'center', base = 'middle', sp = 0, a = 1, w = '' } = o;
  g.font = `${w ? w + ' ' : ''}${size}px ${font}`; g.textAlign = align; g.textBaseline = base; g.globalAlpha *= a; if (sp) { g.letterSpacing = `${sp}px`; }
  const st = o.stroke ?? (TS.stroke && size >= 22), sh = o.shadow ?? (TS.shadow && size >= 22);
  if (st || sh) { g.save(); if (sh) { g.shadowColor = `rgba(8,6,14,${o.shadowA ?? TS.sa})`; g.shadowBlur = Math.max(4, size * 0.12); g.shadowOffsetY = Math.max(2, size * 0.045); }
    g.lineJoin = 'round'; g.miterLimit = 2; g.lineWidth = Math.max(2, Math.min(6, size * (o.strokeK ?? TS.k)));
    g.strokeStyle = o.sc || (lumOf(col) > 0.45 ? 'rgba(22,16,28,0.9)' : 'rgba(255,250,240,0.85)'); if (st) g.strokeText(s, x, y); else { g.fillStyle = col; g.fillText(s, x, y); } g.restore(); }
  g.fillStyle = col; g.fillText(s, x, y); g.letterSpacing = '0px'; g.globalAlpha /= a || 1;
}
export const tw = (s, size, font = FONT.head, sp = 0, wt = '') => { g.font = `${wt ? wt + ' ' : ''}${size}px ${font}`; g.letterSpacing = `${sp}px`; const m = g.measureText(s).width; g.letterSpacing = '0px'; return m; };

// ---------- camera ----------
/** QC telemetry collector (active only when window.__QC_ON is true). */
export const QC = { actors: [], bubbles: [], texts: [], cam: null, broll: false, brollKind: null, reset() { this.still = false; this.actors = []; this.bubbles = []; this.texts = []; this.cam = null; this.broll = false; this.brollKind = null; } };
export const markBroll = (kind = 'environment') => { if (typeof window !== 'undefined' && window.__QC_ON) { QC.broll = true; QC.brollKind = kind; } };
if (typeof window !== 'undefined') window.__QC = QC;
export const CAM = { x: 0, y: 0, z: 1, r: 0, sx: 0, sy: 0 };
export const setCam = (c) => { Object.assign(CAM, { sx: 0, sy: 0, r: 0 }, c); if (typeof window !== 'undefined' && window.__QC_ON) QC.cam = { x: CAM.x, y: CAM.y, z: CAM.z, r: CAM.r }; return CAM; };
/** world transform for a parallax factor (1 = action plane, <1 farther, >1 nearer) */
export function view(par = 1) { const z = CAM.z * (par < 1 ? 1 + (par - 1) * 0.3 : 1 + (par - 1) * 0.6); g.setTransform(z, 0, 0, z, W / 2 - CAM.x * par * z + CAM.sx, H / 2 - CAM.y * z + CAM.sy); if (CAM.r) { g.translate(CAM.x * par, CAM.y); g.rotate(CAM.r); g.translate(-CAM.x * par, -CAM.y); } }
export const screen = () => g.setTransform(1, 0, 0, 1, 0, 0);
/** screen pos of a world point on the action plane */
export const toScreen = (x, y) => [W / 2 + (x - CAM.x) * CAM.z + CAM.sx, H / 2 + (y - CAM.y) * CAM.z + CAM.sy];

// ---------- stage: depth-sorted layers (fixes objects/characters overlapping wrongly) ----------
// back(fn,{par,blur})  far plates, drawn first (blurred together for depth of field)
// put(z, fn, {par})    everything that stands on the floor; z = its floor-contact y. Bigger z = nearer = drawn later.
// front(fn,{par,blur}) foreground occluders (plants, furniture edges) — blurred
// light(fn)            light pools / window beams drawn over the scene before the grade
// ui(fn)               screen-space graphics and text, drawn AFTER grade + grain, never darkened
export const ST = { b: [], p: [], f: [], l: [], u: [], gl: [], dof: 0, grade: null, vig: 0.16, grain: 0.05, tint: null };
export const begin = () => { if (typeof window !== 'undefined' && window.__QC_ON) QC.reset(); ST.b = []; ST.p = []; ST.f = []; ST.l = []; ST.u = []; ST.gl = []; ST.dof = 0; ST.grade = null; ST.vig = 0.08; ST.grain = 0.02; ST.vib = 1; ST.tint = null; ST.n = 0; };
export const back = (fn, o = {}) => ST.b.push({ fn, par: o.par ?? 0.9, blur: o.blur });
export const put = (z, fn, o = {}) => ST.p.push({ z, fn, par: o.par ?? 1, n: ST.n++ });
export const front = (fn, o = {}) => ST.f.push({ fn, par: o.par ?? 1.25, blur: o.blur ?? 14 });
export const light = (fn) => ST.l.push(fn);
/** glow(fn): lamp / window light drawn AFTER the night tint with 'screen' so lights stay warm and bright */
export const glowL = (fn) => ST.gl.push(fn);
export const ui = (fn) => ST.u.push(fn);
export const dof = (px) => (ST.dof = px);
const half = document.createElement('canvas'); half.width = W / 2; half.height = H / 2; const hg = half.getContext('2d');
const LY = document.createElement('canvas'); LY.width = W; LY.height = H; const lg = LY.getContext('2d');
const LY2 = document.createElement('canvas'); LY2.width = W; LY2.height = H; const lg2 = LY2.getContext('2d');
export function flush() {
  screen(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  // 1 background plates (+ depth of field)
  if (ST.dof > 0.5 && ST.b.length) blurredPass(ST.b, ST.dof); else for (const it of ST.b) { g.save(); view(it.par); it.fn(); g.restore(); }
  screen();
  // 2 time-of-day tint on the set, then lamps / screens light the set (behind the actors, so ink heads stay black)
  if (ST.tint) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = ST.tint; g.fillRect(0, 0, W, H); g.restore(); }
  for (const fn of ST.gl) { g.save(); view(1); g.globalCompositeOperation = 'screen'; fn(); g.restore(); } screen();
  // 3 action plane sorted by depth, drawn on its own layer and tinted separately (a softer tint than the set)
  ST.p.sort((a, b) => a.z - b.z || a.n - b.n);
  if (ST.tint) {
    const real = g; lg.setTransform(1, 0, 0, 1, 0, 0); lg.clearRect(0, 0, W, H);
    // draw items with the normal helpers by temporarily swapping the shared context's canvas content
    lg2.setTransform(1, 0, 0, 1, 0, 0); lg2.clearRect(0, 0, W, H); lg2.drawImage(cv, 0, 0); // save the set
    g.clearRect(0, 0, W, H); for (const it of ST.p) { g.save(); view(it.par); it.fn(); g.restore(); } screen();
    lg.drawImage(cv, 0, 0); // actors layer
    lg.save(); lg.globalCompositeOperation = 'source-atop'; lg.globalAlpha = 0.55; lg.fillStyle = ST.tint; lg.globalCompositeOperation = 'multiply'; lg.fillRect(0, 0, W, H); lg.restore();
    lg.save(); lg.globalCompositeOperation = 'destination-in'; lg.drawImage(cv, 0, 0); lg.restore(); // restore alpha
    g.clearRect(0, 0, W, H); g.drawImage(LY2, 0, 0); g.drawImage(LY, 0, 0);
  } else for (const it of ST.p) { g.save(); view(it.par); it.fn(); g.restore(); }
  for (const fn of ST.l) { g.save(); view(1); fn(); g.restore(); }
  for (const it of ST.f) blurredPass([it], it.blur);
  post();
  for (const fn of ST.u) { screen(); g.save(); fn(); g.restore(); }
  screen();
}
// offscreen pass: draw with the SAME helpers by rendering to the main canvas region, snapshot, blur back
const tmp = document.createElement('canvas'); tmp.width = W; tmp.height = H; const tg = tmp.getContext('2d');
function blurredPass(list, px) {
  tg.setTransform(1, 0, 0, 1, 0, 0); tg.clearRect(0, 0, W, H); tg.drawImage(cv, 0, 0); // keep what is already drawn
  screen(); g.clearRect(0, 0, W, H); for (const it of list) { g.save(); view(it.par); it.fn(); g.restore(); }
  hg.setTransform(1, 0, 0, 1, 0, 0); hg.clearRect(0, 0, W / 2, H / 2); hg.drawImage(cv, 0, 0, W / 2, H / 2); // layer at half res
  screen(); g.clearRect(0, 0, W, H); g.drawImage(tmp, 0, 0);
  g.save(); g.filter = `blur(${Math.max(0.6, px / 2)}px)`; g.drawImage(half, 0, 0, W, H); g.restore(); g.filter = 'none';
}
// ---------- grade: soft edge falloff, optional tint, film grain ----------
const GR = []; for (let k = 0; k < 4; k++) { const c = document.createElement('canvas'); c.width = 480; c.height = 270; const x = c.getContext('2d'); const d = x.createImageData(480, 270); const R = rng(11 + k * 97); for (let i = 0; i < d.data.length; i += 4) { const v = 128 + (R() - 0.5) * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } x.putImageData(d, 0, 0); GR.push(c); }
export let FRAME = 0; export const setFrame = (f) => (FRAME = f);
function post() {
  screen();
  if (ST.grade) ST.grade();
  if (ST.vib) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'copy'; g.filter = `saturate(${1 + 0.16 * ST.vib}) brightness(${1 + 0.035 * ST.vib}) contrast(1.03)`; g.drawImage(g.canvas, 0, 0); g.restore(); } // medium-bright: never dull
  if (ST.vig > 0) { const v = g.createRadialGradient(W / 2, H / 2, H * 0.55, W / 2, H / 2, H * 1.05); v.addColorStop(0, 'rgba(28,20,36,0)'); v.addColorStop(1, `rgba(28,20,36,${ST.vig})`); g.fillStyle = v; g.fillRect(0, 0, W, H); }
  if (ST.grain > 0) { g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = ST.grain; g.imageSmoothingEnabled = false; g.drawImage(GR[FRAME % 4], 0, 0, W, H); g.restore(); g.imageSmoothingEnabled = true; }
}
