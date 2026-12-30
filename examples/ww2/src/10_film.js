// ===== 10_film.js — Original 60.7 s WW2 D-Day Morning Film (27 shots) =====
// Built exclusively with camera_presets.js (cshot + named Rome-calibrated presets) and WW2 library.
mus(0, 3); mus(T(12), 2); mus(T(27), 2); mus(T(50), 3); mus(T(69), 2); mus(T(113), 4); mus(T(137), 3); mus(T(160), 2); mus(T(173), 3);

// 1 — TENSION FIRST FRAME (0:00): "Grip the cold steel rail as the boat pitches through dark surf."
{ const a = 0;
  cshot(a, dollyPushBlurCrowd(-320, 175, { z0: 1.48, z1: 1.98, dof0: 3.5, dof1: 8.0, punchAt: 0.25, punchAmt: 0.1, shakeAt: 0.25, shakeDur: 0.45, shakeAmt: 8 }), ({ dof }) => {
    WW2.beachLanding({ tod: 'dawn', dof, craftX: -430, rampOpen: false });
    actor(SQUAD[0], -510, 165, { view: 0.7, expr: 'nervous', armL: 'hold', armR: 'hold' });
    actor(HERO, -320, 175, { view: 0.75, expr: 'determined', armL: 'hold', armR: 'hold', headTilt: -0.06 });
  });
}

// 2 — GLOBE INTRO (0:03): "Imagine you wake up as an ordinary soldier on D-Day morning, June sixth, nineteen forty-four."
{ const a = T(12);
  cshot(a, globeZoomIn(), () => {
    MAP.map({
      t0: a, style: 'globe',
      cam: [[a, { at: [-20, 38], zoom: 0.98 }], [T(21), { at: [-0.8, 49.35], zoom: 2.25, dur: T(22) - a }]],
      cities: [{ at: 'Paris', cap: 1, t0: T(21) }],
      highlight: [{ c: 'France', t0: T(21), col: '#ffd23f', label: false }],
      title: { text: 'NORMANDY', sub: 'JUNE 6, 1944', t0: T(21) },
      traffic: { ships: 5, planes: 0, cars: 0, people: 0 }
    });
    presenter(a + 0.08, T(27), { side: 'L', expr: () => ex([[a, 'neutral'], [T(21), 'wow']]), armR: [[a, 'down'], [T(18), 'point'], [T(24), 'show']] });
    reg('sparkle2', T(21) + 0.05, 0.35);
  });
}

// 3 — CAMP ESTABLISH (0:08.5): "Hours ago, you were shivering inside a canvas camp tent in southern England,"
{ const a = T(27);
  cshot(a, establishingCrane(-120, 170, { z0: 0.84, z1: 1.04, dx: 110, dof: 1.5, tr: 'fade' }), ({ dof }) => {
    WW2.armyCamp({ tod: 'dawn', dof });
    WW2.jeep(520, 155, 0.92, -1);
    SQUAD.slice(0, 3).forEach((sp, i) => actor(sp, -540 + i * 210, 145 + (i % 2) * 18, { view: 0.4, expr: 'tired', armL: 'cross', armR: 'cross' }));
    actor(HERO, -80, 175, { view: 0.25, expr: 'worried', armL: 'cross', armR: 'cross' });
  });
}

// 4 — LETTER FROM HOME (0:12.5): "folding one last letter from home into your wool pocket."
{ const a = T(40);
  cshot(a, reactionPunch(-80, 175, { z0: 1.85, z1: 2.15, punchAt: T(43), punchAmt: 0.08 }), ({ dof }) => {
    WW2.armyCamp({ tod: 'dawn', dof });
    put(182, () => { g.save(); g.translate(-14, -36); g.rotate(-0.15); rr(-26, -16, 52, 32, 3, '#efe6cf'); line([[-24, -14], [0, 3], [24, -14]], 2, '#b8a88a'); rr(12, -12, 9, 9, 1, '#9d534a'); g.restore(); });
    actor(HERO, -80, 175, { view: 0.45, expr: ex([[a, 'sad'], [T(45), 'determined']]), armL: 'hold', armR: 'show' });
  });
}

