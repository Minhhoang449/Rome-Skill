// What If — MAP ANIMATION SYSTEM. Real country borders (Natural Earth via world-atlas), three classic looks:
//   parchment — antique explorer's chart: aged paper, water-lined coasts, sepia ink, galleons, compass rose, cartouche
//   atlas     — vintage political atlas: pastel countries, depth-shaded sea, white borders, clean serif/caps labels, scale bar
//   war       — documentary / WWII operations map: slate sea, olive land, red-vs-blue blocs, fat campaign arrows, unit boxes, fronts
// Everything moves: camera flies between places (globe spin optional), borders draw on, countries wash in,
// and the map is alive with tiny ships, planes, cars, trucks, marching troops and walking people.
// Use as a full-frame shot:  shot(T(i), null, () => MAP.map({ t0: T(i), style: 'atlas', cam: [[T(i), { at: 'Pakistan', zoom: 4 }]], ... }), { tr: 'fade' })
import { g, W, H, TAU, clamp, lerp, ramp, smooth, easeOut, easeIO, hsh, rng, shade, mixc, rgba, P, fill, rr, ell, poly, line, curve, glow, text, tw, FONT, ui } from './core.js';
import { geoPath, geoNaturalEarth1, geoOrthographic, geoInterpolate, geoCentroid, geoBounds, geoContains, geoGraticule10, geoArea, geoDistance, feature, mesh } from './lib/geo.js';
let U = 0; export const setMU = (u) => (U = u);
const rp = (a, b) => ramp(U, a, b);

// ---------------- data ----------------
const D = {};
export async function loadMap() { for (const res of ['110m', '50m']) { if (D[res]) continue; const t = await (await fetch(`data/countries-${res}.json`)).json();
  D[res] = { countries: feature(t, t.objects.countries).features, land: feature(t, t.objects.land), borders: mesh(t, t.objects.countries, (a, b) => a !== b), coast: mesh(t, t.objects.countries, (a, b) => a === b) }; } }
const ALIAS = { usa: 'united states of america', us: 'united states of america', america: 'united states of america', 'united states': 'united states of america', uk: 'united kingdom', britain: 'united kingdom', england: 'united kingdom', uae: 'united arab emirates', drc: 'dem. rep. congo', 'czech republic': 'czechia', burma: 'myanmar', persia: 'iran', ussr: 'russia', 'soviet union': 'russia', 'ivory coast': "côte d'ivoire", 'south sudan': 's. sudan', bosnia: 'bosnia and herz.', 'north macedonia': 'macedonia' };
const byName = (res, n) => { const k = (ALIAS[n.toLowerCase()] || n).toLowerCase(); return D[res].countries.find((f) => f.properties.name.toLowerCase() === k); };
export const country = (n) => byName('50m', n);
/** lon/lat of well-known places (use as at: 'Karachi'). Add your own: CITY.Name = [lon, lat] */
export const CITY = { Karachi: [67.0, 24.86], Lahore: [74.34, 31.55], Islamabad: [73.05, 33.68], Peshawar: [71.58, 34.01], Quetta: [67.0, 30.18], Multan: [71.52, 30.16], Delhi: [77.21, 28.61], Mumbai: [72.88, 19.08], Kolkata: [88.36, 22.57], Dhaka: [90.41, 23.81], Kabul: [69.17, 34.53], Kandahar: [65.71, 31.61], Tehran: [51.39, 35.69], Baghdad: [44.36, 33.31], Riyadh: [46.72, 24.71], Mecca: [39.83, 21.42], Medina: [39.61, 24.47], Dubai: [55.27, 25.2], Istanbul: [28.98, 41.01], Jerusalem: [35.21, 31.77], Cairo: [31.24, 30.04], Samarkand: [66.97, 39.65], Baku: [49.87, 40.41], Moscow: [37.62, 55.76], Stalingrad: [44.5, 48.71], Kyiv: [30.52, 50.45], Warsaw: [21.01, 52.23], Berlin: [13.4, 52.52], Paris: [2.35, 48.86], London: [-0.13, 51.51], Normandy: [-0.87, 49.37], Rome: [12.5, 41.9], Madrid: [-3.7, 40.42], Lisbon: [-9.14, 38.72], Athens: [23.73, 37.98], Beijing: [116.4, 39.9], Shanghai: [121.47, 31.23], Hong_Kong: [114.17, 22.32], Tokyo: [139.69, 35.69], Hiroshima: [132.46, 34.39], Seoul: [126.98, 37.57], Bangkok: [100.5, 13.76], Singapore: [103.82, 1.35], Jakarta: [106.85, -6.21], Sydney: [151.21, -33.87], New_York: [-74.0, 40.71], Washington: [-77.04, 38.91], Los_Angeles: [-118.24, 34.05], Chicago: [-87.63, 41.88], Pearl_Harbor: [-157.95, 21.35], Mexico_City: [-99.13, 19.43], Rio: [-43.17, -22.91], Buenos_Aires: [-58.38, -34.6], Lima: [-77.04, -12.05], Lagos: [3.38, 6.52], Nairobi: [36.82, -1.29], Addis_Ababa: [38.74, 9.03], Cape_Town: [18.42, -33.92], Johannesburg: [28.05, -26.2] };
const LL = (a) => { if (Array.isArray(a)) return a; if (CITY[a] || CITY[a.replace(/ /g, '_')]) return CITY[a] || CITY[a.replace(/ /g, '_')]; const f = byName('110m', a) || byName('50m', a); return f ? cent(f) : [0, 0]; };
const CC = new Map(); const cent = (f) => { if (!CC.has(f)) { let c = geoCentroid(f); const big = { 'united states of america': [-98, 39], russia: [96, 61], canada: [-100, 58], france: [2.5, 46.6], norway: [9, 61.5], indonesia: [116, -2], chile: [-71, -33] }[f.properties.name.toLowerCase()]; CC.set(f, big || c); } return CC.get(f); };

