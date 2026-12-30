import { sceneSign, sceneCrate, drawPlaque, setSign, fittedText } from './signage.js';
// Era-accurate, neutral WW2 setting library (no partisan framing, no Nazi symbols, no gore).
// Same flat 2D round-head style and 5-layer parallax architecture as SET.rome.
import {
  g, ST, clamp, lerp, smooth, hsh, rng, shade, rgba,
  P, fill, rr, ell, poly, blob, line, curve, vgrad, glow, cshadow, text, FONT,
  back, put, front, glowL, dof, rays,
} from './core.js';
import * as C from './rig.js';

let U = 0;
export const setWW2U = (t) => (U = t);

const SKY = {
  dawn:      { sky: ['#3d4e66', '#d8a17d'], haze: '#968b96', tint: '#8d96ad', sun: '#f7bc88' },
  morning:   { sky: ['#5e7588', '#cfd6d8'], haze: '#9aa5ab', tint: null,      sun: '#fff2d2' },
  day:       { sky: ['#4f7090', '#c8d6df'], haze: '#93a6b2', tint: null,      sun: '#fff6dc' },
  overcast:  { sky: ['#4d5863', '#a7b0b6'], haze: '#7e888f', tint: '#8e9aa6', sun: '#dfe4e8' },
  dusk:      { sky: ['#32394f', '#b56e50'], haze: '#7a636c', tint: '#7d6370', sun: '#f2985c' },
  night:     { sky: ['#141f33', '#324563'], haze: '#29384f', tint: '#526280', sun: null },
};

function pal(tod = 'morning') { return SKY[tod] || SKY.morning; }

// ======================== COSTUMES (6 neutral WW2 roles) ========================
const flatHair = (b) => (b.hair ? { id: '00', filter: b.hair.filter || '', col: b.hair.col || '#3a2418', y: 0.48, w: 1.8 } : null);
export function gi(seed = 1, o = {}) {
  const b = C.extra(seed + 101);
  return {
    ...b, age: 'adult', hair: o.noHelmet ? b.hair : null,
    top: { kind: 'jacket', col: '#5f6848', col2: '#4d543a', inner: '#9b916f', band: '#424932', belt: '#4a3d28' },
    legs: { kind: 'pants', col: '#696249' },
    shoes: { kind: 'boot', col: '#4a3322' },
    acc: o.noHelmet ? [] : ['m1', ...(o.pack ? ['backpack'] : [])],
    hat: '#4f5b40', bag: '#746c4f',
  };
}

export function tommy(seed = 2, o = {}) {
  const b = C.extra(seed + 202);
  return {
    ...b, age: 'adult', hair: o.noHelmet ? b.hair : null,
    top: { kind: 'jacket', col: '#7c6e4e', col2: '#665a3e', inner: '#a69a78', band: '#534932', belt: '#63563a' },
    legs: { kind: 'pants', col: '#736547' },
    shoes: { kind: 'boot', col: '#2d2824' },
    acc: o.noHelmet ? [] : ['brodie', ...(o.pack ? ['backpack'] : [])],
    hat: '#656044', bag: '#837859',
  };
}

// Generic field-grey German soldier — strictly NO Nazi symbols or insignia of any kind.
export function german(seed = 3, o = {}) {
  const b = C.extra(seed + 303);
  return {
    ...b, age: 'adult', hair: o.noHelmet ? b.hair : null,
    top: { kind: 'jacket', col: '#5e6b63', col2: '#4e5952', inner: '#7a857e', band: '#424c46', belt: '#2f2c2a' },
    legs: { kind: 'pants', col: '#56615b' },
    shoes: { kind: 'boot', col: '#252426' },
    acc: o.noHelmet ? [] : ['stahlhelm'],
    hat: '#505a54',
  };
}

export function officer(seed = 4, side = 'allied') {
  const b = C.extra(seed + 404);
  const col = side === 'british' ? '#7a6b4a' : '#586144';
  return {
    ...b, age: 'adult', hair: null,
    top: { kind: 'coat', col, col2: shade(col, -0.14), inner: '#cfc4a4', belt: '#4a3320' },
    legs: { kind: 'pants', col: shade(col, -0.06) },
    shoes: { kind: 'boot', col: '#3a2618' },
    acc: ['officerCap'],
    hat: shade(col, -0.04),
  };
}

export function nurse(seed = 5) {
  const b = C.extra(seed + 505);
  return {
    ...b, age: 'adult', hair: flatHair(b),
    top: { kind: 'apron', col: '#f2f1ec', inner: '#7d98b0', belt: '#d8d5cc' },
    legs: { kind: 'skirt', col: '#7d98b0' },
    shoes: { kind: 'dress', col: '#2f2c30' },
    acc: ['nurseCap'],
  };
}