// 5 — MAP ROOM WHIP (0:15.5): "Miles away, officers leaned over a quiet map room,"
{ const a = T(50);
  cshot(a, whipArrive(0, 175, { span: 480, z: 1.06, dof: 2.0 }), ({ dof }) => {
    WW2.mapRoom({ tod: 'night', dof });
    actor(OFFICERS[0], -360, 165, { view: 0.6, expr: 'determined', armR: 'point' });
    actor(OFFICERS[1], 40, 170, { view: -0.3, expr: 'think', armR: 'think' });
    actor(OFFICERS[2], 370, 165, { view: -0.65, expr: 'neutral', armL: 'hip' });
  });
}

// 6 — PINNING NORMANDY COAST (0:18.7): "pinning the Normandy coast"
{ const a = T(59);
  cshot(a, rackFocus(-20, 170, { dir: 'in', z0: 1.26, z1: 1.56, dx: 60 }), ({ dof }) => {
    WW2.mapRoom({ tod: 'night', dof });
    actor(OFFICERS[0], -220, 170, { view: 0.65, expr: 'determined', armR: 'point' });
    actor(OFFICERS[1], 210, 170, { view: -0.6, expr: 'worried', armL: 'think' });
  });
}

// 7 — SEARCHLIGHTS SWEEP NIGHT SKY (0:20.0): "while searchlights swept the night sky."
{ const a = T(64);
  cshot(a, parallaxTrack(-340, 260, 170, { z: 1.02, dof: 1.5, tr: 'cut' }), ({ dof }) => {
    WW2.trench({ tod: 'night', dof });
    WW2.searchlight(-520, -240, 0.32 + Math.sin(U * 0.9) * 0.16, 1800);
    WW2.searchlight(460, -240, -0.38 - Math.sin(U * 0.8) * 0.16, 1800);
    WW2.sandbags(0, 160, 3, 5, 0.95);
    actor(SQUAD[1], -240, 170, { view: 0.5, expr: 'worried', headTilt: -0.14 });
    actor(SQUAD[2], 240, 170, { view: -0.45, expr: 'nervous', headTilt: -0.12 });
  });
}

// 8 — STORY QUESTION PART 1 (0:21.9): "Wait. Everyone knows that beach"
{ const a = T(69);
  cshot(a, punchInCloseup(-120, 175, { tr: 'cut', punchAt: T(69), punchAmt: 0.1 }), ({ dof }) => {
    WW2.beachLanding({ tod: 'dawn', dof, craft: false });
    actor(HERO, -120, 175, { view: 0.35, expr: ex([[a, 'suspicious'], [T(72), 'worried']]), armR: 'think', headTilt: -0.06 });
  });
}

// 9 — BEACH OBSTACLES (0:23.6): "is lined with steel traps, barbed wire,"
{ const a = T(75);
  cshot(a, parallaxTrack(-420, 240, 175, { z: 1.16, dof: 2.5 }), ({ dof }) => {
    WW2.beachLanding({ tod: 'dawn', dof, craft: false });
    WW2.barbedWire(-180, 170, 320, 1.0);
    WW2.barbedWire(240, 178, 300, 1.05);
    WW2.helmet(40, 182, 0.95, 'm1');
    actor(SQUAD[0], -440, 175, { view: 0.7, expr: 'scared', armL: 'open' });
  });
}

// 10 — SANDBAGGED BLUFFS (0:26.1): "and sandbagged bluffs."
{ const a = T(81);
  cshot(a, dollyPushBlurCrowd(240, 175, { z0: 1.18, z1: 1.65, dof0: 2.5, dof1: 7.5 }), ({ dof }) => {
    WW2.trench({ tod: 'overcast', dof });
    WW2.sandbags(240, 182, 3, 5, 1.05);
    actor(LOOKOUT, 240, 165, { view: -0.65, expr: 'determined', armR: 'hold' });
  });
}

