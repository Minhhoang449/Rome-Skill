// ===== 10_film.js — Original 55.4 s Ancient Egypt History Film (26 shots) =====
// Refactored to use the Rome-calibrated camera_presets.js module (zero story changes).
const CREW = [
  ['worker', 1], ['worker', 2], ['worker', 3], ['worker', 4], ['worker', 5], ['worker', 6]
].map(([r, s]) => egyptian(s * 11, r));
const OVERSEER = egyptian(91, 'overseer');
const WATERER = egyptian(77, 'water');
const BAKER = egyptian(83, 'baker');

mus(0, 3); mus(T(18), 2); mus(T(42), 3); mus(T(61), 2); mus(T(95), 4); mus(T(140), 5); mus(T(150), 3);

// 1 — TENSION FIRST FRAME: "Brace your heels and pull."
{ const a = 0;
  cshot(a, dollyPushBlurCrowd(-160, 175, { z0: 1.5, z1: 1.98, dof0: 4.5, dof1: 8.5, punchAt: 0.15, punchAmt: 0.11, shakeAt: 0.15, shakeDur: 0.45, shakeAmt: 9 }), ({ dof }) => {
    gizaRamp({ tod: 'day', dof });
    limestoneSledge(340, 175, 1.05, false);
    put(180, () => { line([[-420, -45], [220, 15]], 14, '#6e4e26'); line([[-420, -45], [220, 15]], 9, '#d4ad64'); });
    actor(CREW[0], -360, 165, { view: 0.7, expr: 'angry', armL: 'hold', armR: 'hold', headTilt: -0.1 + Math.sin(U * 5.2) * 0.03, bend: Math.max(0, Math.sin(U * 3.1)) * 0.05 });
    actor(HERO, -160, 175, { view: 0.75, expr: ex([[0, 'angry'], [1.1, 'determined']]), armL: 'hold', armR: 'hold', headTilt: -0.12 + Math.sin(U * 5.2 + 1) * 0.03, bend: Math.max(0, Math.sin(U * 3.1 + 0.4)) * 0.06 });
  });
}

// 2 — GLOBE INTRO: "Imagine you wake up in Ancient Egypt, 4,500 years ago."
{ const a = T(5);
  cshot(a, globeZoomIn(), () => {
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
  });
}

// 3 — DAWN WAKE-UP: "The sun has barely cleared the Nile,"
{ const a = T(18);
  cshot(a, establishingCrane(-280, 165, { z0: 0.88, z1: 1.08, dx: 95, dof: 1.5, tr: 'fade' }), ({ dof }) => {
    gizaVillage({ tod: 'dawn', dof });
    actor(HERO, -320, 165, { view: 0.35, expr: 'sleepy', yawn: a + 0.25, armL: [[a, 'down'], [a + 0.3, 'face']], armR: 'relax' });
  });
}

// 4 — SENSORY DETAIL: "and the desert air smells like woodsmoke and baking bread."
{ const a = T(25);
  cshot(a, parallaxTrack(-790, -340, 165, { z: 1.24, dof: 2.5 }), ({ dof }) => {
    gizaVillage({ tod: 'dawn', dof });
    actor(BAKER, -860, 150, { view: 0.5, expr: 'happy', armR: 'show' });
    actor(HERO, -440, 165, { view: -0.45, expr: ex([[a, 'neutral'], [T(31), 'wow']]), armR: 'think' });
  });
}

// 5 — EXPECTATION: "You expect iron chains"
{ const a = T(35);
  cshot(a, reactionPunch(-120, 165, { z0: 1.82, z1: 2.08, punchAt: T(36), punchAmt: 0.07 }), ({ dof }) => {
    gizaVillage({ tod: 'dawn', dof });
    actor(HERO, -120, 165, { view: 0.3, expr: 'nervous', armL: 'cross', armR: 'cross' });
  });
}

// 6 — EXPECTATION PART 2: "and shouting overseers."
{ const a = T(39);
  cshot(a, punchInCloseup(220, 160, { tr: 'whip', punchAt: T(40), punchAmt: 0.09 }), ({ dof }) => {
    gizaVillage({ tod: 'dawn', dof });
    actor(OVERSEER, 220, 160, { view: -0.45, expr: 'angry', armR: 'point', headTilt: -0.06 });
  });
}

