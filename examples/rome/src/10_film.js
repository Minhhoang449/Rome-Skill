// ===== TEST FILM: "Imagine you wake up in Rome, 2,000 years ago" — 12.3 s =====
// Environment first: the street tells the story. ONE explainer-type shot (the globe) because the place needs context;
// there the hero is the NARRATOR (presenter, lip-synced). In the street scenes he is only a character (no lip sync).
PROD.pack = 'history'; PROD.mood = 'history'; PROD.band = 'strings';
const LINE = [['citizen', 3], ['worker', 5], ['citizen', 8], ['guard', 4], ['citizen', 12], ['worker', 9]].map(([r, s]) => C.roman(s * 7, r));
const PATRON = C.roman(21, 'patron');
mus(0, 2); mus(T(10), 3); mus(T(27), 1); mus(T(32), 4);

// 1 — the hook: the globe spins from the world to Rome; the hero narrates from the side
{ const a = 0;
  shot(a, null, () => {
    MAP.map({ t0: a, style: 'globe', cam: [[a, { at: [-30, 18], zoom: 0.95 }], [T(6) + 0.2, { at: [12.5, 40], zoom: 1.9, dur: T(6) - 0.1 }]],
      cities: [{ at: 'Rome', cap: 1, t0: T(5) }], highlight: [{ c: 'Italy', t0: T(5), col: '#ffd23f', label: false }],
      title: { text: 'ROME', sub: '2,000 years ago', t0: T(5) }, traffic: { ships: 4, planes: 0, cars: 0, people: 0 } });
    presenter(a + 0.1, T(10), { side: 'L', expr: () => ex([[0, 'happy'], [T(5), 'wow']]), armR: [[a, 'down'], [T(1), 'point'], [T(8), 'show']] });
    reg('sparkle2', T(5) + 0.05, 0.35);
  }, { tr: 'cut' });
}
// 2 — "the sun isn't even up yet": dawn over the Roman street, lamps still burning, our hero yawning in the cold blue light
{ const a = T(10);
  shot(a, { x: -60, y: -720, z: 0.62, to: { x: 0, y: -690, z: 0.66 } }, () => {
    SET.rome({ tod: 'dawn', doorX: 520 });
    actor(HERO, -520, 140, { view: 0.3, expr: ex([[0, 'sleepy'], [T(14), 'tired']]), yawn: a + 0.3, armL: [[a, 'down'], [a + 0.25, 'face'], [T(14), 'down']], armR: 'relax' });
    hud(['DAWN', 'ROMA · 26 A.D.'], a + 0.15, T(16) + 0.2);
  }, { tr: 'fade' });
}
// 3 — "...and there's already a line of people outside someone's front door": the hero walks up and finds the queue
{ const a = T(16);
  shot(a, (u, p) => ({ x: lerp(-260, 60, smooth(p)), y: -330, z: 1.12 }), () => {
    SET.rome({ tod: 'dawn', doorX: 520, dof: 2 });
    LINE.forEach((sp, i) => actor(sp, 330 - i * 175, 120 + (i % 2) * 22, { view: 1, s: 0.94, expr: ['sleepy', 'neutral', 'tired', 'neutral', 'sleepy', 'annoyed'][i], armL: i % 2 ? 'cross' : 'relax', armR: i === 3 ? 'hold' : 'relax', zzz: i === 4 }));
    const w = walkTo(HERO, -1100, -760, a + 0.1, { speed: 260, endView: 0.6 });
    actor(HERO, w.x, 160, { walk: w.walk, view: w.view, expr: ex([[0, 'neutral'], [T(20), 'wow'], [T(25), 'suspicious']]), armR: [[a, 'down'], [T(25), 'point']] });
    label('THE LINE', 0, -380, T(20), T(26) + 0.3, { dx: -60, dy: -170 });
    label("A RICH MAN'S DOOR", 520, -760, T(25), T(27) + 0.2, { dx: 120, dy: -60 });
  });
}
// 4 — "but here's the strange part": punch-in on the hero, the queue blurred behind
{ const a = T(27);
  shot(a, fr('close', -560, 160), () => {
    SET.rome({ tod: 'dawn', doorX: 520, dof: 9 });
    LINE.slice(-2).forEach((sp, i) => actor(sp, -120 - i * 190, 120, { view: 1, s: 0.94, expr: 'sleepy' }));
    actor(HERO, -560, 160, { view: 0.45, expr: ex([[0, 'suspicious'], [T(30), 'skeptical']]), armR: [[a, 'point'], [a + 0.25, 'think']], headTilt: -0.06 });
  }, { punch: [[T(30), 0.05]] });
}
// 5 — "by early afternoon, most Romans were done with work": the same street in warm light — people stretch, chat, nap
{ const a = T(32);
  shot(a, { x: -60, y: -400, z: 1.02, to: { x: 0, y: -380, z: 1.08 } }, () => {
    SET.rome({ tod: 'afternoon', doorX: 520 });
    actor(LINE[0], -820, 120, { view: 0.3, expr: 'sleepy', zzz: true, headTilt: 0.18, armL: 'cross', armR: 'cross' });
    actor(LINE[1], -540, 160, { view: 0.4, expr: 'happy', armL: [[a, 'down'], [T(38), 'cheer']], armR: [[a, 'down'], [T(38), 'cheer']] });
    actor(LINE[2], 140, 140, { view: -0.5, expr: ex([[0, 'happy'], [T(37), 'laugh']]), armR: [[a, 'relax'], [T(35), 'show']] });
    actor(LINE[3], 330, 150, { view: 0.5, expr: 'grin', armL: 'hip' });
    actor(PATRON, 760, 130, { view: -0.4, expr: 'smug', armL: 'hip', armR: [[a, 'relax'], [T(38), 'clap'], [T(38) + 0.3, 'relax'], [T(39), 'clap'], [T(39) + 0.3, 'relax']] });
    actor(HERO, -230, 160, { view: 0.2, expr: ex([[0, 'wow'], [T(38), 'joy']]), armL: [[a, 'down'], [T(38), 'clap'], [T(38) + 0.3, 'open'], [T(40), 'clap']], armR: [[a, 'down'], [T(38), 'clap'], [T(38) + 0.3, 'open'], [T(40), 'clap']] });
    hud(['EARLY AFTERNOON', 'WORK IS OVER'], T(33), DUR);
    kinetic([[T(38), 'DONE'], [T(39), 'WITH'], [T(40), 'WORK!']], 960, 300, DUR, { size: 96 });
  }, { tr: 'leak' });
}