// ---------------- styles ----------------
export const MAPSTYLES = {
  table: { paper: '#efe3c6', sea: '#bcd5cf', land: '#ecdfbd', ink: '#4e3a28', border: '#9a4a3a', borderW: 1.3, dash: [6, 4], coast: '#5a4632', grat: 'rgba(90,70,50,.12)', label: '#3e2c1e', font: 'serif', lfont: 'serif', fills: ['#e9cfa2', '#d4dcaa', '#ebc0aa', '#dccde0', '#c4d8c4', '#efdc9e'], hi: ['#c0503a', '#4a7a4a', '#3a6a9a', '#c08a2e', '#7a4a8a'], ship: 'galleon', fig: '#3a2a1c', halo: 'rgba(239,227,198,.85)' },
  globe: { paper: '#0f1d33', sea: '#2f86c8', land: '#63ad4f', ink: '#ffffff', border: '#ffffff', borderW: 1.1, coast: '#2b6a3a', grat: 'rgba(255,255,255,.10)', label: '#ffffff', font: 'head', lfont: 'bub', hi: ['#ffd23f', '#ff6b4a', '#4ad6ff', '#c58bff', '#ffffff'], ship: 'steamer', fig: '#ffffff', halo: 'rgba(10,20,40,.7)' },
  war: { paper: '#1a2329', sea: '#1f2c34', sea2: '#16212a', land: '#4a5545', ink: '#e8e2d0', border: '#c9c4b0', borderW: 1.2, coast: '#9aa58e', grat: 'rgba(220,230,210,.08)', label: '#efe8d4', font: 'type', lfont: 'cond', hi: ['#c0392b', '#2e6bc0', '#d8a23a', '#4a8a4a', '#8a4ab0'], ship: 'destroyer', fig: '#efe8d4', halo: 'rgba(0,0,0,.65)' },
};
MAPSTYLES.parchment = MAPSTYLES.table; MAPSTYLES.atlas = MAPSTYLES.globe;
// globe biomes (rough lon/lat outlines, clipped to land): deserts, rainforest, boreal forest
const chaikin = (pts, n = 3) => { for (let k = 0; k < n; k++) { const o = []; for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; o.push([p[0] * 0.75 + q[0] * 0.25, p[1] * 0.75 + q[1] * 0.25], [p[0] * 0.25 + q[0] * 0.75, p[1] * 0.25 + q[1] * 0.75]); } pts = o; } return pts; };
const RING = (pts0) => { const pts = chaikin(pts0); const f = { type: 'Feature', geometry: { type: 'Polygon', coordinates: [[...pts, pts[0]]] } }; if (geoArea(f) > 2 * Math.PI) f.geometry.coordinates[0].reverse(); return f; };
const DESERT = [[[-17, 21], [-12, 28], [-5, 31], [3, 31], [10, 32], [20, 31], [30, 30], [33, 27], [34, 22], [32, 17], [22, 15], [12, 15], [2, 15], [-10, 16], [-17, 18]], [[35, 29], [39, 31], [46, 30], [50, 26], [56, 24], [58, 20], [52, 16], [45, 14], [42, 17], [38, 22]], [[52, 32], [60, 33], [63, 28], [68, 27], [72, 28], [74, 24], [70, 23], [66, 25], [60, 25], [55, 27]], [[50, 45], [60, 46], [68, 44], [66, 38], [58, 38], [52, 40]], [[76, 40], [90, 43], [105, 44], [112, 42], [108, 38], [95, 37], [80, 36]], [[118, -20], [125, -18], [135, -18], [142, -22], [141, -30], [132, -32], [122, -31], [116, -26]], [[13, -17], [20, -18], [25, -21], [24, -28], [17, -29], [14, -24]], [[-71, -18], [-69, -18], [-69, -28], [-71, -28]], [[-120, 37], [-110, 38], [-104, 33], [-105, 28], [-111, 26], [-116, 31]], [[-71, -40], [-66, -40], [-65, -50], [-71, -50]]].map(RING);
const JUNGLE = [[[-78, 2], [-65, 4], [-52, 2], [-48, -4], [-55, -10], [-68, -12], [-76, -6]], [[10, 4], [22, 5], [30, 2], [28, -5], [18, -6], [11, -2]], [[96, 18], [106, 20], [110, 12], [104, 2], [98, 4]], [[100, 0], [118, 3], [140, -2], [150, -8], [140, -9], [120, -6], [104, -5]]].map(RING);
const BOREAL = [[[-140, 58], [-60, 58], [-60, 50], [-140, 50]], [[25, 64], [150, 64], [150, 55], [25, 55]]].map(RING);


// ---------------- camera ----------------
// Calm quintic-blended easing for globe rotations (no whip spin); cubic ease for flat maps.
const camEase = (p) => { const q = clamp(p); return q < 0.5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2; };
const globeEase = (p) => { const q = clamp(p); const quint = q < 0.5 ? 16 * q * q * q * q * q : 1 - Math.pow(-2 * q + 2, 5) / 2; return lerp(camEase(q), quint, 0.55); };

/** Default globe intro timings (seconds): calm rotation + slow zoom-in + clear destination hold. */
export const GLOBE_DEFAULTS = {
  duration: 8.0,
  leadIn: 0.6,
  spin: 2.6,
  zoom: 2.3,
  hold: 2.5,
  startZoom: 0.95,
  midZoom: 1.24,
  endZoom: 2.25,
};

/** Resolve normalized globe intro timings from optional overrides ({ duration, leadIn, spin, zoom, hold }). */
export function globeTiming(cfg = {}) {
  const hold = Math.max(1.2, Number(cfg.hold ?? GLOBE_DEFAULTS.hold));
  const rawLead = Math.max(0.2, Number(cfg.leadIn ?? GLOBE_DEFAULTS.leadIn));
  const rawSpin = Math.max(1.0, Number(cfg.spin ?? GLOBE_DEFAULTS.spin));
  const rawZoom = Math.max(1.0, Number(cfg.zoom ?? GLOBE_DEFAULTS.zoom));
  const baseMove = rawLead + rawSpin + rawZoom;
  let duration = Number(cfg.duration ?? (baseMove + hold));
  if (!Number.isFinite(duration) || duration < hold + 2.4) duration = baseMove + hold;
  const moveBudget = Math.max(2.4, duration - hold);
  const scale = moveBudget / baseMove;
  const leadIn = +(rawLead * scale).toFixed(3);
  const spin = +(rawSpin * scale).toFixed(3);
  const zoom = +(moveBudget - leadIn - spin).toFixed(3);
  const arriveAt = +(leadIn + spin + zoom).toFixed(3);
  const cardAt = +(leadIn + spin + zoom * 0.55).toFixed(3);
  return {
    duration: +(arriveAt + hold).toFixed(3),
    leadIn,
    spin,
    zoom,
    hold: +hold.toFixed(3),
    arriveAt,
    cardAt,
    startZoom: Number(cfg.startZoom ?? GLOBE_DEFAULTS.startZoom),
    midZoom: Number(cfg.midZoom ?? GLOBE_DEFAULTS.midZoom),
    endZoom: Number(cfg.endZoom ?? GLOBE_DEFAULTS.endZoom),
  };
}

/** Build a calm 4-keyframe globe intro camera (establishing -> eased spin -> slow zoom-in -> steady hold). */
export function buildGlobeCam(t0, fromLL, toLL, cfg = {}) {
  const g0 = globeTiming(cfg);
  const A = LL(fromLL), B = LL(toLL);
  const mid = geoInterpolate(A, B)(0.72);
  return [
    [t0, { at: A, zoom: g0.startZoom, globe: 1 }],
    [+(t0 + g0.leadIn).toFixed(3), { at: A, zoom: g0.startZoom, globe: 1, dur: g0.leadIn }],
    [+(t0 + g0.leadIn + g0.spin).toFixed(3), { at: mid, zoom: g0.midZoom, globe: 1, dur: g0.spin }],
    [+(t0 + g0.arriveAt).toFixed(3), { at: B, zoom: g0.endZoom, globe: 1, dur: g0.zoom }],
  ];
}

