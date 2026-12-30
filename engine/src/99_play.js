// ======================= playback: camera governor + transition engine =======================
// Reference DNA: mostly HARD cuts (wide -> punch-in), slow 3% push per shot, shake only on impacts.
// On top of that each video gets its own transition mix (PROD.trs): flash, fade, whip, push, iris, zoom, ink, blinds, leak, page, object.
SH.sort((a, b) => a.t0 - b.t0);
const MAXZ = 3, PUSH = 0.03, TR = { cut: 0, flash: 0.14, fade: 0.35, whip: 0.3, push: 0.4, iris: 0.55, zoom: 0.4, ink: 0.5, blinds: 0.45, leak: 0.5, page: 0.55, object: 0.42 };
const endOf = (i) => (i + 1 < SH.length ? SH[i + 1].t0 : DUR);
// camera feel: cinematic ease (slow start, long soft landing) for moves, a barely-there handheld drift (o.drift, 0 = locked),
// punch-ins on beats (o.punch [[t, amount]] springs the zoom), and a soft settle after every cut
const camEase = (p) => { const q = clamp(p); return q < 0.35 ? 0.35 * Math.pow(q / 0.35, 2.2) * 0.62 / 0.35 : 0.62 + 0.38 * (1 - Math.pow(1 - (q - 0.35) / 0.65, 3)); };
function camOf(s, u, p) {
  if (!s.cam) return { x: 0, y: 0, z: 1 };
  let c;
  if (typeof s.cam === 'function') c = { ...s.cam(u, p, u - s.t0) };
  else { const a = s.cam, b = a.to || { ...a, z: a.z * (1 + (s.push ?? PUSH)) }, e = a.to ? camEase(p) : p; c = { x: lerp(a.x, b.x ?? a.x, e), y: lerp(a.y, b.y ?? a.y, e), z: lerp(a.z, b.z ?? a.z, e), r: lerp(a.r || 0, b.r ?? a.r ?? 0, e) }; }
  for (const [t, amt] of s.punch || []) c.z *= 1 + amt * C.spring(u - t, 16, 0.5);
  const dr = (s.drift ?? 1) * 7 / Math.max(1, c.z), ph = s.t0 * 3.1;
  c.x += dr * (Math.sin(u * 0.53 + ph) + 0.5 * Math.sin(u * 1.27 + ph * 2)); c.y += dr * 0.6 * (Math.sin(u * 0.71 + ph * 1.3) + 0.4 * Math.sin(u * 1.9 + ph));
  c.r = (c.r || 0) + (s.drift ?? 1) * 0.0016 * Math.sin(u * 0.43 + ph);
  const settle = 1 - C.spring(u - s.t0, 13, 0.55); c.z *= 1 + 0.012 * settle * (s.settle ?? 1);
  c.z = Math.min(MAXZ, c.z); return c;
}
const mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return [c, c.getContext('2d')]; };
const [A, ag] = mk(), [B, bg] = mk();
function drawShot(i, u) { ST.timing = { t0: SH[i].t0, dur: Math.max(0.01, endOf(i) - SH[i].t0) }; const s = SH[i], p = clamp((u - s.t0) / Math.max(0.01, endOf(i) - s.t0)); U = u; C.setNow(u); S.setU(u); UI.setUI(u); EXP.setEX(u); MAP.setMU(u); if (typeof WW2 !== 'undefined') WW2.setWW2U(u); if (typeof ERA !== 'undefined') ERA.setEraU(u); if (typeof BROLL !== 'undefined') BROLL.setBrollU(u); begin(); if (PROD.grade) setGrade(s.grade || PROD.grade); UI.setPack(s.pack || PROD.pack);
  const c = camOf(s, u, p); setCam(c); let sx = 0, sy = 0; for (const [t, d, a] of s.shake || []) { const [x, y] = impact(t, d, a); sx += x; sy += y; } CAM.sx = sx; CAM.sy = sy;
  if (s.grade) setGrade(s.grade); g.save(); s.fn(u, p, u - s.t0); g.restore(); flush(); }