// 7 — MYTH BUSTED WIDE: "Instead, twenty thousand workers"
{ const a = T(42);
  cshot(a, parallaxTrack(-460, 260, 165, { z: 1.04, dof: 1.5, tr: 'leak' }), ({ dof }) => {
    gizaVillage({ tod: 'morning', dof });
    CREW.forEach((sp, i) => actor(sp, -560 + i * 215, 130 + (i % 2) * 26, {
      view: i % 2 ? 0.5 : -0.4, s: 0.96, expr: ['happy', 'grin', 'laugh', 'happy', 'joy', 'grin'][i],
      armL: i % 2 ? 'relax' : 'hip', armR: i === 2 ? 'show' : 'relax'
    }));
    actor(HERO, -180, 175, { view: 0.3, expr: 'wow' });
  });
}

// 8 — TRACKING WALK: "are filing out of mudbrick dorms,"
{ const a = T(47);
  cshot(a, dollyPushBlurCrowd(-260, 175, { z0: 1.15, z1: 1.52, dx: 160, dof0: 2.5, dof1: 6.0 }), ({ dof }) => {
    gizaVillage({ tod: 'morning', dof });
    const w1 = walkTo(HERO, -540, -140, a, { speed: 190, endView: 0.5 });
    const w2 = walkTo(CREW[0], -300, 110, a, { speed: 195, endView: 0.5 });
    actor(CREW[0], w2.x, 145, { walk: w2.walk, view: w2.view, expr: 'happy' });
    actor(HERO, w1.x, 175, { walk: w1.walk, view: w1.view, expr: 'wow' });
  });
}

// 9 — BREAKFAST DETAIL: "laughing over bowls of porridge"
{ const a = T(52);
  cshot(a, rackFocus(180, 165, { dir: 'in', z0: 1.38, z1: 1.66, dx: 25 }), ({ dof }) => {
    gizaVillage({ tod: 'morning', dof });
    actor(CREW[1], 70, 165, { view: 0.55, expr: 'laugh', armR: 'show' });
    actor(CREW[2], 310, 165, { view: -0.55, expr: 'joy', armL: 'clap', armR: 'clap' });
  });
}

// 10 — BARLEY BEER: "and thick barley beer."
{ const a = T(57);
  cshot(a, reactionPunch(-30, 170, { z0: 1.62, z1: 1.9, punchAt: T(59), punchAmt: 0.07 }), ({ dof }) => {
    gizaVillage({ tod: 'morning', dof });
    clayJar(90, 170, 1.05, '#c47448');
    actor(CREW[3], 150, 165, { view: -0.5, expr: 'grin', armL: 'cheer' });
    actor(HERO, -160, 175, { view: 0.45, expr: 'happy', armR: 'point' });
  });
}

// 11 — STORY QUESTION PART 1 (0:21): "Wait. If nobody is holding a whip,"
{ const a = T(61);
  cshot(a, punchInCloseup(-120, 170, { tr: 'cut', punchAt: T(61), punchAmt: 0.1 }), ({ dof }) => {
    gizaVillage({ tod: 'morning', dof });
    actor(HERO, -120, 170, { view: 0.35, expr: ex([[a, 'suspicious'], [T(65), 'skeptical']]), armR: 'think', headTilt: -0.07 });
  });
}

// 12 — WHIP TO GIZA RAMP: "why are all these people dragging"
{ const a = T(68);
  cshot(a, whipArrive(-140, 170, { span: 680, z: 1.05, dof: 2.0 }), ({ dof }) => {
    gizaRamp({ tod: 'day', dof });
    limestoneSledge(480, 175, 1.0, false);
    put(180, () => { line([[-620, -42], [350, 22]], 14, '#6e4e26'); line([[-620, -42], [350, 22]], 9, '#d4ad64'); });
    CREW.slice(0, 4).forEach((sp, i) => actor(sp, -560 + i * 210, 155 + (i % 2) * 16, { view: 0.75, expr: 'angry', armL: 'hold', armR: 'hold' }));
  });
}

// 13 — MASSIVE BLOCK: "two-ton limestone blocks"
{ const a = T(74);
  cshot(a, dollyPushBlurCrowd(380, 175, { z0: 1.25, z1: 1.72, dx: 40, dof0: 3.0, dof1: 7.5 }), ({ dof }) => {
    gizaRamp({ tod: 'day', dof });
    limestoneSledge(460, 175, 1.15, false);
    actor(CREW[4], 120, 170, { view: 0.7, expr: 'angry', armR: 'hold' });
  });
}

// 14 — RISING PYRAMID REVEAL: "toward a giant rising pyramid?"
{ const a = T(78);
  cshot(a, establishingCrane(220, 175, { z0: 0.88, z1: 0.76, y0: -410, y1: -590, dx: 90, dof: 1.0, tr: 'cut' }), ({ dof }) => {
    gizaRamp({ tod: 'day', dof });
    limestoneSledge(-180, 180, 0.9, false);
    actor(HERO, -520, 175, { view: 0.6, expr: 'wow', armR: 'point' });
    actor(CREW[0], -360, 170, { view: 0.6, expr: 'happy' });
  });
}