function camAt(keys) {
  if (!Array.isArray(keys)) keys = [[0, keys]]; let i = 0; while (i + 1 < keys.length && U >= keys[i + 1][0]) i++;
  const k0 = keys[i], k1 = keys[i + 1]; const A = { at: LL(k0[1].at || [0, 20]), zoom: k0[1].zoom || 1, globe: k0[1].globe || 0 };
  if (!k1 || U <= k0[0]) return A;
  const B = { at: LL(k1[1].at || [0, 20]), zoom: k1[1].zoom || 1, globe: k1[1].globe || 0 };
  const isGlobe = A.globe > 0.5 || B.globe > 0.5;
  const dur = k1[1].dur ?? (isGlobe ? 3.0 : 2.2);
  if (U < k1[0] - dur) return A; // hold until the move starts (move ENDS at the key time)
  const p = clamp((U - k1[0] + dur) / Math.max(0.001, dur));
  const e = isGlobe ? globeEase(p) : camEase(p);
  const at = geoInterpolate(A.at, B.at)(e);
  const hop = isGlobe ? 0 : Math.sin(Math.PI * e) * Math.min(0.45, Math.hypot(A.at[0] - B.at[0], A.at[1] - B.at[1]) / 120);
  return { at, zoom: Math.exp(lerp(Math.log(A.zoom), Math.log(B.zoom), e)) * (1 - hop), globe: lerp(A.globe, B.globe, e) };
}
function makeProj(c, drift, box) {
  const base = W / 6.2, z = c.zoom * (1 + drift);
  if (c.globe > 0.5) return geoOrthographic().rotate([-c.at[0], -c.at[1]]).scale(H * 0.42 * z).translate([W / 2, H / 2]).clipAngle(90);
  return geoNaturalEarth1().rotate([-c.at[0], 0]).center([0, c.at[1]]).scale(base * z).translate([W / 2, H / 2]).clipExtent(box || [[-60, -60], [W + 60, H + 60]]);
}

// ---------------- little world: icons ----------------
function ship(x, y, ang, s, kind, col) { g.save(); g.translate(x, y);
  if (kind === 'galleon') { const dir = Math.cos(ang) >= 0 ? 1 : -1; g.scale(dir * s, s); g.rotate(Math.sin(U * 2.2 + x) * 0.06);
    P.blob([[-22, -4], [22, -4], [16, 6], [-16, 6]]); fill(col || '#5a3a22'); line([[0, -4], [0, -34]], 2, '#4a2e1a'); line([[-12, -4], [-12, -24]], 1.6, '#4a2e1a');
    P.blob([[1, -32], [15, -26], [15, -12], [1, -8]]); fill('#f6ecd2'); P.blob([[-11, -22], [-2, -18], [-2, -8], [-11, -7]]); fill('#f2e6c8'); poly([[0, -34], [8, -37], [0, -40]], '#b8422e');
    g.globalAlpha = 0.5; curve([-26, 8], [0, 12], [26, 8], 1.4, '#6a4a2a'); g.globalAlpha = 1; g.restore(); return; }
  g.rotate(ang); g.scale(s, s);
  g.globalAlpha = 0.45; for (const sd of [-1, 1]) curve([-12, 0], [-40, sd * 6], [-70, sd * 16], 1.6, '#ffffff'); g.globalAlpha = 1;
  P.blob([[-16, -5], [10, -5], [20, 0], [10, 5], [-16, 5]]); fill(kind === 'destroyer' ? '#8a9296' : (col || '#2a3a4a')); rr(-8, -3, 12, 6, 2, kind === 'destroyer' ? '#5a6266' : '#f4efe6'); ell(-2, 0, 2.4, 2.4, '#e2574c');
  g.restore(); }
function plane(x, y, ang, s, col = '#f4f4f2') { g.save(); g.translate(x + 10 * s, y + 14 * s); g.rotate(ang); g.scale(s, s); g.globalAlpha = 0.25; drawPlane('#000000'); g.restore(); g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s); drawPlane(col); g.restore(); }
function drawPlane(c) { P.blob([[-18, -2], [16, -2.4], [22, 0], [16, 2.4], [-18, 2]]); fill(c); poly([[2, -2], [-6, -20], [-11, -20], [-4, -2]], c); poly([[2, 2], [-6, 20], [-11, 20], [-4, 2]], c); poly([[-14, -1.5], [-19, -8], [-21, -8], [-18, -1]], c); poly([[-14, 1.5], [-19, 8], [-21, 8], [-18, 1]], c); }
function carTop(x, y, ang, s, col = '#e2574c', truck = 0) { g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s); const L = truck ? 26 : 16; rr(-L / 2, -5, L, 10, 3, col); rr(truck ? 2 : -1, -4, truck ? 6 : 5, 8, 2, 'rgba(30,40,60,.7)'); if (truck) rr(-L / 2, -5, 16, 10, 1, '#d9d4c6'); g.restore(); }
/** tiny upright walker (people or soldiers): walks in place, faces travel direction */
function walker(x, y, s, dir, ph, col, soldier) { g.save(); g.translate(x, y); g.scale(dir * s, s); const sw = Math.sin(ph) * 0.5;
  line([[0, -9], [-3 * sw * 2, 0]], 1.8, col); line([[0, -9], [3 * sw * 2, 0]], 1.8, col); rr(-2.2, -18, 4.4, 10, 2, col); ell(0, -21, 2.8, 2.8, col);
  if (soldier) { line([[2, -16], [6, -24]], 1.2, col); rr(-3, -24.5, 6, 2, 1, col); } else line([[0, -15], [-3 * sw, -9]], 1.4, col);
  g.restore(); }
function compass(x, y, r, S) { g.save(); g.translate(x, y); g.rotate(Math.sin(U * 0.3) * 0.02); g.globalAlpha = 0.9;
  g.beginPath(); g.arc(0, 0, r, 0, TAU); g.lineWidth = 2; g.strokeStyle = S.ink; g.stroke(); g.beginPath(); g.arc(0, 0, r * 0.86, 0, TAU); g.lineWidth = 1; g.stroke();
  for (let i = 0; i < 16; i++) { const a = i * TAU / 16, L = i % 4 === 0 ? r * 1.15 : i % 2 ? r * 0.55 : r * 0.8, w = i % 4 === 0 ? 0.16 : 0.1; poly([[0, 0], [Math.cos(a - w) * L * 0.3, Math.sin(a - w) * L * 0.3], [Math.cos(a) * L, Math.sin(a) * L], [Math.cos(a + w) * L * 0.3, Math.sin(a + w) * L * 0.3]], i % 2 ? rgba(S.ink, 0.5) : S.ink); }
  ell(0, 0, r * 0.08, r * 0.08, S.paper); text('N', 0, -r * 1.35, r * 0.32, S.ink, { font: FONT.roman || FONT.head }); g.restore(); }

