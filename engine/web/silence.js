// Documentary "silent beat" visuals: during a [silence: ...] the narrator stops and
// these scenes carry the moment together with the SFX. All times are relative to the
// start of the silence (dt), so pass dt from the shot callback.
// Keep every scene tasteful: flashes, smoke and dust, no gore, no insignia.
import {
  g, W, H, TAU, clamp, lerp, smooth, hsh, shade, rgba,
  P, rr, ell, poly, line, vgrad, glow, cshadow,
  back, put, front, glowL, dof, ui,
} from './core.js';
import * as C from './rig.js';
import * as W2 from './ww2_world.js';
import { skyPass, landscapePan, weatherOverlay } from './broll.js';
import actions from './actions.json' with { type: 'json' };
import { outdoorAction } from './outdoor_actions.js';

export const SILENCE_VISUALS = {
  bomber_flyover: 'bomber', plane_pass: 'bomber', bomb_whistle: 'bomber',
  explosion_near: 'bomber', explosion_far: 'bomber', artillery_distant: 'artillery',
  rifle_volley: 'firefight', machine_gun_burst: 'firefight', firefight_ambience: 'firefight',
  stone_drag: 'stone', rope_creak: 'stone', crowd_heave: 'stone', grunts: 'stone', heavy_breathing: 'stone',
  footsteps_march: 'march', horse_gallop: 'gallop', sword_clash: 'battle', crowd_battle_cry: 'battle',
  sea_waves: 'sea', boat_engine: 'sea', wind: 'wind', fire_crackle: 'fire',
  ...Object.fromEntries(actions.flatMap(action => action.keys.map(key => [key, action.id]))),
  ...Object.fromEntries(actions.map(action => [action.id, action.id])),
  ...Object.fromEntries(actions.map(action => [action.sfx.map(([name]) => name).join(','), action.id])),
};

/** Pick a visual from SFX cue names (strings or {name}). */
export function visualForSfx(sfx = []) {
  const sequence = sfx.map(c => typeof c === 'string' ? c : c?.name).join(',');
  if (SILENCE_VISUALS[sequence]) return SILENCE_VISUALS[sequence];
  for (const c of sfx) {
    const n = typeof c === 'string' ? c : c && c.name;
    if (n && SILENCE_VISUALS[n]) return SILENCE_VISUALS[n];
  }
  return 'wind';
}

export function bomberPlane(x, y, s, col, phase, alpha = 1, heavy = false) {
  g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha *= alpha;
  const dark = shade(col, -0.25), lite = shade(col, 0.18);
  // far wing (behind fuselage)
  const wing = heavy ? [[-52,-6],[47,-6],[44,-152],[-19,-152]] :
    [[-30,-6],[30,-12],[70,-118],[20,-122],[-60,-10]];
  poly(wing, dark);
  // tail plane and fin
  poly([[-190, -4], [-150, -10], [-140, -44], [-176, -40]], dark);
  poly([[-206, 2], [-176, -86], [-140, -90], [-128, -6]], col);
  poly([[-196, 0], [-236, -16], [-226, 8], [-186, 12]], dark);
  // fuselage
  g.beginPath();
  g.moveTo(-196, 4);
  g.quadraticCurveTo(-150, -30, -40, -34);
  g.quadraticCurveTo(90, -36, 170, -16);
  g.quadraticCurveTo(206, -2, 196, 14);
  g.quadraticCurveTo(150, 34, 40, 34);
  g.quadraticCurveTo(-120, 32, -196, 14);
  g.closePath();
  g.fillStyle = col; g.fill();
  g.lineWidth = 4; g.strokeStyle = '#1a1418'; g.lineJoin = 'round'; g.stroke();
  // belly shading
  g.save(); g.clip();
  poly([[-200, 16], [210, 12], [210, 40], [-200, 40]], rgba('#000000', 0.18));
  g.restore();
  // cockpit glass and nose
  poly([[128, -22], [160, -16], [156, -4], [124, -8]], '#8fb3c9');
  if (heavy) {
    poly([[166,-14],[188,-6],[197,5],[194,14],[166,21]], '#b8e0ea');
    line([[165,-14],[165,21]],5,dark);
    line([[166,4],[195,4]],4,dark);
    line([[182,-7],[182,16]],4,dark);
  }
  for (let i = 0; i < 4; i++) rr(-90 + i * 44, -8, 18, 12, 3, '#7d9db3');
  // near wing
  const nearWing = heavy ? [[-52,8],[47,8],[44,152],[-19,152]] :
    [[-40,8],[50,4],[96,120],[30,126],[-80,16]];
  poly(nearWing, lite);
  g.beginPath();
  for (const [wx,wy] of nearWing) g.lineTo(wx,wy);
  g.closePath();
  g.lineWidth = 3.5; g.strokeStyle = '#1a1418'; g.stroke();
  // engines and spinning prop blur
  const engines = heavy ? [[6,-119,.56],[19,-54,.58],[19,54,.58],[6,119,.56]] :
    [[34,-6,.8],[6,30,1]];
  for (const [ex, ey, es] of engines) {
    rr(ex - 10, ey - 16 * es, 70, 32 * es, 12, shade(col, 0.05));
    g.lineWidth = 3; g.strokeStyle = '#1a1418'; g.strokeRect(ex - 10, ey - 16 * es, 70, 32 * es);
    const px = ex + 66, py = ey;
    g.save(); g.translate(px, py);
    g.fillStyle = rgba('#dfe6ec', 0.28);
    g.beginPath(); g.ellipse(0, 0, 9, 62 * es, 0, 0, TAU); g.fill();
    g.rotate(phase + ex);
    g.strokeStyle = rgba('#f2f6f8', 0.55); g.lineWidth = 5;
    for (let k = 0; k < 3; k++) { g.rotate(TAU / 3); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -58 * es); g.stroke(); }
    g.restore();
    ell(px, py, 7, 7, '#20242a');
  }
  g.restore();
}

