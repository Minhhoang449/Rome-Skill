// What If — EXPLAINER STYLES. 14 professional looks (no kiddie / toy look): each has depth, light and texture.
// Every style is a full-frame shot drawn in the ui() layer: shot(T(i), null, () => EX.museum({ t0: T(i), ... }), { tr: 'fade' }).
// pickExplainer(kind, mood) chooses a style for the content kind with a repetition penalty, so a video never feels formatted.
import { g, W, H, TAU, clamp, lerp, ramp, smooth, easeOut, easeIn, easeIO, ovs, hsh, rng, shade, rgba, P, fill, rr, ell, poly, blob, line, curve, glow, text, tw, FONT, ui, innerShade, vol } from './core.js';
import { clickCard, rules } from './ui.js';
let U = 0; export const setEX = (u) => (U = u);
const rp = (a, b) => ramp(U, a, b), win = (t0, t1, a = 0.25, b = 0.25) => (t1 == null ? rp(t0, t0 + a) : Math.min(rp(t0, t0 + a), 1 - rp(t1 - b, t1)));
const typeOn = (s, t0, cps = 26) => s.slice(0, Math.floor(clamp((U - t0) * cps, 0, s.length)));
const spring = (t, w = 13, z = 0.5) => { if (t <= 0) return 0; const wd = w * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + (z * w / wd) * Math.sin(wd * t)); };
const push = (t0, amt = 0.04) => { const k = 1 + rp(t0, t0 + 6) * amt; g.translate(W / 2, H / 2); g.scale(k, k); g.translate(-W / 2, -H / 2); };
const grainBg = (c0, c1, n = 900, a = 0.05) => { P.rr(0, 0, W, H, 0); const gr = g.createRadialGradient(W * 0.5, H * 0.42, 60, W * 0.5, H * 0.5, W * 0.8); gr.addColorStop(0, c0); gr.addColorStop(1, c1); g.fillStyle = gr; g.fill(); const R = rng(7); g.globalAlpha = a; for (let i = 0; i < n; i++) { g.fillStyle = R() < 0.5 ? '#fff' : '#000'; g.fillRect(R() * W, R() * H, 2, 2); } g.globalAlpha = 1; };
const wood = (y0 = 0, c = '#6a4430') => { P.rr(0, y0, W, H - y0, 0); const gr = g.createLinearGradient(0, y0, 0, H); gr.addColorStop(0, shade(c, 0.1)); gr.addColorStop(1, shade(c, -0.3)); g.fillStyle = gr; g.fill(); for (let i = 0; i < 40; i++) { const y = y0 + hsh(i) * (H - y0); curve([0, y], [W / 2, y + Math.sin(i) * 20], [W, y + 6], 2 + hsh(i + 3) * 3, rgba(shade(c, -0.4), 0.25)); } };
const vign = (a = 0.5) => { const v = g.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 1.0); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, `rgba(0,0,0,${a})`); g.fillStyle = v; g.fillRect(0, 0, W, H); };
const shadowed = (fn, blur = 30, oy = 18, a = 0.45) => { g.save(); g.shadowColor = `rgba(10,6,14,${a})`; g.shadowBlur = blur; g.shadowOffsetY = oy; fn(); g.restore(); };

// 1 BOOK (POV): an open journal on a desk under a lamp; handwritten lines write themselves; a sketch builds on the right page
function book(o) { ui(() => { const a = win(o.t0, o.t1); if (a <= 0) return; g.globalAlpha = a; push(o.t0, 0.05);
  wood(0, '#5a3a28'); glow(W * 0.18, H * 0.05, 900, '#ffc87a', 0.45);
  const bx = W / 2, by = H * 0.53, pw = 700, ph = 820, open = easeOut(rp(o.t0, o.t0 + 0.6));
  shadowed(() => { rr(bx - pw - 14, by - ph / 2 - 10, pw * 2 + 28, ph + 30, 18, '#6a2a2a'); }, 50, 30, 0.6);
  for (const sd of [-1, 1]) { const page = () => { g.beginPath(); g.moveTo(bx, by - ph / 2 + 10); g.quadraticCurveTo(bx + sd * pw * 0.5, by - ph / 2 - 16, bx + sd * pw, by - ph / 2); g.lineTo(bx + sd * pw, by + ph / 2); g.quadraticCurveTo(bx + sd * pw * 0.5, by + ph / 2 - 16, bx, by + ph / 2 + 10); g.closePath(); };
    g.save(); g.translate(bx, 0); g.scale(sd < 0 ? 1 : open, 1); g.translate(-bx, 0); page(); g.fillStyle = '#f3e9d2'; g.fill(); const gr = g.createLinearGradient(bx, 0, bx + sd * pw, 0); gr.addColorStop(0, 'rgba(90,60,30,.35)'); gr.addColorStop(0.12, 'rgba(90,60,30,0)'); gr.addColorStop(1, 'rgba(90,60,30,.12)'); g.fillStyle = gr; page(); g.fill(); innerShade(page, 'rgba(120,80,40,.35)', 30);
    for (let y = by - ph / 2 + 120; y < by + ph / 2 - 40; y += 58) line([[bx + sd * 50, y], [bx + sd * (pw - 50), y]], 1.5, 'rgba(120,140,170,.35)'); g.restore(); }
  rr(bx + 120, by - ph / 2 - 30, 26, 120, 3, '#9a2a2a'); poly([[bx + 120, by - ph / 2 + 90], [bx + 133, by - ph / 2 + 74], [bx + 146, by - ph / 2 + 90]], '#f3e9d2');
  text(typeOn(o.title || '', o.t0 + 0.4, 18), bx - pw + 70, by - ph / 2 + 80, 64, '#3a2414', { font: FONT.hand, align: 'left', w: 700 }); line([[bx - pw + 70, by - ph / 2 + 112], [bx - pw + 70 + Math.min(1, rp(o.t0 + 0.4, o.t0 + 1.2)) * 380, by - ph / 2 + 116]], 4, '#9a2a2a');
  (o.items || []).forEach((it, i) => { if (U < it.t) return; const s = typeOn(it.text, it.t, 22); text('— ' + s, bx - pw + 80, by - ph / 2 + 200 + i * 116, 50, '#2a2a3a', { font: FONT.hand, align: 'left', w: 600 }); });
  if (o.sketch) { g.save(); g.translate(bx + pw / 2, by); o.sketch(rp(o.t0 + 0.6, o.t0 + 2.4), U); g.restore(); }
  vign(0.45); }); }

