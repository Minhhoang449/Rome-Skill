import { sceneSign, sceneCrate, drawPlaque, setSign, fittedText } from './signage.js';
// Multi-Era 2D World Library for Alix2D What-If Kit
// Eras: medieval (Medieval Europe), viking (Viking Age), japan (Feudal Japan), wildwest (American Wild West).
// Flat 2D round-head style with 5-layer parallax architecture matching SET.rome and ww2_world.js.
// Tasteful and plain throughout — no hate symbols, no gore.
import {
  g, ST, clamp, lerp, smooth, hsh, rng, shade, rgba,
  P, fill, rr, ell, poly, blob, line, curve, vgrad, glow, cshadow, text, FONT,
  back, put, front, glowL, dof, rays,
} from './core.js';
import * as C from './rig.js';

let U = 0;
export const setEraU = (t) => (U = t);

const SKY = {
  dawn:     { sky: ['#3e4866', '#e0a078'], haze: '#a68e96', tint: '#9694a8', sun: '#f9be84' },
  morning:  { sky: ['#52769c', '#d5e0e6'], haze: '#a6b6c2', tint: null,      sun: '#fff4d4' },
  day:      { sky: ['#4872a4', '#cce0ee'], haze: '#9eb6c8', tint: null,      sun: '#fff8e0' },
  overcast: { sky: ['#505b66', '#adb6bc'], haze: '#848e96', tint: '#929ca6', sun: '#e0e6ea' },
  dusk:     { sky: ['#2e3352', '#c46c4c'], haze: '#84626c', tint: '#846472', sun: '#f49658' },
  night:    { sky: ['#121a30', '#2b3d5e'], haze: '#24324a', tint: '#4c5c7a', sun: null },
};
const pal = (tod = 'day') => SKY[tod] || SKY.day;
const vrect = (x, y, w, h, c0, c1) => { P.rr(x, y, w, h, 0); vgrad(y, y + h, c0, c1); };

function drawSkyAndGround(tod, groundTop, groundBot, o = {}) {
  const P0 = pal(tod);
  if (o.dof) dof(o.dof);
  if (P0.tint) ST.tint = P0.tint;
  back(() => {
    vrect(-2600, -1400, 5200, 1750, P0.sky[0], P0.sky[1]);
    if (P0.sun) glow(o.sunX ?? -760, o.sunY ?? -720, 420, P0.sun, 0.36);
    if (tod === 'night') {
      for (let i = 0; i < 42; i++) {
        const sx = -1900 + hsh(i * 7.1) * 3800, sy = -1250 + hsh(i * 3.7) * 850;
        ell(sx, sy, 2.2 + hsh(i) * 1.8, 2.2 + hsh(i) * 1.8, 'rgba(255,250,230,.75)');
      }
    }
    if (o.clouds !== false) {
      for (let i = 0; i < 6; i++) {
        const cx = -1600 + i * 680 + Math.sin(U * 0.08 + i) * 30;
        const cy = -880 + (i % 3) * 120;
        ell(cx, cy, 220, 46, rgba('#ffffff', tod === 'night' ? 0.08 : 0.24));
        ell(cx + 80, cy + 12, 160, 36, rgba('#ffffff', tod === 'night' ? 0.06 : 0.2));
      }
    }
  }, { par: 0.2 });
  back(() => {
    vrect(-2600, 20, 5200, 800, groundTop, groundBot);
    line([[-2600, 24], [2600, 24]], 4, rgba(shade(groundTop, -0.35), 0.35));
  }, { par: 1.0 });
}