// ---------------- path helpers ----------------
function sample(proj, path, n = 60) { const out = []; for (let i = 0; i + 1 < path.length; i++) { const f = geoInterpolate(LL(path[i]), LL(path[i + 1])); for (let k = 0; k < n; k++) { const p = proj(f(k / n)); if (p) out.push(p); } } const last = proj(LL(path[path.length - 1])); if (last) out.push(last); return out; }
function along(pts, d) { let acc = 0; for (let i = 1; i < pts.length; i++) { const sl = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (acc + sl >= d) { const k = (d - acc) / (sl || 1); return [lerp(pts[i - 1][0], pts[i][0], k), lerp(pts[i - 1][1], pts[i][1], k), Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0])]; } acc += sl; } const n = pts.length - 1; return [pts[n][0], pts[n][1], n ? Math.atan2(pts[n][1] - pts[n - 1][1], pts[n][0] - pts[n - 1][0]) : 0]; }
const plen = (pts) => { let a = 0; for (let i = 1; i < pts.length; i++) a += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return a; };
const strokeUpTo = (pts, d, w, col, dash) => { if (pts.length < 2) return; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); let acc = 0; for (let i = 1; i < pts.length; i++) { const sl = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (acc + sl > d) { const k = (d - acc) / sl; g.lineTo(lerp(pts[i - 1][0], pts[i][0], k), lerp(pts[i - 1][1], pts[i][1], k)); break; } g.lineTo(pts[i][0], pts[i][1]); acc += sl; } g.lineWidth = w; g.strokeStyle = col; g.lineCap = 'round'; g.lineJoin = 'round'; g.setLineDash(dash || []); g.stroke(); g.setLineDash([]); };
/** fat tapered campaign arrow along screen points up to distance d */
function bigArrow(pts, d, w, col, S) { const L = Math.min(d, plen(pts)); if (L < 4) return; const n = 40, Lp = [], Rp = []; for (let i = 0; i <= n; i++) { const dd = L * i / n, [x, y, a] = along(pts, dd), ww = w * (0.45 + 0.55 * (i / n)) * (i > n - 6 ? 0.7 : 1); Lp.push([x + Math.sin(a) * ww / 2, y - Math.cos(a) * ww / 2]); Rp.push([x - Math.sin(a) * ww / 2, y + Math.cos(a) * ww / 2]); }
  const [hx, hy, ha] = along(pts, L), head = [[hx + Math.cos(ha) * w * 1.1, hy + Math.sin(ha) * w * 1.1], [hx + Math.sin(ha) * w * 1.05, hy - Math.cos(ha) * w * 1.05], [hx - Math.sin(ha) * w * 1.05, hy + Math.cos(ha) * w * 1.05]];
  const path = () => { g.beginPath(); Lp.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.lineTo(head[1][0], head[1][1]); g.lineTo(head[0][0], head[0][1]); g.lineTo(head[2][0], head[2][1]); for (let i = Rp.length - 1; i >= 0; i--) g.lineTo(Rp[i][0], Rp[i][1]); g.closePath(); };
  g.save(); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 14; g.shadowOffsetY = 6; path(); const gr = g.createLinearGradient(pts[0][0], pts[0][1], hx, hy); gr.addColorStop(0, rgba(col, 0.25)); gr.addColorStop(1, rgba(col, 0.92)); g.fillStyle = gr; g.fill(); g.restore();
  path(); g.lineWidth = 2; g.strokeStyle = rgba(shade(col, -0.5), 0.9); g.stroke(); }

/**
 * map(o) — full-frame animated map (draw inside a shot with cam null). o:
 *  t0, t1, style 'parchment'|'atlas'|'war', cam [[t, { at: 'Pakistan'|'Karachi'|[lon,lat], zoom, globe: 1 (orthographic), dur }], ...]
 *  highlight [{ c: 'Pakistan', col, t0, label: true }]   draw [{ c: 'India', t0, dur }] (border draws on)
 *  labels [{ text, at, t0, size, kind: 'country'|'city'|'sea' }]   cities [{ at: 'Karachi', name, t0, cap }]
 *  routes [{ path: ['Karachi', [60, 20], 'Dubai'], kind: 'ship'|'plane'|'car'|'truck'|'troops'|'people'|'arrow'|'line', t0, t1, col, n, loop, w }]
 *  fronts [{ path, t0, dur, col }]   blasts [{ at, t0 }]   units [{ at, to, t0, t1, side: 'red'|'blue', label }]
 *  traffic { ships, planes, cars, people } — ambient life spread over the view (seeded)   title { text, sub, t0 }   legend [{ col, text }]
 */