// 15 — STORY QUESTION PART 2 (0:27): "And how on earth are they moving them"
{ const a = T(82);
  cshot(a, reactionPunch(-180, 170, { z0: 1.85, z1: 2.15, punchAt: T(85), punchAmt: 0.08 }), ({ dof }) => {
    gizaRamp({ tod: 'day', dof });
    actor(HERO, -180, 170, { view: 0.3, expr: 'skeptical', armR: 'think', headTilt: 0.08 });
  });
}

// 16 — RACK FOCUS ON SLEDGE RUNNER: "across soft sand without wheels?"
{ const a = T(90);
  cshot(a, rackFocus(240, 180, { dir: 'in', z0: 1.32, z1: 1.62, dx: 60 }), ({ dof }) => {
    gizaRamp({ tod: 'day', dof });
    limestoneSledge(320, 180, 1.15, false);
    actor(CREW[1], -40, 175, { view: 0.75, expr: 'tired' });
  });
}

// 17 — TRACKING ALONG RAMP: "Follow your crew down to the Giza ramp,"
{ const a = T(95);
  cshot(a, parallaxTrack(-520, -40, 175, { z: 1.24, dof: 2.5, tr: 'push' }), ({ dof }) => {
    gizaRamp({ tod: 'day', dof });
    const w = walkTo(HERO, -640, -100, a, { speed: 240, endView: 0.7 });
    actor(HERO, w.x, 175, { walk: w.walk, view: w.view, expr: 'happy' });
    actor(CREW[2], 120, 160, { view: 0.6, expr: 'happy', armR: 'point' });
    limestoneSledge(560, 175, 1.0, false);
  });
}

// 18 — REVEAL REACTION: "and you see the trick."
{ const a = T(103);
  cshot(a, punchInCloseup(-60, 170, { tr: 'cut', punchAt: T(106), punchAmt: 0.09 }), ({ dof }) => {
    gizaRamp({ tod: 'day', dof });
    actor(HERO, -60, 170, { view: 0.55, expr: 'wow', armR: 'point' });
  });
}

// 19 — RACK FOCUS TO WATER POURER: "Ahead of your wooden sledge,"
{ const a = T(108);
  cshot(a, rackFocus(260, 175, { dir: 'out', z0: 1.28, z1: 1.5, dx: 150 }), ({ dof }) => {
    gizaRamp({ tod: 'day', dof });
    limestoneSledge(-10, 180, 1.05, false);
    actor(WATERER, 500, 170, { view: -0.5, expr: 'happy', armL: 'hold', armR: 'hold' });
  });
}

// 20 — TILTING CLAY JAR: "one worker tilts a clay jar"
{ const a = T(113);
  cshot(a, reactionPunch(400, 170, { z0: 1.75, z1: 2.02, punchAt: T(116), punchAmt: 0.07 }), ({ dof }) => {
    gizaRamp({ tod: 'day', dof });
    actor(WATERER, 420, 170, { view: -0.45, expr: 'happy', armL: 'show', armR: 'hold' });
    put(185, () => {
      g.save(); g.translate(335, -35); g.rotate(-0.75);
      ell(0, 0, 28, 42, '#c47448'); rr(-15, -48, 30, 16, 4, '#a85a34');
      g.restore();
    });
  });
}

// 21 — WATER POURING ON SAND (head-safe framing!): "and pours water onto the dry sand."
{ const a = T(119);
  cshot(a, dollyPushBlurCrowd(320, 175, { z0: 1.22, z1: 1.55, dx: -30, y0: -130, y1: -150, dof0: 4.0, dof1: 8.0, punchAt: T(120), punchAmt: 0.08 }), ({ dof }) => {
    gizaRamp({ tod: 'day', dof });
    limestoneSledge(-60, 185, 1.08, true);
    actor(WATERER, 450, 175, { view: -0.6, expr: ex([[a, 'happy'], [a + 1.3, 'grin']]), armL: 'show', armR: [[a, 'relax'], [a + 0.5, 'hold'], [a + 1.6, 'hold']], headTilt: 0.04 + Math.sin((U - a) * 2.2) * 0.04, bend: 0.06 + Math.sin((U - a) * 1.8) * 0.03 });
    put(190, () => {
      g.save(); g.translate(362, -28); g.rotate(-0.85);
      ell(0, 0, 26, 38, '#c47448'); rr(-14, -44, 28, 15, 4, '#a85a34');
      g.restore();
      curve([332, -12], [292, 85], [272, 176], 15, '#59b5c4');
      curve([334, -10], [295, 85], [274, 176], 5, '#d4f5fa');
      ell(270, 182, 75 + (U - a) * 55, 16, rgba('#7a5b32', 0.65));
    });
  });
}