// =========================================================================
// 1. MEDIEVAL EUROPE
// =========================================================================
export const MEDIEVAL = {
  // Costumes (4)
  knight(seed = 1) {
    const b = C.extra(seed + 11);
    return {
      ...b, age: 'adult', hair: b.hair,
      top: { kind: 'jacket', col: '#8a929c', col2: '#6e7680', inner: '#4a4f56', belt: '#5c3d24' },
      legs: { kind: 'pants', col: '#5c626b' },
      shoes: { kind: 'boot', col: '#3a2b20' },
      acc: ['scarf'], scarf: '#9c2d2d',
    };
  },
  peasant(seed = 2) {
    const b = C.extra(seed + 22);
    const cols = ['#8c7456', '#7a694e', '#6f7354', '#947e60'];
    const c = cols[Math.abs(seed) % cols.length];
    return {
      ...b, age: 'adult',
      top: { kind: 'tunic', col: c, belt: '#4a3622' },
      legs: { kind: 'pants', col: '#584a38' },
      shoes: { kind: 'boot', col: '#3d2c1e' },
      acc: [],
    };
  },
  lord(seed = 3) {
    const b = C.extra(seed + 33);
    return {
      ...b, age: 'adult',
      top: { kind: 'coat', col: '#7a2232', col2: '#5c1824', inner: '#e8d8b0', belt: '#c99e3c' },
      legs: { kind: 'pants', col: '#3a2830' },
      shoes: { kind: 'boot', col: '#2b1e1a' },
      acc: ['scarf'], scarf: '#d4a644',
    };
  },
  monk(seed = 4) {
    const b = C.extra(seed + 44);
    return {
      ...b, age: 'adult',
      top: { kind: 'robe', col: '#5a4432', belt: '#c7b89c' },
      legs: { kind: 'skirt', col: '#4e3b2b' },
      shoes: { kind: 'sandal', col: '#3b2c1e' },
      acc: [],
    };
  },

  // Props (4)
  sword(x, y, ang = -0.5, s = 1) {
    put(y, () => {
      g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s);
      rr(-10, -110, 20, 100, 4, '#b8c2cc');
      poly([[-10, -110], [0, -138], [10, -110]], '#d0d8e0');
      rr(-32, -14, 64, 10, 3, '#c89b3c');
      rr(-7, -4, 14, 34, 4, '#5a3a22');
      ell(0, 34, 9, 9, '#c89b3c');
      g.restore();
    });
  },
  shield(x, y, s = 1, col = '#8c2828') {
    put(y, () => {
      g.save(); g.translate(x, y); g.scale(s, s);
      cshadow(0, 4, 42, 0.25);
      poly([[-44, -90], [44, -90], [40, -18], [0, 20], [-40, -18]], col);
      poly([[-36, -82], [36, -82], [32, -22], [0, 10], [-32, -22]], shade(col, 0.14));
      rr(-6, -82, 12, 86, 2, '#d8b04a');
      rr(-34, -52, 68, 12, 2, '#d8b04a');
      g.restore();
    });
  },
  banner(x, y, s = 1, col = '#8e262e') {
    put(y, () => {
      g.save(); g.translate(x, y); g.scale(s, s);
      cshadow(0, 4, 24, 0.24);
      rr(-5, -380, 10, 384, 3, '#5c4228');
      rr(-48, -360, 96, 8, 3, '#c89d3e');
      const sw = Math.sin(U * 2.2 + x * 0.01) * 6;
      poly([[-42, -352], [42, -352], [42 + sw, -210], [sw, -175], [-42 + sw, -210]], col);
      rr(-6 + sw * 0.5, -330, 12, 110, 2, '#e2b94e');
      g.restore();
    });
  },
  woodenCart(x, y, s = 1) {
    put(y, () => {
      g.save(); g.translate(x, y); g.scale(s, s);
      cshadow(0, 6, 130, 0.28);
      rr(-120, -110, 240, 74, 6, '#7a5634');
      for (let i = -95; i <= 95; i += 38) rr(i, -110, 8, 74, 2, '#5c3e24');
      for (const wx of [-74, 74]) {
        ell(wx, -34, 42, 42, '#4a321e');
        ell(wx, -34, 32, 32, '#8b6844');
        ell(wx, -34, 10, 10, '#3a2616');
      }
      g.restore();
    });
  },

  // Sets (4)
  castleCourtyard(o = {}) {
    const tod = o.tod || 'morning';
    drawSkyAndGround(tod, '#9e9684', '#7e7666', o);
    back(() => {
      // Distant hills
      blob([[-2400, 30], [-1400, -240], [-300, -140], [800, -280], [2400, 30]], '#6a7866');
    }, { par: 0.45 });
    back(() => {
      // Stone curtain wall + towers + battlements
      rr(-1800, -560, 3600, 590, 4, '#8c8882');
      for (let x = -1760; x <= 1720; x += 130) rr(x, -620, 76, 66, 2, '#8c8882');
      // Towers
      for (const tx of [-1020, 960]) {
        rr(tx - 160, -840, 320, 870, 6, '#7d7974');
        poly([[tx - 180, -840], [tx, -1040], [tx + 180, -840]], '#5c342e');
        rr(tx - 24, -660, 48, 92, 18, '#2c282a');
      }
      // Great arched gatehouse
      rr(-260, -680, 520, 710, 8, '#77736e');
      rr(-150, -340, 300, 370, 140, '#3a2c22');
      for (let gx = -120; gx <= 120; gx += 48) rr(gx - 4, -330, 8, 350, 2, '#241e1c');
      // Hanging heraldic banners
      for (const bx of [-420, 420]) {
        poly([[bx - 34, -520], [bx + 34, -520], [bx + 34, -320], [bx, -280], [bx - 34, -320]], '#8c282e');
        rr(bx - 6, -490, 12, 140, 2, '#deb64c');
      }
    }, { par: 0.78 });
  },
  tavern(o = {}) {
    const tod = o.tod || 'dusk';
    if (o.dof) dof(o.dof);
    back(() => {
      vrect(-2200, -1100, 4400, 1200, '#463224', '#2e2017');
      // Timber beams & plaster wall
      rr(-1900, -880, 3800, 920, 0, '#785a3e');
      for (let x = -1600; x <= 1600; x += 400) rr(x - 22, -880, 44, 920, 2, '#3c2818');
      rr(-1900, -520, 3800, 36, 0, '#3c2818');
      // Hearth fireplace
      rr(-280, -440, 560, 480, 14, '#5e5652');
      rr(-150, -260, 300, 300, 80, '#201614');
      glow(0, -120, 360, '#ff9842', 0.42 + Math.sin(U * 6) * 0.05);
      blob([[-90, 20], [-50, -120], [0, -170], [60, -110], [95, 20]], '#ff882e');
      blob([[-50, 20], [-20, -70], [10, -110], [45, -60], [55, 20]], '#ffd466');
      // Floorboards
      vrect(-2200, 24, 4400, 700, '#5a3f28', '#3c2919');
    }, { par: 0.9 });
  },
  villageSquare(o = {}) {
    const tod = o.tod || 'day';
    drawSkyAndGround(tod, '#b29d7a', '#8c7858', o);
    back(() => {
      // Half-timbered cottages
      const houses = [[-1100, 480, 440], [-500, 540, 460], [180, 490, 430], [780, 560, 480]];
      for (const [hx, hw, hh] of houses) {
        rr(hx, 30 - hh, hw, hh, 4, '#d8ccb4');
        poly([[hx - 35, 30 - hh], [hx + hw / 2, 30 - hh - 210], [hx + hw + 35, 30 - hh]], '#6e3d2c');
        // Timber framing
        rr(hx, 30 - hh, 16, hh, 0, '#4a3220');
        rr(hx + hw - 16, 30 - hh, 16, hh, 0, '#4a3220');
        rr(hx, 30 - hh * 0.55, hw, 16, 0, '#4a3220');
        rr(hx + hw * 0.36, -150, 90, 180, 6, '#5a3a22');
        rr(hx + 64, 30 - hh + 80, 82, 86, 4, '#362d28');
        rr(hx + hw - 146, 30 - hh + 80, 82, 86, 4, '#362d28');
      }
    }, { par: 0.8 });
  },
  battlefieldCamp(o = {}) {
    const tod = o.tod || 'overcast';
    drawSkyAndGround(tod, '#7f8060', '#5e6048', o);
    back(() => {
      blob([[-2400, 40], [-900, -180], [600, -220], [2400, 40]], '#5a6650');
    }, { par: 0.5 });
    back(() => {
      // Pavilion tents
      const tents = [[-960, '#a63834'], [-360, '#d8ccb0'], [340, '#365884'], [940, '#b88c34']];
      for (const [tx, col] of tents) {
        poly([[tx - 210, 30], [tx, -340], [tx + 210, 30]], col);
        poly([[tx - 95, 30], [tx, -340], [tx + 95, 30]], shade(col, 0.16));
        rr(tx - 4, -410, 8, 80, 2, '#5a3e24');
        poly([[tx + 4, -406], [tx + 78, -386], [tx + 4, -366]], col);
      }
    }, { par: 0.8 });
  },
};

