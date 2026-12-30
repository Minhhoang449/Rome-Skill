// ===== 10_film.js — Original 55.4 s Ancient Egypt History Film (26 shots) =====
const CREW = [
  ['worker', 1], ['worker', 2], ['worker', 3], ['worker', 4], ['worker', 5], ['worker', 6]
].map(([r, s]) => egyptian(s * 11, r));
const OVERSEER = egyptian(91, 'overseer');
const WATERER = egyptian(77, 'water');
const BAKER = egyptian(83, 'baker');

mus(0, 3); mus(T(18), 2); mus(T(42), 3); mus(T(61), 2); mus(T(95), 4); mus(T(140), 5); mus(T(150), 3);

// 1 — TENSION FIRST FRAME: "Brace your heels and pull."
{ const a = 0;
  shot(a, { x: -160, y: -250, z: 1.65, to: { x: -140, y: -265, z: 1.88 } }, () => {
    gizaRamp({ tod: 'day', dof: 6 });
    limestoneSledge(340, 175, 1.05, false);
    // Taut pulling rope
    put(180, () => { line([[-420, -45], [220, 15]], 14, '#6e4e26'); line([[-420, -45], [220, 15]], 9, '#d4ad64'); });
    actor(CREW[0], -360, 165, { view: 0.7, expr: 'angry', armL: 'hold', armR: 'hold', headTilt: -0.1 });
    actor(HERO, -160, 175, { view: 0.75, expr: 'angry', armL: 'hold', armR: 'hold', headTilt: -0.12 });
  }, { tr: 'cut', punch: [[0.15, 0.12]], shake: [[0.15, 0.45, 9]] });
}

// 2 — GLOBE INTRO (mirrors Alix Rome sample): "Imagine you wake up in Ancient Egypt, 4,500 years ago."
{ const a = T(5);
  shot(a, null, () => {
    MAP.map({
      t0: a, style: 'globe',
      cam: [[a, { at: [-10, 24], zoom: 0.95 }], [T(10), { at: [31.1, 29.98], zoom: 2.15, dur: T(11) - a }]],
      cities: [{ at: 'Cairo', cap: 1, t0: T(10) }],
      highlight: [{ c: 'Egypt', t0: T(10), col: '#ffd23f', label: false }],
      title: { text: 'GIZA', sub: '2560 B.C.', t0: T(10) },
      traffic: { ships: 3, planes: 0, cars: 0, people: 0 }
    });
    presenter(a + 0.08, T(18), { side: 'L', expr: () => ex([[a, 'happy'], [T(10), 'wow']]), armR: [[a, 'down'], [T(7), 'point'], [T(13), 'show']] });
    reg('sparkle2', T(10) + 0.05, 0.35);
  }, { tr: 'cut' });
}

// 3 — DAWN WAKE-UP: "The sun has barely cleared the Nile,"
{ const a = T(18);
  shot(a, { x: -240, y: -320, z: 1.08, to: { x: -160, y: -300, z: 1.18 } }, () => {
    gizaVillage({ tod: 'dawn', dof: 2 });
    actor(HERO, -320, 165, { view: 0.35, expr: 'sleepy', yawn: a + 0.25, armL: [[a, 'down'], [a + 0.3, 'face']], armR: 'relax' });
  }, { tr: 'fade' });
}

// 4 — SENSORY DETAIL: "and the desert air smells like woodsmoke and baking bread."
{ const a = T(25);
  shot(a, (u, p) => ({ x: lerp(-780, -340, smooth(p)), y: -300, z: 1.25 }), () => {
    gizaVillage({ tod: 'dawn', dof: 3 });
    actor(BAKER, -860, 150, { view: 0.5, expr: 'happy', armR: 'show' });
    actor(HERO, -440, 165, { view: -0.45, expr: ex([[a, 'neutral'], [T(31), 'wow']]), armR: 'think' });
  }, { tr: 'cut' });
}

// 5 — EXPECTATION: "You expect iron chains"
{ const a = T(35);
  shot(a, fr('medium', -120, 165), () => {
    gizaVillage({ tod: 'dawn', dof: 7 });
    actor(HERO, -120, 165, { view: 0.3, expr: 'nervous', armL: 'cross', armR: 'cross' });
  }, { tr: 'cut' });
}

// 6 — EXPECTATION PART 2: "and shouting overseers."
{ const a = T(39);
  shot(a, fr('close', 220, 160), () => {
    gizaVillage({ tod: 'dawn', dof: 8 });
    actor(OVERSEER, 220, 160, { view: -0.45, expr: 'angry', armR: 'point', headTilt: -0.06 });
  }, { tr: 'whip', punch: [[T(40), 0.08]] });
}

