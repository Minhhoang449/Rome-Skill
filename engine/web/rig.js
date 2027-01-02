// What If — character rig v3.
// Proportions measured on the user's hero sheet: big ink-black head (D = 2R), vest torso ~1.1 D, short straight legs ~0.7 D,
// thick puffy sleeves that start INSIDE the shoulders, mitten hands with a thumb, sneakers with white soles.
// Clothes are lit: soft dark edges fading inward, form light, warm rim light on the lit side, fabric grain, patterns.
// Faces, brows and hair are the user's own drawn sprites (web/parts) — used exactly, only scaled / recoloured for side cast.
import { g, TAU, clamp, lerp, smooth, easeIO, easeOut, ovs, hsh, shade, mixc, rgba, P, fill, rr, ell, poly, blob, line, curve, within, cshadow, glow, put, text, FONT, innerShade, rimLight, ink, toScreen, CAM, QC } from './core.js';

export const SKIN = '#0b0a0d';
export const LIGHT = { x: -1, warm: '#fff1d6' };
let NOW = 0; export const setNow = (u) => (NOW = u);
/** LOD 1 = crowd / far extras: skip the expensive soft edge shading (same shapes and colours) */
let LOD = 0; export const setLOD = (v) => (LOD = v ? 1 : 0);
const THIN = ['shorts', 'skirt', 'furskirt', 'bare', 'diaper'];

// ---------------- sprite parts ----------------
const IMG = {};
const NAMES = { hair: ['00', '01', '02', '03', '04', '10', '11', '12', '13', '14', '20', '21', '22', '23', '24', '30', '31', '32', '33', '34'], eyes: ['00', '01', '02', '03', '04', '10', '11', '12', '13', '14', '20', '21', '22', '23', '24', '30', '31', '32', '33', '34'], mouth: ['00', '01', '02', '03', '04', '10', '11', '12', '13', '14', '20', '21', '22', '23', '24', '30', '31', '32', '33', '34', '40', '41', '42', '43', '44'] };
export async function loadParts() {
  const jobs = [];
  for (const [k, ids] of Object.entries(NAMES)) for (const id of ids) { for (const kind of k === 'eyes' ? ['eyes', 'brows'] : [k]) { const im = new Image(); const name = (kind === 'brows' ? 'brow' : kind) + id; im.src = `parts/${kind}/${name}.png`; IMG[name] = im; jobs.push(im.decode().catch(() => console.log('missing part ' + name))); } }
  await Promise.all(jobs);
}
/** draw a sprite centred at (x,y) with width w; sx = horizontal squash (3/4 + profile), half = 'L'|'R' draws one eye only */
function spr(name, x, y, w, o = {}) {
  const im = IMG[name]; if (!im || !im.naturalWidth) return; const k = w / im.naturalWidth, h = im.naturalHeight * k;
  g.save(); g.translate(x, y); g.scale((o.flip ? -1 : 1) * (o.sx ?? 1), o.sy ?? 1); if (o.filter) g.filter = o.filter;
  if (o.half) { const hw = im.naturalWidth / 2, sx0 = o.half === 'L' ? 0 : hw; g.drawImage(im, sx0, 0, hw, im.naturalHeight, (o.half === 'L' ? -w / 2 : 0) + (o.hx || 0), -h / 2, w / 2, h); }
  else g.drawImage(im, -w / 2, -h / 2, w, h);
  g.restore();
}

/** v10: opaque bounds of each eye in an eye sprite, in units of the sprite width, centred: [{cx,cy,rx,ry} left, right] (cached) */
const EBOX = {};
function eyeBox(name) {
  if (EBOX[name] !== undefined) return EBOX[name]; const im = IMG[name]; if (!im || !im.naturalWidth) return null;
  const c = document.createElement('canvas'), Wd = (c.width = im.naturalWidth), Hd = (c.height = im.naturalHeight), x = c.getContext('2d'); x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, Wd, Hd).data;
  const bx = [[1e9, -1, 1e9, -1], [1e9, -1, 1e9, -1]];
  for (let y = 0; y < Hd; y += 2) for (let xx = 0; xx < Wd; xx += 2) if (d[(y * Wd + xx) * 4 + 3] > 80) { const b = bx[xx < Wd / 2 ? 0 : 1]; if (xx < b[0]) b[0] = xx; if (xx > b[1]) b[1] = xx; if (y < b[2]) b[2] = y; if (y > b[3]) b[3] = y; }
  return (EBOX[name] = bx[0][1] < 0 || bx[1][1] < 0 ? null : bx.map((b) => ({ cx: (b[0] + b[1]) / 2 / Wd - 0.5, cy: ((b[2] + b[3]) / 2 - Hd / 2) / Wd, rx: (b[1] - b[0]) / 2 / Wd, ry: (b[3] - b[2]) / 2 / Wd })));
}
// ---------------- expressions: eye sprite + brow + mouth sprite (exactly the user's drawings) ----------------
export const EXPR = {
  neutral: ['00', '32'], happy: ['00', '01'], joy: ['20', '02'], laugh: ['20', '44'], angry: ['02', '04'], furious: ['23', '20'],
  worried: ['11', '13'], sad: ['24', '14'], cry: ['04', '40'], shock: ['30', '34'], scared: ['10', '10'], wow: ['30', '11'],
  sleepy: ['12', '43'], suspicious: ['13', '22'], annoyed: ['22', '43'], determined: ['31', '21'], think: ['03', '03'],
  dizzy: ['33', '31'], smug: ['32', '24'], side: ['01', '00'], nervous: ['14', '12'], skeptical: ['34', '43'],
  cheeky: ['20', '23'], drool: ['12', '41'], kiss: ['20', '42'], grin: ['00', '30'], grimace: ['11', '12'], tired: ['12', '32'],
};
// lip-sync visemes (mouth sprite ids) chosen from the narration loudness
const VIS = ['33', '40', '34'];

// ---------------- geometry (units: R = head radius) — measured on the user's hero sheet ----------------
// teen: head D, vest torso 1.1 D tall x 0.95 D wide, legs 0.7 D, sleeves 0.27 D thick, mitts 0.3 D, shoes 0.46 D long
const GEO = {
  baby:  { R: 80, torso: 1.22, tw: 1.5, leg: 0.62, lt: 0.42, sl: 0.36, arm: 1.08, hand: 0.27, shoe: 0.62 },
  kid:   { R: 80, torso: 1.7, tw: 1.7, leg: 1.04, lt: 0.38, sl: 0.33, arm: 1.6, hand: 0.27, shoe: 0.84 },
  teen:  { R: 80, torso: 2.06, tw: 1.8, leg: 1.4, lt: 0.42, sl: 0.36, arm: 1.86, hand: 0.29, shoe: 0.92 },
  adult: { R: 77, torso: 2.32, tw: 1.88, leg: 1.72, lt: 0.44, sl: 0.37, arm: 2.08, hand: 0.3, shoe: 0.96 },
  elder: { R: 77, torso: 2.26, tw: 1.94, leg: 1.6, lt: 0.44, sl: 0.37, arm: 2.0, hand: 0.3, shoe: 0.96 },
};
export const geo = (sp) => { const b = GEO[sp.age || 'teen'], R = b.R * (sp.head || 1); return { R, D: 2 * R, torsoH: b.torso * R * (sp.tall || 1), torsoW: b.tw * R * (sp.stout ? 1.12 : sp.slim ? 0.9 : 1), legL: b.leg * R * (sp.tall || 1), legT: b.lt * R * (sp.legs?.kind === 'shalwar' ? 1.25 : 1), slT: b.sl * R * (sp.top?.thin ? 0.85 : sp.top?.puffy ? 1.12 : 1), armL: b.arm * R, hand: b.hand * R, shoe: b.shoe * R }; };
/** distance one full walk cycle (two steps) covers — feet are locked to it */
export const cycleLen = (sp, s = 1) => geo(sp).legL * 1.5 * s;
export const stride = cycleLen;

// ---------------- motion helpers (all analytic = frame-independent, safe for parallel rendering) ----------------
/** damped spring step response: 0 -> 1 with a small overshoot and settle (~0.45 s). Used for every pose change. */
export const spring = (t, w = 15, z = 0.52) => { if (t <= 0) return 0; const wd = w * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + (z * w / wd) * Math.sin(wd * t)); };
// hand targets for poses, relative to the shoulder in ARM-LENGTH units, side sd = -1 left / +1 right (front view)
const POSE = {
  down: [0.36, 0.93], relax: [0.42, 0.9], hip: [0.42, 0.5], point: [1.0, -0.04], pointUp: [0.38, -0.96], wave: [0.62, -0.76], up: [0.32, -0.98], cheer: [0.6, -0.82],
  hold: [-0.42, 0.66], carry: [-0.3, 0.6], type: [-0.36, 0.74], phone: [-0.12, -0.32], think: [-0.48, -0.2], face: [0.06, -0.4], cross: [-0.7, 0.44],
  shrug: [0.74, 0.32], clap: [-0.3, 0.42], fist: [0.4, 0.3], reach: [0.95, 0.4], behind: [-0.06, 0.92], show: [0.5, 0.2], open: [0.8, 0.56], draw: [-0.6, 0.0], aim: [1.0, -0.12], pocket: [0.12, 0.72],
};
const HANDSHAPE = { clap: 'open', point: 'point', pointUp: 'point', wave: 'open', shrug: 'open', open: 'open', fist: 'fist', cheer: 'fist', show: 'open', reach: 'open', hold: 'grip', carry: 'grip', aim: 'grip', draw: 'grip' };
const FRONT_POSES = new Set(['clap', 'hold', 'carry', 'type', 'phone', 'think', 'face', 'cross', 'draw', 'pocket']);
const tgt = (k, L) => { const q = Array.isArray(k) ? k : (POSE[k] || POSE.down); return [q[0] * L, q[1] * L]; };
/** arm spec -> { x, y (in arm units * L), key } with spring blending between keyframes [[t, pose], ...] */
function armTarget(spec, t, L) {
  if (!spec) spec = 'down';
  if (typeof spec === 'string' || (Array.isArray(spec) && typeof spec[0] === 'number')) { const k = typeof spec === 'string' ? spec : 'custom'; const [x, y] = tgt(spec, L); return { x, y, key: k }; }
  let i = 0; while (i + 1 < spec.length && t >= spec[i + 1][0]) i++;
  const cur = spec[i]; if (t < cur[0] || i === 0) { const [x, y] = tgt(cur[1], L); return { x, y, key: cur[1] }; }
  // arcs, not straight lines: interpolate angle + radius around the shoulder (never swings through the body),
  // and the rubber arm stretches a little mid-swing, then settles (spring velocity)
  const [fx, fy] = tgt(spec[i - 1][1], L), [x, y] = tgt(cur[1], L), dt = t - cur[0], k = spring(dt), k2 = spring(dt + 0.02);
  const a0 = Math.atan2(fy, fx), a1 = Math.atan2(y, x), da = a1 - a0, r0 = Math.hypot(fx, fy), r1 = Math.hypot(x, y), vel = Math.abs(k2 - k) / 0.02;
  const st = 1 + 0.16 * clamp(vel / 6) * Math.min(1, Math.abs(da) / 1.2 + Math.abs(r1 - r0) / L), a = a0 + da * k, r = lerp(r0, r1, k) * st;
  return { x: Math.cos(a) * r, y: Math.sin(a) * r, key: k > 0.5 ? cur[1] : spec[i - 1][1] };
}