// =========================================================================
// 2. VIKING AGE
// =========================================================================
export const VIKING = {
  // Costumes (4)
  raider(seed = 1) {
    const b = C.extra(seed + 111);
    return {
      ...b, age: 'adult',
      top: { kind: 'tunic', col: '#6e4c36', belt: '#3c2a1c', pattern: 'fur' },
      legs: { kind: 'pants', col: '#4a4642' },
      shoes: { kind: 'boot', col: '#322418' },
      acc: ['scarf'], scarf: '#7a5c44',
    };
  },
  jarl(seed = 2) {
    const b = C.extra(seed + 122);
    return {
      ...b, age: 'adult',
      top: { kind: 'coat', col: '#324e6e', col2: '#243a54', inner: '#d4c6a8', belt: '#c49838' },
      legs: { kind: 'pants', col: '#383a40' },
      shoes: { kind: 'boot', col: '#2b1e16' },
      acc: ['scarf'], scarf: '#8c6848',
    };
  },
  villager(seed = 3) {
    const b = C.extra(seed + 133);
    const col = ['#7e6e58', '#5e6b5a', '#8c684e'][Math.abs(seed) % 3];
    return {
      ...b, age: 'adult',
      top: { kind: 'tunic', col, belt: '#4a3624' },
      legs: { kind: 'pants', col: '#544a3e' },
      shoes: { kind: 'boot', col: '#382a1e' },
      acc: [],
    };
  },
  skald(seed = 4) {
    const b = C.extra(seed + 144);
    return {
      ...b, age: 'adult',
      top: { kind: 'robe', col: '#6e3236', belt: '#b89448' },
      legs: { kind: 'pants', col: '#3e3636' },
      shoes: { kind: 'boot', col: '#2c2018' },
      acc: ['scarf'], scarf: '#b89448',
    };
  },

  // Props (4)
  longship(x, y, s = 1) {
    put(y, () => {
      g.save(); g.translate(x, y); g.scale(s, s);
      const bob = Math.sin(U * 1.8) * 6;
      g.translate(0, bob);
      // Hull
      poly([[-260, -40], [-190, 20], [190, 20], [260, -40], [210, -10], [-210, -10]], '#5c3c24');
      // Dragon prow
      curve([-255, -36], [-290, -110], [-240, -155], 16, '#5c3c24');
      // Mast + striped sail
      rr(-6, -300, 12, 280, 3, '#4a321e');
      rr(-110, -260, 220, 170, 6, '#e8dcc4');
      for (let sx = -90; sx <= 90; sx += 44) rr(sx, -260, 22, 170, 0, '#9e302c');
      // Row of round shields
      for (let sx = -150; sx <= 150; sx += 50) {
        ell(sx, -14, 18, 18, sx % 100 === 0 ? '#9e302c' : '#d6a83a');
        ell(sx, -14, 5, 5, '#8c9298');
      }
      g.restore();
    });
  },
  roundShield(x, y, s = 1, col = '#9c342e') {
    put(y, () => {
      g.save(); g.translate(x, y); g.scale(s, s);
      cshadow(0, 6, 44, 0.25);
      ell(0, -44, 48, 48, '#5a3c22');
      ell(0, -44, 42, 42, col);
      ell(0, -44, 12, 12, '#9aa2aa');
      g.restore();
    });
  },
  beardedAxe(x, y, ang = -0.4, s = 1) {
    put(y, () => {
      g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s);
      rr(-6, -110, 12, 145, 4, '#6b4828');
      poly([[4, -104], [52, -118], [58, -62], [22, -48], [4, -76]], '#9aa4ae');
      g.restore();
    });
  },
  meadBarrel(x, y, s = 1) {
    put(y, () => {
      g.save(); g.translate(x, y); g.scale(s, s);
      cshadow(0, 4, 46, 0.26);
      rr(-40, -96, 80, 96, 18, '#7a5230');
      rr(-42, -76, 84, 10, 2, '#4a4e54');
      rr(-42, -28, 84, 10, 2, '#4a4e54');
      g.restore();
    });
  },

  // Sets (3)
  fjordShore(o = {}) {
    const tod = o.tod || 'morning';
    drawSkyAndGround(tod, '#7f8474', '#5c6054', o);
    back(() => {
      // Steep snow-dusted fjord cliffs
      poly([[-2400, 20], [-1450, -680], [-620, -240], [180, -760], [1150, -320], [2200, -620], [2600, 20]], '#566472');
      poly([[-1450, -680], [-1260, -520], [-1620, -500]], '#e8eef4');
      poly([[180, -760], [40, -580], [340, -560]], '#e8eef4');
      // Cold fjord water
      vrect(-2400, -130, 4800, 160, '#36546c', '#2a4256');
      for (let i = 0; i < 12; i++) {
        const rx = -1400 + i * 260 + Math.sin(U * 1.4 + i) * 18;
        rr(rx, -90 + (i % 3) * 28, 90, 4, 2, 'rgba(220,238,248,.28)');
      }
    }, { par: 0.55 });
    back(() => {
      // Pine silhouettes along the bank
      for (let px = -1500; px <= 1500; px += 280) {
        if (Math.abs(px) < 420) continue;
        poly([[px - 60, 24], [px, -210 - (Math.abs(px) % 70)], [px + 60, 24]], '#2e4438');
      }
    }, { par: 0.82 });
  },
  longhouse(o = {}) {
    const tod = o.tod || 'night';
    if (o.dof) dof(o.dof);
    back(() => {
      vrect(-2200, -1100, 4400, 1150, '#38261a', '#241810');
      // Carved timber rafters & pillars
      for (let x = -1400; x <= 1400; x += 560) rr(x - 28, -900, 56, 940, 4, '#4c3220');
      rr(-1900, -680, 3800, 44, 0, '#3a2416');
      // Central firepit glow
      vrect(-2200, 24, 4400, 700, '#5a422e', '#3a2a1e');
      glow(0, -40, 460, '#ff8e38', 0.38 + Math.sin(U * 5.5) * 0.05);
      ell(0, 10, 180, 26, '#362e2a');
      blob([[-60, 6], [-25, -85], [10, -115], [50, -70], [65, 6]], '#ff7e24');
      // Shields mounted on back wall
      for (let sx = -960; sx <= 960; sx += 320) {
        ell(sx, -380, 46, 46, sx % 640 === 0 ? '#9c322c' : '#c89834');
        ell(sx, -380, 12, 12, '#8c9298');
      }
    }, { par: 0.88 });
  },
  raidBeach(o = {}) {
    const tod = o.tod || 'dawn';
    drawSkyAndGround(tod, '#b6a88a', '#8c7e62', o);
    back(() => {
      vrect(-2400, -200, 4800, 230, '#3b5870', '#2c4458');
      // Mist band
      vrect(-2400, -260, 4800, 160, 'rgba(220,230,238,0)', 'rgba(220,230,238,0.28)');
    }, { par: 0.55 });
    back(() => {
      // Distant timber palisade on the headland
      for (let x = 680; x <= 1480; x += 32) rr(x, -190, 24, 215, 4, '#5a4028');
    }, { par: 0.78 });
  },
};