export function map(o) { ui(() => { const sty = { parchment: 'table', atlas: 'globe' }[o.style] || o.style || 'globe', S = { ...MAPSTYLES[sty], ...(o.pal || {}) }, a = o.t1 ? Math.min(rp(o.t0, o.t0 + 0.3), 1 - rp(o.t1 - 0.3, o.t1)) : rp(o.t0 - 0.01, o.t0 + 0.25); if (a <= 0) return;
  g.save(); g.globalAlpha = a;
  const c = camAt(o.cam || [[o.t0, { at: [20, 25], zoom: 1 }]]); if (sty === 'globe') c.globe = 1; const proj = makeProj(c, rp(o.t0, o.t0 + 10) * 0.025, sty === 'table' ? [[PX0, PY0], [PX1, PY1]] : null), res = c.zoom > 2.2 || c.globe > 0.5 ? '50m' : '110m', DD = D[res], pth = geoPath(proj, g), sc = proj.scale() / (W / 6.2);
  const icon = clamp(0.7 + sc * 0.08, 0.7, 2.2);
  // paper / sea
  if (sty === 'table') drawTable(S); else { P.rr(0, 0, W, H, 0); fill(S.paper); }
  if (sty === 'globe') { const gb = g.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, W * 0.7); gb.addColorStop(0, '#22406a'); gb.addColorStop(1, '#0a1426'); g.fillStyle = gb; g.fillRect(0, 0, W, H); const Rs = rng(3); for (let i = 0; i < 120; i++) ell(Rs() * W, Rs() * H, 1 + Rs() * 1.4, 1 + Rs() * 1.4, rgba('#ffffff', 0.15 + 0.5 * Rs() * (0.6 + 0.4 * Math.sin(U * 2 + i))));
    g.save(); g.shadowColor = 'rgba(120,200,255,.75)'; g.shadowBlur = 60; g.beginPath(); pth({ type: 'Sphere' }); fill('#2f86c8'); g.restore();
    const r0 = proj.scale(), gr = g.createRadialGradient(W / 2 - r0 * 0.35, H / 2 - r0 * 0.4, r0 * 0.1, W / 2, H / 2, r0); gr.addColorStop(0, '#5fb4ea'); gr.addColorStop(0.6, '#2a7bbd'); gr.addColorStop(1, '#14457a'); g.beginPath(); pth({ type: 'Sphere' }); g.fillStyle = gr; g.fill(); }
  else if (sty === 'table') { g.save(); P.rr(PX0, PY0, PX1 - PX0, PY1 - PY0, 4); g.clip(); fill(S.sea); }
  else { P.rr(0, 0, W, H, 0); const gr = g.createRadialGradient(W / 2, H / 2, 100, W / 2, H / 2, W * 0.75); gr.addColorStop(0, S.sea); gr.addColorStop(1, S.sea2 || shade(S.sea, -0.12)); g.fillStyle = gr; g.fill(); }
  g.beginPath(); pth(geoGraticule10()); g.lineWidth = 1; g.strokeStyle = S.grat; g.stroke();
  // coast water-lining (classic ripples) + land shadow for depth
  if (sty === 'table') for (let i = 4; i >= 1; i--) { g.beginPath(); pth(DD.land); g.lineWidth = i * 6 * clamp(sc * 0.4, 0.6, 1.1); g.strokeStyle = rgba(S.coast, 0.06 + (4 - i) * 0.03); g.stroke(); }
  else if (sty === 'war') { g.save(); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 18; g.shadowOffsetY = 8; g.beginPath(); pth(DD.land); fill(S.land); g.restore(); }
  g.beginPath(); pth(DD.land); fill(S.land);
  if (sty === 'globe') { g.save(); g.beginPath(); pth(DD.land); g.clip(); g.filter = `blur(${clamp(proj.scale() * 0.035, 4, 40)}px)`;
    for (const f of JUNGLE) { g.beginPath(); pth(f); fill('#3f8f3c'); } for (const f of BOREAL) { g.beginPath(); pth(f); fill('#4d8f5a'); } g.globalAlpha = a * 0.9; for (const f of DESERT) { g.beginPath(); pth(f); fill('#dcc27e'); } g.globalAlpha = a;
    g.filter = 'none'; for (const n of ['Greenland', 'Antarctica']) { const f = byName(res, n); if (f) { g.beginPath(); pth(f); fill('#f2f6f8'); } } g.restore(); }
  if (S.fills) DD.countries.forEach((f, i) => { g.beginPath(); pth(f); fill(S.fills[(i * 7 + (f.id | 0)) % S.fills.length]); });
  // highlights (wash in) — watercolour edge on parchment, flat + inner glow elsewhere
  for (const h of o.highlight || []) { const f = byName(res, h.c); if (!f) continue; const k = smooth(rp(h.t0 ?? o.t0, (h.t0 ?? o.t0) + 0.6)) * (h.t1 ? 1 - rp(h.t1 - 0.3, h.t1) : 1); if (k <= 0) continue; const col = h.col || S.hi[0], pulse = h.pulse ? 0.12 * Math.sin(U * 4) : 0;
    g.save(); g.globalAlpha = a * k * (sty === 'table' ? 0.55 : 0.85) + pulse; g.beginPath(); pth(f); fill(col); g.restore();
    g.save(); g.beginPath(); pth(f); g.clip(); g.shadowColor = shade(col, -0.4); g.shadowBlur = 26; g.beginPath(); pth(f); g.rect(-9999, -9999, 30000, 30000); g.fillStyle = 'rgba(0,0,0,.5)'; g.globalAlpha = a * k * 0.5; g.fill('evenodd'); g.restore();
    g.beginPath(); pth(f); g.lineWidth = 2.6; g.strokeStyle = rgba(shade(col, -0.45), k * a); g.stroke(); }
  // borders + coast
  g.beginPath(); pth(DD.borders); g.lineWidth = S.borderW; g.strokeStyle = rgba(S.border, sty === 'war' ? 0.55 : sty === 'globe' ? 0.35 : 0.9); g.setLineDash(S.dash || []); g.stroke(); g.setLineDash([]);
  g.beginPath(); pth(DD.coast); g.lineWidth = 1.4; g.strokeStyle = rgba(S.coast, 0.85); g.stroke();
  if (sty === 'globe') { const r0 = proj.scale(); g.save(); g.beginPath(); pth({ type: 'Sphere' }); g.clip();
    for (let i = 0; i < 14; i++) { const ll = [((U * 3 + i * 47) % 360) - 180, -55 + (i * 37) % 110], cl = proj(ll); if (cl && geoDistance(ll, c.at) < 1.35) { g.globalAlpha = a * 0.22; g.filter = `blur(${r0 * 0.018}px)`; for (let k = 0; k < 3; k++) ell(cl[0] + (k - 1) * r0 * 0.07, cl[1] + (k % 2) * r0 * 0.015, r0 * 0.07, r0 * 0.028, '#ffffff'); g.filter = 'none'; g.globalAlpha = a; } }
    const sh = g.createRadialGradient(W / 2 - r0 * 0.4, H / 2 - r0 * 0.45, r0 * 0.05, W / 2, H / 2, r0 * 1.02); sh.addColorStop(0, 'rgba(255,255,255,.22)'); sh.addColorStop(0.35, 'rgba(255,255,255,0)'); sh.addColorStop(0.75, 'rgba(5,15,40,.18)'); sh.addColorStop(1, 'rgba(5,15,40,.62)'); g.fillStyle = sh; g.fillRect(0, 0, W, H);
    g.restore(); g.beginPath(); pth({ type: 'Sphere' }); g.lineWidth = 3; g.strokeStyle = 'rgba(160,220,255,.55)'; g.stroke(); }
  // border draw-on (traced with a bright line, dash offset)
  for (const d of o.draw || []) { const f = byName(res, d.c); if (!f) continue; const k = easeIO(rp(d.t0, d.t0 + (d.dur || 1.6))); if (k <= 0) continue; g.save(); g.beginPath(); pth(f); g.setLineDash([4000 * k, 4000]); g.lineWidth = 4; g.strokeStyle = d.col || S.hi[0]; g.shadowColor = d.col || S.hi[0]; g.shadowBlur = 12; g.stroke(); g.restore(); }
  // ambient traffic (seeded, cached per shot): ships on sea lanes, planes, cars + people on land
  const life = o.traffic ?? { ships: 4, planes: 1, cars: 3, people: 2 }, R = rng((o.seed || 7) + Math.floor(o.t0 * 10));
  const inv = proj.invert, inDisk = (x, y) => sty !== 'globe' || Math.hypot(x - W / 2, y - H / 2) < proj.scale() * 0.9, seaPt = (x, y) => { if (!inDisk(x, y)) return false; const ll = inv([x, y]); return ll && isFinite(ll[0]) && !geoContains(D['110m'].land, ll); };
  const T0 = o.t0;
  for (let i = 0; i < (life.ships || 0); i++) { const y = H * (0.15 + R() * 0.7), x0 = W * R(); let ok = seaPt(x0, y); const dir = R() < 0.5 ? -1 : 1, sp = 18 + R() * 22, x = ((x0 + dir * (U - T0) * sp) % (W + 200) + W + 200) % (W + 200) - 100; if (ok && seaPt(x, y)) ship(x, y + Math.sin(U + i) * 2, dir > 0 ? 0 : Math.PI, icon * 0.9, S.ship, S.hi[i % S.hi.length]); }
  for (let i = 0; i < (life.planes || 0); i++) { const y0 = H * (0.1 + R() * 0.8), ang = (R() - 0.5) * 0.6 + (R() < 0.5 ? 0 : Math.PI), sp = 120 + R() * 80, d = ((U - T0) * sp + R() * W) % (W + 600) - 300, x = (Math.cos(ang) > 0 ? d : W - d), y = y0 + Math.sin(ang) * d * 0.4; if (!inDisk(x, y)) continue; g.globalAlpha = a * 0.5; line([[x - Math.cos(ang) * 160, y - Math.sin(ang) * 160 * 0.4], [x, y]], 2, 'rgba(255,255,255,.7)'); g.globalAlpha = a; plane(x, y, Math.atan2(Math.sin(ang) * 0.4, Math.cos(ang)), icon * 0.8, o.style === 'war' ? '#c9c4b0' : '#f8f8f6'); }
  for (let i = 0; i < (life.cars || 0) + (life.people || 0); i++) { const x = W * (0.1 + R() * 0.8), y = H * (0.15 + R() * 0.7), ang = R() * TAU; if (!inDisk(x, y) || seaPt(x, y)) continue; const run = Math.sin((U - T0) * 0.3 + i) * 60; const px = x + Math.cos(ang) * run, py = y + Math.sin(ang) * run * 0.5;
    if (i < (life.cars || 0)) carTop(px, py, ang + (Math.cos((U - T0) * 0.3 + i) < 0 ? Math.PI : 0), icon * 0.8, S.hi[(i + 2) % S.hi.length], i % 3 === 0); else for (let k = 0; k < 3; k++) walker(px + k * 9, py + (k % 2) * 4, icon * 0.9, Math.cos((U - T0) * 0.3 + i) >= 0 ? 1 : -1, U * 8 + k, S.fig, 0); }
  // routes: trail + moving units
  for (const r of o.routes || []) { const pts = sample(proj, r.path), L = plen(pts), t1 = r.t1 ?? r.t0 + 3; if (L < 2 || U < r.t0) continue; let p = easeIO(clamp((U - r.t0) / (t1 - r.t0))); if (r.loop) p = ((U - r.t0) / (t1 - r.t0)) % 1; const d = L * p, col = r.col || S.hi[0];
    if (r.kind === 'arrow') { bigArrow(pts, d, (r.w || 34) * clamp(sc * 0.5, 0.6, 1.6), col, S); continue; }
    strokeUpTo(pts, d, r.kind === 'plane' ? 2.4 : 3, rgba(col, 0.85), r.kind === 'line' ? [] : [10, 8]);
    const n = r.n || (r.kind === 'troops' ? 9 : r.kind === 'people' ? 6 : 1), sp = r.kind === 'troops' || r.kind === 'people' ? 14 * icon : 0;
    for (let k = 0; k < n; k++) { const dk = d - k * (sp || 40) * (r.kind === 'plane' || r.kind === 'ship' ? (k ? 2 : 0) : 1); if (dk < 0) continue; const [x, y, an] = along(pts, dk), rowOff = (r.kind === 'troops' ? ((k % 3) - 1) * 7 * icon : 0);
      if (r.kind === 'ship') ship(x, y, an, icon * 1.15, S.ship, col); else if (r.kind === 'plane') { const lift = Math.sin(Math.PI * p) * 18; plane(x, y - lift, an, icon * 1.2, o.style === 'war' ? '#c9c4b0' : '#ffffff'); }
      else if (r.kind === 'car' || r.kind === 'truck') carTop(x, y, an, icon * 1.1, col, r.kind === 'truck'); else if (r.kind === 'troops') walker(x - Math.sin(an) * rowOff, y + Math.cos(an) * rowOff, icon * 1.1, Math.cos(an) >= 0 ? 1 : -1, U * 10 + k * 1.3, o.style === 'war' ? '#d8d0b4' : S.fig, 1); else if (r.kind === 'people') walker(x, y + (k % 2) * 5, icon, Math.cos(an) >= 0 ? 1 : -1, U * 8 + k * 2, S.fig, 0);
      else { ell(x, y, 6, 6, col); } } }
  for (const f of o.fronts || []) { const pts = sample(proj, f.path), L = plen(pts) * easeIO(rp(f.t0, f.t0 + (f.dur || 1.2))), col = f.col || S.hi[0]; strokeUpTo(pts, L, 4, col); for (let dd = 12; dd < L; dd += 26) { const [x, y, an] = along(pts, dd); poly([[x + Math.cos(an) * 7, y + Math.sin(an) * 7], [x - Math.cos(an) * 7, y - Math.sin(an) * 7], [x + Math.sin(an) * 12, y - Math.cos(an) * 12]], col); } }
  for (const u of o.units || []) { const k = rp(u.t0, u.t0 + 0.3); if (k <= 0) continue; const at = u.to ? geoInterpolate(LL(u.at), LL(u.to))(easeIO(rp(u.t0 + 0.3, u.t1 || u.t0 + 2))) : LL(u.at), p = proj(at); if (!p) continue; const col = u.side === 'blue' ? '#2e6bc0' : '#c0392b', s = icon * 1.1 * easeOut(k);
    g.save(); g.translate(p[0], p[1]); g.scale(s, s); g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 8; rr(-26, -17, 52, 34, 3, '#f2ede0'); g.shadowBlur = 0; rr(-26, -17, 52, 34, 3, rgba(col, 0.25)); g.lineWidth = 2.4; g.strokeStyle = col; g.strokeRect(-26, -17, 52, 34); line([[-26, -17], [26, 17]], 2, col); line([[26, -17], [-26, 17]], 2, col); if (u.label) text(u.label, 0, -26, 16, S.label, { font: FONT.mono }); g.restore(); }
  for (const b of o.blasts || []) { const k = rp(b.t0, b.t0 + 1.2); if (k <= 0 || k >= 1) continue; const p = proj(LL(b.at)); if (!p) continue; glow(p[0], p[1], 160 * icon * (0.4 + k), '#ffb04a', 0.9 * (1 - k)); for (let i = 0; i < 7; i++) { const an = i * TAU / 7 + b.t0, rr2 = 30 * icon * easeOut(k); ell(p[0] + Math.cos(an) * rr2, p[1] + Math.sin(an) * rr2 - k * 20, 14 * icon * (1 - k * 0.5), 14 * icon * (1 - k * 0.5), rgba('#5a5048', 0.6 * (1 - k))); } }
  for (const ci of o.cities || []) { const k = rp(ci.t0 ?? o.t0, (ci.t0 ?? o.t0) + 0.3); if (k <= 0) continue; const p = proj(LL(ci.at || ci.name)); if (!p) continue; const r = (ci.cap ? 9 : 6) * clamp(icon, 0.8, 1.4);
    const rg = ((U - (ci.t0 ?? o.t0)) % 1.6) / 1.6; g.beginPath(); g.arc(p[0], p[1], r + rg * 26, 0, TAU); g.lineWidth = 2; g.strokeStyle = rgba(S.hi[0], 0.6 * (1 - rg) * k); g.stroke();
    if (sty === 'table') { ell(p[0] + 5, p[1] + 4, 7, 4, 'rgba(40,25,10,.35)'); line([[p[0], p[1]], [p[0] - 3, p[1] - 14]], 2, '#8a8a8a'); ell(p[0] - 4, p[1] - 18, 9, 9, ci.cap ? '#c0392b' : '#d8573a'); ell(p[0] - 6, p[1] - 21, 3, 3, 'rgba(255,255,255,.7)'); }
    else if (ci.cap) { poly([0, 1, 2, 3, 4].flatMap((i) => [[p[0] + Math.cos(-Math.PI / 2 + i * TAU / 5) * r * 1.3, p[1] + Math.sin(-Math.PI / 2 + i * TAU / 5) * r * 1.3], [p[0] + Math.cos(-Math.PI / 2 + (i + 0.5) * TAU / 5) * r * 0.55, p[1] + Math.sin(-Math.PI / 2 + (i + 0.5) * TAU / 5) * r * 0.55]]), S.ink); } else { ell(p[0], p[1], r, r, S.ink); ell(p[0], p[1], r * 0.5, r * 0.5, S.paper); }
    if (ci.name !== '') label(ci.name || ci.at, p[0] + 14, p[1] - 12, 26, S, k, 'city'); }
  for (const h of o.highlight || []) if (h.label !== false) { const f = byName(res, h.c); if (!f) continue; const p = proj(cent(f)); if (p) label(h.text || f.properties.name, p[0], p[1], h.size || 40, S, smooth(rp((h.t0 ?? o.t0) + 0.3, (h.t0 ?? o.t0) + 0.8)), 'country'); }
  for (const l of o.labels || []) { const p = proj(LL(l.at)); if (p) label(l.text, p[0], p[1], l.size || 34, S, smooth(rp(l.t0 ?? o.t0, (l.t0 ?? o.t0) + 0.4)), l.kind || 'country'); }
  // frame furniture per style
  if (sty === 'table') { g.restore(); tableProps(S, o); }
  if (sty === 'war') { g.globalAlpha = 0.06; for (let y = 0; y < H; y += 4) rr(0, y, W, 1, 0, '#000000'); g.globalAlpha = a; const v = g.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, W * 0.7); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.55)'); g.fillStyle = v; g.fillRect(0, 0, W, H); text('SECRET', W - 140, 70, 26, rgba('#c0392b', 0.8), { font: FONT.type }); }
  if (o.legend) { const x = 70, y = H - 70 - o.legend.length * 44; rr(x - 20, y - 30, 360, o.legend.length * 44 + 30, 8, sty === 'war' ? 'rgba(10,14,18,.75)' : rgba(S.paper, 0.9)); o.legend.forEach((l, i) => { const k = rp((l.t0 ?? o.t0) + i * 0.1, (l.t0 ?? o.t0) + i * 0.1 + 0.3); g.globalAlpha = a * k; rr(x, y + i * 44 - 10, 34, 22, 4, l.col); text(l.text, x + 52, y + i * 44 + 1, 22, S.label, { font: FONT[S.lfont] || FONT.bub, align: 'left' }); }); g.globalAlpha = a; }
  if (o.title) { const k = easeOut(rp(o.title.t0 ?? o.t0, (o.title.t0 ?? o.t0) + 0.5)); if (k > 0) { const tf = FONT[S.font] || FONT.head, tw2 = tw(o.title.text, 54, tf) + 120, x = W / 2, y = 90 + (1 - k) * -40; g.globalAlpha = a * k;
    if (sty === 'table') { g.save(); g.translate(x, y); g.rotate(-0.012); g.shadowColor = 'rgba(40,25,10,.35)'; g.shadowBlur = 12; g.shadowOffsetY = 5; rr(-tw2 / 2, -44, tw2, 80, 3, '#f7f0dc'); g.restore(); rr(x - 60, y - 54, 120, 22, 2, 'rgba(240,230,200,.75)'); }
    else if (false) { P.blob([[x - tw2 / 2 - 50, y - 10], [x - tw2 / 2, y - 44], [x + tw2 / 2, y - 44], [x + tw2 / 2 + 50, y - 10], [x + tw2 / 2, y + 30], [x - tw2 / 2, y + 30]]); fill('#efe0bb'); g.lineWidth = 2; g.strokeStyle = S.ink; g.stroke(); }
    else if (sty === 'war') { rr(x - tw2 / 2, y - 44, tw2, 80, 2, 'rgba(10,14,18,.8)'); g.lineWidth = 2; g.strokeStyle = '#c0392b'; g.strokeRect(x - tw2 / 2 + 6, y - 38, tw2 - 12, 68); } else { rr(x - tw2 / 2, y - 44, tw2, 80, 10, rgba('#ffffff', 0.92)); rr(x - tw2 / 2, y + 30, tw2, 6, 0, S.hi[0]); }
    text(o.title.text, x, y - 2, 54, sty === 'globe' ? '#1a2a40' : S.label, { font: tf, sp: sty === 'globe' ? 4 : 2 }); if (o.title.sub) text(o.title.sub, x, y + 60, 24, sty === 'globe' ? '#e8f0ff' : S.label, { font: FONT[S.lfont] || FONT.bub }); } }
  g.restore(); }); }