// ---------------- limbs: ONE continuous rubber-hose tube (v8) ----------------
// Every limb is a single stroked curve hip->knee->ankle / shoulder->elbow->wrist with round caps and round joins, so a joint can
// never open, split or show a seam, whatever the pose (walk, run, sit, crouch, reach). Ink = a wider dark stroke under the colour;
// shading = soft bands offset INSIDE the tube (no clipping, no gaps). o.mid forces the curve through a knee / elbow point.
const INKC = '#1d1420';
function hose(a, b, len, T, col, o = {}) {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1; let T2 = T, bend = 0;
  const nx = -dy / d, ny = dx / d, sgn = o.prefer ? (nx * o.prefer[0] + ny * o.prefer[1] >= 0 ? 1 : -1) : (o.bendDir ?? 1);
  if (!o.mid) { if (d < len) bend = 2 * Math.sqrt(3 / 16 * (len * len - d * d)) * sgn; else T2 = T * Math.max(0.82, Math.sqrt(len / d)); }
  const c = o.mid ? [2 * o.mid[0] - (a[0] + b[0]) / 2, 2 * o.mid[1] - (a[1] + b[1]) / 2] : [(a[0] + b[0]) / 2 + nx * bend, (a[1] + b[1]) / 2 + ny * bend];
  const t0 = o.from || 0, s0 = [(1 - t0) ** 2 * a[0] + 2 * (1 - t0) * t0 * c[0] + t0 * t0 * b[0], (1 - t0) ** 2 * a[1] + 2 * (1 - t0) * t0 * c[1] + t0 * t0 * b[1]], c0 = [lerp(c[0], b[0], t0), lerp(c[1], b[1], t0)];
  const taper = o.taper ?? 0.9, Wm = T2 * (1 + (o.puff ?? 0.04) * 0.5) * lerp(1, taper, 0.5);
  const path = (ox = 0, oy = 0, k0 = 0, k1 = 1) => { // sub-curve k0..k1 of the (from..1) segment, offset by (ox, oy)
    const P = (t) => [(1 - t) ** 2 * s0[0] + 2 * (1 - t) * t * c0[0] + t * t * b[0], (1 - t) ** 2 * s0[1] + 2 * (1 - t) * t * c0[1] + t * t * b[1]];
    const p0 = P(k0), p1 = P(k1), cm = [lerp(lerp(s0[0], c0[0], k0), lerp(c0[0], b[0], k0), (k1 - k0) / (1 - k0 || 1)), lerp(lerp(s0[1], c0[1], k0), lerp(c0[1], b[1], k0), (k1 - k0) / (1 - k0 || 1))];
    g.beginPath(); g.moveTo(p0[0] + ox, p0[1] + oy); g.quadraticCurveTo(cm[0] + ox, cm[1] + oy, p1[0] + ox, p1[1] + oy); };
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  const m = g.getTransform(), sc = Math.hypot(m.a, m.b) || 1, iw = (o.ink === 0 ? 0 : 2.6 / Math.max(0.6, sc));
  if (iw) { path(); g.lineWidth = Wm + iw * 2; g.strokeStyle = rgba(mixc(col, INKC, 0.82), 0.92); g.stroke(); }
  path(); g.lineWidth = Wm; g.strokeStyle = col; g.stroke();
  // form shading: a soft dark band on the shadow side, a thin light band on the lit side, all inside the tube
  const lx = LIGHT.x; const ang = Math.atan2(b[1] - s0[1], b[0] - s0[0]), px = -Math.sin(ang), py = Math.cos(ang), sgnL = Math.sign(px * lx + py * -0.3) || 1;
  for (const [w, off, a2] of [[0.42, 0.27, 0.16], [0.22, 0.36, 0.2]]) { path(-px * sgnL * Wm * off, -py * sgnL * Wm * off); g.lineWidth = Wm * w; g.strokeStyle = rgba(shade(col, -0.62), a2); g.stroke(); }
  path(px * sgnL * Wm * 0.24, py * sgnL * Wm * 0.24, 0.04, 0.96); g.lineWidth = Wm * 0.16; g.strokeStyle = rgba(shade(col, 0.6), 0.2); g.stroke();
  if (o.seam) { path(-px * sgnL * Wm * 0.08, -py * sgnL * Wm * 0.08, 0.05, 0.95); g.lineWidth = 1.5; g.strokeStyle = rgba(shade(col, 0.45), 0.28); g.stroke(); }
  const at = (t) => [(1 - t) ** 2 * s0[0] + 2 * (1 - t) * t * c0[0] + t * t * b[0], (1 - t) ** 2 * s0[1] + 2 * (1 - t) * t * c0[1] + t * t * b[1]];
  if (o.folds) for (const t of [0.5, 0.64, 0.8]) { const [qx, qy] = at(t); g.beginPath(); g.moveTo(qx - px * Wm * 0.3, qy - py * Wm * 0.3); g.quadraticCurveTo(qx + Math.cos(ang) * 4, qy + Math.sin(ang) * 4, qx + px * Wm * 0.28, qy + py * Wm * 0.28); g.lineWidth = 1.8; g.strokeStyle = rgba(shade(col, -0.5), 0.2); g.stroke(); }
  if (o.knee) { const [qx, qy] = o.mid || at(0.5); ell(qx + lx * Wm * 0.1, qy, Wm * 0.26, Wm * 0.15, rgba(shade(col, 0.45), 0.16)); }
  g.restore();
  const tx = b[0] - c0[0], ty = b[1] - c0[1], tl = Math.hypot(tx, ty) || 1;
  return { T: Wm, ang: Math.atan2(ty, tx), end: b, c, tx: tx / tl, ty: ty / tl };
}
/** tube(pts, W, col, o): a crisp bent limb (hip-knee-ankle) as ONE stroked polyline with round joins: seamless at every joint */
function tube(pts, W, col, o = {}) {
  const pl = () => { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]); };
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; const m = g.getTransform(), sc = Math.hypot(m.a, m.b) || 1;
  pl(); g.lineWidth = W + 2 * 2.6 / Math.max(0.6, sc); g.strokeStyle = rgba(mixc(col, INKC, 0.82), 0.92); g.stroke(); pl(); g.lineWidth = W; g.strokeStyle = col; g.stroke();
  for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], an = Math.atan2(b[1] - a[1], b[0] - a[0]), px = -Math.sin(an), py = Math.cos(an), sg = Math.sign(px * LIGHT.x + py * -0.3) || 1;
    g.lineCap = 'butt'; g.beginPath(); g.moveTo(a[0] - px * sg * W * 0.3, a[1] - py * sg * W * 0.3); g.lineTo(b[0] - px * sg * W * 0.3, b[1] - py * sg * W * 0.3); g.lineWidth = W * 0.36; g.strokeStyle = rgba(shade(col, -0.62), 0.2); g.stroke();
    g.beginPath(); g.moveTo(a[0] + px * sg * W * 0.24, a[1] + py * sg * W * 0.24); g.lineTo(b[0] + px * sg * W * 0.24, b[1] + py * sg * W * 0.24); g.lineWidth = W * 0.14; g.strokeStyle = rgba(shade(col, 0.6), 0.18); g.stroke(); }
  if (o.knee && pts.length > 2) { const k = pts[1]; ell(k[0] + LIGHT.x * W * 0.12, k[1] - W * 0.05, W * 0.3, W * 0.2, rgba(shade(col, 0.5), 0.22)); }
  g.restore();
}
/** mitten hand like the hero sheet: rounded palm, thumb on the inner side, soft gloss. ang = arrival direction of the arm */
export function hand(x, y, r, shape = 'ball', ang = Math.PI / 2, sd = 1) {
  g.save(); g.translate(x, y); g.rotate(ang - Math.PI / 2);
  const th = () => { g.save(); g.rotate(sd * -0.9); ell(-sd * r * 0.78, -r * 0.05, r * 0.42, r * 0.3, SKIN); g.restore(); };
  if (shape === 'point') { rr(-r * 0.2, r * 0.4, r * 0.4, r * 1.25, r * 0.2, SKIN); }
  if (shape === 'open') { th(); P.ell(0, r * 0.15, r * 0.95, r * 1.08); fill(SKIN); }
  else if (shape === 'fist') { ell(0, 0, r * 0.98, r * 0.92, SKIN); line([[-r * 0.4, r * 0.25], [r * 0.4, r * 0.25]], 2, 'rgba(255,255,255,.08)'); }
  else if (shape === 'grip') { ell(0, 0, r * 0.95, r * 0.9, SKIN); th(); }
  else { th(); P.ell(0, r * 0.08, r * 0.9, r * 1.02); fill(SKIN); }
  g.restore();
  const gr = g.createRadialGradient(x - r * 0.35, y - r * 0.42, 0, x - r * 0.35, y - r * 0.42, r * 0.8); gr.addColorStop(0, 'rgba(255,255,255,.24)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; P.ell(x, y, r * 0.9, r); g.fill();
}

// ---------------- clothing renderer ----------------
let FAB = null;
/** shade a clothing panel: base, form light, ambient occlusion top/bottom, soft dark EDGES fading inward, warm rim on the lit side, grain, pattern */
function cloth(path, base, x0, x1, y0, y1, o = {}) {
  path(); fill(base);
  g.save(); path(); g.clip();
  if (o.pattern) pattern(o.pattern, base, o.pcol, x0, x1, y0, y1);
  const Lx = LIGHT.x, gx = g.createLinearGradient(Lx < 0 ? x0 : x1, 0, Lx < 0 ? x1 : x0, 0);
  gx.addColorStop(0, rgba(shade(base, 0.55), 0.22)); gx.addColorStop(0.38, rgba(base, 0)); gx.addColorStop(0.66, rgba(shade(base, -0.6), 0.2)); gx.addColorStop(0.86, rgba(shade(base, -0.5), 0.12)); gx.addColorStop(1, rgba(shade(base, -0.62), 0.28));
  g.fillStyle = gx; g.fillRect(x0 - 60, y0 - 60, x1 - x0 + 120, y1 - y0 + 120);
  const gy = g.createLinearGradient(0, y0, 0, y1); gy.addColorStop(0, rgba(shade(base, -0.65), o.collar ?? 0.3)); gy.addColorStop(0.14, rgba(base, 0)); gy.addColorStop(0.82, rgba(base, 0)); gy.addColorStop(1, rgba(shade(base, -0.6), 0.25));
  g.fillStyle = gy; g.fillRect(x0 - 60, y0 - 60, x1 - x0 + 120, y1 - y0 + 120);
  if (!FAB) { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); let s = 9; const R = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646; for (let i = 0; i < 1600; i++) { x.fillStyle = R() < 0.5 ? '#fff' : '#000'; x.globalAlpha = 0.1 + R() * 0.35; x.fillRect(R() * 128, R() * 128, 1 + R() * 1.3, 1 + R() * 1.3); } FAB = g.createPattern(c, 'repeat'); }
  g.globalAlpha = o.grain ?? 0.08; g.fillStyle = FAB; g.fillRect(x0 - 60, y0 - 60, x1 - x0 + 120, y1 - y0 + 120); g.globalAlpha = 1;
  g.restore();
  if (!LOD) { innerShade(path, rgba(shade(base, -0.75), o.edge ?? 0.42), o.edgeBlur ?? Math.max(10, (x1 - x0) * 0.1));
  innerShade(path, 'rgba(8,5,12,.45)', 4);
  rimLight(path, rgba(LIGHT.warm, o.rim ?? 0.4), LIGHT.x, 2.4); }
  ink(path, base, o);
}
function pattern(kind, base, pc, x0, x1, y0, y1) {
  const c = pc || shade(base, -0.25);
  if (kind === 'stripes') for (let y = y0; y < y1; y += 22) rr(x0 - 20, y, x1 - x0 + 40, 9, 0, rgba(c, 0.55));
  if (kind === 'vstripes') for (let x = x0; x < x1; x += 20) rr(x, y0 - 20, 7, y1 - y0 + 40, 0, rgba(c, 0.45));
  if (kind === 'check') { for (let y = y0; y < y1; y += 30) rr(x0 - 20, y, x1 - x0 + 40, 12, 0, rgba(c, 0.4)); for (let x = x0; x < x1; x += 30) rr(x, y0 - 20, 12, y1 - y0 + 40, 0, rgba(c, 0.4)); }
  if (kind === 'dots') for (let y = y0; y < y1; y += 24) for (let x = x0 + ((y / 24) % 2) * 12; x < x1; x += 24) ell(x, y, 4, 4, rgba(c, 0.6));
  if (kind === 'fur') for (let i = 0; i < 70; i++) { const x = x0 + hsh(i) * (x1 - x0), y = y0 + hsh(i + 40) * (y1 - y0); curve([x, y], [x + 4, y + 8], [x + 2, y + 16], 2.4, rgba(shade(base, i % 3 ? -0.35 : 0.35), 0.5)); }
  if (kind === 'spots') for (let i = 0; i < 16; i++) blob([[x0 + hsh(i) * (x1 - x0), y0 + hsh(i + 9) * (y1 - y0)], [x0 + hsh(i) * (x1 - x0) + 14, y0 + hsh(i + 9) * (y1 - y0) + 4], [x0 + hsh(i) * (x1 - x0) + 6, y0 + hsh(i + 9) * (y1 - y0) + 14]], rgba(shade(base, -0.45), 0.6));
}
const tPath = (w, top, bot, flare, rT = 34) => () => { const hw = w / 2, hb = w / 2 + flare; g.beginPath(); g.moveTo(-hw + rT, top); g.lineTo(hw - rT, top); g.quadraticCurveTo(hw + 2, top, hw + 2, top + rT); g.lineTo(hb, bot - 12); g.quadraticCurveTo(hb, bot, hb - 12, bot); g.lineTo(-hb + 12, bot); g.quadraticCurveTo(-hb, bot, -hb, bot - 12); g.lineTo(-hw - 2, top + rT); g.quadraticCurveTo(-hw - 2, top, -hw + rT, top); g.closePath(); };
const jag = (w, top, bot, n = 7, d = 16) => () => { g.beginPath(); g.moveTo(-w / 2 + 20, top); g.lineTo(w / 2 - 20, top); g.quadraticCurveTo(w / 2 + 2, top, w / 2 + 4, top + 24); g.lineTo(w / 2 + 10, bot - d); for (let i = 0; i <= n; i++) { const x = w / 2 + 10 - (w + 20) * i / n; g.lineTo(x, bot - (i % 2 ? 0 : d) + hsh(i * 3.1) * 6); } g.lineTo(-w / 2 - 4, top + 24); g.quadraticCurveTo(-w / 2 - 2, top, -w / 2 + 20, top); g.closePath(); };