// 2 CHALKBOARD: framed slate, chalk dust, marker-chalk title, items written stroke-wise, big number circled
function chalk(o) { ui(() => { const a = win(o.t0, o.t1); if (a <= 0) return; g.globalAlpha = a; push(o.t0, 0.03);
  P.rr(0, 0, W, H, 0); fill('#6a4a32'); rr(60, 50, W - 120, H - 140, 10, '#2f4a3c'); const R = rng(3); for (let i = 0; i < 26; i++) { g.globalAlpha = a * 0.06; ell(R() * W, R() * H, 120 + R() * 200, 40 + R() * 60, '#ffffff', R()); } g.globalAlpha = a; innerShade(() => P.rr(60, 50, W - 120, H - 140, 10), 'rgba(0,0,0,.6)', 60); rr(40, H - 100, W - 80, 40, 6, '#7a5a3e'); rr(300, H - 112, 90, 18, 8, '#f4f1ea'); rr(500, H - 110, 140, 24, 6, '#5a4a7a');
  const ch = (s, x, y, size, col = '#f4f1ea', al = 'left') => { g.save(); g.shadowColor = 'rgba(255,255,255,.4)'; g.shadowBlur = 6; text(s, x, y, size, col, { font: FONT.marker, align: al }); g.restore(); };
  ch(typeOn(o.title || '', o.t0 + 0.3, 16), 160, 180, 84, '#fff6c8'); line([[160, 230], [160 + rp(o.t0 + 0.4, o.t0 + 1.1) * 700, 236]], 6, 'rgba(255,246,200,.8)');
  (o.items || []).forEach((it, i) => { if (U < it.t) return; ch('• ' + typeOn(it.text, it.t, 22), 180, 340 + i * 110, 54); });
  if (o.num != null) { const k = easeOut(rp(o.t0 + 0.6, o.t0 + 1.6)), v = Math.round(o.num * k).toLocaleString('en-US'); ch(v + (o.unit ? ' ' + o.unit : ''), W * 0.7, H * 0.48, 150, '#ffe08a', 'center'); const r = rp(o.t0 + 1.4, o.t0 + 2); g.beginPath(); g.ellipse(W * 0.7, H * 0.48, 380, 140, -0.05, -1, -1 + r * TAU * 1.05); g.lineWidth = 7; g.strokeStyle = 'rgba(255,120,120,.85)'; g.stroke(); if (o.label) ch(o.label, W * 0.7, H * 0.66, 46, '#f4f1ea', 'center'); }
  vign(0.35); }); }

// 3 CORK BOARD: pinned index cards + polaroid, red string connects the pins as items arrive
function cork(o) { ui(() => { const a = win(o.t0, o.t1); if (a <= 0) return; g.globalAlpha = a; push(o.t0, 0.03);
  P.rr(0, 0, W, H, 0); fill('#b07a48'); const R = rng(11); for (let i = 0; i < 2400; i++) { g.fillStyle = R() < 0.5 ? 'rgba(120,70,30,.35)' : 'rgba(230,180,120,.3)'; g.fillRect(R() * W, R() * H, 3, 3); } glow(W * 0.3, 0, 1000, '#ffe2b0', 0.3);
  const items = o.items || [], pins = items.map((_, i) => [260 + (i % 3) * 600 + hsh(i) * 80, 260 + Math.floor(i / 3) * 420 + hsh(i + 4) * 60]);
  if (o.title) { shadowed(() => rr(W / 2 - 330, 50, 660, 110, 4, '#f6f1e2'), 16, 8); text(o.title, W / 2, 106, 58, '#2a2230', { font: FONT.marker }); }
  items.forEach((it, i) => { if (U < it.t) return; const k = spring(U - it.t), [x, y] = pins[i]; g.save(); g.translate(x, y + (1 - k) * -60); g.rotate((hsh(i + 9) - 0.5) * 0.12); g.globalAlpha = a * clamp(k * 2);
    shadowed(() => rr(-220, 0, 440, 260, 4, it.photo ? '#fbfbf6' : '#fdfbf2'), 22, 12); if (it.photo) { rr(-200, 20, 400, 180, 2, '#3a3a44'); g.save(); P.rr(-200, 20, 400, 180, 2); g.clip(); it.photo(0, 110); g.restore(); text(it.text, 0, 232, 40, '#2a2a3a', { font: FONT.hand }); } else { rr(-220, 50, 440, 3, 0, '#e2574c'); for (let l = 0; l < 4; l++) rr(-200, 100 + l * 40, 400, 1.5, 0, 'rgba(90,120,170,.4)'); text(it.text, 0, 140, 44, '#2a2a3a', { font: FONT.hand, w: 700 }); }
    ell(0, 8, 14, 14, '#c9302c'); ell(-4, 4, 5, 5, 'rgba(255,255,255,.6)'); g.restore(); });
  for (let i = 1; i < items.length; i++) { if (U < items[i].t) break; const k = rp(items[i].t, items[i].t + 0.4), [x0, y0] = pins[i - 1], [x1, y1] = pins[i]; line([[x0, y0 + 8], [lerp(x0, x1, k), lerp(y0, y1, k) + 8 + Math.sin(k * Math.PI) * 30]], 3.5, '#b8201c'); }
  vign(0.4); }); }

