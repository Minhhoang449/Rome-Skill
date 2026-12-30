// What If — vehicles. Side view, sized against the cast (hero ≈ 440 tall at s = 1):
// sedan ≈ 1250 long / 400 high, SUV 1300 / 520, van 1450 / 600, truck 2300 / 820, bus 2600 / 820.
// Lit paint (horizon reflection band, gloss streak, soft dark edges), glass with reflections and interior,
// real tyres (tread notches, sidewall, alloy rim with spokes that ROTATE with distance, hub, lug nuts),
// suspension bob, squat on acceleration / dive on braking, exhaust puffs, head / tail light glow.
import { g, TAU, clamp, lerp, smooth, easeIO, hsh, shade, mixc, rgba, P, fill, rr, ell, poly, line, glow, cshadow, within, vol, ink, text, FONT, put, glowL } from './core.js';
let U = 0; export const setVU = (u) => (U = u);

/** smooth closed path through points (rounded corners, radius k * shorter edge) */
function sPath(pts, k = 0.35) { const n = pts.length; g.beginPath();
  for (let i = 0; i < n; i++) { const a = pts[(i - 1 + n) % n], b = pts[i], c = pts[(i + 1) % n], rad = b[2] ?? k;
    const p0 = [lerp(b[0], a[0], rad), lerp(b[1], a[1], rad)], p1 = [lerp(b[0], c[0], rad), lerp(b[1], c[1], rad)];
    i ? g.lineTo(p0[0], p0[1]) : g.moveTo(p0[0], p0[1]); g.quadraticCurveTo(b[0], b[1], p1[0], p1[1]); }
  g.closePath(); }

/** wheel: tyre + tread + sidewall + alloy rim. ang = rotation (distance / r). blur when spinning fast */
export function wheel(x, y, r, ang = 0, o = {}) {
  const spin = Math.abs(o.w || 0);
  g.save(); g.translate(x, y);
  ell(0, 0, r, r, '#19171c');
  for (let i = 0; i < 28; i++) { const a = ang + i * TAU / 28; g.save(); g.rotate(a); rr(r - 7, -5, 9, 10, 2, '#2a272e'); g.restore(); } // tread blocks on the edge
  const sw = g.createRadialGradient(-r * 0.25, -r * 0.3, r * 0.2, 0, 0, r); sw.addColorStop(0, '#3a373f'); sw.addColorStop(0.7, '#25222a'); sw.addColorStop(1, '#141216'); g.fillStyle = sw; P.ell(0, 0, r * 0.9, r * 0.9); g.fill();
  g.globalAlpha = 0.35; g.beginPath(); g.arc(0, 0, r * 0.8, -2.6, -1.2); g.lineWidth = 3; g.strokeStyle = '#6a6670'; g.stroke(); g.globalAlpha = 1;
  const rim = o.rim || '#c9cdd4', rr0 = r * 0.6, gr = g.createRadialGradient(-rr0 * 0.3, -rr0 * 0.35, 2, 0, 0, rr0); gr.addColorStop(0, shade(rim, 0.6)); gr.addColorStop(0.6, rim); gr.addColorStop(1, shade(rim, -0.45)); g.fillStyle = gr; P.ell(0, 0, rr0, rr0); g.fill();
  ell(0, 0, rr0 * 0.86, rr0 * 0.86, shade(rim, -0.62)); // dark well behind the spokes
  const n = o.spokes || 5;
  if (spin > 14) { g.globalAlpha = 0.55; ell(0, 0, rr0 * 0.8, rr0 * 0.8, shade(rim, -0.15)); g.globalAlpha = 1; for (let k = 1; k < 4; k++) { g.beginPath(); g.arc(0, 0, rr0 * (0.3 + k * 0.15), 0, TAU); g.lineWidth = 2; g.strokeStyle = rgba(shade(rim, 0.4), 0.35); g.stroke(); } }
  else for (let i = 0; i < n; i++) { g.save(); g.rotate(ang + i * TAU / n); P.poly([[-rr0 * 0.1, -rr0 * 0.18], [rr0 * 0.1, -rr0 * 0.18], [rr0 * 0.16, -rr0 * 0.86], [-rr0 * 0.16, -rr0 * 0.86]]); fill(rim); line([[-rr0 * 0.06, -rr0 * 0.2], [-rr0 * 0.1, -rr0 * 0.8]], 2, rgba('#ffffff', 0.35)); g.restore(); }
  ell(0, 0, rr0 * 0.24, rr0 * 0.24, shade(rim, -0.2)); ell(-rr0 * 0.05, -rr0 * 0.06, rr0 * 0.12, rr0 * 0.12, shade(rim, 0.5));
  for (let i = 0; i < 5; i++) { const a = ang + i * TAU / 5; ell(Math.cos(a) * rr0 * 0.17, Math.sin(a) * rr0 * 0.17, 2.4, 2.4, shade(rim, -0.55)); }
  g.restore();
}