// =========================================================================
// 3. FEUDAL JAPAN
// =========================================================================
export const JAPAN = {
  // Costumes (4)
  samurai(seed = 1) {
    const b = C.extra(seed + 211);
    return {
      ...b, age: 'adult',
      top: { kind: 'jacket', col: '#2c3c58', col2: '#1f2b40', inner: '#d8ccb4', belt: '#b83830' },
      legs: { kind: 'pants', col: '#263044' },
      shoes: { kind: 'sandal', col: '#5a442e' },
      acc: [],
    };
  },
  ronin(seed = 2) {
    const b = C.extra(seed + 222);
    return {
      ...b, age: 'adult',
      top: { kind: 'robe', col: '#4a524c', belt: '#8c6e44' },
      legs: { kind: 'pants', col: '#3a3e3c' },
      shoes: { kind: 'sandal', col: '#5a442e' },
      acc: ['scarf'], scarf: '#6c5a44',
    };
  },
  merchant(seed = 3) {
    const b = C.extra(seed + 233);
    return {
      ...b, age: 'adult',
      top: { kind: 'robe', col: '#7a5c44', belt: '#344c62' },
      legs: { kind: 'skirt', col: '#684e38' },
      shoes: { kind: 'sandal', col: '#4e3c28' },
      acc: [],
    };
  },
  farmer(seed = 4) {
    const b = C.extra(seed + 244);
    return {
      ...b, age: 'adult',
      top: { kind: 'tunic', col: '#6c725e', belt: '#4a3e2e' },
      legs: { kind: 'pants', col: '#4c5046' },
      shoes: { kind: 'sandal', col: '#5a4630' },
      acc: [],
    };
  },

  // Props (4)
  katana(x, y, ang = -0.3, s = 1) {
    put(y, () => {
      g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s);
      curve([0, 0], [60, -8], [130, -4], 7, '#cfd8e0');
      rr(-4, -12, 8, 24, 2, '#c89e40');
      rr(-42, -5, 38, 10, 3, '#26242c');
      g.restore();
    });
  },
  stoneLantern(x, y, s = 1) {
    put(y, () => {
      g.save(); g.translate(x, y); g.scale(s, s);
      cshadow(0, 4, 42, 0.24);
      rr(-32, -24, 64, 24, 4, '#8c8a84');
      rr(-16, -130, 32, 108, 3, '#9a9892');
      rr(-30, -182, 60, 52, 4, '#8c8a84');
      rr(-18, -172, 36, 32, 3, '#ffd278');
      glow(0, -156, 80, '#ffbe55', 0.35);
      poly([[-52, -180], [0, -218], [52, -180]], '#7a7872');
      g.restore();
    });
  },
  toriiGate(x, y, s = 1) {
    put(y, () => {
      g.save(); g.translate(x, y); g.scale(s, s);
      rr(-120, -320, 26, 324, 4, '#b83228');
      rr(94, -320, 26, 324, 4, '#b83228');
      rr(-165, -340, 330, 24, 4, '#b83228');
      rr(-180, -352, 360, 16, 4, '#242228');
      rr(-135, -264, 270, 18, 3, '#b83228');
      rr(-14, -320, 28, 56, 2, '#242228');
      g.restore();
    });
  },
  teaTable(x, y, s = 1) {
    put(y, () => {
      g.save(); g.translate(x, y); g.scale(s, s);
      cshadow(0, 4, 100, 0.22);
      rr(-95, -56, 190, 14, 4, '#5c3820');
      rr(-80, -44, 14, 46, 2, '#4a2c18');
      rr(66, -44, 14, 46, 2, '#4a2c18');
      // Teapot & cups
      ell(-20, -72, 20, 16, '#3c4044');
      rr(24, -68, 16, 12, 3, '#d8d0bc');
      rr(50, -68, 16, 12, 3, '#d8d0bc');
      g.restore();
    });
  },

  // Sets (4)
  castleGate(o = {}) {
    const tod = o.tod || 'morning';
    drawSkyAndGround(tod, '#b6aa94', '#8e826e', o);
    back(() => {
      // Distant Mt. Fuji / mountain ridge
      poly([[-2400, 20], [-600, -460], [-420, -460], [1400, 20]], '#687a92');
      poly([[-600, -460], [-420, -460], [-300, -340], [-720, -340]], '#eef4f8');
    }, { par: 0.4 });
    back(() => {
      // Sloped stone foundation + white plaster keep + tiered dark tiled roofs
      poly([[-1400, 30], [-1260, -240], [1260, -240], [1400, 30]], '#7a7874');
      rr(-760, -540, 1520, 300, 4, '#ece6d8');
      poly([[-880, -530], [0, -660], [880, -530]], '#2e343e');
      rr(-460, -780, 920, 220, 4, '#ece6d8');
      poly([[-560, -770], [0, -890], [560, -770]], '#2e343e');
      // Wooden gate
      rr(-140, -240, 280, 270, 4, '#4a3222');
      // Cherry blossom petals drifting gently
      for (let i = 0; i < 18; i++) {
        const px = -1100 + ((i * 190 + U * 48) % 2200);
        const py = -500 + ((i * 130 + U * 26) % 520);
        ell(px, py, 6, 4, 'rgba(255,196,214,.75)');
      }
    }, { par: 0.78 });
  },
  tatamiHall(o = {}) {
    const tod = o.tod || 'day';
    if (o.dof) dof(o.dof);
    back(() => {
      vrect(-2200, -1000, 4400, 1050, '#d8cfb8', '#c4b89e');
      // Shoji sliding paper screens
      for (let x = -1600; x <= 1200; x += 460) {
        rr(x, -760, 420, 780, 4, '#f2ecdc');
        for (let gx = x + 105; gx < x + 420; gx += 105) rr(gx - 3, -760, 6, 780, 0, '#6a4c30');
        for (let gy = -660; gy < 20; gy += 130) rr(x, gy - 3, 420, 6, 0, '#6a4c30');
        rr(x, -760, 14, 780, 0, '#4a321e');
      }
      // Tatami floor mats
      vrect(-2200, 24, 4400, 700, '#b8b07c', '#989060');
      for (let tx = -1800; tx <= 1800; tx += 450) rr(tx - 6, 24, 12, 700, 0, '#364638');
    }, { par: 0.9 });
  },
  bambooPath(o = {}) {
    const tod = o.tod || 'morning';
    drawSkyAndGround(tod, '#9e9678', '#78725a', o);
    back(() => {
      for (let i = 0; i < 28; i++) {
        const bx = -1650 + i * 124 + Math.sin(i * 2.1) * 28;
        const bw = 20 + (i % 3) * 8;
        const col = i % 2 === 0 ? '#4e7844' : '#3d6236';
        rr(bx, -1100, bw, 1140, 4, col);
        for (let ny = -980; ny < 0; ny += 160) rr(bx - 2, ny, bw + 4, 6, 2, '#7da468');
      }
    }, { par: 0.72 });
  },
  villageBridge(o = {}) {
    const tod = o.tod || 'dusk';
    drawSkyAndGround(tod, '#8a7a62', '#685a46', o);
    back(() => {
      vrect(-2400, -90, 4800, 120, '#3e627c', '#2a465c');
      // Arched vermilion wooden bridge
      poly([[-680, 30], [-360, -140], [360, -140], [680, 30], [600, 30], [320, -90], [-320, -90], [-600, 30]], '#a8342a');
      for (let bx = -520; bx <= 520; bx += 130) rr(bx - 8, -220, 16, 130, 3, '#a8342a');
    }, { par: 0.76 });
  },
};