function bombShape(x, y, ang, s = 1) {
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s);
  // nose down
  g.beginPath();
  g.moveTo(0, 46);
  g.quadraticCurveTo(17, 26, 16, -6);
  g.lineTo(16, -26); g.lineTo(-16, -26); g.lineTo(-16, -6);
  g.quadraticCurveTo(-17, 26, 0, 46);
  g.closePath();
  g.fillStyle = '#3d4038'; g.fill();
  g.lineWidth = 3.5; g.strokeStyle = '#15120f'; g.stroke();
  poly([[-16, -26], [-26, -48], [-8, -30]], '#5a5d52');
  poly([[16, -26], [26, -48], [8, -30]], '#5a5d52');
  rr(-16, -30, 32, 7, 2, '#6b6e60');
  line([[-9, 4], [-9, 22]], 3, rgba('#ffffff', 0.25));
  g.restore();
}

function flashOverlay(strength, col = '#fff3d0') {
  if (strength <= 0.01) return;
  ui(() => { g.fillStyle = rgba(col, Math.min(0.9, strength)); g.fillRect(0, 0, W, H); });
}

function starPoly(cx, cy, r1, r2, n, rot = 0) {
  const pts = [];
  for (let i = 0; i < n * 2; i++) {
    const a = rot + (i * Math.PI) / n, r = i % 2 ? r2 : r1;
    pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
  }
  return pts;
}