export const VEH = {
  sedan:  { L: 1250, H: 400, r: 84, wb: 0.62, prof: 'sedan' },
  hatch:  { L: 1060, H: 410, r: 80, wb: 0.64, prof: 'hatch' },
  suv:    { L: 1320, H: 520, r: 98, wb: 0.6, prof: 'suv' },
  taxi:   { L: 1250, H: 400, r: 84, wb: 0.62, prof: 'sedan', col: '#f2c230', sign: 'TAXI' },
  police: { L: 1250, H: 400, r: 84, wb: 0.62, prof: 'sedan', col: '#f4f4f2', two: '#1f2c52', bar: 1 },
  van:    { L: 1450, H: 600, r: 90, wb: 0.64, prof: 'van' },
  pickup: { L: 1480, H: 470, r: 98, wb: 0.64, prof: 'pickup' },
  truck:  { L: 2300, H: 820, r: 112, wb: 0.66, prof: 'truck' },
  bus:    { L: 2600, H: 820, r: 106, wb: 0.6, prof: 'bus' },
};
const PAL = ['#e2574c', '#3a6fb0', '#2f8f7a', '#f2c14e', '#6a5ba8', '#d9dde3', '#2a2f3a', '#c96a3a', '#8fb6d8'];

/** body silhouette for each profile (car faces +x). y = 0 ground. Returns { body, glass:[...], doors:[x...], belt } */
function shape(k, L, H, r) {
  const x = (f) => f * L, y = (f) => -f * H, cl = -r * 0.42;
  if (k === 'sedan') return { body: [[x(-0.5), cl, 0.2], [x(-0.5), y(0.5), 0.3], [x(-0.47), y(0.6), 0.3], [x(-0.3), y(0.62), 0.25], [x(-0.17), y(1), 0.3], [x(0.09), y(1), 0.3], [x(0.25), y(0.64), 0.2], [x(0.47), y(0.56), 0.3], [x(0.5), y(0.42), 0.3], [x(0.5), cl, 0.2]],
    glass: [[[x(-0.27), y(0.64)], [x(-0.165), y(0.93)], [x(-0.04), y(0.93)], [x(-0.04), y(0.64)]], [[x(-0.01), y(0.64)], [x(-0.01), y(0.93)], [x(0.08), y(0.93)], [x(0.22), y(0.65)]]], doors: [x(-0.26), x(-0.025), x(0.22)], belt: y(0.62) };
  if (k === 'hatch') return { body: [[x(-0.5), cl, 0.2], [x(-0.5), y(0.6), 0.3], [x(-0.46), y(0.96), 0.3], [x(0.06), y(1), 0.3], [x(0.24), y(0.66), 0.2], [x(0.47), y(0.58), 0.3], [x(0.5), y(0.42), 0.3], [x(0.5), cl, 0.2]],
    glass: [[[x(-0.43), y(0.66)], [x(-0.41), y(0.92)], [x(-0.06), y(0.95)], [x(-0.06), y(0.66)]], [[x(-0.03), y(0.66)], [x(-0.03), y(0.95)], [x(0.05), y(0.95)], [x(0.21), y(0.67)]]], doors: [x(-0.07), x(0.21)], belt: y(0.64) };
  if (k === 'suv') return { body: [[x(-0.5), cl, 0.15], [x(-0.5), y(0.95), 0.2], [x(-0.46), y(1), 0.3], [x(0.12), y(1), 0.3], [x(0.27), y(0.66), 0.2], [x(0.48), y(0.6), 0.3], [x(0.5), y(0.42), 0.2], [x(0.5), cl, 0.15]],
    glass: [[[x(-0.46), y(0.68)], [x(-0.46), y(0.93)], [x(-0.22), y(0.93)], [x(-0.22), y(0.68)]], [[x(-0.19), y(0.68)], [x(-0.19), y(0.93)], [x(0.02), y(0.93)], [x(0.02), y(0.68)]], [[x(0.05), y(0.68)], [x(0.05), y(0.93)], [x(0.11), y(0.93)], [x(0.25), y(0.68)]]], doors: [x(-0.2), x(0.035), x(0.25)], belt: y(0.66) };
  if (k === 'van') return { body: [[x(-0.5), cl, 0.12], [x(-0.5), y(1), 0.12], [x(0.22), y(1), 0.3], [x(0.36), y(0.6), 0.2], [x(0.48), y(0.55), 0.3], [x(0.5), y(0.4), 0.2], [x(0.5), cl, 0.12]],
    glass: [[[x(0.06), y(0.62)], [x(0.06), y(0.92)], [x(0.2), y(0.92)], [x(0.33), y(0.62)]]], doors: [x(-0.1), x(0.05), x(0.34)], belt: y(0.6) };
  if (k === 'pickup') return { body: [[x(-0.5), cl, 0.15], [x(-0.5), y(0.6), 0.15], [x(-0.12), y(0.6), 0.05], [x(-0.11), y(1), 0.25], [x(0.12), y(1), 0.3], [x(0.24), y(0.66), 0.2], [x(0.48), y(0.6), 0.3], [x(0.5), y(0.42), 0.2], [x(0.5), cl, 0.15]],
    glass: [[[x(-0.08), y(0.66)], [x(-0.08), y(0.93)], [x(0.1), y(0.93)], [x(0.21), y(0.67)]]], doors: [x(-0.1), x(0.22)], belt: y(0.62) };
  if (k === 'truck') return { body: [[x(0.18), cl, 0.12], [x(0.18), y(0.95), 0.12], [x(0.4), y(0.95), 0.3], [x(0.48), y(0.6), 0.2], [x(0.5), y(0.5), 0.2], [x(0.5), cl, 0.12]],
    glass: [[[x(0.3), y(0.62)], [x(0.3), y(0.88)], [x(0.39), y(0.88)], [x(0.45), y(0.62)]]], doors: [x(0.28)], belt: y(0.6), box: [x(-0.5), y(1), x(0.16), cl] };
  return { body: [[x(-0.5), cl, 0.1], [x(-0.5), y(0.97), 0.12], [x(-0.47), y(1), 0.2], [x(0.47), y(1), 0.2], [x(0.5), y(0.95), 0.12], [x(0.5), cl, 0.1]], glass: [], doors: [], belt: y(0.4) };
}