export function civilian(seed = 6) {
  const b = C.extra(seed + 606);
  const r = rng(seed * 7.1 + 19);
  const wool = ['#6e5c4e', '#4b5563', '#7a6c55', '#5a4d52', '#6a6658'][Math.floor(r() * 5)];
  const dress = r() > 0.5;
  return {
    ...b, age: b.age === 'kid' ? 'adult' : b.age,
    top: dress ? { kind: 'dress', col: wool, belt: shade(wool, -0.25) }
               : { kind: 'coat', col: wool, col2: shade(wool, -0.14), inner: '#dfd7c5' },
    legs: dress ? { kind: 'skirt', col: wool } : { kind: 'pants', col: '#44413c' },
    shoes: { kind: 'boot', col: '#332922' },
    acc: r() > 0.55 ? ['scarf'] : [],
  };
}

export function cast(seed, role = 'gi') {
  if (role === 'tommy') return tommy(seed);
  if (role === 'german') return german(seed);
  if (role === 'officer') return officer(seed);
  if (role === 'nurse') return nurse(seed);
  if (role === 'civilian') return civilian(seed);
  return gi(seed);
}

// ======================== PROPS & ATMOSPHERIC FX ========================
export function helmet(x, y, s = 1, style = 'm1') {
  put(y, () => {
    g.save(); g.translate(x, y); g.scale(s, s);
    cshadow(0, 4, 42, 0.28);
    const col = style === 'brodie' ? '#656044' : style === 'stahlhelm' ? '#505a54' : '#4f5b40';
    if (style === 'brodie') {
      ell(0, -10, 42, 10, shade(col, -0.2));
      blob([[-26, -12], [-22, -36], [0, -44], [22, -36], [26, -12]], col);
    } else {
      blob([[-32, -4], [-28, -34], [-10, -48], [10, -48], [28, -34], [32, -4]], col);
      rr(-34, -10, 68, 8, 4, shade(col, -0.22));
    }
    g.restore();
  });
}

// Simple non-detailed rifle silhouette (wood stock + dark barrel).
export function rifle(x, y, ang = -0.35, s = 1) {
  put(y, () => {
    g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s);
    rr(-95, -7, 110, 14, 4, '#6e4a2e');
    poly([[-95, -7], [-120, -2], [-120, 16], [-72, 7]], '#5c3c24');
    rr(10, -5, 108, 7, 2, '#34383d');
    rr(55, -7, 12, 11, 2, '#474c52');
    g.restore();
  });
}

export function sandbags(x, y, rows = 3, cols = 4, s = 1) {
  put(y, () => {
    g.save(); g.translate(x, y); g.scale(s, s);
    cshadow(0, 6, cols * 44, 0.3);
    for (let r = 0; r < rows; r++) {
      const count = cols - (r % 2 ? 1 : 0);
      const x0 = -((count - 1) * 76) / 2;
      for (let c = 0; c < count; c++) {
        const bx = x0 + c * 76, by = -18 - r * 30;
        const col = (r + c) % 2 ? '#a59370' : '#968462';
        rr(bx - 40, by - 16, 80, 32, 14, col);
        line([[bx - 30, by], [bx + 30, by]], 2, rgba('#5d4f38', 0.35));
      }
    }
    g.restore();
  });
}

export function barbedWire(x, y, w = 280, s = 1) {
  put(y, () => {
    g.save(); g.translate(x, y); g.scale(s, s);
    for (const sx of [-w * 0.42, 0, w * 0.42]) {
      line([[sx - 18, 0], [sx + 18, -72]], 7, '#5a4430');
      line([[sx + 18, 0], [sx - 18, -72]], 7, '#4c3826');
    }
    for (let row = 0; row < 2; row++) {
      const wy = -26 - row * 28;
      line([[-w * 0.5, wy], [w * 0.5, wy]], 2.5, '#3b3e42');
      for (let i = 0; i < 7; i++) {
        const cx = -w * 0.45 + (i / 6) * w * 0.9;
        g.save(); g.strokeStyle = '#3b3e42'; g.lineWidth = 2;
        g.beginPath(); g.ellipse(cx, wy, 18, 12, 0.2, 0, Math.PI * 2); g.stroke();
        g.restore();
      }
    }
    g.restore();
  });
}

