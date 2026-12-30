// ===== 05_world.js — Original Ancient Egypt (Giza, 2560 B.C.) world & costumes =====
// Built fresh for this video on top of Alix's 2D stage/rig engine. Zero Rome reuse.

PROD.pack = 'history';
PROD.mood = 'history';
PROD.band = 'strings';
PROD.grade = 'golden';

// Dress HERO for Ancient Egypt (white linen tunic, gold-turquoise headband, sandals)
HERO = {
  ...heroIn({ top: { kind: 'tunic', col: '#efe7d2', belt: '#c99a3a' }, legs: { kind: 'bare', col: C.SKIN }, shoes: { kind: 'sandal', col: '#7a5230' } }),
  acc: ['headband'], band: '#2e8b8a'
};

// Custom Egyptian cast generator (roles: 'worker', 'overseer', 'water', 'baker')
function egyptian(seed, role = 'worker') {
  const b = extra(seed + 40);
  const r = rng(seed * 5.3 + 17);
  const linens = ['#f2ead8', '#e6dac0', '#d8c5a0', '#ede2c8', '#d4b88a'];
  const col = linens[Math.floor(r() * linens.length)];
  const top = role === 'overseer'
    ? { kind: 'toga', col: '#f7f1e2', col2: '#ffffff', stripe: '#2a8585', belt: '#d4a238' }
    : role === 'baker'
    ? { kind: 'apron', col: '#e8d8b8', inner: '#c9a678', belt: '#8a5a3a' }
    : role === 'water'
    ? { kind: 'tunic', col: '#d8e4df', belt: '#2a7a7a' }
    : { kind: 'tunic', col, belt: '#8a623a' };
  return {
    ...b,
    age: role === 'overseer' ? 'adult' : b.age === 'kid' ? 'adult' : b.age,
    hair: { ...b.hair, filter: 'brightness(0.42) saturate(0.35)' },
    top,
    legs: { kind: 'bare', col: C.SKIN },
    shoes: { kind: role === 'overseer' ? 'sandal' : 'bare', col: '#7a5230' },
    acc: role === 'overseer' ? ['headband'] : (r() < 0.45 ? ['headband'] : []),
    band: role === 'overseer' ? '#d4a238' : '#b88642'
  };
}

// Reusable Egyptian props (drawn via core.js primitives)
function palmTree(x, y, s = 1, lean = 1) {
  g.save(); g.translate(x, y); g.scale(s, s);
  curve([[0, 0], [lean * 45, -240], [lean * 90, -480]], [lean * 45, -240], [lean * 90, -480], 34, '#6e4e34');
  // Trunk rings
  for (let i = 1; i < 9; i++) {
    const t = i / 9, tx = lean * 90 * t * t, ty = -480 * t;
    line([[tx - 15, ty], [tx + 15, ty]], 4, '#4e3522');
  }
  const hx = lean * 90, hy = -480;
  const fronds = [-2.6, -2.0, -1.3, -0.5, 0.2, 0.9, 1.5];
  for (const a of fronds) {
    const ex = hx + Math.cos(a) * 190, ey = hy + Math.sin(a) * 115 + 55;
    curve([hx, hy], [(hx + ex) / 2, Math.min(hy, ey) - 45], [ex, ey], 22, '#4a7a42');
    curve([hx, hy], [(hx + ex) / 2, Math.min(hy, ey) - 48], [ex, ey], 8, '#6fa058');
  }
  g.restore();
}

function clayJar(x, y, s = 1, col = '#b86842') {
  put(y, () => {
    g.save(); g.translate(x, y); g.scale(s, s);
    cshadow(0, 0, 68, 0.26);
    ell(0, -52, 34, 48, col);
    ell(-10, -58, 10, 26, shade(col, 0.22));
    rr(-16, -112, 32, 22, 6, shade(col, -0.08));
    rr(-22, -118, 44, 10, 5, shade(col, 0.1));
    g.restore();
  });
}