/**
 * vehicle(kind, x, y, o) — o: col, two (second tone), s, dir (+1 faces right / -1 left), roll (distance travelled -> wheel turn),
 *   v (speed px/s, for blur / exhaust), acc (+ accelerating, - braking: pitch), lights (head / tail glow), riders(x0, y0, w, h) drawn inside the glass,
 *   route / sign text, z (depth sort offset)
 */
export function vehicle(kind, x, y, o = {}) {
  const V = { ...VEH[kind] || VEH.sedan }, s = o.s || 1, dir = o.dir || 1, L = V.L, H = V.H, r = V.r, col = o.col || V.col || PAL[Math.floor(hsh((o.seed ?? x) * 0.37) * PAL.length)];
  const roll = o.roll || 0, v = o.v || 0, ang = roll / r, bob = Math.sin(roll * 0.013 + x * 0.01) * (v ? 2.2 : 0) + Math.sin(U * 2.1 + x) * 0.6, pitch = clamp(-(o.acc || 0) * 0.00002, -0.025, 0.025);
  put(y + (o.z || 0), () => { const tt = (str, px, py, sz, c, op) => { g.save(); g.translate(px, py); g.scale(dir, 1); text(str, 0, 0, sz, c, op); g.restore(); };
    g.save(); g.translate(x, y); g.scale(s * dir, s);
    cshadow(0, 0, L * 0.52, 0.32);
    const wx = [-L * V.wb / 2, L * V.wb / 2], sh = shape(V.prof, L, H, r);
    // far-side wheels peek under the body
    for (const k of wx) wheel(k + 14, -r, r * 0.97, ang, { w: v / r, rim: '#8f949c' });
    g.save(); g.translate(0, bob); g.rotate(pitch);
    const body = () => sPath(sh.body), boxP = sh.box ? () => P.rr(sh.box[0], sh.box[1], sh.box[2] - sh.box[0], sh.box[3] - sh.box[1], 18) : null;
    if (boxP) { vol(boxP, o.two || '#e8e4dc', { x0: sh.box[0], x1: sh.box[2], y0: sh.box[1], y1: 0, gloss: 0 }); for (let i = 1; i < 8; i++) line([[lerp(sh.box[0], sh.box[2], i / 8), sh.box[1] + 20], [lerp(sh.box[0], sh.box[2], i / 8), sh.box[3] - 16]], 3, rgba(shade(o.two || '#e8e4dc', -0.5), 0.25)); if (o.sign) tt(o.sign, (sh.box[0] + sh.box[2]) / 2, (sh.box[1] + sh.box[3]) / 2, 90, rgba(shade(col, -0.2), 0.9), { font: FONT.head }); }
    vol(body, col, { x0: -L / 2, x1: L / 2, y0: -H, y1: 0, gloss: 0, rim: 0.3, edge: 0.32 });
    within(body, () => { // paint: sky reflection on the upper side, ground bounce on the lower, a crisp horizon line
      const gr = g.createLinearGradient(0, -H, 0, 0); gr.addColorStop(0, rgba('#ffffff', 0.16)); gr.addColorStop(0.5, rgba('#ffffff', 0.06)); gr.addColorStop(0.52, rgba(shade(col, -0.6), 0.14)); gr.addColorStop(1, rgba(shade(col, -0.6), 0.26)); g.fillStyle = gr; g.fillRect(-L, -H * 1.2, L * 2, H * 1.3);
      line([[-L / 2, sh.belt + 10], [L / 2, sh.belt + 4]], 2.4, rgba('#ffffff', 0.4)); line([[-L / 2, -r * 0.95], [L / 2, -r * 0.95]], 3, rgba(shade(col, -0.5), 0.35));
      if (V.prof === 'bus') { rr(-L / 2, -H * 0.4, L, 46, 0, o.stripe || '#2f8f7a'); rr(-L / 2, -H * 0.33, L, 12, 0, '#f2c14e'); }
      if (o.two && V.prof !== 'truck') rr(-L * 0.3, sh.belt + 40, L * 0.55, -sh.belt - 40 - r * 0.9, 0, o.two);
      g.globalAlpha = 0.22; poly([[-L * 0.05, -H], [L * 0.05, -H], [-L * 0.2, 0], [-L * 0.3, 0]], '#ffffff'); g.globalAlpha = 1; });
    // wheel arches (dark wells) + rocker
    for (const k of wx) { g.save(); g.beginPath(); g.arc(k, -r, r * 1.2, Math.PI, 0); g.closePath(); g.fillStyle = '#121014'; g.fill(); g.restore(); line([[k - r * 1.2, -r], [k + r * 1.2, -r]], 6, shade(col, -0.35)); }
    rr(-L / 2 + 10, -r * 0.62, L - 20, 14, 6, rgba(shade(col, -0.7), 0.5));
    // glass
    for (const gp of sh.glass) { const gpath = () => sPath(gp.map((p) => [...p, 0.12])); gpath(); const gg = g.createLinearGradient(0, gp[1][1], 0, gp[0][1]); gg.addColorStop(0, '#2b3a52'); gg.addColorStop(1, '#5c7896'); g.fillStyle = gg; g.fill();
      within(gpath, () => { if (o.riders) o.riders(gp[0][0], gp[1][1], gp[3][0] - gp[0][0], gp[0][1] - gp[1][1]); else ell((gp[0][0] + gp[3][0]) / 2 - 20, gp[0][1] - 10, 40, 60, rgba('#141820', 0.5)); g.globalAlpha = 0.28; poly([[gp[0][0] + 30, gp[1][1]], [gp[0][0] + 90, gp[1][1]], [gp[0][0] + 20, gp[0][1]], [gp[0][0] - 40, gp[0][1]]], '#ffffff'); g.globalAlpha = 0.12; rr(gp[0][0], gp[1][1], 2000, 18, 0, '#ffffff'); g.globalAlpha = 1; });
      ink(gpath, '#3a4658', { a: 0.7 }); }
    if (V.prof === 'bus') { const n = 6, x0 = -L / 2 + 70, w = (L - 330) / n; for (let i = 0; i < n; i++) { const gx = x0 + i * w, gp = () => P.rr(gx, -H + 70, w - 22, 260, 12); gp(); const gg = g.createLinearGradient(0, -H + 70, 0, -H + 330); gg.addColorStop(0, '#2b3a52'); gg.addColorStop(1, '#5c7896'); g.fillStyle = gg; g.fill(); within(gp, () => { if (o.riders) o.riders(gx, -H + 70, w - 22, 260, i); g.globalAlpha = 0.25; poly([[gx + 16, -H + 70], [gx + 70, -H + 70], [gx + 16, -H + 330], [gx - 38, -H + 330]], '#ffffff'); g.globalAlpha = 1; }); ink(gp, '#3a4658'); }
      rr(L / 2 - 210, -H + 70, 150, 600, 10, '#2f3a50'); line([[L / 2 - 135, -H + 80], [L / 2 - 135, -70]], 3, '#9aa6b8'); rr(L / 2 - 40, -H + 60, 34, 300, 10, '#33445e');
      rr(-L / 2 + 140, -H - 40, 340, 50, 6, '#1f2a3a'); tt(o.route || 'ROUTE 7', -L / 2 + 310, -H - 14, 28, '#ffd166', { font: FONT.mono, sp: 3 }); }
    // doors, handles, mirror, lights, bumpers
    for (const dx of sh.doors) line([[dx, sh.belt - 4], [dx + 6, -r * 0.7]], 2.4, rgba(shade(col, -0.6), 0.55));
    for (let i = 0; i + 1 < sh.doors.length; i++) rr(sh.doors[i + 1] - 70, sh.belt + 30, 44, 10, 5, shade(col, -0.35));
    if (sh.glass.length && V.prof !== 'bus') { const g0 = sh.glass[sh.glass.length - 1][3]; rr(g0[0] - 12, g0[1] - 30, 30, 22, 8, shade(col, -0.25)); }
    rr(L / 2 - 26, -H * 0.5 + (V.prof === 'bus' || V.prof === 'truck' ? H * 0.25 : 0), 22, 34, 8, '#fff6cf'); rr(-L / 2 + 2, -H * 0.52 + (V.prof === 'bus' ? H * 0.3 : 0), 18, 40, 6, '#e0453a');
    rr(L / 2 - 18, -r * 0.9, 26, r * 0.5, 8, '#3a3842'); rr(-L / 2 - 8, -r * 0.9, 26, r * 0.5, 8, '#3a3842');
    if (V.prof !== 'bus' && V.prof !== 'truck') { rr(-L / 2 + 30, -r * 0.95, 70, 28, 4, '#f4f1e6'); tt(o.plate || 'WIU 21', -L / 2 + 65, -r * 0.95 + 15, 14, '#2a2a34', { font: FONT.mono }); }
    if (V.sign) { rr(-60, -H - 44, 120, 44, 8, '#f6f2e8'); tt(V.sign, 0, -H - 22, 26, '#2a2a34', { font: FONT.head }); }
    if (V.bar) { rr(-90, -H - 30, 180, 30, 10, '#2a2f3a'); const on = Math.floor(U * 6) % 2; rr(-84, -H - 26, 80, 22, 8, on ? '#ff4a4a' : '#7a2a2a'); rr(4, -H - 26, 80, 22, 8, on ? '#3a6aff' : '#26307a'); }
    g.restore();
    for (const k of wx) wheel(k, -r, r, ang, { w: v / r, rim: o.rim });
    // exhaust
    if (v > 20) for (let i = 0; i < 4; i++) { const k = ((U * 1.6 + i / 4) % 1); g.globalAlpha = 0.25 * (1 - k); ell(-L / 2 - 20 - k * 160, -r * 0.5 - k * 40, 14 + k * 40, 10 + k * 28, '#d8d6dc'); g.globalAlpha = 1; }
    g.restore();
  });
  if (o.lights) glowL(() => { const fx = x + dir * s * (L / 2), bx = x - dir * s * (L / 2); glow(fx, y - s * H * 0.48, 220 * s, '#fff2c0', 0.55); g.globalAlpha = 0.16; poly([[fx, y - s * H * 0.5], [fx + dir * 900 * s, y - s * H * 0.8], [fx + dir * 900 * s, y + 80 * s], [fx, y - s * H * 0.4]], '#fff2c0'); g.globalAlpha = 1; glow(bx, y - s * H * 0.5, 120 * s, '#ff4a3a', 0.45); });
}