export function jeep(x, y, s = 1, dir = 1) {
  put(y, () => {
    const sc = s * 1.85;
    g.save(); g.translate(x, y); g.scale(sc * dir, sc);
    cshadow(0, 6, 175, 0.34);
    // Body
    rr(-165, -108, 325, 68, 10, '#556144');
    rr(-155, -118, 115, 22, 6, '#4c573d');
    rr(62, -102, 95, 58, 8, '#5e6b4c');
    // Windshield frame + glass
    line([[48, -106], [70, -172]], 8, '#3f4833');
    poly([[54, -108], [72, -166], [84, -166], [66, -108]], rgba('#cfe2ec', 0.55));
    // Canvas seat & steering wheel
    rr(-70, -142, 42, 40, 6, '#6e6448');
    line([[45, -124], [62, -110]], 5, '#2b2d2f');
    // Plain white star-free serial stripe (neutral)
    rr(-36, -86, 56, 14, 3, '#d7d1bd');
    // Headlight
    ell(160, -82, 8, 11, '#f4e7ba');
    // Wheels
    for (const wx of [-106, 104]) {
      ell(wx, -34, 38, 38, '#232629');
      ell(wx, -34, 21, 21, '#4c573d');
      ell(wx, -34, 8, 8, '#2b2f28');
    }
    g.restore();
  });
}

export function landingCraft(x, y, s = 1, rampOpen = true) {
  put(y, () => {
    const sc = s * 1.38;
    g.save(); g.translate(x, y); g.scale(sc, sc);
    cshadow(0, 10, 290, 0.3);
    // Steel hull
    poly([[-290, -135], [160, -135], [190, -12], [-250, -12]], '#5d686e');
    poly([[-280, -126], [150, -126], [162, -96], [-268, -96]], '#4a5459');
    // Stern pilothouse
    rr(-270, -182, 74, 56, 6, '#525c62');
    rr(-252, -168, 38, 18, 3, '#2d373d');
    // Side ribs
    for (let i = 0; i < 6; i++) rr(-200 + i * 58, -126, 8, 96, 2, '#465055');
    // Hinged front ramp
    if (rampOpen) {
      poly([[160, -24], [315, 6], [305, 18], [155, -10]], '#485157');
      // Surf splash around ramp
      ell(265, 14, 72, 14, rgba('#e6eff2', 0.65));
      ell(190, 8, 55, 11, rgba('#d8e6eb', 0.5));
    } else {
      rr(156, -148, 18, 136, 3, '#485157');
    }
    g.restore();
  });
}

export function radio(x, y, s = 1, on = true) {
  put(y, () => {
    g.save(); g.translate(x, y); g.scale(s, s);
    cshadow(0, 3, 52, 0.25);
    rr(-48, -76, 96, 76, 12, '#6c4429');
    rr(-40, -68, 80, 60, 8, '#815334');
    // Speaker grille
    rr(-32, -60, 64, 28, 5, '#4b301e');
    for (let i = 0; i < 5; i++) line([[-26, -54 + i * 5], [26, -54 + i * 5]], 2, '#b99b6b');
    // Dial + knobs
    rr(-16, -24, 32, 12, 4, on ? '#f5d782' : '#574a3a');
    ell(-30, -18, 6, 6, '#2d2018');
    ell(30, -18, 6, 6, '#2d2018');
    g.restore();
  });
  if (on) glowL(() => glow(x, y - 20 * s, 95 * s, '#ffd37a', 0.35));
}

export function rationTin(x, y, s = 1, o = {}) {
  put(y, () => {
    g.save(); g.translate(x, y); g.scale(s, s);
    cshadow(0, 2, 24, 0.24);
    rr(-20, -28, 40, 28, 5, '#6a7253');
    ell(0, -28, 20, 5, '#899173');
    rr(-18, -22, 36, 17, 2, '#eee0bc');
    fittedText(o.text ?? o.label ?? 'FOOD', 0, -13.5, 33, 15, 13, '#2c2218', { font: FONT.osw });
    g.restore();
  });
}

export function letter(x, y, s = 1, ang = -0.1, o = {}) {
  put(y, () => {
    g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s);
    cshadow(0, 3, 28, 0.2);
    rr(-28, -18, 56, 36, 3, '#efe6cf');
    fittedText(o.text ?? o.label ?? 'To Tom', -3, 3, 45, 24, 18, '#282018', { font: FONT.hand });
    rr(14, -14, 9, 10, 1, '#9d534a');
    g.restore();
  });
}