// 4 BLUEPRINT: technical drawing — grid, dimension lines, callouts, title block. o.diagram(k) draws the object in white lines
function blueprint(o) { ui(() => { const a = win(o.t0, o.t1); if (a <= 0) return; g.globalAlpha = a; push(o.t0, 0.04);
  P.rr(0, 0, W, H, 0); const gr = g.createRadialGradient(W / 2, H / 2, 100, W / 2, H / 2, W * 0.8); gr.addColorStop(0, '#1f5fa8'); gr.addColorStop(1, '#123e74'); g.fillStyle = gr; g.fill();
  for (let x = 0; x < W; x += 40) rr(x, 0, 1, H, 0, x % 200 ? 'rgba(255,255,255,.08)' : 'rgba(255,255,255,.18)'); for (let y = 0; y < H; y += 40) rr(0, y, W, 1, 0, y % 200 ? 'rgba(255,255,255,.08)' : 'rgba(255,255,255,.18)');
  g.save(); g.strokeStyle = '#eaf4ff'; g.fillStyle = '#eaf4ff'; g.lineWidth = 3; g.translate(W * 0.42, H * 0.5); if (o.diagram) o.diagram(rp(o.t0 + 0.3, o.t0 + 2.2), U); g.restore();
  (o.items || []).forEach((it, i) => { if (U < it.t) return; const k = rp(it.t, it.t + 0.4), [x, y] = it.at || [W * 0.42 + 300, H * 0.3 + i * 140]; line([[x, y], [x + 120 * k, y - 60 * k], [x + 120 * k + 260 * rp(it.t + 0.2, it.t + 0.6), y - 60 * k]], 2.5, '#eaf4ff'); text(typeOn(it.text, it.t + 0.3, 30), x + 135, y - 82, 30, '#eaf4ff', { font: FONT.mono, align: 'left', sp: 2 }); });
  const bw = 520, bh = 170; rr(W - bw - 60, H - bh - 60, bw, bh, 0, 'rgba(255,255,255,0)'); g.lineWidth = 3; g.strokeStyle = '#eaf4ff'; g.strokeRect(W - bw - 60, H - bh - 60, bw, bh); g.strokeRect(W - bw - 60, H - bh - 60, bw, 60);
  text(o.title || '', W - bw / 2 - 60, H - bh - 28, 34, '#eaf4ff', { font: FONT.tech, w: 700 }); text(o.sub || 'FIG. 1 · NOT TO SCALE', W - bw / 2 - 60, H - 120, 24, 'rgba(234,244,255,.8)', { font: FONT.mono, sp: 3 }); if (o.num != null) text(Math.round(o.num * easeOut(rp(o.t0 + 0.8, o.t0 + 2))).toLocaleString('en-US') + ' ' + (o.unit || ''), W - bw / 2 - 60, H - 82, 34, '#ffe08a', { font: FONT.tech, w: 700 });
  vign(0.3); }); }