function mudbrickHouse(x, w, h, col = '#d8b27c', doors = 2) {
  rr(x, -h, w, h, 8, col);
  rr(x, -h, w, 26, 4, shade(col, -0.14)); // roof parapet shadow
  rr(x - 10, -h - 14, w + 20, 18, 4, shade(col, 0.12)); // roof edge
  // Wood beam ends sticking out under roof
  for (let bx = x + 36; bx < x + w - 24; bx += 64) ell(bx, -h + 38, 10, 8, '#5e3f28');
  // Small high vents
  for (let vx = x + 70; vx < x + w - 60; vx += 140) rr(vx, -h + 85, 56, 42, 4, '#3a2b24');
  // Arched doorways
  for (let d = 0; d < doors; d++) {
    const dx = x + (w / (doors + 1)) * (d + 1);
    rr(dx - 52, -230, 104, 230, 10, '#362720');
    rr(dx - 60, -242, 120, 18, 4, '#6e4c32');
  }
}

function pyramidBackdrop(px, py, baseW, h, courses = 14) {
  // Stepped Great Pyramid under construction (flat unfinished top platform)
  const topW = baseW * 0.22;
  poly([[px - baseW / 2, py], [px - topW / 2, py - h], [px + topW / 2, py - h], [px + baseW / 2, py]], '#dfd0ad');
  // Shaded right face
  poly([[px + topW * 0.08, py - h], [px + topW / 2, py - h], [px + baseW / 2, py], [px + baseW * 0.12, py]], '#b89e74');
  // Horizontal limestone courses
  for (let i = 1; i < courses; i++) {
    const t = i / courses;
    const y = py - h * t;
    const hw = lerp(baseW / 2, topW / 2, t);
    line([[px - hw, y], [px + hw, y]], 3, rgba('#7a6444', 0.35));
  }
  // Construction ramp hugging left flank
  poly([[px - baseW * 0.65, py], [px - topW * 0.7, py - h * 0.72], [px - topW * 0.42, py - h * 0.72], [px - baseW * 0.45, py]], '#c7a46e');
}

function limestoneSledge(x, y, s = 1, wetSand = false) {
  put(y, () => {
    g.save(); g.translate(x, y); g.scale(s, s);
    cshadow(0, 8, 360, 0.32);
    // Wet sand dark ribbon under and ahead of runners
    if (wetSand) {
      ell(140, 16, 260, 26, rgba('#7a5b32', 0.62));
      ell(190, 14, 160, 14, rgba('#a8c4c2', 0.28));
    }
    // Wooden sledge runners (curved up in front)
    rr(-190, -14, 370, 22, 6, '#7a5230');
    curve([170, -4], [218, -8], [234, -46], 18, '#6e4626');
    rr(-150, -28, 300, 18, 4, '#8f633c');
    // Massive 2.5-ton pale limestone block
    rr(-155, -245, 310, 218, 8, '#ebe0c5');
    rr(75, -245, 80, 218, 6, '#cfc09e'); // shaded side
    // Subtle chiselled stone texture lines
    line([[-135, -180], [45, -180]], 3, rgba('#8a7652', 0.35));
    line([[-110, -105], [60, -105]], 3, rgba('#8a7652', 0.3));
    // Thick papyrus ropes lashed around block
    line([[-160, -135], [160, -135]], 12, '#b89456');
    line([[-160, -75], [160, -75]], 12, '#b89456');
    g.restore();
  });
}

function breadOven(x, y, s = 1, lit = true) {
  put(y, () => {
    g.save(); g.translate(x, y); g.scale(s, s);
    cshadow(0, 6, 170, 0.3);
    // Domed clay oven
    blob([[-85, 0], [-82, -130], [-42, -190], [0, -205], [42, -190], [82, -130], [85, 0]], '#b8764a');
    ell(0, -45, 42, 46, '#2a1610');
    if (lit) {
      ell(0, -34, 32, 24, '#ff7e24');
      ell(0, -30, 18, 12, '#ffe88a');
    }
    // Smoke puffs rising
    for (let k = 0; k < 3; k++) {
      const sy = -225 - ((U * 45 + k * 45) % 130);
      ell(Math.sin(U * 2 + k) * 18, sy, 26 + k * 6, 16, rgba('#ded6c8', 0.28));
    }
    g.restore();
  });
  if (lit) glowL(() => glow(x, y - 40 * s, 260 * s, '#ff9c3b', 0.45));
}