export function searchlight(x, y, ang = -0.45, len = 1800, col = '#eef6ff') {
  glowL(() => {
    g.save(); g.translate(x, y); g.rotate(ang);
    const gr = g.createLinearGradient(0, 0, 0, -len);
    gr.addColorStop(0, rgba(col, 0.36));
    gr.addColorStop(1, rgba(col, 0));
    g.fillStyle = gr;
    g.beginPath(); g.moveTo(-22, 0); g.lineTo(-175, -len); g.lineTo(175, -len); g.lineTo(22, 0); g.closePath(); g.fill();
    g.restore();
  });
}

export function smokePlume(x, y, s = 1, drift = 1) {
  for (let i = 0; i < 6; i++) {
    const k = ((U * 0.22 + i / 6) % 1);
    const px = x + k * 140 * drift * s + Math.sin(U + i) * 18 * s;
    const py = y - k * 420 * s;
    const r = (36 + k * 78) * s;
    ell(px, py, r, r * 0.72, rgba('#4e5258', 0.42 * (1 - k * 0.75)));
  }
}

export function explosionFX(x, y, t0, s = 1) {
  const dt = U - t0;
  if (dt < 0 || dt > 2.2) return;
  const k = clamp(dt / 2.2);
  put(y - 20, () => {
    g.save(); g.translate(x, y); g.scale(s, s);
    for (let i = 0; i < 7; i++) {
      const a = -Math.PI * (0.15 + 0.7 * (i / 6));
      const d = (40 + 180 * smooth(k)) * (0.65 + 0.35 * hsh(i + 5));
      const r = (45 + 65 * k) * (1 - k * 0.3);
      ell(Math.cos(a) * d, Math.sin(a) * d - k * 120, r, r * 0.85, rgba('#5d5a57', 0.75 * (1 - k)));
    }
    if (dt < 0.45) {
      const fk = 1 - dt / 0.45;
      ell(0, -35, 95 * fk, 75 * fk, rgba('#ffcf78', 0.85 * fk));
    }
    g.restore();
  });
  if (dt < 0.5) glowL(() => glow(x, y - 40 * s, 320 * s, '#ffbe66', 0.55 * (1 - dt / 0.5)));
}

export function dustDrift(col = '#d8d0be', count = 14) {
  for (let i = 0; i < count; i++) {
    const px = -1400 + ((i * 230 + U * (28 + (i % 4) * 14)) % 2800);
    const py = -520 + hsh(i * 3.1) * 760 + Math.sin(U * 1.4 + i) * 16;
    ell(px, py, 3 + (i % 3), 2 + (i % 2), rgba(col, 0.32));
  }
}

// ======================== 6 MULTI-LAYER PARALLAX SETS ========================
function skyPlate(tod) {
  const P0 = pal(tod);
  back(() => {
    P.rr(-4000, -2600, 8000, 2700, 0);
    vgrad(-2600, 20, P0.sky[0], P0.sky[1]);
    if (tod === 'night') {
      for (let i = 0; i < 45; i++) ell(-3200 + hsh(i) * 6400, -2400 + hsh(i + 7) * 1400, 2.5, 2.5, rgba('#ffffff', 0.45 * hsh(i + 11)));
    } else if (P0.sun) {
      ell(1150, -1100, 95, 95, rgba(P0.sun, 0.72));
      glow(1150, -1100, 620, P0.sun, 0.36);
    }
    for (let i = 0; i < 5; i++) {
      const cx = -2800 + ((i * 1300 + U * 12) % 5800);
      ell(cx, -1480 + i * 95, 310, 52, rgba('#e6eaee', tod === 'night' ? 0.12 : 0.42));
      ell(cx + 150, -1505 + i * 95, 200, 42, rgba('#e6eaee', tod === 'night' ? 0.1 : 0.35));
    }
  }, { par: 0.2 });
}