/** Big cartoon explosion: ground flash, layered fireball, smoke puff, debris. d = seconds since impact. */
function cartoonExplosion(x, y, d, s = 1) {
  if (d < 0) return;
  put(y + 5, () => {
    g.save(); g.translate(x, y); g.scale(s, s);
    // ground flash / scorch glow
    if (d < 0.5) {
      const k = 1 - d / 0.5;
      ell(0, 6, 260 * (1 - k * 0.4), 50, rgba('#ffb347', 0.55 * k));
    }
    // smoke column and puff (rises and spreads)
    if (d > 0.12) {
      const k = clamp((d - 0.12) / 1.8);
      const rise = 120 + k * 300;
      for (let i = 0; i < 9; i++) {
        const a = -Math.PI * (0.1 + 0.8 * hsh(i * 3.1));
        const spread = (50 + 150 * k) * (0.6 + 0.4 * hsh(i * 7.7));
        const px = Math.cos(a) * spread * (i % 2 ? 1 : -1) * 0.9;
        const py = -rise * (0.45 + 0.55 * hsh(i * 5.3)) - Math.sin(a) * 30;
        const r = (55 + 70 * k) * (0.7 + 0.3 * hsh(i * 2.2));
        ell(px, py, r, r * 0.85, rgba(i % 3 ? '#5a5450' : '#746d67', 0.88 * (1 - k * 0.45)));
      }
      // stem
      rr(-34 - 20 * k, -rise * 0.7, 68 + 40 * k, rise * 0.7, 30, rgba('#56504b', 0.7 * (1 - k * 0.5)));
    }
    // layered fireball
    if (d < 1.1) {
      const k = clamp(d / 1.1);
      const grow = Math.min(1, 0.45 + d / 0.16);
      const fade = 1 - smooth(clamp((k - 0.45) / 0.55));
      const R = (90 + 150 * grow) * (1 - 0.15 * k);
      const cy = -50 - 90 * k;
      g.globalAlpha = fade;
      poly(starPoly(0, cy, R * 1.25, R * 0.82, 11, d * 1.5), '#e8541e');
      poly(starPoly(0, cy, R * 0.98, R * 0.66, 10, -d * 1.2 + 0.3), '#ff8a1f');
      poly(starPoly(0, cy, R * 0.7, R * 0.46, 9, d * 0.9), '#ffc23d');
      ell(0, cy + R * 0.1, R * 0.38, R * 0.34, '#fff4c2');
      g.globalAlpha = 1;
    }
    // debris chunks flying out
    if (d < 1.8) {
      for (let i = 0; i < 16; i++) {
        const a = -Math.PI * (0.08 + 0.84 * hsh(i * 1.7));
        const v = 380 + 380 * hsh(i * 4.4);
        const px = Math.cos(a) * v * d;
        const py = Math.sin(a) * v * d + 420 * d * d;
        if (py > 10) continue;
        const sz = 7 + 12 * hsh(i * 9.1);
        g.save(); g.translate(px, py); g.rotate(d * (4 + i));
        poly([[-sz, -sz * 0.5], [sz * 0.6, -sz], [sz, sz * 0.4], [-sz * 0.4, sz * 0.8]], i % 3 ? '#3b342c' : '#6b5a45');
        g.restore();
      }
    }
    g.restore();
  });
  if (d < 0.6) glowL(() => glow(x, y - 80 * s, 700 * s, '#ffb347', 0.75 * (1 - d / 0.6)));
}

/**
 * Bomber flyover with falling bombs and explosions.
 * o: { t0, dur, tod, cues: [{name, t}] absolute cue times, dof }
 */