function torso(sp, G, top, bot, wf, om = 0, crouch = 0) {
  const cl = sp.top, c = cl.col, c2 = cl.col2 || '#c3c7d0', w = G.torsoW * wf, H = bot - top;
  if (cl.kind === 'swaddle') { // a baby wrapped in a blanket: one soft cocoon from the chin to the feet, folds + a hem band
    const b3 = -4, ww = w * 1.12, sw = () => { g.beginPath(); g.moveTo(-ww * 0.42, top - 14); g.quadraticCurveTo(0, top - 30, ww * 0.42, top - 14); g.quadraticCurveTo(ww * 0.62, top + (b3 - top) * 0.45, ww * 0.4, b3 - 8); g.quadraticCurveTo(0, b3 + 10, -ww * 0.4, b3 - 8); g.quadraticCurveTo(-ww * 0.62, top + (b3 - top) * 0.45, -ww * 0.42, top - 14); g.closePath(); };
    cloth(sw, c, -ww, ww, top - 30, b3, { pattern: cl.pattern, pcol: cl.pcol, edge: 0.5 });
    for (let i = 0; i < 3; i++) curve([-ww * 0.4, top + (b3 - top) * (0.25 + i * 0.22)], [0, top + (b3 - top) * (0.32 + i * 0.22)], [ww * 0.42, top + (b3 - top) * (0.18 + i * 0.22)], 3, rgba(shade(c, -0.5), 0.35));
    curve([-ww * 0.42, top - 12], [0, top + 8], [ww * 0.42, top - 12], 9, cl.band || shade(c, 0.3)); return b3; }
  const long = { coat: 0.55, labcoat: 0.55, dress: 0.45, raincoat: 0.3, kurta: 0.5, tunic: 0.42, toga: 0.55, fur: 0.22, hide: 0.18, parka: 0.2 }[cl.kind] || 0, b2 = bot + long * G.R * 1.6 * (1 - crouch);
  const flare = long ? 16 : 6, P0 = cl.kind === 'fur' || cl.kind === 'hide' ? jag(w, top, b2, 8, cl.kind === 'fur' ? 18 : 10) : tPath(w, top, b2, flare), x0 = -w / 2 - flare, x1 = w / 2 + flare;
  const open = ['cardigan', 'coat', 'labcoat', 'suit', 'blazer', 'flannelOpen'].includes(cl.kind);
  // layer under an open front / vest
  if (open) cloth(P0, cl.inner || '#f3efe6', x0, x1, top, b2, { grain: 0.04, edge: 0.3 });
  if (open) {
    const gapT = cl.kind === 'cardigan' || cl.kind === 'flannelOpen' ? 0.38 : 0.5, o = 0.07 * w;
    const Lp = () => { g.beginPath(); g.moveTo(-w / 2 + 18, top); g.lineTo(-o, top); g.lineTo(-o * 0.6, top + H * gapT); g.lineTo(-o * 0.6, b2); g.lineTo(-w / 2 - flare + 12, b2); g.quadraticCurveTo(-w / 2 - flare, b2, -w / 2 - flare, b2 - 12); g.lineTo(-w / 2 - 2, top + 22); g.quadraticCurveTo(-w / 2 - 2, top, -w / 2 + 18, top); g.closePath(); };
    const Rp = () => { g.save(); g.scale(-1, 1); Lp(); g.restore(); };
    if (cl.tie) { poly([[-8, top + 6], [8, top + 6], [11, top + H * 0.5], [0, top + H * 0.58], [-11, top + H * 0.5]], cl.tie); poly([[-10, top + 2], [10, top + 2], [7, top + 17], [-7, top + 17]], shade(cl.tie, -0.25)); }
    const pat = cl.kind === 'flannelOpen' ? 'check' : cl.pattern;
    cloth(Lp, c, x0, x1, top, b2, { pattern: pat, pcol: cl.pcol }); cloth(Rp, c, x0, x1, top, b2, { pattern: pat, pcol: cl.pcol });
    if (!['cardigan', 'flannelOpen'].includes(cl.kind)) for (const sd of [-1, 1]) { const lap = () => { g.beginPath(); g.moveTo(sd * o, top); g.lineTo(sd * w * 0.32, top + 4); g.lineTo(sd * w * 0.2, top + H * 0.28); g.lineTo(sd * w * 0.27, top + H * 0.34); g.lineTo(sd * o * 0.6, top + H * gapT); g.closePath(); }; cloth(lap, shade(c, -0.08), x0, x1, top, top + H * 0.5, { edge: 0.6, rim: 0.3 }); }
    if (cl.kind === 'coat') { rr(-w / 2 - flare, bot - 28, w + flare * 2, 20, 4, shade(c, -0.18)); rr(-14, bot - 32, 28, 28, 5, shade(c, -0.38)); rr(-8, bot - 26, 16, 16, 3, shade(c, -0.1)); for (const sd of [-1, 1]) for (const yy of [0.34, 0.58]) ell(sd * w * 0.18, top + H * yy, 5, 5, shade(c, -0.4)); }
    if (cl.kind === 'cardigan') { for (let i = 0; i < 4; i++) ell(-o * 0.6 - 9, top + H * (0.45 + i * 0.13), 4.2, 4.2, shade(c, 0.45)); rr(-w * 0.38, top + H * 0.6, w * 0.2, w * 0.15, 5, rgba(shade(c, -0.3), 0.45)); }
    if (cl.kind === 'labcoat') { rr(w * 0.12, top + H * 0.28, 30, 34, 4, rgba(shade(c, -0.2), 0.4)); line([[w * 0.12 + 10, top + H * 0.22], [w * 0.12 + 10, top + H * 0.34]], 4, '#3a6fd8'); }
    if (cl.kind === 'blazer') ell(-w * 0.26, top + H * 0.36, 10, 12, cl.crest || '#f2c14e');
    return b2;
  }
  if ((cl.kind === 'vest' || cl.kind === 'puffervest') && !om) cloth(P0, c2, x0, x1, top, b2, { edge: 0.4 }); // hoodie under the vest
  const main = cl.kind === 'vest' || cl.kind === 'puffervest' ? () => { const w = G.torsoW * wf * 0.9; g.beginPath(); g.moveTo(-w / 2 + 30, top - 2); g.lineTo(w / 2 - 30, top - 2); g.quadraticCurveTo(w / 2 - 2, top, w / 2 - 2, top + 34); g.lineTo(w / 2 + 2, bot - 10); g.quadraticCurveTo(w / 2 + 2, bot + 3, w / 2 - 10, bot + 3); g.lineTo(-w / 2 + 10, bot + 3); g.quadraticCurveTo(-w / 2 - 2, bot + 3, -w / 2 - 2, bot - 10); g.lineTo(-w / 2 + 2, top + 34); g.quadraticCurveTo(-w / 2 + 2, top, -w / 2 + 30, top - 2); g.closePath(); } : P0;
  cloth(main, c, x0, x1, top, b2, { pattern: cl.pattern || (cl.kind === 'fur' ? 'fur' : cl.kind === 'flannel' ? 'check' : null), pcol: cl.pcol });
  if (cl.kind === 'hoodie' || cl.kind === 'parka') {
    if (wf > 0.7) for (const sd of [-1, 1]) { line([[sd * 14, top + 8], [sd * 16, top + H * 0.4]], 3.8, cl.string || '#f6f4ee'); rr(sd * 16 - 4, top + H * 0.39, 8, 14, 3, cl.aglet || '#ffffff'); }
    const pk = () => { g.beginPath(); g.moveTo(-w * 0.3, bot - H * 0.4); g.lineTo(w * 0.3, bot - H * 0.4); g.quadraticCurveTo(w * 0.35, bot - H * 0.4, w * 0.38, bot - 24); g.lineTo(-w * 0.38, bot - 24); g.quadraticCurveTo(-w * 0.35, bot - H * 0.4, -w * 0.3, bot - H * 0.4); g.closePath(); };
    if (wf > 0.7) { innerShade(pk, rgba(shade(c, -0.7), 0.35), 8); line([[-w * 0.3, bot - H * 0.4], [w * 0.3, bot - H * 0.4]], 2.4, rgba(shade(c, 0.55), 0.35)); }
    rr(-w / 2 - 4, bot - 22, w + 8, 22, 9, shade(c, -0.1)); for (let i = -7; i <= 7; i++) line([[i * w / 15, bot - 19], [i * w / 15, bot - 5]], 1.2, rgba(shade(c, -0.45), 0.28));
    if (cl.print) cl.print(0, top + H * 0.42, w);
  }
  if (cl.kind === 'vest' || cl.kind === 'puffervest') { // puffer quilting (horizontal channels with soft highlights) + zip
    for (let i = 1; i < 6; i++) { const yy = top + i * H / 6; curve([-w / 2 + 4, yy], [-w * 0.25, yy + 6], [-7, yy], 3, rgba(shade(c, -0.55), 0.42)); curve([7, yy], [w * 0.25, yy + 6], [w / 2 - 4, yy], 3, rgba(shade(c, -0.55), 0.42)); curve([-w * 0.4, yy - H / 12], [-w * 0.26, yy - H / 12 + 4], [-w * 0.12, yy - H / 12], 3, rgba(shade(c, 0.6), 0.32)); curve([w * 0.12, yy - H / 12], [w * 0.26, yy - H / 12 + 4], [w * 0.4, yy - H / 12], 3, rgba(shade(c, 0.6), 0.2)); }
    rr(-5, top, 10, H + 3, 3, shade(c, -0.25)); line([[0, top + 6], [0, bot - 2]], 2, rgba('#ffffff', 0.45)); rr(-4, top + 6, 8, 16, 2, '#dfe3ea');
    for (const sd of [-1, 1]) curve([sd * w * 0.06, top], [sd * w * 0.18, top + 18], [sd * w * 0.3, top - 2], 5, shade(c, -0.15));
  }
  if (cl.kind === 'puffer') for (let i = 1; i < 6; i++) { const yy = top + i * H / 6; curve([-w / 2 + 4, yy], [0, yy + 8], [w / 2 - 4, yy], 3, rgba(shade(c, -0.55), 0.4)); curve([-w * 0.3, yy - H / 12], [0, yy - H / 12 + 5], [w * 0.3, yy - H / 12], 3, rgba(shade(c, 0.6), 0.25)); }
  if (cl.kind === 'puffer' || cl.kind === 'jacket' || cl.kind === 'bomber') { line([[0, top + 4], [0, bot - 4]], 3, rgba(shade(c, -0.6), 0.55)); rr(-w / 2 - 6, bot - 20, w + 12, 20, 8, cl.band || shade(c, -0.2)); if (cl.kind !== 'puffer') { for (let i = -6; i <= 6; i++) line([[i * w / 13, bot - 17], [i * w / 13, bot - 4]], 1.2, rgba(shade(cl.band || c, -0.45), 0.35)); poly([[-32, top - 2], [0, top + 16], [32, top - 2], [32, top + 12], [0, top + 28], [-32, top + 12]], cl.band || shade(c, -0.2)); } if (cl.patch) ell(-w * 0.24, top + H * 0.3, 12, 12, cl.patch); }
  if (cl.kind === 'shirt' || cl.kind === 'flannel' || cl.kind === 'polo') { poly([[-34, top - 2], [-4, top + 30], [-14, top + 4]], shade(c, 0.12)); poly([[34, top - 2], [4, top + 30], [14, top + 4]], shade(c, 0.12)); line([[0, top + 28], [0, bot - 6]], 2, rgba(shade(c, -0.5), 0.35)); for (let i = 0; i < (cl.kind === 'polo' ? 2 : 5); i++) ell(4, top + 36 + i * H / 6.5, 3.5, 3.5, shade(c, 0.5)); rr(w * 0.12, top + H * 0.22, w * 0.2, w * 0.17, 3, rgba(shade(c, -0.3), 0.35)); }
  if (cl.kind === 'police') {
    rr(-w / 2 - 6, bot - 26, w + 12, 22, 3, '#1b1d26'); rr(-14, bot - 28, 28, 26, 4, '#c9a63e'); rr(w * 0.2, bot - 48, 26, 44, 6, '#20232c'); rr(w * 0.2 + 6, bot - 62, 6, 16, 2, '#20232c');
    for (const sd of [-1, 1]) rr(sd * w * 0.24 - 20, top + H * 0.26, 40, 34, 5, rgba(shade(c, -0.3), 0.45));
    poly([[-w * 0.24, top + 20], [-w * 0.24 + 13, top + 13], [-w * 0.24 + 26, top + 20], [-w * 0.24 + 22, top + 42], [-w * 0.24 + 13, top + 46], [-w * 0.24 + 4, top + 42]], '#e8c55a'); ell(-w * 0.24 + 13, top + 28, 5, 5, '#fff3b8');
    line([[0, top + 4], [0, bot - 28]], 2.5, rgba(shade(c, 0.4), 0.45)); for (let i = 0; i < 4; i++) ell(0, top + 30 + i * (H - 64) / 4, 3.6, 3.6, '#cfd3de');
    poly([[-30, top], [0, top + 30], [30, top], [16, top - 6], [0, top + 12], [-16, top - 6]], shade(c, 0.1));
  }
  if (cl.kind === 'sweater') { rr(-w / 2 - 4, top + H * 0.36, w + 8, 24, 2, cl.band || '#ffd166'); for (let x = -w / 2; x < w / 2; x += 16) poly([[x, top + H * 0.36], [x + 8, top + H * 0.36 + 12], [x + 16, top + H * 0.36]], rgba(shade(cl.band || '#ffd166', -0.3), 0.6)); rr(-w / 2 - 6, bot - 18, w + 12, 18, 8, shade(c, -0.15)); poly([[-28, top], [0, top + 20], [28, top]], shade(c, -0.3)); }
  if (cl.kind === 'scrubs') { poly([[-w * 0.2, top - 1], [w * 0.2, top - 1], [0, top + H * 0.28]], shade(c, -0.42)); curve([-w * 0.21, top], [0, top + H * 0.3], [w * 0.21, top], 4, shade(c, 0.18)); rr(w * 0.12, top + H * 0.3, w * 0.22, w * 0.2, 4, rgba(shade(c, -0.28), 0.6)); line([[w * 0.16, top + H * 0.28], [w * 0.16, top + H * 0.38]], 3, cl.pen || '#3a6fd8'); if (cl.tag) { rr(-w * 0.34, top + H * 0.3, w * 0.2, w * 0.1, 3, '#f6f6f2'); } }
  if (cl.kind === 'gown') { poly([[-w * 0.16, top], [w * 0.16, top], [0, top + H * 0.16]], shade(c, -0.3)); for (const sd of [-1, 1]) curve([sd * w * 0.12, top + 6], [sd * w * 0.2, top + 22], [sd * w * 0.14, top + 34], 3, shade(c, -0.35)); }
  if (cl.kind === 'tee') { ell(0, top + 2, 28, 11, shade(c, -0.35)); if (cl.print) cl.print(0, top + H * 0.45, w); }
  if (cl.kind === 'raincoat' || cl.kind === 'parka') { for (let i = 0; i < 3; i++) rr(-16, top + H * (0.28 + i * 0.22), 32, 8, 3, shade(c, 0.4)); line([[0, top + 10], [0, b2 - 6]], 2.4, rgba(shade(c, -0.4), 0.6)); g.save(); g.globalAlpha = 0.25; ell(LIGHT.x * w * 0.24, top + H * 0.45, 9, H * 0.32, '#ffffff'); g.restore(); }
  if (cl.kind === 'tunic' || cl.kind === 'toga') { poly([[-20, top], [20, top], [0, top + H * 0.22]], shade(c, -0.35)); for (let i = -2; i <= 2; i++) curve([i * w * 0.16, top + H * 0.75], [i * w * 0.17 + 4, top + H * 1.0], [i * w * 0.18, b2 - 6], 2, rgba(shade(c, -0.45), 0.28)); rr(-w / 2 - 4, top + H * 0.58, w + 8, 13, 6, cl.belt || '#6a4a2a'); ell(w * 0.2, top + H * 0.58 + 6, 8, 8, cl.belt || '#6a4a2a'); }
  if (cl.kind === 'toga') { const dc = cl.col2 || '#f6f1e4'; cloth(() => P.blob([[-w * 0.52, top + 4], [-w * 0.18, top - 6], [w * 0.12, top + H * 0.3], [w * 0.55, top + H * 0.72], [w * 0.56, b2 - 8], [w * 0.22, b2 - 4], [-w * 0.06, top + H * 0.55], [-w * 0.5, top + H * 0.3]]), dc, -w / 2, w / 2, top, b2, { edge: 0.35 }); for (let i = 0; i < 3; i++) curve([-w * 0.3 + i * 22, top + 10 + i * 8], [w * 0.05 + i * 16, top + H * 0.4], [w * 0.4 + i * 6, top + H * 0.85], 2.2, rgba(shade(dc, -0.4), 0.35)); if (cl.stripe) curve([-w * 0.5, top + H * 0.28], [-w * 0.02, top + H * 0.5], [w * 0.22, b2 - 6], 9, cl.stripe); }
  if (cl.kind === 'kurta') { poly([[-12, top], [12, top], [8, top + H * 0.4], [-8, top + H * 0.4]], shade(c, -0.12)); for (let i = 0; i < 4; i++) ell(0, top + 20 + i * H * 0.09, 3.2, 3.2, shade(c, 0.5)); rr(-w / 2 - flare, b2 - 18, w + flare * 2, 6, 3, rgba(shade(c, -0.4), 0.35)); }
  if (cl.kind === 'dress') { ell(0, top + 2, 26, 10, shade(c, -0.3)); if (cl.band) rr(-w / 2, bot - 32, w, 13, 4, cl.band); }
  if (cl.kind === 'overall') { const oc = cl.col2 || '#4a6bb0'; cloth(() => P.rr(-w * 0.34, top + H * 0.34, w * 0.68, H * 0.7, 12), oc, x0, x1, top, bot); for (const sd of [-1, 1]) { line([[sd * w * 0.28, top + 2], [sd * w * 0.28, top + H * 0.38]], 14, oc); ell(sd * w * 0.28, top + H * 0.38, 6, 6, '#e0c060'); } rr(-w * 0.15, top + H * 0.46, w * 0.3, H * 0.2, 5, rgba(shade(oc, -0.3), 0.5)); }
  if (cl.kind === 'hide') { rr(-w / 2 - 8, bot - 26, w + 16, 16, 5, '#5a3a24'); for (let i = 0; i < 5; i++) { line([[-10, top + 14 + i * 16], [10, top + 22 + i * 16]], 2.4, '#e8d6b0'); line([[10, top + 14 + i * 16], [-10, top + 22 + i * 16]], 2.4, '#e8d6b0'); } }
  if (cl.kind === 'fur') { rr(-w / 2 - 8, bot - 22, w + 16, 14, 5, cl.belt || '#5a3a24'); line([[-w * 0.36, top], [w * 0.36, bot - 40]], 12, rgba(shade(c, -0.4), 0.5)); }
  if (cl.kind === 'apron') { cloth(() => P.rr(-w * 0.36, top + H * 0.2, w * 0.72, H * 0.95, 10), cl.col2 || '#f4f1ea', x0, x1, top, bot, { edge: 0.25 }); }
  return b2;
}