// 5 NEWSPAPER: front page spins in onto a dark table, masthead, huge headline, photo, columns
function newspaper(o) { ui(() => { const a = win(o.t0, o.t1); if (a <= 0) return; g.globalAlpha = a; push(o.t0, 0.06); grainBg('#3a3236', '#141016');
  const k = easeOut(rp(o.t0, o.t0 + 0.7)), s = lerp(0.05, 1, k), rot = (1 - k) * TAU * 1.5 - 0.04; g.save(); g.translate(W / 2, H / 2 + 20); g.rotate(rot); g.scale(s, s);
  const pw = 1180, ph = 900; shadowed(() => rr(-pw / 2, -ph / 2, pw, ph, 2, '#efe8d8'), 60, 30, 0.7); const gr = g.createLinearGradient(-pw / 2, 0, pw / 2, 0); gr.addColorStop(0, 'rgba(120,100,70,.18)'); gr.addColorStop(0.5, 'rgba(120,100,70,0)'); gr.addColorStop(1, 'rgba(120,100,70,.2)'); g.fillStyle = gr; g.fillRect(-pw / 2, -ph / 2, pw, ph);
  text(o.paper || 'THE DAILY CLICK', 0, -ph / 2 + 70, 74, '#1a1a1a', { font: FONT.serif, w: 900 }); rr(-pw / 2 + 40, -ph / 2 + 118, pw - 80, 4, 0, '#1a1a1a'); rr(-pw / 2 + 40, -ph / 2 + 128, pw - 80, 1.5, 0, '#1a1a1a'); text(o.date || 'SPECIAL EDITION · PRICE 2 CENTS', 0, -ph / 2 + 150, 22, '#3a3a3a', { font: FONT.mono, sp: 4 });
  const lines = (o.title || '').split('\n'); lines.forEach((l, i) => text(l, 0, -ph / 2 + 240 + i * 104, 104, '#111', { font: FONT.anton }));
  const py = -ph / 2 + 260 + lines.length * 104; rr(-pw / 2 + 40, py, pw * 0.52, ph / 2 - py - 40, 2, '#2a2a30'); if (o.photo) { g.save(); P.rr(-pw / 2 + 40, py, pw * 0.52, ph / 2 - py - 40, 2); g.clip(); g.filter = 'grayscale(1) contrast(1.2)'; o.photo(-pw / 2 + 40 + pw * 0.26, py + (ph / 2 - py - 40) / 2); g.filter = 'none'; g.restore(); }
  for (let c = 0; c < 2; c++) for (let l = 0; l < 14; l++) rr(-pw / 2 + 60 + pw * 0.52 + c * 250, py + l * 26, 220 - (l % 5 === 4 ? 80 : 0), 9, 2, 'rgba(40,40,40,.35)');
  if (o.sub) text(o.sub, -pw / 2 + 40 + pw * 0.26, ph / 2 - 20, 24, '#3a3a3a', { font: FONT.book });
  g.restore(); vign(0.5); }); }

// 6 MUSEUM: dark gallery, spotlight cone, pedestal + glass case with the object, engraved brass plaque
function museum(o) { ui(() => { const a = win(o.t0, o.t1); if (a <= 0) return; g.globalAlpha = a; push(o.t0, 0.05);
  P.rr(0, 0, W, H, 0); const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#1d1a22'); gr.addColorStop(0.72, '#2a2430'); gr.addColorStop(0.72, '#3a2e2a'); gr.addColorStop(1, '#1e1816'); g.fillStyle = gr; g.fill();
  const on = easeOut(rp(o.t0, o.t0 + 0.5)) * (0.92 + 0.08 * Math.sin(U * 13) * (U < o.t0 + 0.5 ? 1 : 0)); g.save(); g.globalCompositeOperation = 'screen'; const sg = g.createLinearGradient(0, 0, 0, H * 0.8); sg.addColorStop(0, `rgba(255,236,200,${0.45 * on})`); sg.addColorStop(1, 'rgba(255,236,200,0)'); g.fillStyle = sg; P.poly([[W * 0.42, 0], [W * 0.5, 0], [W * 0.62, H * 0.78], [W * 0.26, H * 0.78]]); g.fill(); g.restore(); ell(W * 0.44, H * 0.78, 330, 46, `rgba(255,236,200,${0.25 * on})`);
  vol(() => P.rr(W * 0.44 - 190, H * 0.56, 380, H * 0.24, 6), '#d8d2c8', { x0: W * 0.44 - 190, x1: W * 0.44 + 190, y0: H * 0.56, y1: H * 0.8, edge: 0.5 }); rr(W * 0.44 - 210, H * 0.54, 420, 26, 4, '#ece6dc');
  if (o.object) { g.save(); g.translate(W * 0.44, H * 0.4); o.object(rp(o.t0 + 0.2, o.t0 + 1)); g.restore(); }
  g.globalAlpha = a * 0.18; rr(W * 0.44 - 200, H * 0.12, 400, H * 0.42, 6, '#cfe8ff'); g.globalAlpha = a * 0.35; poly([[W * 0.44 - 160, H * 0.12], [W * 0.44 - 110, H * 0.12], [W * 0.44 - 190, H * 0.54], [W * 0.44 - 200, H * 0.4]], '#ffffff'); g.globalAlpha = a;
  const px = W * 0.73, py = H * 0.42, k = spring(U - o.t0 - 0.6); g.save(); g.translate(px, py); g.scale(lerp(0.9, 1, k), lerp(0.9, 1, k)); g.globalAlpha = a * clamp(k * 1.5);
  shadowed(() => rr(-300, -180, 600, 360, 10, '#b8914a'), 30, 14, 0.7); const bg = g.createLinearGradient(-300, -180, 300, 180); bg.addColorStop(0, '#e2c27a'); bg.addColorStop(0.5, '#b8914a'); bg.addColorStop(1, '#d9b46a'); g.fillStyle = bg; P.rr(-290, -170, 580, 340, 8); g.fill(); innerShade(() => P.rr(-290, -170, 580, 340, 8), 'rgba(80,50,10,.6)', 14);
  const eng = (s, y, size, f = FONT.roman) => { text(s, 1, y + 2, size, 'rgba(255,240,200,.5)', { font: f, w: 700 }); text(s, 0, y, size, '#4a3212', { font: f, w: 700 }); };
  eng(o.title || '', -110, 44); rr(-200, -72, 400, 2, 0, '#6a4a1a'); if (o.num != null) eng(Math.round(o.num * easeOut(rp(o.t0 + 0.9, o.t0 + 2.1))).toLocaleString('en-US') + (o.unit ? ' ' + o.unit : ''), 0, 74); if (o.sub) eng(o.sub, 92, 26, FONT.book);
  g.restore(); vign(0.55); }); }