/** 1. Frontline trench / foxhole */
function trenchBase(o = {}) {
  const tod = o.tod || 'dawn', P0 = pal(tod);
  ST.tint = P0.tint; dof(o.dof || 0);
  skyPlate(tod);
  // Distant ridgeline & smoke
  back(() => {
    P.blob([[-3800, 0], [-3800, -320], [-2400, -440], [-1100, -350], [200, -460], [1600, -340], [3800, -410], [3800, 0]]);
    fill(P0.haze);
    smokePlume(-1350, -320, 0.9, 1);
    smokePlume(1220, -310, 1.05, 0.8);
  }, { par: 0.45 });
  // No-man's-land parapet, sandbag crest, wire silhouettes
  back(() => {
    P.rr(-4000, -240, 8000, 260, 0); vgrad(-240, 20, '#6c624f', '#52493a');
    for (let x = -3000; x <= 3000; x += 420) {
      for (let k = 0; k < 4; k++) rr(x + k * 76, -268 - (k % 2) * 14, 72, 28, 12, k % 2 ? '#988868' : '#897a5c');
    }
    for (let x = -2800; x <= 2800; x += 520) {
      line([[x - 16, -240], [x + 16, -312]], 5, '#3d342a');
      line([[x + 16, -240], [x - 16, -312]], 5, '#3d342a');
    }
  }, { par: 0.82 });
  // Trench floor & wooden duckboards
  back(() => {
    P.rr(-4000, -10, 8000, 1100, 0); vgrad(-10, 620, '#685946', '#4a3f32');
    for (let x = -3200; x <= 3200; x += 110) rr(x, 125, 88, 22, 4, '#7b6144');
    line([[-3400, 145], [3400, 145]], 6, '#523e2a');
  }, { par: 1.0 });
  if (o.fg !== false) front(() => {
    rr(-1520, 180, 340, 220, 34, '#6d5f47');
    rr(1180, 210, 360, 200, 34, '#615540');
  }, { par: 1.26, blur: 13 });
  if (tod === 'night') searchlight(900, -300, -0.35 + Math.sin(U * 0.6) * 0.2, 1700);
}

/** 2. Bombed European village street */
export function bombedVillage(o = {}) {
  const tod = o.tod || 'overcast', P0 = pal(tod);
  ST.tint = P0.tint; dof(o.dof || 0);
  skyPlate(tod);
  // Distant church tower & ruined skyline
  back(() => {
    P.blob([[-3600, 0], [-3600, -290], [-1800, -390], [-200, -310], [1500, -410], [3600, -320], [3600, 0]]);
    fill(P0.haze);
    rr(-1180, -760, 120, 440, 4, shade(P0.haze, -0.14));
    poly([[-1200, -760], [-1120, -960], [-1040, -760]], shade(P0.haze, -0.2));
    smokePlume(820, -340, 0.95, 1);
  }, { par: 0.45 });
  // Damaged stone & plaster European townhouses
  back(() => {
    const cols = ['#c7b69c', '#b79f84', '#cfc4b0', '#b4a898', '#c3aa8d'];
    let x = -3200;
    for (let i = 0; i < 11; i++) {
      const w = 480 + (i % 3) * 110, h = 680 + (i % 4) * 140;
      const col = cols[i % cols.length];
      if (i % 3 === 1) {
        // Partially collapsed roofline
        poly([[x, 0], [x, -h], [x + w * 0.35, -h + 40], [x + w * 0.55, -h * 0.62], [x + w * 0.8, -h * 0.78], [x + w, -h * 0.5], [x + w, 0]], col);
      } else {
        rr(x, -h, w, h, 4, col);
        poly([[x - 16, -h], [x + w / 2, -h - 140], [x + w + 16, -h]], '#7d4d3f');
      }
      // Windows & arched doorway
      for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) {
        const wx = x + 62 + c * ((w - 124) / 2.4), wy = -h + 150 + r * 180;
        if (wy > -h * 0.45 && i % 3 === 1) continue;
        rr(wx, wy, 74, 96, 4, '#3c4048');
      }
      rr(x + w * 0.38, -220, 110, 220, 48, '#533d2e');
      if (o.signs !== false) {
        const shops = ['CAFÉ', 'BOULANGERIE', 'ÉPICERIE', 'PHARMACIE', 'HÔTEL'];
        const value = (typeof o.sign === 'string' ? o.sign : (o.sign?.text ?? o.text ?? o.label));
        const shop = (o.shopSigns || [])[i] ?? ((i === 5 && value != null) ? value : shops[i % 5]);
        if (o.sign !== false || i !== 5) drawPlaque(x + w / 2, -280, shop, { w: w - 70, h: 116, size: 78, style: 'dark' });
      }
      x += w + 18;
    }
    rr(-4000, -34, 8000, 34, 0, '#8d8478');
  }, { par: 0.88 });
  // Cobblestone street & rubble piles
  back(() => {
    P.rr(-4000, -10, 8000, 1100, 0); vgrad(-10, 620, '#9b948a', '#736d65');
    for (let x = -2600; x <= 2600; x += 640) {
      poly([[x - 120, 20], [x - 40, -52], [x + 60, -34], [x + 140, 20]], '#847b70');
    }
    dustDrift('#cfc8bc', 12);
  }, { par: 1.0 });
  if (o.fg !== false) front(() => {
    poly([[-1540, 420], [-1540, -240], [-1260, -120], [-1180, 420]], '#5a534c');
  }, { par: 1.25, blur: 14 });
}