// ===== 4 CUSTOM ANCIENT EGYPT SETS =====

function egyptSky(tod) {
  const pal = {
    dawn:   ['#263459', '#e8a27a', '#ffbe82'],
    morning:['#4d88bd', '#e8d4a8', '#fff0c2'],
    day:    ['#2b6cb0', '#d6d4be', '#fff4cc'],
    sunset: ['#2c254a', '#d96f48', '#ffad5c']
  }[tod] || ['#2b6cb0', '#d6d4be', '#fff4cc'];
  back(() => {
    P.rr(-4000, -2600, 8000, 2700, 0);
    vgrad(-2600, 0, pal[0], pal[1]);
    const sx = tod === 'dawn' ? 1100 : tod === 'sunset' ? -1100 : -750;
    const sy = tod === 'day' ? -1550 : -480;
    ell(sx, sy, 125, 125, pal[2]);
    glow(sx, sy, 760, pal[2], 0.48);
  }, { par: 0.2 });
}

// SET 1: Giza Workers' Village (Heit el-Ghurab)
function gizaVillage(o = {}) {
  const tod = o.tod || 'dawn';
  ST.tint = tod === 'dawn' ? '#c8a8c4' : tod === 'sunset' ? '#d98f6a' : null;
  dof(o.dof || 0);
  egyptSky(tod);
  // Far desert dunes + distant Great Pyramid silhouette
  back(() => {
    blob([[-3800, 0], [-2500, -240], [-1200, -140], [300, -260], [2200, -150], [3800, -210], [3800, 0]], '#c9a674');
    pyramidBackdrop(1250, -35, 1300, 820, 12);
    palmTree(-1450, -10, 1.0, 1);
    palmTree(520, -10, 0.85, -1);
  }, { par: 0.45 });
  // Midground mudbrick dormitories
  back(() => {
    mudbrickHouse(-2100, 680, 560, '#d8b47e', 2);
    mudbrickHouse(-1340, 740, 640, '#cfa56e', 2);
    mudbrickHouse(-520, 660, 540, '#dfb984', 2);
    mudbrickHouse(240, 720, 600, '#cfa46d', 2);
    mudbrickHouse(1060, 680, 520, '#d8b27c', 2);
  }, { par: 0.88 });
  // Packed desert courtyard floor
  back(() => {
    P.rr(-4000, -10, 8000, 1300, 0);
    vgrad(-10, 900, '#d8ba88', '#b5905c');
  }, { par: 1.0 });
  clayJar(-680, 55, 1.0);
  clayJar(-610, 72, 0.82, '#c87c4e');
  breadOven(-1050, 70, 0.95, true);
  if (o.fg !== false) front(() => { ell(-1280, 320, 260, 180, '#4a6b3a'); }, { par: 1.25, blur: 12 });
  if (tod !== 'dawn') rays(-1000, -1500, 0.52, 5, 2200, '#fff2c4', 0.14, U);
  if (o.signs !== false && o.sign !== false) S.sceneSign(500, 60, typeof o.sign === 'string' ? o.sign : (o.sign?.text ?? o.text ?? o.label ?? 'VILLAGE OVENS'), { style: 'stone', w: 480, h: 120, height: 400, ...(typeof o.sign === 'object' ? o.sign : {}) });
}