// =========================================================================
// 4. AMERICAN WILD WEST
// =========================================================================
export const WILDWEST = {
  // Costumes (4)
  cowboy(seed = 1) {
    const b = C.extra(seed + 311);
    return {
      ...b, age: 'adult',
      top: { kind: 'vest', col: '#7a5234', inner: '#e4d8be', belt: '#4a301c' },
      legs: { kind: 'pants', col: '#425874' },
      shoes: { kind: 'boot', col: '#4a301c' },
      acc: ['scarf'], scarf: '#a6342c',
    };
  },
  sheriff(seed = 2) {
    const b = C.extra(seed + 322);
    return {
      ...b, age: 'adult',
      top: { kind: 'vest', col: '#3a383c', inner: '#ece6d8', belt: '#3c2818' },
      legs: { kind: 'pants', col: '#3a3c42' },
      shoes: { kind: 'boot', col: '#2c1e16' },
      acc: ['cap'], hat: '#5c422a',
    };
  },
  outlaw(seed = 3) {
    const b = C.extra(seed + 333);
    return {
      ...b, age: 'adult',
      top: { kind: 'coat', col: '#4e4238', col2: '#3a3028', inner: '#7a6858', belt: '#2c2018' },
      legs: { kind: 'pants', col: '#363230' },
      shoes: { kind: 'boot', col: '#241c16' },
      acc: ['scarf'], scarf: '#38343a',
    };
  },
  townsfolk(seed = 4) {
    const b = C.extra(seed + 344);
    const dress = seed % 2 === 0;
    return {
      ...b, age: 'adult',
      top: dress ? { kind: 'dress', col: '#8e5a4a', belt: '#5a362c' }
                 : { kind: 'jacket', col: '#6c5c4a', inner: '#dfd6c2', belt: '#443222' },
      legs: dress ? { kind: 'skirt', col: '#8e5a4a' } : { kind: 'pants', col: '#4e4840' },
      shoes: { kind: 'boot', col: '#36261c' },
      acc: [],
    };
  },

  // Props (4)
  hitchingPost(x, y, s = 1) {
    put(y, () => {
      g.save(); g.translate(x, y); g.scale(s, s);
      cshadow(0, 4, 110, 0.22);
      rr(-90, -108, 16, 112, 3, '#6e4e32');
      rr(74, -108, 16, 112, 3, '#6e4e32');
      rr(-104, -96, 208, 14, 4, '#7d5a3a');
      g.restore();
    });
  },
  wagonWheel(x, y, s = 1) {
    put(y, () => {
      g.save(); g.translate(x, y); g.scale(s, s);
      cshadow(0, 4, 56, 0.26);
      ell(0, -56, 56, 56, '#5c3c22');
      ell(0, -56, 44, 44, '#c4a478');
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        line([[0, -56], [Math.cos(a) * 46, -56 + Math.sin(a) * 46]], 5, '#5c3c22');
      }
      ell(0, -56, 12, 12, '#3c2818');
      g.restore();
    });
  },
  wantedPoster(x, y, s = 1, o = {}) {
    put(y, () => {
      g.save(); g.translate(x, y); g.scale(s, s);
      rr(-44, -110, 88, 110, 3, '#e8d8b4');
      rr(-34, -84, 68, 52, 2, '#c8b48e');
      ell(0, -64, 14, 14, '#362e28');
      fittedText(o.text ?? o.label ?? 'WANTED', 0, -96, 78, 23, 20, '#4a281c', { font: FONT.roman });
      fittedText(o.reward ?? '$50 REWARD', 0, -18, 78, 23, 18, '#4a281c', { font: FONT.roman });
      g.restore();
    });
  },
  cactus(x, y, s = 1) {
    put(y, () => {
      g.save(); g.translate(x, y); g.scale(s, s);
      cshadow(0, 4, 42, 0.24);
      rr(-18, -220, 36, 224, 18, '#4e7c4c');
      rr(-64, -158, 48, 22, 10, '#4e7c4c');
      rr(-64, -206, 24, 66, 12, '#4e7c4c');
      rr(16, -134, 48, 22, 10, '#4e7c4c');
      rr(40, -184, 24, 66, 12, '#4e7c4c');
      g.restore();
    });
  },

  // Sets (4)
  dustyMainStreet(o = {}) {
    const tod = o.tod || 'day';
    drawSkyAndGround(tod, '#c9a678', '#a68256', o);
    back(() => {
      // Distant flat-topped desert mesas
      poly([[-2400, 20], [-1600, -280], [-1000, -280], [-700, 20]], '#b47452');
      poly([[500, 20], [820, -320], [1500, -320], [1860, 20]], '#a86848');
    }, { par: 0.48 });
    back(() => {
      // False-front wooden western buildings (SALOON, BANK, SHERIFF)
      const bld = [[-1160, 440, 420, '#8c6442', 'GENERAL'], [-660, 480, 480, '#7a5234', 'SALOON'], [-100, 420, 390, '#9a7450', 'SHERIFF'], [420, 460, 450, '#846040', 'BANK']];
      for (const [bi, [bx, bw, bh, col, lbl]] of bld.entries()) {
        rr(bx, 28 - bh, bw, bh, 4, col);
        rr(bx - 10, 28 - bh, bw + 20, 24, 3, shade(col, -0.2));
        rr(bx - 14, -180, bw + 28, 16, 2, shade(col, -0.28)); // porch roof
        rr(bx + bw * 0.38, -148, 86, 176, 4, '#3e2a1c');
        rr(bx + 44, -138, 76, 86, 3, '#38302a');
        rr(bx + bw - 120, -138, 76, 86, 3, '#38302a');
        if (o.signs !== false) drawPlaque(bx + bw / 2, 28 - bh + 105, (o.shopSigns || [])[bi] ?? (lbl === 'GENERAL' ? 'GENERAL STORE' : lbl), { w: bw - 65, h: 106, size: 72, style: 'dark' });
      }
    }, { par: 0.8 });
  },
  saloonInterior(o = {}) {
    const tod = o.tod || 'dusk';
    if (o.dof) dof(o.dof);
    back(() => {
      vrect(-2200, -1000, 4400, 1050, '#5a3a24', '#382214');
      // Wood-paneled wall + mirror + bar counter
      rr(-1900, -820, 3800, 860, 0, '#6e482c');
      rr(-460, -640, 920, 320, 8, '#3c2616');
      rr(-430, -610, 860, 260, 4, '#8e9ca4');
      // Bar counter
      rr(-880, -210, 1760, 240, 6, '#52321c');
      rr(-900, -224, 1800, 22, 4, '#7a4e2c');
      // Warm oil lamp glow
      glow(0, -520, 480, '#ffae48', 0.32);
      vrect(-2200, 24, 4400, 700, '#6e4c2e', '#4c321c');
    }, { par: 0.9 });
  },
  canyonTrail(o = {}) {
    const tod = o.tod || 'dusk';
    drawSkyAndGround(tod, '#c68e5e', '#9c6842', o);
    back(() => {
      // Red rock canyon walls
      poly([[-2400, 30], [-1900, -780], [-820, -640], [-360, 30]], '#a45438');
      poly([[340, 30], [780, -680], [1860, -820], [2400, 30]], '#964830');
    }, { par: 0.62 });
  },
  railroadDepot(o = {}) {
    const tod = o.tod || 'morning';
    drawSkyAndGround(tod, '#bfa27a', '#967a56', o);
    back(() => {
      // Timber depot station + water tower
      rr(-760, -440, 920, 470, 4, '#8e5a38');
      poly([[-840, -430], [-300, -590], [240, -430]], '#4e3828');
      if (o.signs !== false && o.sign !== false) drawPlaque(-300, -340, typeof o.sign === 'string' ? o.sign : (o.sign?.text ?? o.text ?? o.label ?? 'RAILROAD DEPOT'), { w: 780, h: 140, size: 96, style: 'dark' });
      // Water tower
      rr(560, -580, 220, 240, 8, '#7a5436');
      poly([[540, -580], [670, -690], [800, -580]], '#4a3626');
      rr(590, -340, 18, 366, 2, '#5c3c24');
      rr(732, -340, 18, 366, 2, '#5c3c24');
      // Wooden rail ties
      rr(-2000, 8, 4000, 10, 0, '#5a5e64');
    }, { par: 0.78 });
  },
};