/** 3. Beach landing with landing craft */
function beachLandingBase(o = {}) {
  const tod = o.tod || 'dawn', P0 = pal(tod);
  ST.tint = P0.tint; dof(o.dof || 0);
  skyPlate(tod);
  // Distant armada & coastal bluffs
  back(() => {
    // Sea horizon
    P.rr(-4000, -240, 8000, 260, 0); vgrad(-240, 20, '#4f6270', '#6d8290');
    // Distant ships
    for (let i = 0; i < 6; i++) {
      const sx = -2400 + i * 920;
      poly([[sx - 95, -238], [sx + 95, -238], [sx + 70, -214], [sx - 75, -214]], '#3f4c56');
      rr(sx - 28, -276, 44, 38, 3, '#3f4c56');
    }
    // Coastal bluff on far right
    poly([[800, -190], [1600, -480], [3800, -520], [3800, -180]], shade(P0.haze, -0.1));
    smokePlume(1750, -440, 1.1, -0.8);
  }, { par: 0.45 });
  // Surf line & Czech hedgehog obstacles in mid-beach
  back(() => {
    P.rr(-4000, -135, 8000, 150, 0); vgrad(-135, 15, '#68808e', '#95abb5');
    for (let x = -3000; x <= 3000; x += 380) {
      ell(x + Math.sin(U * 1.6 + x) * 14, -4, 210, 18, rgba('#e8f1f4', 0.55));
    }
    for (let x = -2200; x <= 2200; x += 740) {
      line([[x - 44, -20], [x + 44, -128]], 10, '#3e4246');
      line([[x + 44, -20], [x - 44, -128]], 10, '#3e4246');
      line([[x, -12], [x, -134]], 9, '#4c5156');
    }
  }, { par: 0.85 });
  // Wet sand beach
  back(() => {
    P.rr(-4000, -6, 8000, 1100, 0); vgrad(-6, 600, '#b9aa8b', '#938467');
  }, { par: 1.0 });
  if (o.craft !== false) landingCraft(o.craftX ?? -580, 118, 1.0, o.rampOpen !== false);
  if (o.fg !== false) front(() => {
    line([[-1360, 420], [-1160, -40]], 26, '#363a3e');
    line([[-1180, 420], [-1400, 40]], 26, '#363a3e');
  }, { par: 1.28, blur: 13 });
}

/** 4. Army camp tents / mess */
export function armyCamp(o = {}) {
  if (o.crate !== false && o.signs !== false) {
    const c = o.crate && typeof o.crate === 'object' ? o.crate : {};
    sceneCrate(c.x ?? 470, c.y ?? 90, typeof o.crate === 'string' ? o.crate : (c.text ?? c.label ?? 'RATIONS'), c);
  }
  const tod = o.tod || 'morning', P0 = pal(tod);
  ST.tint = P0.tint; dof(o.dof || 0);
  skyPlate(tod);
  // Distant hills & treeline
  back(() => {
    P.blob([[-3800, 0], [-3800, -300], [-2200, -460], [-600, -360], [1100, -490], [2700, -380], [3800, -430], [3800, 0]]);
    fill(P0.haze);
    for (let x = -3000; x <= 3000; x += 240) ell(x, -220, 120, 140, '#4f6248');
  }, { par: 0.45 });
  // Rows of olive canvas tents + mess awning
  back(() => {
    for (let i = -3; i <= 3; i++) {
      const tx = i * 760;
      if (i === 0) {
        // Larger mess tent
        poly([[tx - 320, -310], [tx, -455], [tx + 320, -310]], '#636c4c');
        rr(tx - 300, -310, 600, 310, 4, '#737c5a');
        rr(tx - 240, -240, 480, 240, 4, '#414634');
        const mess = typeof o.sign === 'string' ? o.sign : (o.sign?.text ?? o.text ?? o.label ?? 'MESS HALL');
        if (o.sign !== false && o.signs !== false) drawPlaque(tx, -466, mess, { w: 500, h: 116, size: 82, style: 'dark' });
      } else {
        poly([[tx - 240, -240], [tx, -380], [tx + 240, -240]], '#5e6849');
        rr(tx - 220, -240, 440, 240, 4, '#6d7755');
        poly([[tx - 48, 0], [tx, -170], [tx + 48, 0]], '#3a402e');
        if (o.signs !== false && (i === -1 || i === 1)) drawPlaque(tx, -355, (o.tentSigns || {})[i] ?? (i === -1 ? 'SUPPLY DEPOT' : 'FIRST AID'), { w: 390, h: 100, size: 68, style: 'wood' });
      }
    }
  }, { par: 0.88 });
  // Packed earth camp yard
  back(() => {
    P.rr(-4000, -10, 8000, 1100, 0); vgrad(-10, 620, '#9e8d70', '#7c6d54');
  }, { par: 1.0 });
  if (o.fg !== false) front(() => {
    rr(1180, 160, 340, 240, 8, '#5f523d');
  }, { par: 1.25, blur: 13 });
  if (tod === 'morning' || tod === 'day') rays(-1100, -1400, 0.5, 4, 2100, '#fff2cf', 0.11, U);
}