// 7 — MYTH BUSTED WIDE: "Instead, twenty thousand workers"
{ const a = T(42);
  shot(a, (u, p) => ({ x: lerp(-460, 260, smooth(p)), y: -340, z: 1.02 }), () => {
    gizaVillage({ tod: 'morning', dof: 1.5 });
    CREW.forEach((sp, i) => actor(sp, -560 + i * 215, 130 + (i % 2) * 26, {
      view: i % 2 ? 0.5 : -0.4, s: 0.96, expr: ['happy', 'grin', 'laugh', 'happy', 'joy', 'grin'][i],
      armL: i % 2 ? 'relax' : 'hip', armR: i === 2 ? 'show' : 'relax'
    }));
    actor(HERO, -180, 175, { view: 0.3, expr: 'wow' });
  }, { tr: 'leak' });
}

// 8 — TRACKING WALK: "are filing out of mudbrick dorms,"
{ const a = T(47);
  shot(a, (u, p) => ({ x: lerp(-420, -60, smooth(p)), y: -270, z: 1.35 }), () => {
    gizaVillage({ tod: 'morning', dof: 4 });
    const w1 = walkTo(HERO, -540, -140, a, { speed: 190, endView: 0.5 });
    const w2 = walkTo(CREW[0], -300, 110, a, { speed: 195, endView: 0.5 });
    actor(CREW[0], w2.x, 145, { walk: w2.walk, view: w2.view, expr: 'happy' });
    actor(HERO, w1.x, 175, { walk: w1.walk, view: w1.view, expr: 'wow' });
  }, { tr: 'cut' });
}

// 9 — BREAKFAST DETAIL: "laughing over bowls of porridge"
{ const a = T(52);
  shot(a, { x: 180, y: -260, z: 1.55, to: { x: 195, y: -270, z: 1.72 } }, () => {
    gizaVillage({ tod: 'morning', dof: 6 });
    actor(CREW[1], 70, 165, { view: 0.55, expr: 'laugh', armR: 'show' });
    actor(CREW[2], 310, 165, { view: -0.55, expr: 'joy', armL: 'clap', armR: 'clap' });
  }, { tr: 'cut' });
}

// 10 — BARLEY BEER: "and thick barley beer."
{ const a = T(57);
  shot(a, fr('medium', -80, 165), () => {
    gizaVillage({ tod: 'morning', dof: 8 });
    clayJar(90, 170, 1.05, '#c47448');
    actor(CREW[3], 150, 165, { view: -0.5, expr: 'grin', armL: 'cheer' });
    actor(HERO, -160, 175, { view: 0.45, expr: 'happy', armR: 'point' });
  }, { tr: 'cut', punch: [[T(59), 0.06]] });
}

// 11 — STORY QUESTION PART 1 (0:21): "Wait. If nobody is holding a whip,"
{ const a = T(61);
  shot(a, fr('close', -120, 170), () => {
    gizaVillage({ tod: 'morning', dof: 9 });
    actor(HERO, -120, 170, { view: 0.35, expr: ex([[a, 'suspicious'], [T(65), 'skeptical']]), armR: 'think', headTilt: -0.07 });
  }, { tr: 'cut', punch: [[T(61), 0.09]] });
}

// 12 — WHIP TO GIZA RAMP: "why are all these people dragging"
{ const a = T(68);
  shot(a, (u, p) => ({ x: lerp(-520, 220, smooth(p)), y: -320, z: 1.05 }), () => {
    gizaRamp({ tod: 'day', dof: 2 });
    limestoneSledge(480, 175, 1.0, false);
    put(180, () => { line([[-620, -42], [350, 22]], 14, '#6e4e26'); line([[-620, -42], [350, 22]], 9, '#d4ad64'); });
    CREW.slice(0, 4).forEach((sp, i) => actor(sp, -560 + i * 210, 155 + (i % 2) * 16, { view: 0.75, expr: 'angry', armL: 'hold', armR: 'hold' }));
  }, { tr: 'whip' });
}

// 13 — MASSIVE BLOCK: "two-ton limestone blocks"
{ const a = T(74);
  shot(a, { x: 440, y: -120, z: 1.48, to: { x: 460, y: -135, z: 1.78 } }, () => {
    gizaRamp({ tod: 'day', dof: 5 });
    limestoneSledge(460, 175, 1.15, false);
    actor(CREW[4], 120, 170, { view: 0.7, expr: 'angry', armR: 'hold' });
  }, { tr: 'cut' });
}