// ---------------- hair (sprites) + procedural back pieces ----------------
function hairSprite(h, R, back) {
  if (!h) return; const f = h.filter || '';
  if (back) { const col = h.col || '#5a2e1c';
    if (h.bun) { ell(R * 0.05, -R * 1.42, R * 0.38, R * 0.34, col); ell(-R * 0.05, -R * 1.52, R * 0.16, R * 0.08, rgba('#ffffff', 0.14)); rr(-R * 0.24, -R * 1.16, R * 0.5, R * 0.13, 6, h.band || '#f2b63a'); }
    if (h.pony) { const sw = Math.sin(NOW * 2.3) * 0.08; g.save(); g.translate(R * 0.75, -R * 0.55); g.rotate(sw); blob([[-R * 0.1, -R * 0.15], [R * 0.45, -R * 0.1], [R * 0.48, R * 0.5], [R * 0.25, R * 0.95], [R * 0.05, R * 0.4]], col); g.restore(); rr(R * 0.62, -R * 0.68, R * 0.2, R * 0.2, 5, h.band || '#7ee0c8'); }
    if (h.long) blob([[-R * 1.0, -R * 0.3], [-R * 1.08, R * 0.9], [-R * 0.5, R * 1.25], [R * 0.5, R * 1.25], [R * 1.08, R * 0.9], [R * 1.0, -R * 0.3], [0, -R * 1.1]], col);
    if (h.puffs) for (const sd of [-1, 1]) { ell(sd * R * 1.0, -R * 0.95, R * 0.4, R * 0.38, col); rr(sd * R * 0.78 - R * 0.1, -R * 0.78, R * 0.2, R * 0.12, 4, h.band || '#ff7aa8'); }
    if (h.wild) for (let i = 0; i < 9; i++) { const a = Math.PI * (0.95 + i * 0.13); ell(Math.cos(a) * R * 1.02, Math.sin(a) * R * 1.0, R * 0.3, R * 0.26, col); }
    return; }
  if (h.id) spr('hair' + h.id, (h.dx || 0) * R, -R * (h.y ?? 0.62), R * (h.w ?? 2.32), { filter: f, flip: h.flip });
}

// ---------------- walk: planted feet, knee bend, heel-toe roll, hip bob, opposite arm swing ----------------
function walkPose(G, phase, face, run = 0) {
  const L = G.legL, step = L * (run ? 1.08 : 0.75), liftH = G.R * (run ? 0.75 : 0.32), st = run ? 0.4 : 0.6, out = [];
  let hipH = 1e9;
  for (const k of [0, 1]) { const ph = ((phase + k * 0.5) % 1 + 1) % 1; let fx, lift = 0, tilt = 0, stance = ph < st;
    if (stance) { const s = ph / st; fx = step * (0.5 - s); tilt = s > 0.7 ? -0.55 * smooth((s - 0.7) / 0.3) : 0; }
    else { const s = (ph - st) / (1 - st); fx = -step / 2 + step * smooth(s); lift = Math.sin(Math.PI * Math.min(1, s * (run ? 1.15 : 1))) * liftH; tilt = lerp(-0.55, 0.28, smooth(s * 1.3)) * (1 - smooth((s - 0.85) / 0.15)); }
    if (stance) hipH = Math.min(hipH, Math.sqrt(Math.max(0, L * L - fx * fx)));
    out.push({ k, fx: fx * face, lift, tilt: tilt * face, stance }); }
  return { legs: out, hipH: Math.min(hipH, L * (run ? 0.93 : 0.985)) };
}

/**
 * chr(spec, o) — draws a character at the origin (feet on y = 0). Place it with actor() so it sorts in depth.
 * o: s, view (0 front, ±0.5 three-quarter, ±1 profile; sign = facing), expr, eyes, mouth, lip, lipW,
 *    armL/armR: pose name | [x,y] (arm units) | keyframes [[t,'pose'],...] (spring blended), reachL/reachR: [x,y] target (stretches),
 *    walk (cycles from walkTo), sit (seat height), bend, item(x,y,ang,sd) / itemL, jump, tilt, headTilt, sweat, zzz, alpha, blinkOff, eyesFlip, ghost (0..1)
 */