/** 5. Home front (1940s kitchen with radio) */
function homeFrontBase(o = {}) {
  const tod = o.tod || 'dusk';
  ST.tint = tod === 'night' ? '#414a64' : null;
  dof(o.dof || 0);
  // Warm 1940s kitchen back wall & window
  back(() => {
    P.rr(-3600, -2000, 7200, 2100, 0); vgrad(-2000, 20, '#dfd2b8', '#cbb998');
    // Subtle vertical wallpaper stripes
    for (let x = -2800; x <= 2800; x += 140) rr(x, -1600, 18, 1600, 0, rgba('#b8a482', 0.25));
    // Lower wainscoting
    rr(-3600, -340, 7200, 340, 0, '#9c8667');
    rr(-3600, -352, 7200, 18, 0, '#7c684e');
    // Kitchen window looking out to evening sky
    rr(-360, -820, 420, 340, 6, '#5c4b3a');
    rr(-340, -800, 380, 300, 4, tod === 'night' ? '#1c2a42' : '#8da7bd');
    line([[-150, -800], [-150, -500]], 10, '#f2ead8');
    line([[-340, -650], [40, -650]], 10, '#f2ead8');
    // Curtains
    poly([[-360, -820], [-250, -820], [-280, -470], [-360, -470]], '#a45d50');
    poly([[60, -820], [-50, -820], [-20, -470], [60, -470]], '#a45d50');
    // 1940s wall cabinets
    rr(-1280, -860, 620, 280, 6, '#e6dcc8');
    rr(420, -860, 620, 280, 6, '#e6dcc8');
    rr(-1280, -320, 680, 320, 4, '#d8ccb4');
    rr(400, -320, 700, 320, 4, '#d8ccb4');
    // Wall clock
    ell(240, -720, 56, 56, '#f4efe2');
    line([[240, -720], [240, -752]], 5, '#2c2622');
    line([[240, -720], [268, -714]], 4, '#2c2622');
  }, { par: 0.88 });
  // Linoleum floor
  back(() => {
    P.rr(-3600, -10, 7200, 1100, 0); vgrad(-10, 620, '#b99c74', '#947852');
  }, { par: 1.0 });
  // Kitchen table grounded at y = 175 (tabletop at y = 25) + glowing radio resting on top
  put(158, () => {
    g.save(); g.translate(0, 175);
    cshadow(40, 4, 270, 0.25);
    rr(-180, -150, 440, 22, 6, '#8c5c38');
    rr(-150, -128, 22, 130, 4, '#6e4528');
    rr(210, -128, 22, 130, 4, '#6e4528');
    g.restore();
  });
  put(162, () => {
    g.save(); g.translate(40, 28); g.scale(1.3, 1.3);
    cshadow(0, 2, 52, 0.22);
    rr(-48, -76, 96, 76, 12, '#6c4429');
    rr(-40, -68, 80, 60, 8, '#815334');
    rr(-32, -60, 64, 28, 5, '#4b301e');
    for (let i = 0; i < 5; i++) line([[-26, -54 + i * 5], [26, -54 + i * 5]], 2, '#b99b6b');
    rr(-16, -24, 32, 12, 4, '#f5d782');
    ell(-30, -18, 6, 6, '#2d2018');
    ell(30, -18, 6, 6, '#2d2018');
    g.restore();
  });
  glowL(() => glow(40, 6, 130, '#ffd37a', 0.42));
  glowL(() => glow(0, -680, 520, '#ffd88f', tod === 'night' ? 0.45 : 0.2));
  if (o.fg !== false) front(() => {
    rr(-1420, 140, 260, 280, 18, '#5f3f28');
  }, { par: 1.24, blur: 13 });
}