// 7 DASHBOARD: dark glass analytics panel — KPI, growing bars with values, a sparkline
function dashboard(o) { ui(() => { const a = win(o.t0, o.t1); if (a <= 0) return; g.globalAlpha = a; push(o.t0, 0.05); grainBg('#1c2438', '#0c1020', 400, 0.03);
  const k0 = spring(U - o.t0, 9, 0.7); g.save(); g.translate(W / 2, H / 2); g.scale(lerp(0.94, 1, k0), lerp(0.94, 1, k0)); g.translate(-W / 2, -H / 2);
  shadowed(() => rr(120, 90, W - 240, H - 180, 26, 'rgba(30,40,66,.92)'), 50, 20, 0.6); rr(120, 90, W - 240, 4, 2, '#4fd1c5');
  text(o.title || '', 180, 170, 46, '#e8eef8', { font: FONT.osw, align: 'left', w: 600 }); text(o.sub || '', 180, 222, 24, 'rgba(232,238,248,.55)', { font: FONT.mono, align: 'left', sp: 2 });
  const bars = o.bars || [], bx = 180, by = H - 200, bw = 1000, bh = 560, mx = Math.max(...bars.map((b) => b.v), 1);
  for (let i = 0; i <= 4; i++) { rr(bx, by - bh * i / 4, bw, 1, 0, 'rgba(255,255,255,.08)'); text(Math.round(mx * i / 4).toLocaleString('en-US'), bx - 16, by - bh * i / 4, 20, 'rgba(232,238,248,.45)', { font: FONT.mono, align: 'right' }); }
  bars.forEach((b, i) => { const k = spring(U - (b.t ?? o.t0 + 0.5 + i * 0.2), 10, 0.6), h = bh * b.v / mx * k, x = bx + 40 + i * (bw - 40) / bars.length, w = (bw - 40) / bars.length * 0.6, col = b.col || ['#4fd1c5', '#f6ad55', '#9f7aea', '#68d391', '#fc8181'][i % 5];
    const gr2 = g.createLinearGradient(0, by - h, 0, by); gr2.addColorStop(0, col); gr2.addColorStop(1, shade(col, -0.45)); g.fillStyle = gr2; P.rr(x, by - h, w, h, 6); g.fill(); glow(x + w / 2, by - h, 80, col, 0.25 * k);
    text(Math.round(b.v * k).toLocaleString('en-US'), x + w / 2, by - h - 26, 28, '#e8eef8', { font: FONT.osw, w: 600 }); text(b.label, x + w / 2, by + 34, 22, 'rgba(232,238,248,.7)', { font: FONT.mono }); });
  if (o.kpi != null) { const k = easeOut(rp(o.t0 + 0.4, o.t0 + 1.6)); rr(W - 560, 280, 360, 240, 18, 'rgba(255,255,255,.04)'); text(o.kpiLabel || 'KEY NUMBER', W - 380, 320, 22, 'rgba(232,238,248,.55)', { font: FONT.mono, sp: 3 }); text(Math.round(o.kpi * k).toLocaleString('en-US') + (o.unit || ''), W - 380, 410, 96, '#4fd1c5', { font: FONT.osw, w: 700 }); if (o.delta) text(o.delta, W - 380, 480, 28, '#68d391', { font: FONT.osw, w: 500 }); }
  g.restore(); vign(0.35); }); }