export function bomberSilence(o = {}) {
  const t0 = o.t0 ?? 0, dur = o.dur ?? 5;
  const dt = Math.max(0, (o.u ?? t0) - t0);
  const tod = o.tod || 'day';
  skyPass({ tod, weather: o.weather || 'none', dof: o.dof });
  const cues = (o.cues || []).map(c => ({ name: c.name, t: (c.t ?? t0 + (c.offset || 0)) - t0 }));
  const whistle = cues.find(c => c.name === 'bomb_whistle');
  const blasts = cues.filter(c => /^(explosion|artillery)/.test(c.name)).map(c => c.t);
  const release = whistle ? Math.max(0.3, whistle.t - 0.3) : dur * 0.35;
  const impact = blasts.length ? Math.min(...blasts) : Math.min(dur - 0.6, release + 1.8);
  const night = tod === 'night';

  // ground strip with a low town silhouette
  put(100, () => {
    P.rr(-4000, 270, 8000, 1200, 0);
    vgrad(270, 900, night ? '#2c3130' : '#6f7556', night ? '#1c201f' : '#4b5038');
    for (let i = 0; i < 11; i++) {
      const bx = -1700 + i * 340, bh = 50 + hsh(i * 3.3) * 110;
      rr(bx, 272 - bh, 110 + hsh(i) * 90, bh + 20, 2, night ? '#23272a' : '#5d5b50');
      if (!night) for (let k = 0; k < 3; k++) rr(bx + 16 + k * 32, 290 - bh, 14, 18, 1, '#8b8775');
    }
  });

  // formation of three bombers crossing left -> right
  const prog = clamp(dt / Math.max(0.1, dur));
  const leadX = lerp(-1150, 1250, prog);
  const leadY = lerp(-300, -250, prog) + Math.sin(dt * 1.7) * 6;
  const formation = [
    { dx: 0, dy: 0, s: 1.55, a: 1 },
    { dx: -470, dy: -120, s: 1.25, a: 0.95 },
    { dx: -560, dy: 130, s: 1.3, a: 0.95 },
  ];
  formation.forEach((f, i) => {
    put(60 - i, () => bomberPlane(leadX + f.dx, leadY + f.dy, f.s, night ? '#232830' : '#4a5158', dt * 45 + i, f.a));
  });

  // bombs fall from release to impact, nose down, with a faint trail
  const bombs = [];
  if (dt >= release && dt < impact + 0.02) {
    const k = clamp((dt - release) / Math.max(0.1, impact - release));
    const relX = lerp(-1150, 1250, clamp(release / Math.max(0.1, dur)));
    for (let i = 0; i < 3; i++) {
      const kk = clamp(k * 1.08 - i * 0.08);
      const bx = relX - 40 + i * 30 + kk * (150 + i * 70);
      const by = lerp(leadY + 50, 300, kk * kk);
      bombs.push([bx, by]);
      put(70, () => {
        g.save(); g.globalAlpha = 0.25; line([[bx - kk * 30, by - 90], [bx, by - 30]], 6, '#d8dde2'); g.restore();
        bombShape(bx, by, 0.15 + kk * 0.25, 1.5);
      });
    }
  }
  // explosions on the ground, staggered slightly
  let flash = 0;
  const spots = [-120, 260, 560];
  const times = blasts.length ? blasts : [impact];
  const all = times.length === 1 ? [times[0], times[0] + 0.28, times[0] + 0.55] : times;
  all.forEach((bt, i) => {
    const x = spots[i % spots.length];
    const d = dt - bt;
    cartoonExplosion(x, 300, d, 1.25 - i * 0.15);
    if (d >= 0) flash = Math.max(flash, Math.exp(-d / 0.1) * (i === 0 ? 0.85 : 0.5));
    if (d > 0.05) {
      // ground flash ring
      const k = clamp(d / 0.35);
      if (k < 1) put(299, () => ell(x, 306, 120 + 380 * k, 26 + 50 * k, rgba('#ffd27a', 0.55 * (1 - k))));
    }
  });
  flashOverlay(flash * 0.38);
}

/** Firefight pause: soldiers behind sandbags, muzzle flashes timed to the gunfire cues. */
export function firefightSilence(o = {}) {
  const t0 = o.t0 ?? 0, dur = o.dur ?? 4;
  const dt = Math.max(0, (o.u ?? t0) - t0);
  W2.trench({ tod: o.tod || 'overcast', dof: o.dof });
  const cues = (o.cues || []).map(c => ({ name: c.name, t: (c.t ?? t0 + (c.offset || 0)) - t0 }));
  const shooters = [
    { x: -520, y: 190, seed: 3, dir: 1 },
    { x: -150, y: 200, seed: 7, dir: 1 },
    { x: 330, y: 195, seed: 11, dir: 1 },
  ];
  // build flash times
  const flashes = [];
  for (const c of cues) {
    if (c.name === 'rifle_volley') for (let k = 0; k < 7; k++) flashes.push(c.t + 0.1 + hsh(k * 7.7 + c.t) * 0.25 + (k > 3 ? 1.25 : 0));
    else if (c.name === 'machine_gun_burst') for (let k = 0; k < 10; k++) flashes.push(c.t + 0.08 + k * 0.085 + (k > 4 ? 1.1 : 0));
    else if (c.name === 'firefight_ambience') for (let k = 0; k < 14; k++) flashes.push(c.t + 0.1 + k * (dur / 15));
  }
  if (!flashes.length) for (let k = 0; k < 10; k++) flashes.push(0.3 + k * (dur - 0.6) / 10);
  shooters.forEach((s, i) => {
    W2.sandbags(s.x, s.y + 10, 3, 4, 0.9);
    const firing = flashes.some(f => dt >= f && dt - f < 0.07 && Math.floor(f * 10) % shooters.length === i);
    C.actor(W2.gi(s.seed), s.x, s.y - 10, { view: 0.8, expr: firing ? 'determined' : 'worried', armR: 'aim', armL: 'hold', bend: 0.25 });
    W2.rifle(s.x + 95, s.y - 120, -0.05, 0.9);
    if (firing) {
      const mx = s.x + 200, my = s.y - 128;
      glowL(() => glow(mx, my, 120, '#ffd27a', 0.9));
      put(s.y, () => { poly([[mx, my - 8], [mx + 46, my - 20], [mx + 30, my], [mx + 50, my + 16], [mx, my + 8]], '#ffe6a0'); });
    }
  });
  weatherOverlay('smoke', 0.6);
}