// 11 — STORY QUESTION PART 2 (0:27.1): "So why are thousands of young men"
{ const a = T(84);
  cshot(a, reactionPunch(-220, 175, { z0: 1.75, z1: 2.08, punchAt: T(85), punchAmt: 0.08 }), ({ dof }) => {
    WW2.beachLanding({ tod: 'dawn', dof, craftX: -540, rampOpen: false });
    SQUAD.slice(0, 3).forEach((sp, i) => actor(sp, -440 + i * 180, 165, { view: 0.6, expr: 'nervous' }));
    actor(HERO, -220, 175, { view: 0.35, expr: 'skeptical', armR: 'think' });
  });
}

// 12 — STEPPING OFF RAMP (0:28.9): "stepping off this ramp into freezing water anyway?"
{ const a = T(91);
  cshot(a, rackFocus(-260, 175, { dir: 'in', z0: 1.15, z1: 1.48, dx: 120 }), ({ dof }) => {
    WW2.beachLanding({ tod: 'dawn', dof, craftX: -480, rampOpen: true });
    actor(SQUAD[1], -120, 175, { view: 0.8, expr: 'determined', armL: 'hold', armR: 'hold' });
    actor(HERO, -290, 175, { view: 0.75, expr: 'worried', armL: 'hold', armR: 'hold' });
  });
}

// 13 — ANSWER / TURN (0:31.5): "Because this morning, the whole war turns"
{ const a = T(99);
  cshot(a, punchInCloseup(-140, 175, { tr: 'cut', punchAt: T(104), punchAmt: 0.09 }), ({ dof }) => {
    WW2.beachLanding({ tod: 'morning', dof, craftX: -620, rampOpen: true });
    actor(HERO, -140, 175, { view: 0.5, expr: 'determined', armR: 'point', headTilt: -0.05 });
  });
}

// 14 — NARROW STRIP OF WET SAND (0:33.8): "on one narrow strip of wet sand."
{ const a = T(107);
  cshot(a, establishingCrane(0, 175, { z0: 0.82, z1: 1.02, dx: 120, dof: 1.0, tr: 'cut' }), ({ dof }) => {
    WW2.beachLanding({ tod: 'morning', dof, craftX: -560, rampOpen: true });
    WW2.barbedWire(380, 172, 300, 1.0);
    SQUAD.slice(0, 4).forEach((sp, i) => actor(sp, -260 + i * 165, 165 + (i % 2) * 14, { view: 0.75, expr: 'determined' }));
  });
}

// 15 — RAMP DROPS WITH CLANG (0:35.5): "The steel ramp drops with a clang."
{ const a = T(113);
  cshot(a, reactionPunch(-160, 175, { z0: 1.55, z1: 1.95, punchAt: T(116), punchAmt: 0.12, shakeAt: T(116), shakeDur: 0.4, shakeAmt: 10 }), ({ dof }) => {
    WW2.beachLanding({ tod: 'morning', dof, craftX: -480, rampOpen: true });
    WW2.explosionFX(520, 80, T(116), 0.9);
    actor(HERO, -160, 175, { view: 0.85, expr: 'shock', armL: 'open', armR: 'open' });
  });
}

// 16 — SPLASH ASHORE (0:37.1): "You splash ashore beside your squad,"
{ const a = T(120);
  cshot(a, whipArrive(-40, 175, { span: 580, z: 1.12, dof: 2.0 }), ({ dof }) => {
    WW2.beachLanding({ tod: 'morning', dof, craftX: -660, rampOpen: true });
    const w1 = walkTo(HERO, -320, 180, a, { speed: 240, endView: 0.8 });
    const w2 = walkTo(SQUAD[0], -140, 340, a, { speed: 235, endView: 0.8 });
    actor(SQUAD[0], w2.x, 160, { walk: w2.walk, view: w2.view, expr: 'determined', run: 1 });
    actor(HERO, w1.x, 175, { walk: w1.walk, view: w1.view, expr: 'determined', run: 1 });
  });
}