// 8 CASE FILE: manila folder on a desk opens; typed report lines, clipped photo, red classification stamp
function casefile(o) { ui(() => { const a = win(o.t0, o.t1); if (a <= 0) return; g.globalAlpha = a; push(o.t0, 0.04); wood(0, '#3a2a22'); glow(W * 0.8, H * 0.1, 900, '#ffd9a0', 0.3);
  const fx = W / 2 - 700, fy = 120, fw = 1400, fh = 860, op = easeOut(rp(o.t0 + 0.1, o.t0 + 0.7));
  shadowed(() => rr(fx, fy, fw, fh, 12, '#d9b878'), 40, 20, 0.6); rr(fx + 60, fy - 30, 300, 50, 10, '#d9b878'); text(o.tab || 'CASE NO. 7', fx + 210, fy - 6, 24, '#5a4020', { font: FONT.type });
  shadowed(() => rr(fx + 80, fy + 60, fw - 160, fh - 110, 2, '#f6f2e6'), 12, 4, 0.3); for (let l = 0; l < 22; l++) rr(fx + 120, fy + 140 + l * 32, fw - 240, 1, 0, 'rgba(120,140,170,.25)');
  text(typeOn(o.title || '', o.t0 + 0.5, 22), fx + 130, fy + 120, 46, '#1a1a1a', { font: FONT.type, align: 'left' });
  (o.items || []).forEach((it, i) => { if (U < it.t) return; text('> ' + typeOn(it.text, it.t, 26), fx + 140, fy + 220 + i * 72, 34, '#222', { font: FONT.type, align: 'left' }); });
  if (o.photo) { g.save(); g.translate(fx + fw - 420, fy + 150); g.rotate(0.05); shadowed(() => rr(0, 0, 300, 340, 2, '#fbfbf6'), 16, 8); rr(16, 16, 268, 250, 2, '#3a3a44'); g.save(); P.rr(16, 16, 268, 250, 2); g.clip(); o.photo(150, 140); g.restore(); line([[40, -20], [40, 40]], 8, '#a8aab4'); g.restore(); }
  if (o.stamp) { const k = rp(o.stampT ?? o.t0 + 2.2, (o.stampT ?? o.t0 + 2.2) + 0.12); if (k > 0) { g.save(); g.translate(fx + fw - 330, fy + fh - 170); g.rotate(-0.14); const s = lerp(2.4, 1, easeIn(k)); g.scale(s, s); g.globalAlpha = a * clamp(k * 3) * 0.85; g.lineWidth = 6; g.strokeStyle = '#c0282a'; g.strokeRect(-200, -50, 400, 100); text(o.stamp, 0, 4, 54, '#c0282a', { font: FONT.head, sp: 3 }); g.restore(); } }
  g.globalAlpha = a; g.save(); g.translate(fx, fy); g.scale(1, 1 - op); rr(0, 0, fw, fh, 12, '#e2c286'); g.restore(); vign(0.5); }); }

// 9 GAUGE: analog dial (speed / pressure / heat): ticks, coloured zone for a range, needle springs to the value, digital readout
function gauge(o) { ui(() => { const a = win(o.t0, o.t1); if (a <= 0) return; g.globalAlpha = a; grainBg('#2a2c34', '#0e0f14', 500, 0.04);
  const t = U - o.t0; for (let i = 0; i < 26; i++) { const y = hsh(i) * H, sp = 1400 + hsh(i + 3) * 1600, x = W - ((t * sp + hsh(i + 7) * W) % (W + 600)); rr(x, y, 300 + hsh(i) * 300, 2, 1, 'rgba(255,255,255,.07)'); }
  const cx = W / 2, cy = H * 0.58, R = 400, mx = o.max || 300, a0 = Math.PI * 0.8, a1 = Math.PI * 2.2, ang = (v) => a0 + (a1 - a0) * clamp(v / mx);
  shadowed(() => ell(cx, cy, R + 40, R + 40, '#1a1b22'), 60, 20, 0.7); const bz = g.createLinearGradient(cx - R, cy - R, cx + R, cy + R); bz.addColorStop(0, '#9aa0ae'); bz.addColorStop(0.5, '#3a3d48'); bz.addColorStop(1, '#c9ced8'); g.beginPath(); g.arc(cx, cy, R + 30, 0, TAU); g.lineWidth = 24; g.strokeStyle = bz; g.stroke(); ell(cx, cy, R, R, '#14151b');
  if (o.zone) { g.beginPath(); g.arc(cx, cy, R - 40, ang(o.zone[0]), ang(o.zone[0] + (o.zone[1] - o.zone[0]) * easeOut(rp(o.t0 + 1.2, o.t0 + 1.8)))); g.lineWidth = 34; g.strokeStyle = 'rgba(255,90,70,.85)'; g.stroke(); }
  for (let v = 0; v <= mx; v += mx / 30) { const an = ang(v), big = Math.round(v) % Math.round(mx / 6) === 0; line([[cx + Math.cos(an) * (R - (big ? 70 : 50)), cy + Math.sin(an) * (R - (big ? 70 : 50))], [cx + Math.cos(an) * (R - 24), cy + Math.sin(an) * (R - 24)]], big ? 5 : 2.5, '#e8e8f0'); if (big) text(String(Math.round(v)), cx + Math.cos(an) * (R - 120), cy + Math.sin(an) * (R - 120), 34, '#e8e8f0', { font: FONT.osw, w: 500 }); }
  const target = o.value ?? (o.zone ? (o.zone[0] + o.zone[1]) / 2 : mx / 2), vv = target * spring(t - 0.4, 6, 0.32) + (t > 1.6 ? Math.sin(U * 30) * mx * 0.004 : 0), an = ang(vv);
  g.save(); g.shadowColor = 'rgba(255,80,60,.8)'; g.shadowBlur = 20; line([[cx - Math.cos(an) * 50, cy - Math.sin(an) * 50], [cx + Math.cos(an) * (R - 40), cy + Math.sin(an) * (R - 40)]], 9, '#ff4a3a'); g.restore(); ell(cx, cy, 34, 34, '#2a2c34'); ell(cx - 8, cy - 8, 10, 10, 'rgba(255,255,255,.35)');
  rr(cx - 170, cy + 140, 340, 96, 12, '#0a0b0f'); text(o.readout || Math.round(vv) + '', cx, cy + 190, 64, '#ffb84a', { font: FONT.tech, w: 700 }); text(o.unit || 'KM/H', cx, cy + 270, 30, 'rgba(232,232,240,.7)', { font: FONT.osw, w: 500 });
  if (o.title) text(o.title, W / 2, 90, 52, '#f2f2f6', { font: FONT.osw, w: 600 }); g.globalAlpha = a * 0.2; poly([[cx - R, cy - R * 0.2], [cx - R * 0.2, cy - R], [cx + R * 0.2, cy - R], [cx - R * 0.8, cy + R * 0.1]], '#ffffff'); g.globalAlpha = a; vign(0.45); }); }