function puff(x, y, k, s = 1) {
  if (k <= 0 || k >= 1) return;
  const a = 0.7 * (1 - k);
  ell(x + k * 34 * s, y - k * 36 * s, (12 + k * 28) * s, (9 + k * 20) * s, rgba('#f7f4ee', a));
  ell(x + k * 52 * s, y - k * 20 * s, (8 + k * 20) * s, (6 + k * 14) * s, rgba('#f7f4ee', a * 0.85));
  ell(x + k * 22 * s, y - k * 58 * s, (7 + k * 16) * s, (6 + k * 12) * s, rgba('#f7f4ee', a * 0.7));
}

function egyptWorker(seed) {
  const b = C.extra(seed + 40);
  return { ...b, acc: [], age: 'adult', hair: { ...(b.hair || {}), filter: 'brightness(0.42) saturate(0.35)' },
    top: { kind: 'tunic', col: ['#f2ead8', '#e6dac0', '#d8c5a0'][seed % 3], belt: '#8a623a' },
    legs: { kind: 'bare', col: C.SKIN }, shoes: { kind: 'bare', col: '#7a5230' } };
}

function pyramidShape(cx, baseY, w, h, colL, colR) {
  poly([[cx - w / 2, baseY], [cx, baseY - h], [cx + w * 0.08, baseY]], colL);
  poly([[cx, baseY - h], [cx + w / 2, baseY], [cx + w * 0.08, baseY]], colR);
}

function thickRope(x0, y0, x1, y1, sag, w = 13) {
  g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + sag, x1, y1);
  g.lineWidth = w + 5; g.strokeStyle = '#5a4020'; g.lineCap = 'round'; g.stroke();
  g.lineWidth = w; g.strokeStyle = '#c9a35e'; g.stroke();
  // twist marks
  const len = Math.hypot(x1 - x0, y1 - y0);
  const n = Math.max(2, Math.floor(len / 26));
  g.lineWidth = 3; g.strokeStyle = rgba('#7a5a2c', 0.8);
  for (let i = 1; i < n; i++) {
    const t = i / n, mt = 1 - t;
    const cx = mt * mt * x0 + 2 * mt * t * ((x0 + x1) / 2) + t * t * x1;
    const cy = mt * mt * y0 + 2 * mt * t * ((y0 + y1) / 2 + sag) + t * t * y1;
    g.beginPath(); g.moveTo(cx - 5, cy - w * 0.45); g.lineTo(cx + 5, cy + w * 0.45); g.stroke();
  }
}

/**
 * Stone dragging at the pyramids: workers lean into ropes, the sledge jerks forward,
 * breath puffs on each pull. Self-contained so every era project can use it.
 * The block is on the right and the rope team on the left, all inside the frame.
 */