window.renderFrame = (f) => { setFrame(f); const u = COMEDY.comedyTime(f / FPS); let i = SH.length - 1; while (i > 0 && SH[i].t0 > u + 1e-6) i--;
  const tr = SH[i].tr || 'cut', d = SH[i].trd ?? TR[tr] ?? 0, k = i > 0 && d > 0 ? clamp((u - SH[i].t0) / d) : 1;
  if (k >= 1 || tr === 'cut') { drawShot(i, u); COMEDY.comedyOverlay(); return true; }
  if (tr === 'flash') { drawShot(i, u); g.fillStyle = `rgba(255,248,232,${0.92 * (1 - smooth(k))})`; g.fillRect(0, 0, W, H); COMEDY.comedyOverlay(); return true; }
  if (tr === 'fade') { drawShot(k < 0.5 ? i - 1 : i, u); g.fillStyle = `rgba(6,6,10,${k < 0.5 ? smooth(k * 2) : smooth(2 - k * 2)})`; g.fillRect(0, 0, W, H); COMEDY.comedyOverlay(); return true; }
  drawShot(i - 1, u); ag.clearRect(0, 0, W, H); ag.drawImage(cv, 0, 0); drawShot(i, u); bg.clearRect(0, 0, W, H); bg.drawImage(cv, 0, 0);
  const dir = SH[i].dir || 1; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  if (tr === 'whip' || tr === 'push') { const e = tr === 'whip' ? easeIO(k) : easeOut(k), bl = tr === 'whip' ? Math.sin(k * Math.PI) * 38 : 0; g.filter = bl > 1 ? `blur(${bl}px)` : 'none'; g.drawImage(A, -dir * W * e, 0); g.drawImage(B, dir * W * (1 - e), 0); g.filter = 'none'; }
  else if (tr === 'iris') { const [cx, cy] = SH[i].at || [W / 2, H / 2], Rm = Math.hypot(W, H); g.fillStyle = '#050508'; g.fillRect(0, 0, W, H); const r = k < 0.5 ? Rm * (1 - easeIn(k * 2)) : Rm * easeOut(k * 2 - 1); g.save(); g.beginPath(); g.arc(cx, cy, Math.max(1, r), 0, TAU); g.clip(); g.drawImage(k < 0.5 ? A : B, 0, 0); g.restore(); }
  else if (tr === 'zoom') { const e = easeIn(Math.min(1, k * 1.6)); g.save(); g.translate(W / 2, H / 2); g.scale(1 + e * 1.6, 1 + e * 1.6); g.filter = `blur(${e * 18}px)`; g.globalAlpha = 1 - smooth(k * 1.4); g.drawImage(A, -W / 2, -H / 2); g.restore(); g.save(); g.translate(W / 2, H / 2); const s2 = lerp(1.25, 1, easeOut(k)); g.scale(s2, s2); g.globalAlpha = smooth(k * 1.6 - 0.3); g.filter = `blur(${(1 - k) * 10}px)`; g.drawImage(B, -W / 2, -H / 2); g.restore(); g.filter = 'none'; g.globalAlpha = 1; }
  else if (tr === 'ink') { g.drawImage(A, 0, 0); g.save(); g.beginPath(); const [cx, cy] = SH[i].at || [W * 0.15, H * 0.85], r = easeIn(k) * Math.hypot(W, H) * 1.1; for (let j = 0; j <= 64; j++) { const an = j / 64 * TAU, rr2 = r * (0.86 + 0.14 * Math.sin(an * 7 + 1.3) * Math.sin(an * 3)); j ? g.lineTo(cx + Math.cos(an) * rr2, cy + Math.sin(an) * rr2) : g.moveTo(cx + Math.cos(an) * rr2, cy + Math.sin(an) * rr2); } g.closePath(); g.clip(); g.drawImage(B, 0, 0); g.restore(); }
  else if (tr === 'blinds') { g.drawImage(A, 0, 0); const n = 9, bh = H / n; for (let j = 0; j < n; j++) { const kk = easeOut(clamp(k * 1.6 - j * 0.06)); g.save(); g.beginPath(); g.rect(0, j * bh + bh / 2 * (1 - kk), W, bh * kk); g.clip(); g.drawImage(B, 0, 0); g.restore(); } }
  else if (tr === 'leak') { g.drawImage(A, 0, 0); g.globalAlpha = smooth(k); g.drawImage(B, 0, 0); g.globalAlpha = 1; g.save(); g.globalCompositeOperation = 'screen'; const lx = lerp(-W * 0.3, W * 1.3, k), a = Math.sin(k * Math.PI); for (const [dx, c, r] of [[0, '255,150,60', 900], [300, '255,90,120', 700], [-200, '255,230,160', 600]]) { const gr = g.createRadialGradient(lx + dx, H * 0.4, 0, lx + dx, H * 0.4, r); gr.addColorStop(0, `rgba(${c},${0.8 * a})`); gr.addColorStop(1, `rgba(${c},0)`); g.fillStyle = gr; g.fillRect(0, 0, W, H); } g.restore(); }
  else if (tr === 'page') { g.drawImage(B, 0, 0); const e = easeIn(k), fx = W * (1 - e); g.save(); g.beginPath(); g.rect(0, 0, fx, H); g.clip(); g.drawImage(A, 0, 0); g.restore(); const sw = 120 * (1 - e) + 20, gr = g.createLinearGradient(fx - sw, 0, fx + sw * 0.6, 0); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(0.6, 'rgba(0,0,0,.35)'); gr.addColorStop(0.62, 'rgba(255,255,255,.5)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(fx - sw, 0, sw * 1.6, H); }
  else if (tr === 'object') { const e = easeIO(k), x = lerp(W * 1.3, -W * 0.5, e) * (dir > 0 ? 1 : -1) + (dir > 0 ? 0 : W); g.drawImage(e < 0.5 ? A : B, 0, 0); g.save(); g.filter = 'blur(26px)'; g.fillStyle = SH[i].occ || '#151218'; g.beginPath(); g.ellipse(x, H * 0.55, W * 0.32, H * 0.9, 0.06, 0, TAU); g.fill(); g.restore(); g.filter = 'none'; }
  else g.drawImage(B, 0, 0);
  COMEDY.comedyOverlay();
  return true; };
// sound dry pass (reg() inside shots) + the place each shot is set in (automatic ambience), then expose to the renderer
const AMBK = { bedroom: 'room', kitchen: 'room', living: 'room', hallway: 'room', office: 'office', street: 'city', busstop: 'city', park: 'park', businside: 'bus', savanna: 'savanna', forest: 'forest', cave: 'cave', rome: 'town' };
const AUTO = []; COLLECT = true; for (let i = 0; i < SH.length; i++) { S.SETINFO.name = null; drawShot(i, SH[i].t0 + 0.01); const n = S.SETINFO.name; let k = n ? AMBK[n] || 'room' : 'none'; if (k === 'room' && (S.SETINFO.tod === 'night')) k = 'night'; if (!AUTO.length || AUTO[AUTO.length - 1][1] !== k) AUTO.push([+SH[i].t0.toFixed(3), k, k === 'room' || k === 'office' ? -30 : -26]); } COLLECT = false;
// transitions: a soft whoosh only on the moving ones (sound-kit rule: never a whoosh on every transition)
for (const s of SH) { const k = { whip: 'whoosh', push: 'whoosh', object: 'whoosh', page: 'page' }[s.tr]; if (k && s.t0 > 0.05) SFX.push([+(s.t0).toFixed(3), k, 0.5]); }
SFX.sort((a, b) => a[0] - b[0]);
window.SFX = SFX; window.SOUND = { sfx: SFX, music: MUS.sort((a, b) => a[0] - b[0]), amb: AMB.length ? AMB.sort((a, b) => a[0] - b[0]) : AUTO, mood: PROD.mood, band: PROD.band, seed: VIDEO_SEED };
window.SHOTS = SH.map((s) => s.t0); window.TOTAL = Math.round(DUR * FPS); window.ready = true;