function label(s, x, y, size, S, k, kind) { if (k <= 0) return; g.save(); g.globalAlpha *= k; const f = kind === 'sea' ? FONT.serif : kind === 'city' ? (FONT[S.lfont] || FONT.bub) : (FONT[S.font] || FONT.head), up = kind === 'country' ? s.toUpperCase() : s, yy = y + (1 - k) * 10;
  g.font = `${size}px ${f}`; g.textAlign = kind === 'city' ? 'left' : 'center'; g.textBaseline = 'middle'; g.letterSpacing = kind === 'country' ? '3px' : '0px'; g.lineJoin = 'round'; g.lineWidth = Math.max(3, size * 0.16);
  g.strokeStyle = S.halo || rgba(S.paper, 0.85); g.strokeText(up, x, yy); g.fillStyle = S.label; g.fillText(up, x, yy); g.letterSpacing = '0px'; g.restore(); }

// ---------------- table style: paper map lying on a warm (not too wooden) table ----------------
const PX0 = 150, PY0 = 92, PX1 = W - 150, PY1 = H - 92;
function drawTable(S) {
  const gt = g.createLinearGradient(0, 0, W, H); gt.addColorStop(0, '#9a6c48'); gt.addColorStop(1, '#6e4a32'); g.fillStyle = gt; g.fillRect(0, 0, W, H);
  const Rg = rng(11); g.save(); g.globalAlpha = 0.12; for (let i = 0; i < 46; i++) { const y = Rg() * H, amp = 6 + Rg() * 14; g.beginPath(); for (let x = -20; x <= W + 20; x += 40) g.lineTo(x, y + Math.sin(x * 0.004 + i) * amp); g.lineWidth = 1 + Rg() * 2.5; g.strokeStyle = Rg() < 0.5 ? '#4a2e1c' : '#c89a70'; g.stroke(); } g.restore();
  for (const y of [H * 0.31, H * 0.69]) { rr(0, y, W, 2, 0, 'rgba(40,24,14,.35)'); rr(0, y + 2, W, 1, 0, 'rgba(255,220,180,.12)'); }
  const lamp = g.createRadialGradient(W * 0.3, H * 0.2, 50, W * 0.3, H * 0.2, W * 0.9); lamp.addColorStop(0, 'rgba(255,228,180,.28)'); lamp.addColorStop(1, 'rgba(20,10,5,.35)'); g.fillStyle = lamp; g.fillRect(0, 0, W, H);
  g.save(); g.shadowColor = 'rgba(30,15,5,.55)'; g.shadowBlur = 40; g.shadowOffsetX = 14; g.shadowOffsetY = 22; rr(PX0, PY0, PX1 - PX0, PY1 - PY0, 4, S.paper); g.restore();
}
function paperFinish() {
  // aged edges, fold creases, light from the lamp, curled corner
  g.save(); P.rr(PX0, PY0, PX1 - PX0, PY1 - PY0, 4); g.clip();
  const e = g.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, W * 0.62); e.addColorStop(0, 'rgba(120,85,40,0)'); e.addColorStop(1, 'rgba(120,85,40,.28)'); g.fillStyle = e; g.fillRect(0, 0, W, H);
  for (const fx of [1 / 3, 2 / 3]) { const x = lerp(PX0, PX1, fx), gf = g.createLinearGradient(x - 26, 0, x + 26, 0); gf.addColorStop(0, 'rgba(255,255,255,0)'); gf.addColorStop(0.48, 'rgba(255,250,235,.22)'); gf.addColorStop(0.52, 'rgba(90,60,30,.16)'); gf.addColorStop(1, 'rgba(90,60,30,0)'); g.fillStyle = gf; g.fillRect(x - 26, PY0, 52, PY1 - PY0); }
  { const y = (PY0 + PY1) / 2, gf = g.createLinearGradient(0, y - 22, 0, y + 22); gf.addColorStop(0, 'rgba(255,255,255,0)'); gf.addColorStop(0.48, 'rgba(255,250,235,.2)'); gf.addColorStop(0.52, 'rgba(90,60,30,.14)'); gf.addColorStop(1, 'rgba(90,60,30,0)'); g.fillStyle = gf; g.fillRect(PX0, y - 22, PX1 - PX0, 44); }
  const lt = g.createLinearGradient(PX0, PY0, PX1, PY1); lt.addColorStop(0, 'rgba(255,240,210,.16)'); lt.addColorStop(1, 'rgba(60,35,15,.12)'); g.fillStyle = lt; g.fillRect(0, 0, W, H);
  g.restore(); g.lineWidth = 2; g.strokeStyle = 'rgba(110,80,50,.5)'; g.strokeRect(PX0 + 30, PY0 + 30, PX1 - PX0 - 60, PY1 - PY0 - 60);
  P.poly([[PX1, PY1 - 70], [PX1 - 70, PY1], [PX1, PY1]]); fill('#7a5236'); P.poly([[PX1, PY1 - 70], [PX1 - 70, PY1], [PX1 - 58, PY1 - 58]]); const cg = g.createLinearGradient(PX1 - 70, PY1 - 70, PX1, PY1); cg.addColorStop(0, '#fbf3df'); cg.addColorStop(1, '#d9c9a4'); g.fillStyle = cg; g.fill();
}
function tableProps(S, o) {
  paperFinish();
  // brass compass over the bottom-left corner
  if (o.compass !== false) { const x = o.legend ? PX0 + 30 : PX0 + 40, y = o.legend ? PY0 + 40 : PY1 - 20, r = 92; g.save(); g.shadowColor = 'rgba(30,15,5,.5)'; g.shadowBlur = 20; g.shadowOffsetY = 10; ell(x, y, r, r, '#b8893a'); g.restore(); const gr = g.createRadialGradient(x - 30, y - 30, 5, x, y, r); gr.addColorStop(0, '#f2d58a'); gr.addColorStop(1, '#8a6224'); g.fillStyle = gr; P.ell(x, y, r, r); g.fill(); ell(x, y, r * 0.8, r * 0.8, '#f4ecd6'); compass(x, y, r * 0.62, { ...S, ink: '#4e3a28', paper: '#f4ecd6' }); g.save(); g.globalAlpha = 0.25; ell(x - 26, y - 30, 34, 18, '#ffffff', -0.6); g.restore(); }
  // pencil top-right
  g.save(); g.translate(PX1 - 120, PY0 + 6); g.rotate(-0.35); g.shadowColor = 'rgba(30,15,5,.45)'; g.shadowBlur = 10; g.shadowOffsetY = 8; rr(-150, -9, 260, 18, 3, '#e2a93a'); g.restore(); g.save(); g.translate(PX1 - 120, PY0 + 6); g.rotate(-0.35); rr(-150, -9, 260, 6, 2, '#f2c45a'); poly([[110, -9], [146, 0], [110, 9]], '#e8cfa6'); poly([[134, -3], [146, 0], [134, 3]], '#3a3a3a'); rr(-168, -9, 20, 18, 3, '#d47a8a'); rr(-150, -9, 8, 18, 0, '#c9c9c9'); g.restore();
}