export function stoneDragSilence(o = {}) {
  const t0 = o.t0 ?? 0, dur = o.dur ?? 5;
  const dt = Math.max(0, (o.u ?? t0) - t0);
  const tod = o.tod || 'day';
  dof(o.dof || 0);
  back(() => {
    P.rr(-4000, -1800, 8000, 1900, 0);
    vgrad(-1800, 100, tod === 'dawn' ? '#f3c98f' : '#8cc8f0', '#f6e2b8');
  }, { par: 0.1 });
  back(() => {
    pyramidShape(-560, 110, 820, 470, '#d8aa6d', '#a97b49');
    pyramidShape(330, 120, 1050, 610, '#dcb075', '#ad7f4c');
    pyramidShape(1080, 120, 480, 280, '#c89b62', '#966c3f');
  }, { par: 0.35 });
  back(() => {
    P.rr(-4000, 110, 8000, 1400, 0);
    vgrad(110, 900, '#e3c48e', '#c29a60');
  }, { par: 1 });

  // pull rhythm ~1.1 s, matching stone_drag jerks
  const period = 1.1;
  const ph = (dt % period) / period;
  const pull = ph < 0.7 ? Math.sin(Math.PI * (ph / 0.7)) ** 1.2 : 0;
  const cycles = Math.floor(dt / period) + smooth(clamp(ph / 0.7));
  const slide = Math.min(cycles * 14, 60);
  const gy = 215;

  // rope team on the LEFT pulling toward the left; block on the RIGHT
  const workers = [
    { x: -560, y: gy + 10, row: 0, seed: 2 },
    { x: -420, y: gy + 36, row: 1, seed: 5 },
    { x: -285, y: gy + 6, row: 0, seed: 8 },
    { x: -150, y: gy + 34, row: 1, seed: 3 },
  ];
  const bx = 470 - slide;

  // drag track behind the sledge
  put(gy - 3, () => {
    rr(bx - 150, gy - 4, 900, 16, 6, rgba('#a8824e', 0.45));
  });

  // sledge + block
  put(gy, () => {
    g.save(); g.translate(bx, gy);
    cshadow(0, 10, 330, 0.32);
    rr(-200, -16, 400, 24, 6, '#7a5230');
    g.beginPath(); g.moveTo(-190, -6); g.quadraticCurveTo(-236, -10, -252, -48);
    g.lineWidth = 18; g.strokeStyle = '#6e4626'; g.lineCap = 'round'; g.stroke();
    rr(-160, -30, 320, 18, 4, '#8f633c');
    rr(-160, -262, 320, 232, 8, '#ebe0c5');
    rr(-160, -262, 70, 232, 6, '#d8cbaa');
    rr(90, -262, 70, 232, 6, '#cfc09e');
    line([[-130, -200], [60, -200]], 3, rgba('#8a7652', 0.35));
    line([[-110, -120], [70, -120]], 3, rgba('#8a7652', 0.3));
    // rope lashings around the block
    rr(-166, -215, 332, 16, 6, '#b08c4a');
    rr(-166, -120, 332, 16, 6, '#b08c4a');
    g.restore();
  });

  // ropes from the front of the sledge to each worker's hands (drawn behind workers)
  const hands = workers.map((w, i) => {
    const lean = 0.10 + pull * 0.34;
    const x = w.x - pull * 16;
    // reach targets are LOCAL to the actor; world hand = actor position + local
    // forward (left, the pull direction) and up to the rope line
    const lx = -92 - pull * 12, ly = -196 - pull * 8;
    return { x: x + lx, y: w.y + ly, lx, ly, lean, bx: x };
  });

  // ropes first (behind), then bodies, then the rope ends over the shoulders in front
  put(950, () => {
    workers.forEach((w, i) => {
      const h = hands[i];
      const sag = 22 * (1 - pull) + 2;
      thickRope(bx - 240, gy - 26 + w.row * 12, h.x, h.y, sag, w.row ? 15 : 18);
    });
  });

  workers.forEach((w, i) => {
    const h = hands[i];
    C.actor(egyptWorker(w.seed), h.bx, w.y, {
      view: -0.9, expr: pull > 0.45 ? 'determined' : 'tired', tilt: h.lean,
      reachL: [h.lx, h.ly], reachR: [h.lx + 8, h.ly + 22],
      walk: pull > 0.15 ? (dt * 0.9 + i * 0.1) % 1 : 0,
    });
    // breathing puff after each pull
    const bp = ((dt - 0.62 - i * 0.05) % period) / 0.55;
    if (dt > 0.6) put(900, () => puff(h.bx - 86, w.y - 232, bp, 1.8));
  });


  // dust kicked up around the runners on each jerk
  {
    const dust = Math.max(pull, 0.18);
    put(gy + 4, () => {
      // billowing dust cloud behind and under the sledge runners
      for (let k = 0; k < 11; k++) {
        const drift = ((dt * 0.9 + k * 0.37) % 1);
        const dx = bx + 150 + k * 34 + drift * 70;
        const dy = gy - 6 - drift * (26 + 40 * dust) - (k % 3) * 10;
        const r = (26 + (k % 4) * 9) * (0.7 + dust * 0.8) * (0.6 + drift * 0.7);
        ell(dx, dy, r * 1.25, r * 0.85, rgba(k % 2 ? '#e8cfa0' : '#d9b57e', (0.55 + 0.35 * dust) * (1 - drift * 0.75)));
      }
      for (let k = 0; k < 6; k++) {
        const dx = bx - 230 + k * 28;
        const r = 22 + k * 5;
        ell(dx, gy + 2 - dust * (8 + k * 3), r * 1.3, r * 0.6, rgba('#e6c894', 0.5 + 0.4 * dust));
      }
      // grit specks
      for (let k = 0; k < 14; k++) {
        const kk = (dt * 1.7 + k * 0.13) % 1;
        const dx = bx + 120 + hsh(k * 3.3) * 260 + kk * 40;
        const dy = gy - 4 - kk * (30 + 50 * dust) * hsh(k * 1.7);
        ell(dx, dy, 4 + 3 * hsh(k), 3 + 2 * hsh(k + 2), rgba('#8a6438', 0.75 * dust * (1 - kk)));
      }
    });
  }
}