// 10 TIMELINE: a long ruler slides left; year markers pop up with labels as their times arrive
function timeline(o) { ui(() => { const a = win(o.t0, o.t1); if (a <= 0) return; g.globalAlpha = a; push(o.t0, 0.05); grainBg('#efe6d2', '#c9b896', 1200, 0.05);
  const ev = o.events || [], span = 520, idx = ev.reduce((n, e, i) => (U >= e.t ? i : n), 0), off = lerp(0, idx * span, 1) - span * 0.0; const cur = ev.length ? ev.reduce((x, e, i) => (U >= e.t ? i + spring(U - e.t, 8, 0.8) - 1 : x), 0) : 0; const ox = W * 0.3 - Math.max(0, cur) * span;
  rr(0, H * 0.6, W, 10, 5, '#3a2a1a'); for (let x = ((ox % 52) + 52) % 52; x < W; x += 52) rr(x, H * 0.6 - 14, 3, 38, 1, 'rgba(58,42,26,.6)');
  ev.forEach((e, i) => { const x = ox + i * span, k = spring(U - e.t, 11, 0.55); if (U < e.t) { ell(x, H * 0.6 + 5, 14, 14, 'rgba(58,42,26,.35)'); return; } ell(x, H * 0.6 + 5, 22 * k, 22 * k, '#c0392b'); line([[x, H * 0.6 - 10], [x, H * 0.6 - 10 - 150 * k]], 4, '#3a2a1a');
    g.save(); g.translate(x, H * 0.6 - 170 * k); shadowed(() => rr(-200, -150, 400, 150, 10, '#fbf6ea'), 18, 8, 0.35); text(e.year, 0, -102, 54, '#c0392b', { font: FONT.serif, w: 900 }); text(e.label, 0, -44, 30, '#2a2018', { font: FONT.book }); g.restore(); });
  if (o.title) text(o.title, W / 2, 110, 60, '#2a2018', { font: FONT.serif, w: 800 }); vign(0.3); }); }

// 11 SPLIT-FLAP: airport departures board — characters flip through random letters before settling
function splitflap(o) { ui(() => { const a = win(o.t0, o.t1); if (a <= 0) return; g.globalAlpha = a; push(o.t0, 0.06); grainBg('#1a1a1e', '#060608', 300, 0.03);
  const rows = o.rows || [o.title || ''], cw = 64, chh = 96, AL = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const maxL = Math.max(...rows.map((r) => r.length)), x0 = W / 2 - maxL * (cw + 8) / 2, y0 = H / 2 - rows.length * (chh + 20) / 2;
  if (o.head) text(o.head, W / 2, y0 - 90, 34, '#ffb84a', { font: FONT.mono, sp: 8 });
  rows.forEach((r, ri) => { for (let i = 0; i < maxL; i++) { const tch = r[i] || ' ', st = o.t0 + 0.2 + ri * 0.35 + i * 0.05, done = U > st + 0.5, x = x0 + i * (cw + 8), y = y0 + ri * (chh + 20);
    rr(x, y, cw, chh, 6, '#232328'); rr(x, y + chh / 2 - 1, cw, 2, 0, '#0a0a0c'); const ch = U < st ? ' ' : done ? tch : AL[Math.floor(hsh(i * 7 + ri * 13 + Math.floor(U * 24)) * AL.length)];
    text(ch, x + cw / 2, y + chh / 2 + 4, 70, done ? '#f4f0e0' : '#c9c4b0', { font: FONT.cond }); if (!done && U > st) { g.globalAlpha = a * 0.5; rr(x, y, cw, chh / 2, 6, 'rgba(255,255,255,.05)'); g.globalAlpha = a; } } });
  vign(0.4); }); }

// 12 POLAROIDS: photos drop onto a table with a bounce and a hand-written caption
function polaroids(o) { ui(() => { const a = win(o.t0, o.t1); if (a <= 0) return; g.globalAlpha = a; push(o.t0, 0.03); wood(0, '#7a5236'); glow(W * 0.5, H * 0.2, 1100, '#fff0d0', 0.25);
  if (o.title) text(o.title, W / 2, 110, 70, '#fff6e4', { font: FONT.hand, w: 700 });
  (o.photos || []).forEach((p, i) => { if (U < p.t) return; const k = spring(U - p.t, 12, 0.5), x = W / 2 + (i - ((o.photos.length - 1) / 2)) * 520, y = H * 0.55, rot = (hsh(i + 2) - 0.5) * 0.25; g.save(); g.translate(x, y - (1 - k) * 200); g.rotate(rot * k + (1 - k) * 0.6); g.scale(lerp(1.4, 1, k), lerp(1.4, 1, k));
    shadowed(() => rr(-210, -250, 420, 500, 4, '#fbfbf6'), 30 * k + 10, 20 * k + 6, 0.5); rr(-185, -225, 370, 360, 2, '#2a2a34'); g.save(); P.rr(-185, -225, 370, 360, 2); g.clip(); if (p.draw) p.draw(0, -45); g.restore(); text(p.cap || '', 0, 190, 46, '#2a2a3a', { font: FONT.hand, w: 700 }); g.restore(); });
  vign(0.4); }); }