export const ERAS = { medieval: MEDIEVAL, viking: VIKING, japan: JAPAN, wildwest: WILDWEST };

// Default readable signs: override with text, label or sign; hide with sign: false.
const ERA_SET_SIGNS = {"MEDIEVAL": {"castleCourtyard": ["CASTLE GATE", "stone"], "tavern": ["TAVERN", "wood"], "villageSquare": ["MARKET SQUARE", "wood"], "battlefieldCamp": ["ARROW SUPPLIES", "wood"]}, "VIKING": {"fjordShore": ["LONGSHIP HARBOR", "wood"], "longhouse": ["MEAD HALL", "wood"], "raidBeach": ["TO THE SHORE", "wood"]}, "JAPAN": {"castleGate": ["CASTLE GATE", "wood"], "tatamiHall": ["TEA ROOM", "paper"], "bambooPath": ["TEMPLE PATH", "wood"], "villageBridge": ["RICE MARKET", "wood"]}, "WILDWEST": {"dustyMainStreet": ["MAIN STREET", "wood"], "saloonInterior": ["HOT MEALS", "wood"], "canyonTrail": ["STAGECOACH ROAD", "wood"], "railroadDepot": ["TICKETS", "wood"]}};
for (const [era, sets] of Object.entries(ERA_SET_SIGNS)) {
  const lib = ERAS[era.toLowerCase()];
  for (const [name, [defaultText, style]] of Object.entries(sets)) {
    const original = lib[name];
    const interior = ['tavern', 'longhouse', 'tatamiHall', 'saloonInterior'].includes(name);
    lib[name] = (o = {}) => {
      const own = name === 'railroadDepot';
      original(o);
      const opts = own ? { ...o, text: undefined, label: undefined, sign: o.sign === false ? false : undefined } : o;
      if (own) {
        if (o.signs !== false && o.crate !== false) {
          const c = o.crate && typeof o.crate === 'object' ? o.crate : {};
          sceneCrate(c.x ?? 550, c.y ?? 65, typeof o.crate === 'string' ? o.crate : (c.text ?? c.label ?? 'FREIGHT'), c);
        }
        return;
      }
      if (interior) {
        if (o.sign === false || o.signs === false || o.text === false || o.label === false) return;
        const c = o.sign && typeof o.sign === 'object' ? o.sign : {};
        const v = typeof o.sign === 'string' ? o.sign : (c.text ?? o.text ?? o.label ?? defaultText);
        back(() => drawPlaque(c.x ?? (name === 'saloonInterior' ? 720 : 430), c.y ?? -520, v, { w: 470, h: 126, size: 76, style, ...c }), { par: 1 });
      } else {
        setSign(opts, name === 'dustyMainStreet' ? { text: defaultText, style, x: 140, y: 150, w: 420, h: 112, height: 150 } : { text: defaultText, style, x: 540, y: 60, w: 470, h: 126, height: 400 });
      }
      if (o.crate !== false && o.signs !== false && (o.crate || ['villageSquare','battlefieldCamp','dustyMainStreet','villageBridge','raidBeach'].includes(name))) {
        const c = o.crate && typeof o.crate === 'object' ? o.crate : {};
        const defaults = { medieval: 'GRAIN', viking: 'MEAD', japan: 'RICE', wildwest: 'DRY GOODS' };
        const value = typeof o.crate === 'string' ? o.crate : (c.text ?? c.label ?? (name === 'battlefieldCamp' ? 'ARROWS' : defaults[era.toLowerCase()]));
        sceneCrate(c.x ?? -560, c.y ?? 60, value, c);
      }
    };
  }
  lib.signboard = sceneSign;
  lib.crate = sceneCrate;
  lib.plaque = drawPlaque;
}