function marchSilence(o = {}) {
  const t0 = o.t0 ?? 0;
  const dt = Math.max(0, (o.u ?? t0) - t0);
  landscapePan({ tod: o.tod || 'morning', weather: 'dust', dof: o.dof });
  for (let i = 0; i < 6; i++) {
    const x = -760 + i * 250 + dt * 40;
    C.actor(W2.gi(i + 2, { pack: true }), x, 190 + (i % 2) * 8, { view: 0.9, expr: 'determined', walk: (dt * 2 + i * 0.5) % 1 });
  }
}

function genericSilence(o = {}) {
  skyPass({ tod: o.tod || 'dusk', weather: o.weather || 'none', dof: o.dof });
}

function fireSilence(o = {}) {
  const t0 = o.t0 ?? 0;
  const dt = Math.max(0, (o.u ?? t0) - t0);
  landscapePan({ tod: 'night', weather: 'none', dof: o.dof });
  put(200, () => {
    for (let i = 0; i < 7; i++) {
      const k = (dt * 1.6 + i / 7) % 1;
      const x = Math.sin(i * 2.1 + dt * 5) * 30 * (1 - k * 0.5);
      const y = 190 - k * 170;
      ell(x, y, 70 * (1 - k) + 10, 90 * (1 - k) + 10, rgba(i % 2 ? '#ff9a3c' : '#ffd166', 0.75 * (1 - k)));
    }
    for (let i = 0; i < 10; i++) {
      const k = (dt * 0.7 + i / 10) % 1;
      ell(Math.sin(i * 3 + dt * 3) * 40, 60 - k * 260, 3, 3, rgba('#ffb347', 1 - k));
    }
    ell(0, 196, 120, 18, '#3a2a20');
  });
  glowL(() => glow(0, 120, 520, '#ff9a3c', 0.35 + 0.08 * Math.sin(dt * 9)));
}

const SCENES = {
  bomber: bomberSilence,
  artillery: bomberSilence,
  firefight: firefightSilence,
  stone: stoneDragSilence,
  march: marchSilence,
  fire: fireSilence,
};

/**
 * Draw the visual for a silent beat.
 * silenceBeat({ t0, dur, visual | sfx, cues, u, tod, dof })
 * u is the current time (pass u from the shot callback).
 */
export function silenceBeat(o = {}) {
  const visual = o.visual || visualForSfx(o.sfx || o.cues || []);
  const id = ({ battle:'battle_ancient', sea:'sea_storm' })[visual] || visual;
  const action = actions.find(entry => entry.id === id);
  if (action || id === 'wind') {
    outdoorAction(id, { ...action, ...o }, weatherOverlay);
  } else (SCENES[id] || genericSilence)(o);
}

/** Camera shake entries for explosion cues: [[t, duration, amplitude], ...] */
export function silenceShakes(cues = [], t0 = 0) {
  return cues.filter(c => /^(explosion|artillery|cannon_ship|thunder|mortar|grenade|musket_volley|shield_wall_clash|machine_gun_burst)/.test(c.name || '')).map(c => [c.t ?? t0 + (c.offset || 0), 0.42, 11]);
}