// SET 2: Giza Pyramid Ramp & Quarry
function gizaRamp(o = {}) {
  const tod = o.tod || 'day';
  ST.tint = tod === 'sunset' ? '#d98f6a' : null;
  dof(o.dof || 0);
  egyptSky(tod);
  // Colossal rising Great Pyramid right behind the ramp
  back(() => {
    blob([[-3800, 0], [-2000, -280], [0, -180], [2200, -290], [3800, -160], [3800, 0]], '#cfa870');
    pyramidBackdrop(450, 0, 2500, 1520, 18);
    // Secondary smaller pyramid far left
    pyramidBackdrop(-1650, -20, 950, 560, 10);
  }, { par: 0.42 });
  // Limestone quarry blocks & wooden scaffolding along ramp edge
  back(() => {
    for (let i = 0; i < 6; i++) {
      const bx = -1900 + i * 680;
      rr(bx, -165, 260, 170, 6, '#e5d6b5');
      rr(bx + 190, -165, 70, 170, 4, '#c7b58e');
    }
    // Wooden surveyor posts & banners
    for (const px of [-1100, 120, 1250]) {
      rr(px, -420, 18, 420, 3, '#6e4a2c');
      poly([[px + 18, -405], [px + 150, -375], [px + 18, -335]], '#b84232');
    }
  }, { par: 0.85 });
  // Wide sandy ramp surface
  back(() => {
    P.rr(-4000, -10, 8000, 1300, 0);
    vgrad(-10, 900, '#e3c48e', '#c29a60');
    // Subtle wooden tie-beams embedded in ramp
    for (let x = -2200; x <= 2200; x += 260) {
      line([[x, 60], [x - 90, 290]], 10, rgba('#8a623c', 0.25));
    }
  }, { par: 1.0 });
  if (o.fg !== false) front(() => { rr(1150, 180, 220, 280, 12, '#7a5230'); }, { par: 1.3, blur: 14 });
  rays(-900, -1600, 0.48, 5, 2400, '#fff3c8', o.rays ?? 0.17, U);
  if (o.signs !== false && o.sign !== false) S.sceneSign(500, 60, typeof o.sign === 'string' ? o.sign : (o.sign?.text ?? o.text ?? o.label ?? 'ROYAL QUARRY'), { style: 'stone', w: 480, h: 120, height: 400, ...(typeof o.sign === 'object' ? o.sign : {}) });
}

// SET 3: Workers' Bakery & Beer Hall (Sunset Feast)
function gizaBakery(o = {}) {
  const tod = o.tod || 'sunset';
  ST.tint = '#d98f6a';
  dof(o.dof || 0);
  egyptSky(tod);
  back(() => {
    pyramidBackdrop(980, -25, 1350, 840, 12);
    palmTree(-1300, -10, 1.05, 1);
    palmTree(1520, -10, 0.95, -1);
  }, { par: 0.45 });
  back(() => {
    mudbrickHouse(-1900, 880, 620, '#d2a26c', 3);
    mudbrickHouse(-860, 960, 680, '#c89660', 3);
    mudbrickHouse(240, 880, 600, '#d2a26c', 2);
    // Diegetic wooden plank above kitchen arch (no floating HUD)
    rr(-560, -560, 360, 74, 8, '#6e4a2c');
    if (o.signs !== false && o.sign !== false) S.drawPlaque(-380, -522, typeof o.sign === 'string' ? o.sign : (o.sign?.text ?? o.text ?? o.label ?? 'ROYAL BAKERY'), { w: 400, h: 100, size: 68, style: 'stone' });
  }, { par: 0.88 });
  back(() => {
    P.rr(-4000, -10, 8000, 1300, 0);
    vgrad(-10, 900, '#cfa674', '#9e754a');
  }, { par: 1.0 });
  breadOven(-760, 65, 1.1, true);
  breadOven(420, 65, 1.05, true);
  // Long wooden feast table with roasted beef platter & beer jars
  put(110, () => {
    rr(-280, -105, 560, 26, 6, '#7a5230');
    rr(-250, -79, 28, 86, 4, '#5e3c20');
    rr(222, -79, 28, 86, 4, '#5e3c20');
    // Roasted beef platter + bread loaves
    ell(0, -112, 95, 22, '#c9b898');
    ell(0, -126, 68, 28, '#8a3e24');
    ell(-16, -134, 24, 10, '#b86238');
    ell(-155, -118, 38, 18, '#d99e4c');
    ell(155, -118, 38, 18, '#d99e4c');
  });
  clayJar(-360, 125, 0.9, '#b86842');
  clayJar(355, 125, 0.95, '#c47448');
  if (o.fg !== false) front(() => { ell(-1220, 310, 240, 170, '#5a3a22'); }, { par: 1.28, blur: 13 });
}