export function chr(sp, o = {}) {
  const t = NOW, G = geo(sp), R = G.R, v = o.view ?? (o.dir || 0), av = Math.abs(v), face = Math.sign(v) || 1, seed = (sp.seed || 1) * 1.37;
  const prof = av > 0.6, wf = 1 - 0.32 * av, walking = o.walk != null;
  g.save(); if (o.alpha != null) g.globalAlpha = o.alpha;
  const jump = o.jump || 0;
  cshadow(0, 0, R * 1.1 * (1 - jump / 600), 0.34 * (1 - jump / 400));
  g.translate(0, -jump); if (o.tilt) g.rotate(o.tilt);
  const shoeH = G.shoe * 0.38, legCol = THIN.includes(sp.legs.kind) ? SKIN : sp.legs.col;
  // weight shift while standing: hip drifts over one foot, slight counter tilt
  const idle = walking || o.sit ? 0 : Math.sin(t * 0.7 + seed) * 0.5 + 0.5, shift = (idle - 0.5) * R * 0.08;
  let hipY, legs = [];
  if (o.sit) hipY = -o.sit;
  else if (walking) { const wp = walkPose(G, o.walk, face, o.run ? 1 : 0); hipY = -(wp.hipH + shoeH); legs = wp.legs.map((l) => ({ ...l, x: l.k ? -face * R * 0.04 : face * R * 0.04 })); }
  else { hipY = -(G.legL + shoeH) + Math.abs(shift) * 0.15; for (const k of [0, 1]) legs.push({ k, fx: (k ? 1 : -1) * R * (0.3 - av * 0.12) * (prof ? 0.55 : 1) + shift * 0.3, x: (k ? 1 : -1) * R * 0.3 * (1 - av * 0.5), lift: 0, tilt: 0, stance: true }); }
  // Lower the pelvis while keeping both soles on the ground.
  const crouch=walking || o.sit ? 0 : clamp(o.crouch || 0);
  hipY += crouch*G.legL*.44;
  const breath = Math.sin(t * 2.1 + seed) * 0.012;
  const bend = (o.bend || 0) + (walking ? 0.05 * face : 0), torsoTop = hipY - G.torsoH * (1 + breath * 0.4);
  const legsKind = sp.legs.kind;
  const drawLeg = (L, far) => {
    const tl = L.tilt || 0, ah = shoeH * 1.05, hx = (prof ? 0 : L.x * 0.85) + shift * 0.6, hy = hipY - G.legT * 0.35, fx = L.fx + Math.sin(tl) * ah, fy = -L.lift - Math.cos(tl) * ah;
    const col = far ? shade(legCol, -0.28) : legCol, len = walking ? G.legL + G.legT * 0.35 + shoeH * 0.05 : Math.hypot(fx - hx, fy - hy);
    const pref = prof || crouch ? [face, -0.2] : [L.x < 0 ? -1 : 1, 0];
    if (THIN.includes(legsKind)) hose([hx, hy], [fx, fy], len+crouch*G.legL*.5, G.legT * 0.62, col, { taper: 0.9, puff: 0, prefer: pref });
    else { hose([hx, hy], [fx, fy], len+crouch*G.legL*.5, G.legT, col, { seam: sp.legs.seam !== false, taper: legsKind === 'shalwar' ? 0.7 : 0.94, puff: legsKind === 'cargo' || legsKind === 'shalwar' ? 0.1 : 0, prefer: pref, knee: 1 });
      const ang = Math.atan2(fy - hy, fx - hx); g.save(); g.translate(fx - Math.cos(ang) * 4, fy - Math.sin(ang) * 4); g.rotate(ang - Math.PI / 2); rr(-G.legT * 0.56, -16, G.legT * 1.12, 15, 6, sp.legs.cuff || shade(col, 0.15)); if (legsKind === 'joggers') rr(-G.legT * 0.5, -8, G.legT, 10, 4, shade(col, -0.2)); g.restore();
      if (legsKind === 'cargo') { g.save(); g.translate(lerp(hx, fx, 0.5), lerp(hy, fy, 0.5)); rr(-G.legT * 0.42, -14, G.legT * 0.7, 26, 4, rgba(shade(col, -0.25), 0.7)); g.restore(); } }
    shoe(sp.shoes || {}, L.fx, -L.lift, L.k ? 1 : -1, v, tl, G, far);
  };
  if (sp.top.kind === 'swaddle') { /* legs are inside the blanket */ }
  else if (o.sit) { // seated: thigh -> knee -> shin as ONE crisp tube per leg; the thigh comes toward the lens in front view and lies flat in profile
    const sk = clamp((av - 0.2) / 0.55), th = G.legL * 0.86 * sk * (o.sitK ?? 1), thin = THIN.includes(legsKind), W = thin ? G.legT * 0.62 : G.legT;
    for (const k of face > 0 ? [-1, 1] : [1, -1]) { const far = sk > 0.3 && k === (face > 0 ? -1 : 1), x0 = k * R * 0.3 * (1 - sk * 0.8) + shift * 0.3;
      const hip = [x0, hipY - G.legT * 0.3], knee = [x0 * (1 + 0.14 * (1 - sk)) + face * th + (far ? -face * R * 0.08 : 0), hipY + G.legT * (0.42 * (1 - sk) + 0.08)], ank = [knee[0] + face * sk * R * 0.1, -shoeH * 1.02];
      const col = far ? shade(legCol, -0.28) : legCol; tube([hip, knee, ank], W, col, { knee: !thin });
      if (!thin) { g.save(); g.translate(ank[0], ank[1] + 2); rr(-W * 0.56, -14, W * 1.12, 14, 6, sp.legs.cuff || shade(col, 0.15)); g.restore(); }
      shoe(sp.shoes || {}, ank[0], 0, k, sk > 0.5 ? v : 0, 0, G, far); } }
  else { const order = prof ? legs.slice().sort((a, b) => (a.fx - b.fx) * -face * 0 + (a.k - b.k)) : legs; order.forEach((L, i) => drawLeg(L, prof && i === 0)); }
  if (legsKind === 'diaper' && sp.top.kind !== 'swaddle') cloth(() => P.rr(-G.torsoW * wf * 0.5, hipY - 16, G.torsoW * wf, G.legT * 1.5, 16), sp.legs.col && sp.legs.col !== SKIN ? sp.legs.col : '#f7f5f0', -90, 90, hipY - 16, hipY + 40, { edge: 0.3 });
  if (legsKind === 'shorts') cloth(() => P.rr(-G.torsoW * wf * 0.46, hipY - 12, G.torsoW * wf * 0.92, G.legT * 1.5, 12), sp.legs.col, -90, 90, hipY, hipY + 40);
  if (legsKind === 'skirt') cloth(() => { g.beginPath(); g.moveTo(-G.torsoW * wf * 0.47, hipY - 14); g.lineTo(G.torsoW * wf * 0.47, hipY - 14); g.lineTo(G.torsoW * wf * 0.62, hipY + G.legL * 0.45); g.quadraticCurveTo(0, hipY + G.legL * 0.52, -G.torsoW * wf * 0.62, hipY + G.legL * 0.45); g.closePath(); }, sp.legs.col, -100, 100, hipY, hipY + 70);
  if (legsKind === 'furskirt') cloth(jag(G.torsoW * wf * 0.96, hipY - 14, hipY + G.legL * 0.42, 9, 14), sp.legs.col, -100, 100, hipY, hipY + 60, { pattern: 'fur' });
  // ---- upper body (rotates about the hip for bends / leans) ----
  g.save(); g.translate(shift, hipY); g.rotate(bend + shift * -0.0012); if (walking) g.scale(1, 1 - 0.022 * Math.pow(Math.abs(Math.cos(o.walk * TAU * 2)), 3)); else if (o.land) g.scale(1 + 0.04 * o.land, 1 - 0.06 * o.land); g.translate(0, -hipY);
  const shY = torsoTop + G.slT * 0.95, shX = G.torsoW * wf / 2 - G.slT * 0.8, AL0 = G.armL;
  const armInfo = (sd) => {
    const target=sd<0?o.gripL:o.gripR;
    const spec = sd < 0 ? o.armL : o.armR, reach = sd < 0 ? o.reachL : o.reachR;
    const sx = prof ? (sd === face ? 0.08 : -0.08) * R * face : sd * shX, sy = shY; let hx, hy, key = 'down';
    if (reach) { hx = reach[0]; hy = reach[1]; key = 'reach'; }
    else { const a = armTarget(spec, t, AL0); key = a.key; let qx = a.x, qy = a.y;
      if (key === 'wave') qx += Math.sin(t * 10) * 0.2 * R;
      if (walking && !target && o.run && (key === 'down' || key === 'relax')) { const ph = (o.walk + (sd === face ? 0.5 : 0) - 0.06) * TAU, sw = Math.sin(ph); const dx = sw * 0.7 * R, dy = AL0 * (0.5 - 0.12 * Math.abs(sw)); if (prof) return { sd, s: [sx, sy], h: [sx + dx * face, sy + dy], key, front: false }; return { sd, s: [sx, sy], h: [sx + sd * 0.32 * R, sy + dy + sw * sd * 0.18 * R], key, front: false }; }
      if (walking && !target && (key === 'down' || key === 'relax')) { const ph = (o.walk + (sd === face ? 0.5 : 0) - 0.06) * TAU; const sw = Math.sin(ph); if (prof) { const dx = sw * 0.62 * R; hx = sx + dx * face; hy = sy + Math.sqrt(Math.max(0, (0.97 * AL0) ** 2 - dx * dx)); return { sd, s: [sx, sy], h: [hx, hy], key, front: false }; } qx += sw * 0.1 * R; }
      if (prof) { hx = sx + face * Math.abs(qx) * (FRONT_POSES.has(key) ? 0.75 : 1); } else hx = sx + sd * qx;
      hy = sy + qy + Math.sin(t * 1.6 + sd + seed) * 1.4; }
    if(target && o.stageMatrix){
      const pt=stagePoint(o.stageMatrix,target), weight=clamp(target[2]??1);
      hx=lerp(hx,pt.x,weight); hy=lerp(hy,pt.y,weight);
      if(weight>.5 && key!=='face') key='hold';
    }
    return { sd, s: [sx, sy], h: [hx, hy], key, front: !!target || FRONT_POSES.has(key) || (!prof && Math.sign(hx) !== sd && Math.abs(hx) < G.torsoW * wf / 2) };
  };
  const AL = armInfo(-1), AR = armInfo(1);
  if (SFXH) { for (const spec of [o.armL, o.armR]) if (Array.isArray(spec) && Array.isArray(spec[0])) for (let i = 1; i < spec.length; i++) sfx(spec[i][1] === 'clap' ? 'clap1' : 'rustle', spec[i][0] + (spec[i][1] === 'clap' ? 0.14 : 0), spec[i][1] === 'clap' ? 0.6 : 0.3); if (o.zzz) sfx('snore', NOW, 0.35); if (o.expr === 'sleepy' && o.yawn) sfx('yawn', o.yawn, 0.4); }
  const sleeveCol = sp.top.sleeve || (['vest', 'puffervest'].includes(sp.top.kind) ? (sp.top.col2 || '#c3c7d0') : sp.top.kind === 'fur' ? SKIN : sp.top.col);
  const armOpts = (A) => ({ folds: sp.top.kind !== 'fur', puff: sp.top.puffy || ['puffer', 'vest', 'puffervest', 'parka'].includes(sp.top.kind) ? 0.1 : 0.05, taper: 0.86, prefer: prof ? [-face, 0.35] : [A.sd, 0.3] });
  const swad = sp.top.kind === 'swaddle', bare = ['fur', 'tunic', 'toga', 'bare'].includes(sp.top.kind) || sp.top.kind === 'tee' && sp.top.short;
  const drawArm = (A, far, part) => { const col = bare ? SKIN : (far ? shade(sleeveCol, -0.22) : sleeveCol); const op = armOpts(A); if (part) op.from = 0.4;
    const T = bare ? G.slT * 0.72 : G.slT; const H = hose(A.s, A.h, AL0, T, col, op);
    if (!bare && !part) { g.save(); g.translate(A.h[0] - H.tx * G.hand * 0.8, A.h[1] - H.ty * G.hand * 0.8); g.rotate(H.ang - Math.PI / 2); rr(-H.T * 0.55, -10, H.T * 1.1, 16, 7, sp.top.cuff || shade(col, -0.1)); rr(-H.T * 0.55, -10, H.T * 1.1, 4, 2, rgba(shade(col, 0.5), 0.25)); g.restore(); }
    else if (!bare) { g.save(); g.translate(A.h[0] - H.tx * G.hand * 0.8, A.h[1] - H.ty * G.hand * 0.8); g.rotate(H.ang - Math.PI / 2); rr(-H.T * 0.55, -10, H.T * 1.1, 16, 7, sp.top.cuff || shade(col, -0.1)); g.restore(); }
    const it = A.sd > 0 ? o.item : o.itemL; if (it && !far) it(A.h[0], A.h[1], H.ang, A.sd); hand(A.h[0], A.h[1], G.hand, HANDSHAPE[A.key] || 'ball', H.ang, A.sd); if (it && far) it(A.h[0], A.h[1], H.ang, A.sd); };
  // back items
  if (sp.acc?.includes('backpack')) { const bc = sp.bag || '#e86a5a'; cloth(() => P.rr(-G.torsoW * wf * 0.46 - face * av * 34, torsoTop + 16, G.torsoW * wf * 0.92, G.torsoH * 0.72, 26), bc, -100, 100, torsoTop, torsoTop + G.torsoH); }
  if (sp.acc?.includes('quiver')) { g.save(); g.translate(-face * R * 0.4, torsoTop + G.torsoH * 0.3); g.rotate(-0.35 * face); for (let i = 0; i < 4; i++) { line([[(i - 1.5) * 9, -G.torsoH * 0.55], [(i - 1.5) * 9, 0]], 3, '#9a7048'); poly([[(i - 1.5) * 9 - 6, -G.torsoH * 0.55], [(i - 1.5) * 9 + 6, -G.torsoH * 0.55], [(i - 1.5) * 9, -G.torsoH * 0.55 - 16]], '#e8e0d0'); } cloth(() => P.rr(-26, -G.torsoH * 0.36, 52, G.torsoH * 0.75, 14), '#7a4a2a', -30, 30, -G.torsoH * 0.4, G.torsoH * 0.4); g.restore(); }
  // arms that hang at the sides go BEHIND the torso: the shoulder sits inside the clothing (sheet / reference)
  const farSide = prof ? (face > 0 ? AL : AR) : null;
  if (farSide && !swad) drawArm(farSide, true);
  if (!prof && !swad) for (const A of [AL, AR]) drawArm(A, false);
  // hood / collar ring behind the head
  if (['hoodie', 'vest', 'puffervest', 'raincoat', 'parka'].includes(sp.top.kind)) { const hc = ['vest', 'puffervest'].includes(sp.top.kind) ? (sp.top.col2 || '#c3c7d0') : sp.top.col, hp = () => P.blob([[-R * 0.9 * wf, torsoTop + 30], [-R * 0.86 * wf, torsoTop - 16], [-R * 0.42, torsoTop - 40], [R * 0.42, torsoTop - 40], [R * 0.86 * wf, torsoTop - 16], [R * 0.9 * wf, torsoTop + 30], [0, torsoTop + 14]]); cloth(hp, shade(hc, -0.04), -R, R, torsoTop - 34, torsoTop + 26, { edge: 0.55 }); ell(0, torsoTop - 8, R * 0.34 * wf, 13, shade(hc, -0.5)); }
  if (sp.top.kind === 'fur' || sp.top.kind === 'hide') { /* bare shoulders: nothing */ }
  torso(sp, G, torsoTop, hipY + G.legT * (o.sit ? 0.12 : 0.5), wf, 0, crouch);
  // head shadow on the collar (the big head blocks the light)
  g.save(); g.globalAlpha = 0.22; ell(LIGHT.x * -R * 0.1, torsoTop + 10, R * 0.72 * wf, R * 0.2, '#140c1c'); g.restore();
  if (sp.acc?.includes('lanyard')) { curve([-24, torsoTop + 4], [0, torsoTop + 66], [24, torsoTop + 4], 3, sp.lan || '#3a7bd5'); rr(-16, torsoTop + 58, 32, 40, 4, '#f4f4f0'); rr(-12, torsoTop + 64, 24, 11, 2, sp.lan || '#3a7bd5'); }
  if (sp.acc?.includes('necklace')) { curve([-R * 0.4, torsoTop + 4], [0, torsoTop + 40], [R * 0.4, torsoTop + 4], 2.5, '#6a4a2a'); for (let i = -2; i <= 2; i++) poly([[i * 12 - 4, torsoTop + 30 - Math.abs(i) * 6], [i * 12 + 4, torsoTop + 30 - Math.abs(i) * 6], [i * 12, torsoTop + 46 - Math.abs(i) * 6]], '#f4ecd8'); }
  if (sp.acc?.includes('scarf')) { const sc = sp.scarf || '#d65a5a'; cloth(() => P.rr(-R * 0.62 * wf, torsoTop - 16, R * 1.24 * wf, 34, 16), sc, -R, R, torsoTop - 16, torsoTop + 18); cloth(() => P.rr(R * 0.12, torsoTop + 6, 26, G.torsoH * 0.45, 10), shade(sc, -0.05), 0, 40, torsoTop, torsoTop + G.torsoH * 0.5); }
  if (sp.acc?.includes('satchel')) { line([[-G.torsoW * wf * 0.42, torsoTop + 6], [G.torsoW * wf * 0.4, hipY - 30]], 8, '#6a4a32'); cloth(() => P.rr(G.torsoW * wf * 0.22, hipY - 60, 60, 52, 8), '#8a5a3a', 0, 80, hipY - 60, hipY); }
  // arms live BEHIND the chest (front view). A hand that comes in front of the body (hold, cross, type, face...) is redrawn over it,
  // clipped away around the shoulder pivot, so the joint itself always stays tucked behind the clothes and never moves.
  const vestish = (['vest', 'puffervest'].includes(sp.top.kind) && !bare) || ['fur', 'hide', 'tunic', 'toga'].includes(sp.top.kind) || (bare && sp.top.kind === 'tee');
  const armhole = (A) => { if (!vestish) return; g.save(); g.beginPath(); g.arc(A.s[0], A.s[1], G.slT * 0.9, 0, TAU); g.clip(); torso(sp, G, torsoTop, hipY + G.legT * (o.sit ? 0.12 : 0.5), wf, 1, crouch); g.restore(); };
  const overBody = (A) => { g.save(); g.beginPath(); g.rect(-4000, -4000, 8000, 8000); g.arc(A.s[0], A.s[1], G.slT * 1.15, 0, TAU); g.clip('evenodd'); drawArm(A, false); g.restore(); };
  const inFront = (A) => A.front || (Math.abs(A.h[0]) < G.torsoW * wf * 0.42 && A.h[1] > torsoTop && A.h[1] < hipY + G.legT);
  const late = [];
  if (swad) { /* arms tucked in */ }
  else if (prof) { const A = face > 0 ? AR : AL; if (['face', 'phone'].includes(A.key)) late.push(A); else { drawArm(A, false); armhole(A); } }
  else for (const A of [AL, AR]) { if (['face', 'phone'].includes(A.key) || (A.h[1] < torsoTop - R * 0.2 && Math.abs(A.h[0]) < R * 0.95)) late.push(A); else if (inFront(A)) overBody(A); }
  // ---- neck + head ----
  const bob = walking ? Math.sin(o.walk * TAU * 2 - 0.9) * 2.6 : 0;
  const hy = torsoTop - R * 0.86 + bob, hx = face * av * R * 0.08;
  rr(-8, torsoTop - 18, 16, 24, 7, SKIN);
  g.save(); g.translate(hx, hy); g.rotate((o.headTilt || 0) + Math.sin(t * 1.05 + seed) * 0.016 + shift * 0.0015);
  hairSprite(sp.hair, R, true);
  ell(0, 0, R, R, SKIN);
  { const gr = g.createRadialGradient(-R * 0.38, -R * 0.42, 0, -R * 0.38, -R * 0.42, R * 0.78); gr.addColorStop(0, 'rgba(255,255,255,.10)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; P.ell(0, 0, R, R); g.fill();
    rimLight(() => P.ell(0, 0, R, R), rgba(LIGHT.warm, 0.22), LIGHT.x, 2); }
  if (sp.acc?.includes('beanie')) { cloth(() => P.blob([[-R * 1.02, -R * 0.2], [-R * 0.9, -R * 0.85], [0, -R * 1.14], [R * 0.9, -R * 0.85], [R * 1.02, -R * 0.2]]), sp.hat || '#e2574c', -R, R, -R * 1.2, -R * 0.2); rr(-R * 1.04, -R * 0.42, R * 2.08, R * 0.32, 10, shade(sp.hat || '#e2574c', -0.2)); }
  else hairSprite(sp.hair, R, false);
  if (sp.acc?.includes('cap')) { cloth(() => P.blob([[-R * 0.98, -R * 0.38], [-R * 0.82, -R * 0.98], [0, -R * 1.15], [R * 0.82, -R * 0.98], [R * 0.98, -R * 0.38]]), sp.hat || '#2a3a6a', -R, R, -R * 1.2, -R * 0.3); rr(-R * 1.0 + face * av * R * 0.3, -R * 0.45, R * 2.0, R * 0.17, 8, shade(sp.hat || '#2a3a6a', -0.25)); if (sp.badgeCap) poly([[-10, -R * 0.85], [10, -R * 0.85], [12, -R * 0.62], [0, -R * 0.54], [-12, -R * 0.62]], '#e8c55a'); }
  if (sp.curl) { g.save(); g.lineCap = 'round'; g.beginPath(); g.moveTo(-R * 0.05, -R * 0.96); g.bezierCurveTo(-R * 0.3, -R * 1.28, R * 0.28, -R * 1.34, R * 0.12, -R * 1.08); g.bezierCurveTo(R * 0.02, -R * 0.98, -R * 0.1, -R * 1.1, R * 0.02, -R * 1.16); g.lineWidth = 7; g.strokeStyle = sp.curl; g.stroke(); g.restore(); }
  if (sp.acc?.includes('surgcap')) { const hc = sp.hat || '#4fa58a'; cloth(() => P.blob([[-R * 1.0, -R * 0.36], [-R * 0.94, -R * 0.86], [-R * 0.4, -R * 1.12], [R * 0.4, -R * 1.12], [R * 0.94, -R * 0.86], [R * 1.0, -R * 0.36], [0, -R * 0.5]]), hc, -R, R, -R * 1.15, -R * 0.36, { edge: 0.35 }); rr(-R * 1.0, -R * 0.5, R * 2.0, R * 0.16, 8, shade(hc, -0.12)); }
  if (sp.acc?.includes('headband')) { rr(-R * 1.0, -R * 0.62, R * 2.0, R * 0.16, 6, sp.band || '#c9443a'); poly([[R * 0.8, -R * 0.6], [R * 1.2, -R * 0.4], [R * 1.1, -R * 0.75]], sp.band || '#c9443a'); }
  if (sp.acc?.includes('m1')) { const hc = sp.hat || '#556146'; cloth(() => P.blob([[-R * 1.1, -R * 0.36], [-R * 1.02, -R * 0.92], [-R * 0.45, -R * 1.24], [R * 0.45, -R * 1.24], [R * 1.02, -R * 0.92], [R * 1.1, -R * 0.36], [0, -R * 0.5]]), hc, -R * 1.1, R * 1.1, -R * 1.26, -R * 0.34, { edge: 0.35 }); rr(-R * 1.12, -R * 0.46, R * 2.24, R * 0.14, 7, shade(hc, -0.22)); rr(-R * 1.0, -R * 0.62, R * 2.0, R * 0.08, 4, shade(hc, -0.14)); }
  if (sp.acc?.includes('brodie')) { const hc = sp.hat || '#6f6a4c'; cloth(() => P.blob([[-R * 0.92, -R * 0.46], [-R * 0.78, -R * 0.98], [0, -R * 1.16], [R * 0.78, -R * 0.98], [R * 0.92, -R * 0.46]]), hc, -R, R, -R * 1.18, -R * 0.42, { edge: 0.3 }); ell(0, -R * 0.45, R * 1.38, R * 0.16, shade(hc, -0.18)); rr(-R * 1.36, -R * 0.52, R * 2.72, R * 0.12, 6, shade(hc, -0.25)); }
  if (sp.acc?.includes('stahlhelm')) { const hc = sp.hat || '#5b665f'; cloth(() => P.blob([[-R * 1.14, -R * 0.22], [-R * 1.02, -R * 0.88], [-R * 0.42, -R * 1.22], [R * 0.42, -R * 1.22], [R * 1.02, -R * 0.88], [R * 1.14, -R * 0.22], [R * 0.9, -R * 0.44], [-R * 0.9, -R * 0.44]]), hc, -R * 1.14, R * 1.14, -R * 1.24, -R * 0.2, { edge: 0.35 }); rr(-R * 1.14, -R * 0.44, R * 2.28, R * 0.12, 5, shade(hc, -0.24)); }
  if (sp.acc?.includes('officerCap')) { const hc = sp.hat || '#5a5f46'; cloth(() => P.blob([[-R * 1.06, -R * 0.62], [-R * 1.16, -R * 1.08], [0, -R * 1.24], [R * 1.16, -R * 1.08], [R * 1.06, -R * 0.62]]), hc, -R * 1.16, R * 1.16, -R * 1.24, -R * 0.56, { edge: 0.3 }); rr(-R * 0.98, -R * 0.64, R * 1.96, R * 0.18, 4, shade(hc, -0.25)); rr(-R * 0.92, -R * 0.56, R * 1.84, R * 0.06, 3, '#c9a648'); rr(-R * 0.98 + face * av * R * 0.28, -R * 0.48, R * 1.96, R * 0.14, 6, '#2a221c'); }
  if (sp.acc?.includes('nurseCap')) { poly([[-R * 0.72, -R * 0.64], [-R * 0.56, -R * 1.22], [R * 0.56, -R * 1.22], [R * 0.72, -R * 0.64]], '#f5f4f0'); rr(-R * 0.7, -R * 0.76, R * 1.4, R * 0.12, 3, '#3b5878'); }
  // ---- face sprites (the user's sheets) ----
  const ex = EXPR[o.expr || 'neutral'] || EXPR.neutral, eyeId = o.eyes || ex[0];
  const aim=o.lookAt && o.stageMatrix ? stagePoint(o.stageMatrix,o.lookAt) : null;
  const distance=aim ? Math.max(80,Math.hypot(aim.x,aim.y)) : 1;
  const gazeX=aim?aim.x/distance:0, gazeY=aim?aim.y/distance:0;
  const eyeW = R * 1.36 * (sp.eyeScale || 1), eyeY = -R * 0.16 + (sp.eyeY || 0) * R + gazeY*R*.095, fx = face * av * R * 0.5+gazeX*R*.054;
  const blinkT = ((t + hsh(seed) * 7) % 3.9), blink = o.blinkOff || eyeId === '20' || eyeId === '33' ? 0 : (blinkT < 0.14 ? 1 - Math.abs(blinkT - 0.07) / 0.07 : 0);
  if (prof) { spr('eyes' + eyeId, fx + face * R * 0.1, eyeY, eyeW, { flip: o.eyesFlip, half: face > 0 ? 'R' : 'L', sx: 0.78, sy: 1 - blink * 0.9 }); if (sp.brow !== false) spr('brow' + eyeId, fx + face * R * 0.1, eyeY, eyeW, { half: face > 0 ? 'R' : 'L', sx: 0.78, filter: sp.browFilter || '' }); }
  else { spr('eyes' + eyeId, fx, eyeY, eyeW, { flip: o.eyesFlip, sx: 1 - av * 0.25, sy: 1 - blink * 0.9 }); if (sp.brow !== false) spr('brow' + eyeId, fx, eyeY - blink * 3, eyeW, { flip: o.eyesFlip, sx: 1 - av * 0.25, filter: sp.browFilter || '' }); }
  // Preserve the original lids and brows. Only round eyes get movable pupils.
  if(aim && ['00','30'].includes(eyeId)){
    const scaleX=prof ? .78 : 1-av*.25, scaleY=1-blink*.9;
    for(const eye of eyeBox('eyes'+eyeId)??[]){
      if(prof && Math.sign(eye.cx)!==face)continue;
      const x=fx+(prof?face*R*.1:0)+eye.cx*eyeW*scaleX;
      const y=eyeY+eye.cy*eyeW*scaleY;
      const w=eye.rx*eyeW*scaleX,h=eye.ry*eyeW*scaleY;
      ell(x,y,w*.92,h*.89,'#fff');
      const px=x+gazeX*w*.39, py=y+gazeY*h*.34;
      ell(px,py,w*.44,h*.57,'#0b0a0d');
      ell(px-w*.13,py-h*.21,w*.12,h*.14,'#fff');
    }
  }
  if (sp.mous) { const mc = sp.mous; blob([[fx - R * 0.36, R * 0.4], [fx - R * 0.1, R * 0.32], [fx, R * 0.36], [fx + R * 0.1, R * 0.32], [fx + R * 0.36, R * 0.4], [fx + R * 0.22, R * 0.47], [fx, R * 0.42], [fx - R * 0.22, R * 0.47]], mc); }
  if (sp.beard) blob([[-R * 0.6, R * 0.2], [-R * 0.5, R * 0.75], [0, R * 1.02], [R * 0.5, R * 0.75], [R * 0.6, R * 0.2], [0, R * 0.62]], sp.beard);
  // mouth: smaller and anchored by its TOP below the eyes so it never overlaps them
  let mid = o.mouth || ex[1], mw = R * 0.56; const lip = o.lip || 0;
  if (lip > 0.1) { mid = lip < 0.32 ? VIS[0] : lip < 0.62 ? VIS[1] : VIS[2]; if ((o.lipW ?? 0.5) < 0.2 && lip > 0.3) mid = '11'; mw = R * (0.38 + lip * 0.2); }
  const mim = IMG['mouth' + mid]; if (mim && mim.naturalWidth) { const w = mw * (mim.naturalWidth / 240) * (sp.mouthScale || 1), h = mim.naturalHeight * w / mim.naturalWidth, top = R * 0.34 + (sp.mouthY || 0) * R; spr('mouth' + mid, fx + face * av * R * 0.14, top + h / 2, w, { sx: 1 - av * 0.4 }); }
  if (sp.acc?.includes('glasses') || sp.acc?.includes('sunglasses')) { // v10: lenses sit ON the drawn eyes (measured from the eye sprite), follow 3/4 squash + profile
    const sun = sp.acc.includes('sunglasses'), bb = eyeBox('eyes00') || [{ cx: -0.27, cy: 0.12, rx: 0.19, ry: 0.2 }, { cx: 0.27, cy: 0.12, rx: 0.19, ry: 0.2 }];
    const sxx = prof ? 0.78 : 1 - av * 0.25, gx = prof ? fx + face * R * 0.1 : fx, fl = o.eyesFlip ? -1 : 1, sides = prof ? [face > 0 ? 1 : 0] : [0, 1], L2 = [];
    for (const i of sides) { const b = bb[fl < 0 ? 1 - i : i]; const cx = gx + fl * b.cx * eyeW * sxx, cy = eyeY + b.cy * eyeW, rx = Math.max(R * 0.2, b.rx * eyeW * 1.22) * sxx, ry = Math.max(R * 0.19, b.ry * eyeW * 1.12); L2.push([cx, cy, rx, ry]); }
    g.save(); g.lineWidth = Math.max(3, R * 0.05); g.strokeStyle = sp.glass || '#2b2b33'; g.lineCap = 'round';
    for (const [cx, cy, rx, ry] of L2) { g.beginPath(); P.rr(cx - rx, cy - ry, rx * 2, ry * 2, Math.min(rx, ry) * 0.55); g.globalAlpha = sun ? 0.88 : 0.1; fill(sun ? '#1a1c24' : '#cfeaff'); g.globalAlpha = 1; g.beginPath(); P.rr(cx - rx, cy - ry, rx * 2, ry * 2, Math.min(rx, ry) * 0.55); g.stroke(); g.globalAlpha = 0.45; ell(cx - rx * 0.4, cy - ry * 0.45, rx * 0.22, ry * 0.12, '#ffffff', -0.4); g.globalAlpha = 1; }
    if (L2.length === 2) { const [a, b] = L2; curve([a[0] + a[2], a[1] - a[3] * 0.2], [(a[0] + b[0]) / 2, a[1] - a[3] * 0.5], [b[0] - b[2], b[1] - b[3] * 0.2], Math.max(3, R * 0.045), sp.glass || '#2b2b33'); }
    else { const [a] = L2; line([[a[0] - face * a[2], a[1] - a[3] * 0.2], [a[0] - face * (a[2] + R * 0.32), a[1] - R * 0.02]], Math.max(3, R * 0.045), sp.glass || '#2b2b33'); }
    g.restore(); }
  if (sp.acc?.includes('headphones')) { curve([-R * 0.98, -R * 0.1], [0, -R * 1.6], [R * 0.98, -R * 0.1], 13, sp.hp || '#8be04e'); for (const sd of [-1, 1]) { rr(sd * R * 0.98 - 17, -R * 0.34, 34, 56, 15, sp.hp || '#8be04e'); rr(sd * R * 0.98 - 10, -R * 0.25, 20, 38, 9, shade(sp.hp || '#8be04e', -0.35)); } }
  if (sp.acc?.includes('mask')) { const mc = sp.maskCol || '#a8d4ee', dn = sp.maskDown ? R * 0.62 : 0; const mp = () => P.rr(fx * 0.6 - R * 0.62 * (1 - av * 0.3), R * 0.2 + dn, R * 1.24 * (1 - av * 0.3), R * 0.56, R * 0.16); cloth(mp, mc, -R, R, R * 0.2 + dn, R * 0.76 + dn, { edge: 0.3 }); for (let i = 1; i < 3; i++) line([[fx * 0.6 - R * 0.5, R * 0.2 + dn + i * R * 0.17], [fx * 0.6 + R * 0.5, R * 0.2 + dn + i * R * 0.17]], 2, rgba(shade(mc, -0.4), 0.5)); for (const sd of [-1, 1]) if (av < 0.6 || sd === -face) curve([fx * 0.6 + sd * R * 0.6, R * 0.26 + dn], [sd * R * 0.9, R * 0.05 + dn * 0.5], [sd * R * 0.98, -R * 0.1], 2.5, '#f2f6f8'); }
  // ---- tears (v9): 'drops' = streak + drops that fall with gravity, 'sob' = two streams + many drops, 'silent' = one slow glistening tear, no drops
  { const tm = o.tears === undefined ? (o.expr === 'cry' ? 'drops' : null) : o.tears; if (tm) { const sx = eyeW * 0.25 * (1 - av * 0.25), ly = eyeY + R * 0.2, TC = '#8fd2ff';
    for (const [i, sd] of [[0, -1], [1, 1]]) { if (prof && sd !== face) continue; const x0 = fx + sd * sx + (prof ? face * R * 0.1 : 0); g.save(); g.lineCap = 'round';
      if (tm === 'silent') { if (i === 1 && !prof) { g.restore(); continue; } const k = ((t * 0.22 + hsh(seed) ) % 1), L = R * 0.5 * smooth(k); g.globalAlpha = 1 - smooth((k - 0.8) / 0.2); g.beginPath(); g.moveTo(x0, ly); g.quadraticCurveTo(x0 + sd * R * 0.04, ly + L * 0.5, x0 + sd * R * 0.02, ly + L); g.lineWidth = 4; g.strokeStyle = rgba(TC, 0.75); g.stroke(); ell(x0 + sd * R * 0.02, ly + L, 6, 8, rgba(TC, 0.9)); ell(x0 + sd * R * 0.02 - 2, ly + L - 3, 2, 2.5, 'rgba(255,255,255,.9)'); g.restore(); continue; }
      const L = R * (tm === 'sob' ? 0.62 : 0.46), wv = tm === 'sob' ? 9 : 6; g.beginPath(); g.moveTo(x0, ly); g.quadraticCurveTo(x0 + sd * R * 0.06, ly + L * 0.5, x0 + sd * R * 0.04, ly + L); g.lineWidth = wv; g.strokeStyle = rgba(TC, 0.7); g.stroke(); g.lineWidth = 2; g.strokeStyle = 'rgba(255,255,255,.55)'; g.stroke();
      const n = tm === 'sob' ? 4 : 2; for (let q = 0; q < n; q++) { const ph = (t * (tm === 'sob' ? 1.9 : 1.3) + i * 0.41 + q / n + hsh(seed + q)) % 1, yy = ly + L + ph * ph * R * 2.4, xx = x0 + sd * R * (0.04 + ph * 0.12); g.globalAlpha = 1 - ph * ph; const s2 = tm === 'sob' ? 1.2 : 1; g.beginPath(); g.moveTo(xx, yy - 13 * s2); g.quadraticCurveTo(xx + 7 * s2, yy, xx, yy + 6 * s2); g.quadraticCurveTo(xx - 7 * s2, yy, xx, yy - 13 * s2); g.fillStyle = TC; g.fill(); ell(xx - 2, yy - 1, 2, 2.5, 'rgba(255,255,255,.9)'); }
      g.restore(); } } }
  if (o.sweat) { const k = (t * 1.3) % 1; g.globalAlpha = 1 - k; ell(R * 0.74, -R * 0.35 + k * 30, 7, 11, '#9fe0ff'); g.globalAlpha = 1; }
  g.restore();
  for (const A of late) overBody(A); // hands at the face / over the head go in front of it
  if (o.zzz) for (let i = 0; i < 3; i++) { const k = (t * 0.5 + i / 3) % 1; text('z', R * 0.8 + k * 50, hy - R - k * 90, 30 + k * 26, `rgba(255,255,255,${0.9 * (1 - k)})`, { font: FONT.head }); }
  g.restore();
  g.restore();
}

function shoe(sh, x, y, k, v, tilt, G, far) {
  const kind = sh.kind || 'sneaker'; const c = far ? shade(sh.col || '#e9e6ef', -0.18) : (sh.col || '#e9e6ef'), so = sh.sole || '#ffffff', L = G.shoe, H = L * 0.42, av = Math.abs(v), f = Math.sign(v) || 1;
  g.save(); g.translate(x, y); g.rotate(tilt || 0);
  if (kind === 'bare') { ell(f * L * 0.08 * (av > 0.6 ? 1 : 0), -H * 0.35, L * (av > 0.6 ? 0.42 : 0.3), H * 0.4, SKIN); g.restore(); return; }
  if (kind === 'wrap') { const p = () => P.blob([[-L * 0.38, 0], [-L * 0.34, -H * 0.95], [L * 0.2, -H * 0.9], [L * 0.44, -H * 0.3], [L * 0.4, 0]]); g.scale(av > 0.6 ? f : 1, 1); cloth(p, '#8a5a36', -L, L, -H, 0, { edge: 0.5, grain: 0.12 }); for (let i = 0; i < 3; i++) line([[-L * 0.3, -H * (0.25 + i * 0.25)], [L * 0.3, -H * (0.15 + i * 0.25)]], 2, '#5a3a20'); g.restore(); return; }
  if (av > 0.6) { g.scale(f, 1);
    if (kind === 'boot') { cloth(() => P.rr(-L * 0.34, -H * 1.6, L * 0.86, H * 1.6, H * 0.4), c, -L, L, -H * 1.6, 0); rr(-L * 0.38, -H * 0.3, L * 0.94, H * 0.32, 4, shade(c, -0.4)); }
    else { const p = () => P.blob([[-L * 0.4, -H * 0.1], [-L * 0.38, -H * 0.98], [L * 0.04, -H * 1.08], [L * 0.42, -H * 0.62], [L * 0.6, -H * 0.18], [L * 0.56, 0], [-L * 0.4, 0]]); cloth(p, c, -L, L, -H, 0, { edge: 0.4, grain: 0.04 }); if (kind !== 'dress') { rr(-L * 0.44, -H * 0.3, L * 1.06, H * 0.36, H * 0.16, so); line([[-L * 0.1, -H * 0.82], [L * 0.16, -H * 0.72]], 2.6, rgba(shade(c, -0.45), 0.6)); line([[-L * 0.04, -H * 0.62], [L * 0.22, -H * 0.54]], 2.6, rgba(shade(c, -0.45), 0.6)); if (sh.accent) rr(-L * 0.26, -H * 0.5, L * 0.4, H * 0.16, 3, sh.accent); } else ell(L * 0.1, -H * 0.7, L * 0.14, H * 0.12, 'rgba(255,255,255,.35)'); }
    g.restore(); return; }
  const fx = k * 3;
  if (kind === 'boot') { cloth(() => P.rr(fx - L * 0.36, -H * 1.6, L * 0.72, H * 1.6, H * 0.4), c, -L, L, -H * 1.6, 0); rr(fx - L * 0.38, -H * 0.32, L * 0.76, H * 0.34, 4, shade(c, -0.4)); g.restore(); return; }
  if (kind === 'dress' || kind === 'sandal') { cloth(() => P.blob([[fx - L * 0.36, -2], [fx - L * 0.3, -H * 0.9], [fx + L * 0.22, -H * 0.95], [fx + L * 0.42, -H * 0.35], [fx + L * 0.4, 0]]), c, -L, L, -H, 0, { edge: 0.45, grain: 0.03 }); ell(fx + L * 0.05, -H * 0.66, L * 0.15, H * 0.13, 'rgba(255,255,255,.32)'); g.restore(); return; }
  const top = kind === 'hightop' ? 1.5 : 1;
  const p = () => P.blob([[fx - L * 0.44, -H * 0.15], [fx - L * 0.38, -H * 1.0 * top], [fx + L * 0.06, -H * 1.06 * top], [fx + L * 0.38, -H * 0.68], [fx + L * 0.5, -H * 0.2], [fx + L * 0.47, H * 0.05], [fx - L * 0.42, H * 0.05]]);
  cloth(p, c, fx - L / 2, fx + L / 2, -H * top, 0, { edge: 0.4, grain: 0.04 });
  rr(fx - L * 0.48, -H * 0.36, L * 1.0, H * 0.42, H * 0.18, so); rr(fx - L * 0.48, -H * 0.36, L * 1.0, 3, 1, 'rgba(0,0,0,.08)');
  line([[fx - L * 0.18, -H * 0.84], [fx + L * 0.1, -H * 0.86]], 3, rgba(shade(c, -0.45), 0.55)); line([[fx - L * 0.14, -H * 0.62], [fx + L * 0.16, -H * 0.64]], 3, rgba(shade(c, -0.45), 0.55));
  if (sh.accent) rr(fx - L * 0.32, -H * 0.52, L * 0.44, H * 0.16, 2.5, sh.accent);
  g.restore();
}

/** place a character in the depth-sorted stage (z = feet y + zb).
 *  o.ghost 0..1 = translucent with a cyan edge glow (the reference's invisible look)
 *  o.vanish { kind: 'ghost'|'poof'|'sand'|'shrink'|'flicker'|'beam', t0, dur, rev } = character disappears (rev: appears) */
/** QC helper: current arm pose key (or rounded hand position for custom targets) for motion telemetry */
function qcArmKey(spec) {
  try {
    if (Array.isArray(spec) && typeof spec[0] === 'number') return 'xy' + spec.map(v => Math.round(v * 20)).join(',');
    const a = armTarget(spec, NOW, 40);
    return Array.isArray(a.key) ? 'xy' + a.key.map(v => Math.round(v * 20)).join(',') : String(a.key);
  } catch { return 'down'; }
}
/** QC helper: keyframe poses with their times, so QC sees authored arm moves even between samples */
function qcArmSeq(spec) {
  if (!Array.isArray(spec) || !Array.isArray(spec[0])) return null;
  try { return spec.map(k => [+(+k[0]).toFixed(2), Array.isArray(k[1]) ? 'xy' : String(k[1])]); } catch { return null; }
}
// Convert a world contact to joint space after camera, scale, lean and walking bob.
function stagePoint(stage,[x,y]){
  return g.getTransform().inverse().transformPoint(stage.transformPoint({x,y}));
}
export function actor(sp, x, y, o = {}) { put(y + (o.zb || 0), () => {
  if(o.gripL||o.gripR||o.lookAt)o={...o,stageMatrix:g.getTransform()};
  const s = o.s || 1;
  if (typeof window !== 'undefined' && window.__QC_ON && (o.alpha == null || o.alpha > 0.2)) {
    const Gq = geo(sp), Rq = Gq.R, jumpQ = o.jump || 0;
    const headCy = y - jumpQ - (Gq.legL + Gq.torsoH + Rq * 0.95) * s;
    const headTopY = headCy - Rq * 1.18 * s; // includes hair/hat crown
    const headBotY = headCy + Rq * 1.02 * s;
    const [hl, ht] = toScreen(x - Rq * 0.95 * s, headTopY);
    const [hr, hb] = toScreen(x + Rq * 0.95 * s, headBotY);
    const [bx0, by0] = toScreen(x - Rq * 1.15 * s, headTopY);
    const [bx1, by1] = toScreen(x + Rq * 1.15 * s, y - jumpQ);
    QC.actors.push({ name: sp.name || 'actor', isExtra: !!(sp.name && /^extra/i.test(sp.name)) || s < 0.72, x0: Math.min(bx0, bx1), y0: Math.min(by0, by1), x1: Math.max(bx0, bx1), y1: Math.max(by0, by1), headLeft: Math.min(hl, hr), headRight: Math.max(hl, hr), headTop: Math.min(ht, hb), headBot: Math.max(ht, hb), scale: s, camZ: CAM.z,
      // LY-170 character-motion telemetry: world position + pose, so QC can tell a moving character from a statue.
      wx: +(+x).toFixed(1), wy: +(+y).toFixed(1), view: +(+(o.view ?? o.dir ?? 0)).toFixed(3),
      walk: o.walk == null ? null : +(+o.walk).toFixed(3),
      expr: typeof o.expr === 'function' ? (() => { try { return String(o.expr()); } catch { return 'fn'; } })() : String(o.expr || 'neutral'),
      armL: qcArmKey(o.armL), armR: qcArmKey(o.armR), armSeqL: qcArmSeq(o.armL), armSeqR: qcArmSeq(o.armR), yawn: o.yawn ?? null, headTilt: +(+(o.headTilt || 0)).toFixed(3),
      tilt: +(+(o.tilt || 0)).toFixed(3), bend: +(+(o.bend || 0)).toFixed(3), jump: +(+(o.jump || 0)).toFixed(1),
      sit: o.sit ? 1 : 0, item: (o.item || o.itemL) ? 1 : 0 });
  }
  g.translate(x, y); g.scale(s * (o.flip ? -1 : 1), s);
  const V = o.vanish; let k = 0; if (V) { k = clamp((NOW - V.t0) / (V.dur || 0.6)); if (V.rev) k = 1 - k; }
  if (!V || k <= 0) { if (o.ghost) { g.save(); g.shadowColor = 'rgba(140,220,255,.9)'; g.shadowBlur = 24 * o.ghost; g.globalAlpha = 1 - 0.75 * o.ghost; chr(sp, o); g.restore(); } else chr(sp, o); return; }
  const G = geo(sp), Hh = G.legL + G.torsoH + G.R * 2.2, kind = V.kind || 'poof';
  if (kind === 'ghost') { g.save(); g.shadowColor = 'rgba(140,220,255,.95)'; g.shadowBlur = 30 * k; g.globalAlpha = 1 - k; chr(sp, o); g.restore(); }
  else if (kind === 'flicker') { if (hsh(Math.floor(NOW * 24) + 3) > k) { g.save(); g.globalAlpha = 1 - k * 0.5; chr(sp, o); g.restore(); } }
  else if (kind === 'shrink') { g.save(); g.translate(0, -Hh * 0.45); const sc = 1 - easeIO(k); g.scale(sc, sc); g.rotate(k * 2.5); g.translate(0, Hh * 0.45); chr(sp, o); g.restore(); for (let i = 0; i < 8; i++) { const an = i / 8 * TAU, r = 40 + k * 160; g.globalAlpha = Math.sin(k * Math.PI); poly([[Math.cos(an) * r, -Hh * 0.45 + Math.sin(an) * r - 10], [Math.cos(an) * r + 5, -Hh * 0.45 + Math.sin(an) * r], [Math.cos(an) * r, -Hh * 0.45 + Math.sin(an) * r + 10], [Math.cos(an) * r - 5, -Hh * 0.45 + Math.sin(an) * r]], '#fff6c8'); } g.globalAlpha = 1; }
  else if (kind === 'beam') { g.save(); g.globalAlpha = 1 - smooth(k * 1.3); chr(sp, o); g.restore(); g.save(); g.globalCompositeOperation = 'lighter'; const gr = g.createLinearGradient(-G.R * 1.4, 0, G.R * 1.4, 0); gr.addColorStop(0, 'rgba(120,220,255,0)'); gr.addColorStop(0.5, `rgba(200,245,255,${0.8 * Math.sin(k * Math.PI)})`); gr.addColorStop(1, 'rgba(120,220,255,0)'); g.fillStyle = gr; g.fillRect(-G.R * 1.4, -Hh - 2000 * k, G.R * 2.8, Hh + 2000 * k); g.restore(); }
  else if (kind === 'sand') { g.save(); g.beginPath(); g.rect(-400, -Hh * 1.2, 800, Hh * 1.2 * (1 - k) + 20); g.clip(); chr(sp, o); g.restore(); const col = sp.top?.col || '#888'; for (let i = 0; i < 70; i++) { const by = -Hh * (1 - k) - hsh(i) * 30, dx = (hsh(i + 5) - 0.3) * 260 * k + k * 120, dy = -hsh(i + 9) * 140 * k; g.globalAlpha = (1 - k) * 0.9; ell(-G.R + hsh(i + 2) * G.R * 2 + dx, by + dy, 3 + hsh(i) * 4, 3 + hsh(i) * 4, i % 3 ? col : SKIN); } g.globalAlpha = 1; }
  else { /* poof: quick fade with a burst of soft smoke puffs */ g.save(); g.globalAlpha = 1 - smooth(k * 3); chr(sp, o); g.restore(); for (let i = 0; i < 14; i++) { const an = hsh(i) * TAU, r = (30 + hsh(i + 3) * 90) * easeOut(k) + 20, sz = (40 + hsh(i + 6) * 50) * (0.4 + k); g.globalAlpha = (1 - k) * 0.85; ell(Math.cos(an) * r * 1.3, -Hh * 0.45 + Math.sin(an) * r * 1.6, sz, sz * 0.9, i % 2 ? '#eeeaf2' : '#d8d2e0'); } g.globalAlpha = 1; }
}); }
/**
 * walkTo: constant-speed walk with a short ease in/out (no fast middle, no teleport). Feet are locked to the distance covered.
 * Returns { x, walk, view, done }. speed in world units / second at scale s (default ~ 1.6 cycles per second).
 */
export function walkTo(sp, a, b, t0, o = {}) {
  const s = o.s || 1, d = Math.abs(b - a), dir = Math.sign(b - a) || 1, v = (o.speed || cycleLen(sp, s) * 0.85), acc = 0.35;
  const T = d / v + acc; const tt = clamp(NOW - t0, 0, T);
  // distance with linear accel/decel ramps of length acc
  const dist = (q) => { if (q <= 0) return 0; if (q < acc) return v * q * q / (2 * acc); if (q < T - acc) return v * acc / 2 + v * (q - acc); const r = T - q; return d - v * r * r / (2 * acc); };
  if (SFXH) { const half = cycleLen(sp, s) / 2; for (let q = 0.02; q <= T; q += 0.02) if (Math.floor(dist(q) / half) > Math.floor(dist(q - 0.02) / half)) sfx('step', t0 + q, o.stepV ?? 0.4); sfx('step', t0 + T, 0.3); }
  const x = a + dir * Math.min(d, dist(tt)), moving = NOW > t0 && NOW < t0 + T;
  const view = NOW < t0 + T ? lerp(o.startView ?? 0, dir, smooth(clamp((NOW - t0 + 0.25) / 0.25))) : lerp(dir, o.endView ?? 0, smooth(clamp((NOW - t0 - T) / 0.3)));
  return { x, walk: moving ? Math.abs(x - a) / cycleLen(sp, s) : undefined, view, done: NOW >= t0 + T, arrive: t0 + T };
}

// ---------------- wardrobe ----------------
export const HAIR_TONE = { brown: '', black: 'brightness(0.42) saturate(0.35)', dark: 'brightness(0.6) saturate(0.6)', grey: 'grayscale(1) brightness(1.55)', auburn: 'hue-rotate(-12deg) saturate(1.5) brightness(1.05)', blonde: 'hue-rotate(18deg) saturate(1.3) brightness(1.9)' };
const tone = (n) => HAIR_TONE[n] ?? '';
const H = (id, t = 'black', x = {}) => ({ id, filter: tone(t), col: { black: '#1c1612', dark: '#3a2418', grey: '#b9b6bc', brown: '#5a2e1c', auburn: '#6a2a18', blonde: '#c99a5a' }[t], ...x });
const HERO_BASE = { name: 'hero', age: 'teen', hair: H('00', 'brown', { y: 0.76, w: 2.34 }), seed: 1, eyeScale: 1.0 };
const rnd = (seed) => { let s = Math.floor(seed * 7919 + 13) % 2147483647 || 7; return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646; };
// colour pools (rich, not candy)
const COL = { green: ['#62b84a', '#4fa64a', '#8cc9a0', '#76c07a'], blue: ['#3f78c9', '#2f5fa8', '#5a8fd6'], yellow: ['#e8b630', '#f0c44a'], red: ['#c9433a', '#b8382f'], orange: ['#e0782e', '#ec8f3c'], purple: ['#7a5cc0', '#8a6ad0'], teal: ['#2f9e8a', '#3fb3a0'], maroon: ['#8a2f3a'], navy: ['#2c3a62'], mustard: ['#c9a032'], grey: ['#7c8494', '#9aa1ae'] };
const pick = (r, a) => a[Math.floor(r() * a.length)];
/** automatic motion sounds: the head connects this to reg() (dry pass only). steps, cloth rustle on arm moves, claps, snores */
let SFXH = null; export const setSfxHook = (f) => (SFXH = f); const sfx = (k, t, v) => { if (SFXH) SFXH(k, +(+t).toFixed(2), v); };
/** the two MAIN hero looks are green (the sheet's mint puffer vest over a grey hoodie, and the green hoodie) */
export const HERO_MAINS = {
  vest: { top: { kind: 'vest', col: '#8cc9a0', col2: '#b9bdc8', cuff: '#a6abb8' }, legs: { kind: 'jeans', col: '#3f64a6', cuff: '#567bc0' }, shoes: { kind: 'sneaker', col: '#eceef2', sole: '#ffffff', accent: '#7fd0c4' } },
  hoodie: { top: { kind: 'hoodie', col: '#5fb447', string: '#f4fff0', cuff: '#52a33d' }, legs: { kind: 'jeans', col: '#3f64a6', cuff: '#567bc0' }, shoes: { kind: 'sneaker', col: '#f2f0f5', sole: '#ffffff', accent: '#5fb447' } },
};
/** a random, fully-dressed hero look for one video (seeded). ~35% chance of a green main look, otherwise a generated outfit */
export function heroLook(seed) {
  const r = rnd(seed * 7.31 + 3); if (r() < 0.08) return pick(r, ['vest', 'hoodie', 'vest']) === 'vest' ? HERO_MAINS.vest : HERO_MAINS.hoodie;
  const hue = pick(r, ['blue', 'yellow', 'red', 'orange', 'purple', 'teal', 'maroon', 'navy', 'mustard', 'green', 'grey']), c = pick(r, COL[hue]);
  const kind = pick(r, ['hoodie', 'puffer', 'bomber', 'flannel', 'shirt', 'sweater', 'polo', 'vest', 'jacket', 'flannelOpen', 'tee']);
  const top = { kind, col: c, col2: pick(r, ['#b9bdc8', '#e8e4dc', '#3a3f52', '#f2efe8']), inner: pick(r, ['#f3efe6', '#2f3550', '#e9e2d0']), band: shade(c, -0.25), pcol: pick(r, ['#2a2f45', '#f4efe6', shade(c, -0.35)]), patch: r() < 0.4 ? pick(r, ['#f2c14e', '#ffffff', '#e2574c']) : null, puffy: kind === 'puffer', print: kind === 'tee' || (kind === 'hoodie' && r() < 0.3) ? ((pc) => (x, y, w) => { ell(x, y, w * 0.14, w * 0.14, rgba(pc, 0.85)); rr(x - w * 0.2, y + w * 0.18, w * 0.4, 6, 3, rgba(pc, 0.6)); })(pick(r, ['#f4efe6', '#f2c14e', '#2a2f45'])) : null };
  const legs = { kind: pick(r, ['jeans', 'jeans', 'cargo', 'chinos', 'joggers']), col: pick(r, ['#3f64a6', '#2f3a5a', '#4a4f5e', '#6a5a44', '#2c2f38', '#5a6a4a']) };
  const shoes = { kind: pick(r, ['sneaker', 'sneaker', 'hightop', 'boot']), col: pick(r, ['#f2f0f5', '#2a2c34', '#e2574c', '#f2c14e', '#7c8494']), accent: pick(r, [c, '#ffffff', '#2a2c34']) };
  const acc = r() < 0.5 ? [pick(r, ['cap', 'beanie', 'backpack', 'headphones', 'glasses', 'scarf', 'satchel'])] : [];
  return { top, legs, shoes, acc, hat: shade(c, -0.1), bag: pick(r, ['#2f3a5a', '#c9433a', '#6a4a32']), hp: pick(r, ['#2a2c34', '#f4efe6', c]) };
}
export const heroIn = (look = 'vest') => ({ ...HERO_BASE, ...(typeof look === 'string' ? HERO_MAINS[look] || HERO_MAINS.vest : look) });
/** pick the hero's look for a video from its title / seed */
export const heroFor = (seed) => heroIn(heroLook(seed));
export const withTop = (sp, top, extra = {}) => ({ ...sp, top, ...extra });

export const MOM = { name: 'mom', age: 'adult', hair: H('03', 'black', { bun: 1, band: '#f2b63a', y: 0.58, w: 2.3 }), seed: 2, eyeScale: 0.92, browFilter: 'brightness(0.55) saturate(0.6)',
  top: { kind: 'cardigan', col: '#c96a8a', inner: '#fbf1e2' }, legs: { kind: 'pants', col: '#4a3f5e', seam: false }, shoes: { kind: 'sneaker', col: '#f4eee6', accent: '#c96a8a' } };
export const MOM_FIT = { home: MOM.top, office: { kind: 'blazer', col: '#3d6f8e', inner: '#fbf1e2' }, night: { kind: 'dress', col: '#6a5ba8', band: '#4a3b88' }, outdoor: { kind: 'coat', col: '#a85a4c', inner: '#fbf1e2' }, kurta: { kind: 'kurta', col: '#2f9e8a', pattern: 'dots', pcol: '#f4efe6' } };
export const DAD = { name: 'dad', age: 'adult', hair: H('14', 'black', { y: 0.62 }), mous: '#2a1e18', seed: 3, eyeScale: 0.88, browFilter: 'brightness(0.45) saturate(0.4)',
  top: { kind: 'sweater', col: '#4f78b0', band: '#e8b630' }, legs: { kind: 'chinos', col: '#4b4f5e' }, shoes: { kind: 'dress', col: '#5a3a2a' } };
export const DETECTIVE = { name: 'detective', age: 'elder', hair: H('34', 'grey', { y: 0.55, w: 2.1 }), mous: '#b9b6c2', seed: 4, eyeScale: 0.84, browFilter: 'grayscale(1) brightness(1.7)', acc: ['scarf'], scarf: '#7a2f34',
  top: { kind: 'coat', col: '#9a6838', inner: '#efe6d6', tie: '#9a2f3a' }, legs: { kind: 'chinos', col: '#4a4040' }, shoes: { kind: 'dress', col: '#4a2e22' } };
export const POLICE = { name: 'police', age: 'adult', hair: H('12', 'black'), seed: 5, acc: ['cap'], hat: '#1f2c52', badgeCap: 1, eyeScale: 0.86, browFilter: 'brightness(0.5) saturate(0.4)',
  top: { kind: 'police', col: '#2c3f73' }, legs: { kind: 'pants', col: '#1f2a4a' }, shoes: { kind: 'boot', col: '#17151b' } };
export const FRIEND1 = { name: 'friend1', age: 'teen', hair: H('13', 'black', { w: 2.45 }), seed: 6, acc: ['headphones'], hp: '#e0782e', eyeScale: 0.96, browFilter: 'brightness(0.5) saturate(0.5)',
  top: { kind: 'bomber', col: '#c9a032', band: '#2c3a62' }, legs: { kind: 'cargo', col: '#4a5240' }, shoes: { kind: 'hightop', col: '#c9433a', accent: '#ffffff' } };
export const FRIEND2 = { name: 'friend2', age: 'teen', hair: H('21', 'black', { pony: 1, band: '#7ee0c8' }), seed: 7, acc: ['backpack'], bag: '#5a4aa8', eyeScale: 0.93, browFilter: 'brightness(0.5) saturate(0.5)',
  top: { kind: 'sweater', col: '#2f9e8a', band: '#f4f0e6' }, legs: { kind: 'skirt', col: '#3a3a5a' }, shoes: { kind: 'sneaker', col: '#f4f0e6', accent: '#2f9e8a' } };
export const KID1 = { name: 'kid1', age: 'kid', hair: H('20', 'black', { puffs: 1 }), seed: 8, eyeScale: 1.04, browFilter: 'brightness(0.5) saturate(0.5)',
  top: { kind: 'raincoat', col: '#e8b630' }, legs: { kind: 'shorts', col: '#3f6fb8' }, shoes: { kind: 'boot', col: '#c9433a' } };
export const KID2 = { name: 'kid2', age: 'kid', hair: H('04', 'black'), seed: 10, eyeScale: 1.04, browFilter: 'brightness(0.5) saturate(0.5)',
  top: { kind: 'overall', col: '#e8d06a', col2: '#3f64a6' }, legs: { kind: 'pants', col: '#3f64a6' }, shoes: { kind: 'sneaker', col: '#c9433a', accent: '#ffffff' } };
export const TEACHER = { name: 'teacher', age: 'adult', hair: H('03', 'dark', { long: 1 }), seed: 11, acc: ['glasses'], glass: '#b84a6a', eyeScale: 0.88,
  top: { kind: 'blazer', col: '#6a4a7a', inner: '#f6efe2' }, legs: { kind: 'skirt', col: '#3d3550' }, shoes: { kind: 'dress', col: '#2b2230' } };
export const DOCTOR = { name: 'doctor', age: 'adult', hair: H('24', 'black'), seed: 12, acc: ['lanyard'], eyeScale: 0.88, browFilter: 'brightness(0.5) saturate(0.4)',
  top: { kind: 'labcoat', col: '#f2f4f6', inner: '#6ab8c8' }, legs: { kind: 'pants', col: '#3f6f8a' }, shoes: { kind: 'sneaker', col: '#dfe6ee' } };
export const GRAN = { name: 'gran', age: 'elder', hair: H('21', 'grey', { bun: 1, band: '#9a7bd0' }), seed: 13, acc: ['glasses'], glass: '#c9a24a', eyeScale: 0.8, browFilter: 'grayscale(1) brightness(1.7)',
  top: { kind: 'cardigan', col: '#6f9a80', inner: '#f3ece0' }, legs: { kind: 'skirt', col: '#5a4a6a' }, shoes: { kind: 'dress', col: '#4a3a3a' } };
export const SCIENTIST = { name: 'scientist', age: 'adult', hair: H('11', 'auburn'), seed: 14, acc: ['glasses', 'lanyard'], glass: '#3f8fd0', eyeScale: 0.88,
  top: { kind: 'labcoat', col: '#f4f5f7', inner: '#d89a4a' }, legs: { kind: 'pants', col: '#4a4f62' }, shoes: { kind: 'sneaker', col: '#3a3f50' } };
/** ancient people (stone age): fur / hide clothes, bare black arms, wrapped or bare feet, teeth necklaces, quivers */
export function ancient(seed, role = 'hunter') {
  const r = rnd(seed + 101), furs = ['#8a5a36', '#a8743e', '#6a4a30', '#b8905a', '#7a5a42'];
  return { name: 'ancient' + seed, age: role === 'child' ? 'kid' : role === 'elder' ? 'elder' : 'adult', seed: seed + 30, eyeScale: 0.86 + r() * 0.12, browFilter: 'brightness(0.45) saturate(0.4)',
    hair: H(pick(r, ['01', '02', '13', '22', '33', '04']), pick(r, ['black', 'black', 'dark']), { wild: r() < 0.6 ? 1 : 0 }), beard: role === 'elder' || (role === 'hunter' && r() < 0.4) ? '#1c1612' : null,
    top: { kind: pick(r, ['fur', 'fur', 'hide']), col: pick(r, furs), belt: '#4a3020' }, legs: { kind: 'furskirt', col: pick(r, furs) }, shoes: { kind: pick(r, ['wrap', 'bare']) },
    acc: [...(r() < 0.6 ? ['necklace'] : []), ...(role === 'hunter' ? ['quiver'] : []), ...(r() < 0.4 ? ['headband'] : [])], band: pick(r, ['#9a3a2a', '#c99a4a', '#3a5a3a']) };
}
/** crowd/background people: varied hair sprite, tone, clothes, accessories (never all identical) */
export function extra(seed, age = 'adult') {
  const r = rnd(seed + 7), cols = ['#c9433a', '#e8b630', '#3f78c9', '#2f9e8a', '#7a5cc0', '#e0782e', '#7c8494', '#c9d1db', '#62b84a', '#b84a7a', '#2c3a62', '#8a2f3a', '#c9a032'];
  const hid = pick(r, ['01', '02', '10', '11', '12', '13', '14', '22', '23', '24', '30', '31', '32', '33']), tn = pick(r, ['black', 'black', 'dark', 'black', 'grey', 'auburn']), fem = r() < 0.45;
  const kind = pick(r, ['hoodie', 'jacket', 'sweater', 'tee', 'cardigan', 'coat', 'vest', 'shirt', 'flannel', 'bomber', 'puffer', 'polo', 'kurta']), c = pick(r, cols);
  return { name: 'x' + seed, age, seed, eyeScale: 0.82 + r() * 0.16, browFilter: 'brightness(0.5) saturate(0.4)', hair: H(fem ? pick(r, ['03', '21', '20']) : hid, tn, fem ? { [pick(r, ['bun', 'pony', 'long'])]: 1, band: pick(r, cols) } : {}), mous: !fem && r() < 0.2 ? '#1c1612' : null, stout: r() < 0.2,
    top: { kind, col: c, col2: '#b9bdc8', inner: '#f3efe6', band: shade(c, -0.25), pattern: r() < 0.15 ? pick(r, ['stripes', 'dots']) : null, puffy: kind === 'puffer' }, legs: { kind: fem && r() < 0.45 ? 'skirt' : kind === 'kurta' ? 'shalwar' : pick(r, ['jeans', 'pants', 'chinos', 'cargo']), col: kind === 'kurta' ? shade(c, 0.3) : pick(r, ['#2f3550', '#4b4f5e', '#3e5f9e', '#5a4a3a', '#3a3a5a']) },
    shoes: { kind: pick(r, ['sneaker', 'sneaker', 'boot', 'dress', 'hightop', 'sandal']), col: pick(r, ['#f2f0f5', '#3a3a44', '#c9433a', '#5a3a2a']) }, acc: r() < 0.5 ? [pick(r, ['glasses', 'cap', 'beanie', 'backpack', 'scarf', 'satchel', 'headphones', 'sunglasses'])] : [], hat: pick(r, cols), bag: pick(r, cols), scarf: pick(r, cols) };
}

/** Romans: role 'citizen' (earthy tunic), 'patron' (white toga, purple stripe), 'guard' (red tunic + bronze belt), 'worker' (short plain tunic) */
export function roman(seed, role = 'citizen') { const b = extra(seed), r = rnd(seed * 3.7 + 1);
  const tun = pick(r, ['#c9a27a', '#b8573a', '#7a8a5a', '#d8c8a8', '#6a7aa8', '#a8644a', '#8a6a9a', '#c48a3a']);
  const top = role === 'patron' ? { kind: 'toga', col: '#efe8d8', col2: '#f8f4ea', stripe: '#6a2a6a', belt: '#8a6a4a' } : role === 'guard' ? { kind: 'tunic', col: '#b8322a', belt: '#c9a040' } : { kind: 'tunic', col: role === 'worker' ? '#bfa684' : tun, belt: pick(r, ['#6a4a2a', '#4a3a2a', '#8a5a3a']) };
  return { ...b, age: role === 'patron' ? 'elder' : b.age === 'kid' ? 'adult' : b.age, top, legs: { kind: 'bare', col: SKIN }, shoes: { kind: 'sandal', col: '#8a5a3a' }, acc: role === 'guard' ? ['cap'] : [], hat: '#b08a3a' }; }