// 14 — RISING PYRAMID REVEAL: "toward a giant rising pyramid?"
{ const a = T(78);
  shot(a, { x: 260, y: -420, z: 0.85, to: { x: 320, y: -620, z: 0.76 } }, () => {
    gizaRamp({ tod: 'day', dof: 1 });
    limestoneSledge(-180, 180, 0.9, false);
    actor(HERO, -520, 175, { view: 0.6, expr: 'wow', armR: 'point' });
    actor(CREW[0], -360, 170, { view: 0.6, expr: 'happy' });
  }, { tr: 'cut' });
}

// 15 — STORY QUESTION PART 2 (0:27): "And how on earth are they moving them"
{ const a = T(82);
  shot(a, fr('medium', -180, 170), () => {
    gizaRamp({ tod: 'day', dof: 8 });
    actor(HERO, -180, 170, { view: 0.3, expr: 'skeptical', armR: 'think', headTilt: 0.08 });
  }, { tr: 'cut' });
}

// 16 — RACK FOCUS ON SLEDGE RUNNER: "across soft sand without wheels?"
{ const a = T(90);
  shot(a, { x: 260, y: 20, z: 1.75, to: { x: 320, y: -10, z: 1.92 } }, () => {
    gizaRamp({ tod: 'day', dof: 3 + 6 * smooth(clamp((U - a) / 1.4)) });
    limestoneSledge(320, 180, 1.15, false);
    actor(CREW[1], -40, 175, { view: 0.75, expr: 'tired' });
  }, { tr: 'cut' });
}

// 17 — TRACKING ALONG RAMP: "Follow your crew down to the Giza ramp,"
{ const a = T(95);
  shot(a, (u, p) => ({ x: lerp(-520, -40, smooth(p)), y: -270, z: 1.25 }), () => {
    gizaRamp({ tod: 'day', dof: 3 });
    const w = walkTo(HERO, -640, -100, a, { speed: 240, endView: 0.7 });
    actor(HERO, w.x, 175, { walk: w.walk, view: w.view, expr: 'happy' });
    actor(CREW[2], 120, 160, { view: 0.6, expr: 'happy', armR: 'point' });
    limestoneSledge(560, 175, 1.0, false);
  }, { tr: 'push' });
}

// 18 — REVEAL REACTION: "and you see the trick."
{ const a = T(103);
  shot(a, fr('close', -60, 170), () => {
    gizaRamp({ tod: 'day', dof: 9 });
    actor(HERO, -60, 170, { view: 0.55, expr: 'wow', armR: 'point' });
  }, { tr: 'cut', punch: [[T(106), 0.08]] });
}

// 19 — RACK FOCUS TO WATER POURER: "Ahead of your wooden sledge,"
{ const a = T(108);
  shot(a, { x: 240, y: -220, z: 1.35, to: { x: 420, y: -230, z: 1.52 } }, () => {
    gizaRamp({ tod: 'day', dof: 8 - 5 * smooth(clamp((U - a) / 1.2)) });
    limestoneSledge(-10, 180, 1.05, false);
    actor(WATERER, 500, 170, { view: -0.5, expr: 'happy', armL: 'hold', armR: 'hold' });
  }, { tr: 'cut' });
}

// 20 — TILTING CLAY JAR: "one worker tilts a clay jar"
{ const a = T(113);
  shot(a, fr('medium', 420, 170), () => {
    gizaRamp({ tod: 'day', dof: 7 });
    actor(WATERER, 420, 170, { view: -0.45, expr: 'happy', armL: 'show', armR: 'hold' });
    // Tilted clay jar in his hands
    put(185, () => {
      g.save(); g.translate(335, -35); g.rotate(-0.75);
      ell(0, 0, 28, 42, '#c47448'); rr(-15, -48, 30, 16, 4, '#a85a34');
      g.restore();
    });
  }, { tr: 'cut' });
}