// ===== EXTENSION for the 2.5D camera test (added 30 Dec 2026): continues the Rome street with the kit's own camera tools =====
// 6 - whip-pan arrival: wide street, slow lateral track
{ const a = DUR;
  shot(a, (u, p) => ({ x: lerp(-420, 320, smooth(p)), y: -420, z: 1.0 }), () => {
    SET.rome({ tod: 'afternoon', doorX: 520 });
    LINE.forEach((sp, i) => actor(sp, 520 - i * 170, 125 + (i % 2) * 20, { view: -0.6, s: 0.94, expr: ['happy', 'laugh', 'grin', 'happy', 'sleepy', 'smug'][i] }));
    actor(HERO, -300, 160, { view: 0.5, expr: 'wow', armR: 'point' });
  }, { tr: 'whip' });
}
// 7 - dolly push-in on the hero, crowd soft behind (depth blur)
{ const a = DUR + 3.2;
  shot(a, { x: -300, y: -300, z: 1.05, to: { x: -300, y: -330, z: 1.75 } }, () => {
    SET.rome({ tod: 'afternoon', doorX: 520, dof: 7 });
    LINE.slice(0, 3).forEach((sp, i) => actor(sp, 30 + i * 135, 125, { view: -0.6, s: 0.94, expr: 'happy' }));
    actor(HERO, -300, 160, { view: 0.2, expr: ex([[0, 'wow'], [a + 1.6, 'grin']]), armR: [[a, 'point'], [a + 1.2, 'hip']] });
  }, { tr: 'cut' });
}
// 8 - rack focus: foreground plant sharp -> background crowd, focus pull
{ const a = DUR + 6.2;
  shot(a, { x: 0, y: -360, z: 1.15, to: { x: 40, y: -365, z: 1.24 } }, () => {
    SET.rome({ tod: 'afternoon', doorX: 520, dof: 3 + 6 * smooth(clamp((U - a) / 2.0)) });
    LINE.forEach((sp, i) => actor(sp, 420 - i * 170, 125, { view: -0.4, s: 0.94, expr: 'happy' }));
    actor(HERO, -420, 160, { view: 0.4, expr: 'happy' });
  }, { tr: 'cut' });
}
// 9 - low close-up with handheld drift, punch-in on a beat
{ const a = DUR + 8.8;
  shot(a, fr('close', 520, 140), () => {
    SET.rome({ tod: 'dawn', doorX: 520, dof: 9 });
    actor(PATRON, 520, 140, { view: -0.3, expr: ex([[0, 'smug'], [a + 1.2, 'happy']]), armL: 'hip' });
  }, { tr: 'push', punch: [[a + 1.2, 0.08]] });
}