/** 6. Headquarters map room */
export function mapRoom(o = {}) {
  const tod = o.tod || 'night';
  ST.tint = tod === 'night' ? '#6d7791' : null;
  dof(o.dof || 0);
  // Wood-paneled war room + strategic wall map
  back(() => {
    P.rr(-3600, -2000, 7200, 2100, 0); vgrad(-2000, 20, '#5a4d3f', '#3d342a');
    for (let x = -2800; x <= 2800; x += 320) rr(x, -1400, 14, 1400, 0, rgba('#2d251d', 0.45));
    // Large wall map board
    rr(-720, -900, 1440, 620, 8, '#3f3023');
    rr(-690, -870, 1380, 560, 4, '#e2d6b8');
    // Stylized coastline & front-line pins
    blob([[-660, -840], [-140, -820], [180, -680], [640, -760], [640, -340], [-660, -340]], '#c9c2a2');
    blob([[-660, -540], [-120, -610], [260, -520], [660, -600], [660, -310], [-660, -310]], '#8ea5b4');
    curve([-320, -540], [40, -640], [380, -560], 6, '#b8483c');
    for (const [px, py] of [[-240, -560], [-40, -620], [180, -600], [320, -570]]) ell(px, py, 9, 9, '#c9433a');
    drawPlaque(0, -455, o.text ?? o.label ?? (typeof o.sign === 'string' ? o.sign : (o.sign?.text ?? (o.sign === false || o.signs === false ? false : 'CHANNEL SECTOR'))), { w: 850, h: 126, size: 100, style: 'paper', color: '#080604', bg: '#ffffff' });
    // Side filing cabinets
    rr(-1540, -520, 300, 520, 6, '#5a6158');
    rr(1240, -520, 300, 520, 6, '#5a6158');
  }, { par: 0.88 });
  // Dark wood floor
  back(() => {
    P.rr(-3600, -10, 7200, 1100, 0); vgrad(-10, 620, '#5a4938', '#3c3024');
  }, { par: 1.0 });
  // Central map table grounded at y = 175
  put(182, () => {
    g.save(); g.translate(0, 175);
    cshadow(0, 6, 350, 0.34);
    rr(-320, -152, 640, 26, 6, '#694a30');
    rr(-270, -158, 540, 12, 3, '#e2d6b8');
    rr(-280, -126, 28, 128, 4, '#4c3420');
    rr(252, -126, 28, 128, 4, '#4c3420');
    g.restore();
  });
  // Overhead green-shaded war-room lamp
  glowL(() => glow(0, -480, 640, '#ffe09b', 0.48));
  if (o.fg !== false) front(() => {
    rr(1120, 180, 360, 220, 14, '#36271c');
  }, { par: 1.25, blur: 13 });
}

export const SET_WW2 = { trench, bombedVillage, beachLanding, armyCamp, homeFront, mapRoom };
export const PROPS_WW2 = { helmet, rifle, sandbags, barbedWire, jeep, landingCraft, radio, rationTin, letter, searchlight, smokePlume, explosionFX, dustDrift };
export const CAST_WW2 = { gi, tommy, german, officer, nurse, civilian, cast };
export default { ...SET_WW2, ...PROPS_WW2, ...CAST_WW2, setWW2U };

export function trench(o = {}) {
  trenchBase(o);
  setSign(o, {"text": "KEEP YOUR HEAD DOWN", "style": "wood", "x": 540, "y": 60, "w": 520, "h": 126, "height": 360});
  if (o.crate) {
    const c = typeof o.crate === 'object' ? o.crate : {};
    sceneCrate(c.x ?? -560, c.y ?? 65, typeof o.crate === 'string' ? o.crate : (c.text ?? c.label ?? 'RATIONS'), c);
  }
}

export function beachLanding(o = {}) {
  beachLandingBase(o);
  setSign(o, {"text": "DANGER MINES", "style": "danger", "x": 440, "y": 60, "w": 500, "h": 130, "height": 350});
  if (o.crate) {
    const c = typeof o.crate === 'object' ? o.crate : {};
    sceneCrate(c.x ?? -560, c.y ?? 65, typeof o.crate === 'string' ? o.crate : (c.text ?? c.label ?? 'RATIONS'), c);
  }
}

export function homeFront(o = {}) {
  homeFrontBase(o);
  if (o.signs === false || o.sign === false || o.text === false || o.label === false) return;
  const c = o.sign && typeof o.sign === 'object' ? o.sign : {};
  const v = typeof o.sign === 'string' ? o.sign : (c.text ?? o.text ?? o.label ?? 'WRITE HOME TODAY');
  back(() => drawPlaque(c.x ?? 720, c.y ?? -465, v, { w: 500, h: 130, size: 76, style: 'paper', ...c }), { par: .88 });
}
export function armySupplies(x = -560, y = 65, textValue = 'RATIONS', o = {}) { sceneCrate(x, y, textValue, o); }

export { sceneSign, sceneCrate, drawPlaque };