// 21 — WATER POURING ON SAND: "and pours water onto the dry sand."
{ const a = T(119);
  shot(a, { x: 300, y: 20, z: 1.85, to: { x: 280, y: 35, z: 2.1 } }, () => {
    gizaRamp({ tod: 'day', dof: 7 });
    limestoneSledge(-60, 185, 1.08, true);
    actor(WATERER, 450, 175, { view: -0.6, expr: 'happy', armL: 'show' });
    // Shimmering Nile water arc onto sand
    put(190, () => {
      g.save(); g.translate(362, -28); g.rotate(-0.85);
      ell(0, 0, 26, 38, '#c47448'); rr(-14, -44, 28, 15, 4, '#a85a34');
      g.restore();
      curve([332, -12], [292, 85], [272, 176], 15, '#59b5c4');
      curve([334, -10], [295, 85], [274, 176], 5, '#d4f5fa');
      ell(270, 182, 75 + (U - a) * 55, 16, rgba('#7a5b32', 0.65));
    });
  }, { tr: 'cut', punch: [[T(120), 0.08]] });
}

// 22 — WET SAND SMOOTH ROAD: "Instantly, the grains lock together like a smooth road,"
{ const a = T(126);
  shot(a, { x: 180, y: -120, z: 1.4, to: { x: 320, y: -140, z: 1.65 } }, () => {
    gizaRamp({ tod: 'day', dof: 5 });
    limestoneSledge(80, 180, 1.1, true);
    actor(WATERER, 520, 170, { view: -0.5, expr: 'grin', armR: 'show' });
    actor(HERO, -240, 175, { view: 0.7, expr: 'wow' });
  }, { tr: 'cut' });
}

// 23 — OVERSEER RHYTHM: "cutting the friction in half."
{ const a = T(135);
  shot(a, fr('medium', 120, 165), () => {
    gizaRamp({ tod: 'day', dof: 7 });
    actor(OVERSEER, 120, 165, { view: -0.35, expr: 'grin', armL: 'clap', armR: [[a, 'clap'], [a + 0.35, 'open'], [a + 0.7, 'clap']] });
  }, { tr: 'cut', punch: [[T(137), 0.07]] });
}

// 24 — TEAM HEAVES, STONE GLIDES: "Your team heaves in rhythm. The massive stone glides forward."
{ const a = T(140);
  shot(a, (u, p) => ({ x: lerp(-240, 260, smooth(p)), y: -290, z: 1.12 }), () => {
    const slide = smooth(clamp((U - a) / 3.2)) * 220;
    gizaRamp({ tod: 'day', dof: 2 });
    limestoneSledge(260 + slide, 180, 1.05, true);
    put(182, () => { line([[-610 + slide, -42], [170 + slide, 22]], 14, '#6e4e26'); line([[-610 + slide, -42], [170 + slide, 22]], 9, '#d4ad64'); });
    CREW.slice(0, 3).forEach((sp, i) => actor(sp, -560 + i * 190 + slide, 165, { view: 0.8, expr: 'happy', armL: 'hold', armR: 'hold' }));
    actor(HERO, -160 + slide, 175, { view: 0.8, expr: 'joy', armL: 'hold', armR: 'hold' });
  }, { tr: 'whip' });
}

// 25 — SUNSET PAYOFF: "Because these aren't slaves. They are Egypt's best-paid builders,"
{ const a = T(150);
  shot(a, { x: -160, y: -320, z: 1.05, to: { x: 40, y: -300, z: 1.24 } }, () => {
    gizaBakery({ tod: 'sunset', dof: 2.5 });
    actor(BAKER, -540, 155, { view: 0.5, expr: 'happy', armR: 'show' });
    actor(CREW[0], -280, 170, { view: 0.4, expr: 'joy', armL: 'cheer' });
    actor(CREW[1], 240, 170, { view: -0.4, expr: 'laugh', armR: 'cheer' });
    actor(HERO, -40, 175, { view: 0.2, expr: 'happy', armR: 'show' });
  }, { tr: 'leak' });
}

// 26 — ROASTING BEEF FINALE: "and tonight, the Pharaoh's kitchens are roasting beef for dinner."
{ const a = T(160);
  shot(a, { x: 0, y: -230, z: 1.38, to: { x: 0, y: -250, z: 1.65 } }, () => {
    gizaBakery({ tod: 'sunset', dof: 5.5 });
    actor(BAKER, -320, 165, { view: 0.5, expr: 'grin', armR: 'show' });
    actor(CREW[2], 320, 165, { view: -0.5, expr: 'joy', armL: 'cheer', armR: 'cheer' });
    actor(HERO, 0, 175, { view: 0.15, expr: 'joy', armL: [[a, 'relax'], [T(165), 'cheer']], armR: [[a, 'relax'], [T(165), 'cheer']] });
  }, { tr: 'cut', punch: [[T(166), 0.08]] });
}