// 13 HOLOGRAM: cyan projection above a table in a dark room — scanlines, flicker, a rotating object + data callouts
function hologram(o) { ui(() => { const a = win(o.t0, o.t1); if (a <= 0) return; g.globalAlpha = a; push(o.t0, 0.04); grainBg('#0e1a26', '#04080c', 300, 0.03);
  const cx = W / 2, cy = H * 0.5, on = easeOut(rp(o.t0, o.t0 + 0.6)) * (0.9 + 0.1 * Math.sin(U * 40)); ell(cx, H * 0.82, 420, 70, '#1a2a3a'); ell(cx, H * 0.8, 380, 50, 'rgba(90,220,255,.4)');
  g.save(); g.globalCompositeOperation = 'screen'; const bg = g.createLinearGradient(0, H * 0.8, 0, H * 0.2); bg.addColorStop(0, `rgba(90,220,255,${0.3 * on})`); bg.addColorStop(1, 'rgba(90,220,255,0)'); g.fillStyle = bg; P.poly([[cx - 380, H * 0.8], [cx + 380, H * 0.8], [cx + 560, H * 0.18], [cx - 560, H * 0.18]]); g.fill();
  g.globalAlpha = a * on; g.strokeStyle = '#7fe6ff'; g.fillStyle = '#7fe6ff'; g.lineWidth = 3; g.save(); g.translate(cx, cy); if (o.object) o.object(rp(o.t0 + 0.3, o.t0 + 1.5), U); g.restore();
  for (let y = 0; y < H; y += 6) { g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(0, y, W, 2); }
  (o.items || []).forEach((it, i) => { if (U < it.t) return; const k = rp(it.t, it.t + 0.3), sd = i % 2 ? 1 : -1, y = H * 0.3 + i * 120; line([[cx + sd * 200, y + 40], [cx + sd * 200 + sd * 160 * k, y]], 2, '#7fe6ff'); text(typeOn(it.text, it.t, 30), cx + sd * 380, y - 4, 32, '#bff3ff', { font: FONT.tech, w: 600 }); });
  g.restore(); if (o.title) text(o.title, W / 2, 90, 46, '#bff3ff', { font: FONT.tech, w: 700 }); vign(0.5); }); }

export const EX = { clickCard, rules: (o) => rules(o.title, o.items, o.t0, o.t1, o), book, chalk, cork, blueprint, newspaper, museum, dashboard, casefile, gauge, timeline, splitflap, polaroids, hologram };
// kinds: stat (one number) · list (points) · fact (one statement) · compare (several values) · speed/measure (unit on a dial) · age/history · timeline · headline · evidence
export const STYLES = {
  clickCard: { kinds: ['stat', 'fact'], moods: ['modern', 'science'] },
  rules: { kinds: ['list'], moods: ['modern', 'story', 'crime'] },
  book: { kinds: ['list', 'fact', 'history'], moods: ['history', 'story', 'calm'] },
  chalk: { kinds: ['stat', 'list', 'fact'], moods: ['science', 'school', 'history'] },
  cork: { kinds: ['list', 'evidence', 'compare'], moods: ['crime', 'mystery', 'story'] },
  blueprint: { kinds: ['measure', 'fact', 'speed'], moods: ['science', 'tech', 'history'] },
  newspaper: { kinds: ['headline', 'fact'], moods: ['history', 'news', 'drama'] },
  museum: { kinds: ['history', 'age', 'fact'], moods: ['history', 'calm'] },
  dashboard: { kinds: ['compare', 'stat'], moods: ['modern', 'science', 'news'] },
  casefile: { kinds: ['evidence', 'list', 'fact'], moods: ['crime', 'mystery'] },
  gauge: { kinds: ['speed', 'measure', 'stat'], moods: ['science', 'tech', 'action'] },
  timeline: { kinds: ['timeline', 'history'], moods: ['history', 'science'] },
  splitflap: { kinds: ['headline', 'stat'], moods: ['modern', 'travel', 'drama'] },
  polaroids: { kinds: ['compare', 'list', 'evidence'], moods: ['story', 'travel', 'history'] },
  hologram: { kinds: ['fact', 'measure', 'stat'], moods: ['tech', 'science', 'future'] },
};
const USED = {}; let LAST = null;
/** choose a style for content of `kind` in a video of `mood`; call at the top level (not inside a shot), in story order */
export function pickExplainer(kind, mood = 'modern', seed = 1) {
  let best = null, bs = -1e9;
  for (const [n, m] of Object.entries(STYLES)) { const s = (m.kinds.includes(kind) ? 4 + (m.kinds[0] === kind ? 1.5 : 0) : -3) + (m.moods.includes(mood) ? 1.6 : 0) + hsh(seed * 3.7 + n.length * 1.3 + n.charCodeAt(0)) * 1.4 - (USED[n] || 0) * 2.6 - (LAST === n ? 6 : 0); if (s > bs) { bs = s; best = n; } }
  USED[best] = (USED[best] || 0) + 1; LAST = best; return best;
}