/** drive(xFrom, xTo, t0, o) -> { x, roll, v, acc, done }: smooth start, cruise at o.speed (px/s), soft stop. Use roll for the wheels. */
export function drive(a, b, t0, o = {}) {
  const sp = o.speed || 700, ra = o.ramp || 0.9, D = Math.abs(b - a), dir = Math.sign(b - a) || 1, dt = Math.max(0, U - t0);
  const cruise = Math.max(0, D - sp * ra) / sp, T = cruise + 2 * ra * 0.5 + ra * 0.5; // accel and decel each cover sp*ra/2
  let d, v, acc;
  if (dt < ra) { d = sp * dt * dt / (2 * ra); v = sp * dt / ra; acc = sp / ra; }
  else if (dt < ra + cruise) { d = sp * ra / 2 + sp * (dt - ra); v = sp; acc = 0; }
  else { const q = Math.min(ra, dt - ra - cruise); d = sp * ra / 2 + sp * cruise + sp * q - sp * q * q / (2 * ra); v = sp * (1 - q / ra); acc = -sp / ra; }
  d = Math.min(D, d); if (o.noStop && dt >= ra) { d = sp * ra / 2 + sp * (dt - ra); v = sp; acc = 0; }
  return { x: a + dir * d, roll: d, v, acc: acc * dir, dir, done: d >= D };
}