// 17 — DUCKING BEHIND OBSTACLES (0:39.2): "ducking behind steel obstacles"
{ const a = T(126);
  cshot(a, dollyPushBlurCrowd(80, 175, { z0: 1.32, z1: 1.78, dof0: 3.0, dof1: 8.0, shakeAt: T(128), shakeDur: 0.35, shakeAmt: 7 }), ({ dof }) => {
    WW2.beachLanding({ tod: 'morning', dof, craft: false });
    WW2.sandbags(220, 182, 2, 4, 0.95);
    put(182, () => { g.save(); g.translate(105, -24); g.rotate(-0.22); rr(-90, -7, 105, 14, 4, '#6e4a2e'); poly([[-90, -7], [-115, -2], [-115, 16], [-68, 7]], '#5c3c24'); rr(12, -5, 102, 7, 2, '#34383d'); g.restore(); });
    actor(HERO, 40, 175, { view: 0.75, expr: 'determined', armL: 'hold', armR: 'hold', bend: 0.12 });
    actor(SQUAD[2], -150, 170, { view: 0.7, expr: 'nervous', armL: 'hold' });
  });
}

// 18 — DISTANT SMOKE ALONG RIDGE (0:40.9): "as distant smoke rises along the ridge."
{ const a = T(131);
  cshot(a, rackFocus(140, 170, { dir: 'out', z0: 1.08, z1: 1.26, dx: 90 }), ({ dof }) => {
    WW2.beachLanding({ tod: 'overcast', dof, craft: false });
    WW2.explosionFX(460, 40, T(132), 1.15);
    WW2.barbedWire(280, 175, 300, 1.0);
    actor(HERO, -120, 175, { view: 0.7, expr: 'wow', armR: 'point' });
    actor(SQUAD[3], -300, 170, { view: 0.7, expr: 'determined' });
  });
}

// 19 — BRITISH TOMMIES IN TRENCH (0:43.2): "Inland, British Tommies hold a muddy trench line"
{ const a = T(137);
  cshot(a, whipArrive(0, 175, { span: 560, z: 1.12, dof: 2.0, dir: -1 }), ({ dof }) => {
    WW2.trench({ tod: 'overcast', dof });
    WW2.sandbags(-180, 178, 3, 4, 0.95);
    WW2.sandbags(280, 178, 3, 4, 0.95);
    TOMMIES.forEach((sp, i) => actor(sp, -360 + i * 240, 165 + (i % 2) * 14, {
      view: 0.5, expr: ['determined', 'neutral', 'determined', 'worried'][i], armL: 'hold', armR: i === 1 ? 'point' : 'hold'
    }));
  });
}

// 20 — SUPPLY JEEPS IN BOMBED VILLAGE (0:45.7): "while supply jeeps roll through a shattered Norman village street."
{ const a = T(145);
  cshot(a, parallaxTrack(-420, 260, 175, { z: 1.08, dof: 2.0, tr: 'cut' }), ({ dof }) => {
    const roll = smooth(clamp((U - a) / 3.0)) * 280;
    WW2.bombedVillage({ tod: 'overcast', dof });
    WW2.jeep(-220 + roll, 168, 1.0, 1);
    actor(SQUAD[4], -480 + roll, 175, { view: 0.7, expr: 'determined', armR: 'point' });
    actor(FAMILY[0], 390, 170, { view: -0.5, expr: 'wow', armL: 'open' });
    actor(FAMILY[1], 540, 175, { view: -0.55, expr: 'happy', armR: 'show' });
  });
}