// 22 — WET SAND SMOOTH ROAD: "Instantly, the grains lock together like a smooth road,"
{ const a = T(126);
  cshot(a, parallaxTrack(60, 320, 180, { z: 1.28, dof: 3.0 }), ({ dof }) => {
    gizaRamp({ tod: 'day', dof });
    limestoneSledge(160, 180, 1.1, true);
    actor(WATERER, 500, 175, { view: -0.5, expr: 'grin', armR: 'show', headTilt: Math.sin((U - a) * 1.6) * 0.035 });
    actor(HERO, -240, 175, { view: 0.6, expr: ex([[a, 'wow'], [a + 1.6, 'happy']]), armR: [[a, 'relax'], [a + 0.6, 'point'], [a + 2.3, 'open']], headTilt: -0.03 + Math.sin((U - a) * 1.4) * 0.03 });
  });
}

// 23 — HALF THE FRICTION: "cutting the friction in half."
{ const a = T(135);
  cshot(a, punchInCloseup(-140, 175, { tr: 'cut', punchAt: T(137), punchAmt: 0.08 }), ({ dof }) => {
    gizaRamp({ tod: 'day', dof });
    actor(HERO, -140, 175, { view: 0.5, expr: 'joy', armR: 'point' });
  });
}

// 24 — TEAM HEAVES, STONE GLIDES: "Your team heaves in rhythm. The massive stone glides forward."
{ const a = T(140);
  cshot(a, whipArrive(10, 175, { span: 520, z: 1.12, dof: 2.0 }), ({ dof }) => {
    const slide = smooth(clamp((U - a) / 3.2)) * 220;
    gizaRamp({ tod: 'day', dof });
    limestoneSledge(260 + slide, 180, 1.05, true);
    put(182, () => { line([[-610 + slide, -42], [170 + slide, 22]], 14, '#6e4e26'); line([[-610 + slide, -42], [170 + slide, 22]], 9, '#d4ad64'); });
    CREW.slice(0, 3).forEach((sp, i) => actor(sp, -560 + i * 190 + slide, 165, { view: 0.8, expr: 'happy', armL: 'hold', armR: 'hold' }));
    actor(HERO, -160 + slide, 175, { view: 0.8, expr: 'joy', armL: 'hold', armR: 'hold' });
  });
}

// 25 — SUNSET PAYOFF: "Because these aren't slaves. They are Egypt's best-paid builders,"
{ const a = T(150);
  cshot(a, establishingCrane(-110, 175, { z0: 1.02, z1: 1.24, y0: -340, y1: -300, dx: 120, dof: 2.0, tr: 'leak' }), ({ dof }) => {
    gizaBakery({ tod: 'sunset', dof });
    actor(BAKER, -540, 155, { view: 0.5, expr: 'happy', armR: 'show', headTilt: Math.sin((U - a) * 1.5) * 0.03 });
    actor(CREW[0], -280, 170, { view: 0.4, expr: 'joy', armL: [[a, 'relax'], [a + 0.5, 'cheer'], [a + 1.3, 'relax'], [a + 2.0, 'cheer']] });
    actor(CREW[1], 240, 170, { view: -0.4, expr: 'laugh', armR: [[a, 'cheer'], [a + 0.9, 'relax'], [a + 1.6, 'cheer'], [a + 2.5, 'relax']] });
    actor(HERO, -40, 175, { view: 0.2, expr: ex([[a, 'happy'], [a + 1.8, 'joy']]), armR: [[a, 'relax'], [a + 0.8, 'show'], [a + 2.4, 'cheer']], headTilt: Math.sin((U - a) * 1.7) * 0.03 });
  });
}

// 26 — ROASTING BEEF FINALE: "and tonight, the Pharaoh's kitchens are roasting beef for dinner."
{ const a = T(160);
  cshot(a, dollyPushBlurCrowd(0, 175, { z0: 1.32, z1: 1.78, dof0: 3.5, dof1: 7.5, punchAt: T(166), punchAmt: 0.08 }), ({ dof }) => {
    gizaBakery({ tod: 'sunset', dof });
    actor(BAKER, -320, 165, { view: 0.5, expr: 'grin', armR: 'show' });
    actor(CREW[2], 320, 165, { view: -0.5, expr: 'joy', armL: 'cheer', armR: 'cheer' });
    actor(HERO, 0, 175, { view: 0.15, expr: 'joy', armL: [[a, 'relax'], [T(165), 'cheer']], armR: [[a, 'relax'], [T(165), 'cheer']] });
  });
}