// 21 — FIELD NURSES STEADY WOUNDED (0:48.8): "Field nurses steady the wounded,"
{ const a = T(155);
  cshot(a, dollyPushBlurCrowd(40, 175, { z0: 1.24, z1: 1.7, dof0: 3.0, dof1: 8.0 }), ({ dof }) => {
    WW2.armyCamp({ tod: 'day', dof });
    WW2.sandbags(-360, 175, 2, 3, 0.9);
    actor(NURSE1, -40, 175, { view: 0.5, expr: 'happy', armR: 'show' });
    actor(SQUAD[1], 160, 175, { view: -0.5, expr: 'tired', armL: 'relax' });
  });
}

// 22 — HOME FRONT RADIO (0:50.5): "and back home, families gather around a glowing kitchen radio,"
{ const a = T(160);
  cshot(a, rackFocus(20, 175, { dir: 'in', z0: 1.12, z1: 1.46, dx: 20, tr: 'leak' }), ({ dof }) => {
    WW2.homeFront({ tod: 'dusk', dof });
    actor(FAMILY[0], -260, 175, { view: 0.65, expr: 'worried', armL: 'cross', armR: 'cross' });
    actor(FAMILY[1], 300, 175, { view: -0.65, expr: 'worried', armR: 'think' });
    actor(FAMILY[2], 460, 170, { view: -0.6, expr: 'sad' });
  });
}

// 23 — WAITING FOR WORD (0:53.8): "waiting for word."
{ const a = T(170);
  cshot(a, punchInCloseup(-220, 175, { tr: 'cut', punchAt: T(171), punchAmt: 0.07 }), ({ dof }) => {
    WW2.homeFront({ tod: 'dusk', dof });
    actor(FAMILY[0], -220, 175, { view: 0.5, expr: 'worried', armR: 'think', headTilt: 0.06 });
  });
}

// 24 — BY DUSK FOOTHOLD HOLDS (0:54.7): "By dusk, the foothold holds,"
{ const a = T(173);
  cshot(a, establishingCrane(-40, 175, { z0: 0.86, z1: 1.06, dx: 110, dof: 1.5, tr: 'leak' }), ({ dof }) => {
    WW2.bombedVillage({ tod: 'dusk', dof });
    WW2.jeep(360, 176, 0.96, -1);
    SQUAD.slice(0, 3).forEach((sp, i) => actor(sp, -420 + i * 210, 168, { view: 0.4, expr: 'happy', armR: i === 1 ? 'show' : 'relax' }));
    actor(HERO, -80, 175, { view: 0.25, expr: 'happy' });
  });
}

// 25 — RATION TIN (0:56.6): "and you sit beside a warm ration tin,"
{ const a = T(178);
  cshot(a, dollyPushBlurCrowd(-40, 175, { z0: 1.32, z1: 1.76, dof0: 3.5, dof1: 8.0 }), ({ dof }) => {
    WW2.armyCamp({ tod: 'dusk', dof });
    WW2.rationTin(95, 178, 1.25);
    WW2.helmet(-190, 178, 0.95, 'm1');
    actor(HERO, -40, 175, { view: 0.35, expr: 'happy', armL: 'relax', armR: 'show' });
  });
}

// 26 — READING LETTER FROM HOME (0:58.9): "reading that letter from home."
{ const a = T(186);
  cshot(a, punchInCloseup(-40, 175, { tr: 'cut', punchAt: T(188), punchAmt: 0.08 }), ({ dof }) => {
    WW2.armyCamp({ tod: 'dusk', dof });
    put(182, () => { g.save(); g.translate(20, -34); g.rotate(-0.08); rr(-26, -16, 52, 32, 3, '#efe6cf'); line([[-24, -14], [0, 3], [24, -14]], 2, '#b8a88a'); rr(12, -12, 9, 9, 1, '#9d534a'); g.restore(); });
    actor(HERO, -40, 175, { view: 0.3, expr: 'joy', armL: 'hold', armR: 'hold' });
  });
}
