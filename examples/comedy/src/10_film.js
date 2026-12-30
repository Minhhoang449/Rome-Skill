// ===== 10_film.js — COMEDY DEMO: "What if you were the worst recruit in the Roman legion?" =====
// Narrator-led comedy with short character punchlines. Line times come from voice/dialogue.json: LS(n) = start of line n, LE(n) = end, BT(kind, i) = beat time.
// Every shot uses cshot + a camera preset (Rome-grade presets or the comedy presets in web/comedy.js).
mus(0, 2); mus(LS(3), 3); mus(BT('awkward', 0), 1); mus(LS(17), 2);

const RX = -230, CX = 250;           // recruit left, centurion right
const holdTray = (sd) => (hx, hy) => tray(hx + 6 * sd, hy - 34, -0.05, 1.0);
const holdShield = (flip = false) => (hx, hy) => shield(hx, hy - 10, 0, 0.95);

// 1 — HOOK (0:00): the recruit proudly holds up... a lunch tray. Tension + the joke setup in frame one.
{ const a = 0;
  cshot(a, dollyPushBlurCrowd(-40, 165, { z0: 1.2, z1: 1.55, dof0: 2.5, dof1: 6 }), ({ dof }) => {
    SET.rome({ tod: 'dawn', doorX: 900, dof });
    SQUADD.slice(1, 3).forEach((sp, i) => actor(sp, -525 + i * 130, 125, { view: 0.5, s: 0.85, expr: 'neutral', armR: 'hold' }));
    talker('RECRUIT', RECRUIT, RX, 165, { view: 0.45, expr: 'grin', armR: 'cheer', item: holdTray(1) });
    talker('CENTURION', CENTURION, CX, 160, { view: -0.45, expr: 'deadpan', armL: 'hip' });
  });
}
// 2 — GLOBE: where and when
{ const a = BT('beat', 0) - 0.05;
  cshot(a, globeZoomIn(), () => {
    // Map camera keys mark the END of each move. Reveal the location near the end of the zoom.
    const reveal = a + 2.2;
    MAP.map({ t0: a, style: 'globe', cam: [[a, { at: [-20, 30], zoom: 0.95 }], [a + 2.5, { at: [12.5, 41.9], zoom: 2.2, dur: 2.5 }]],
      highlight: [{ c: 'Italy', t0: reveal, col: '#ffd23f', label: false }], cities: [{ at: 'Rome', cap: 1, t0: reveal }],
      title: { text: 'ROME', sub: 'legion training day', t0: reveal }, traffic: { ships: 3, planes: 0, cars: 0, people: 0 } });
    presenter(a + 0.02, LS(1) - 0.12, { side: 'L', s: 1.35, expr: () => 'happy' });
  });
}
// 3 — the recruit strides in and raises his lunch tray as a shield
const pace = (sp, distance) => Math.abs(distance) / C.cycleLen(sp);
{ const a = LS(1) - 0.1;
  cshot(a, dialogueTwoShot(10, 165, { z0: 1.12, z1: 1.32 }), ({ dof }) => {
    SET.rome({ tod: 'dawn', doorX: 900, dof });
    const k = sm(a, T(16) + 0.2);
    talker('CENTURION', CENTURION, CX, 160, { view: -0.5, expr: ex([[0, 'determined'], [T(19), 'suspicious']]), armL: [[a, 'up'], [T(18), 'up'], [T(19), 'point']] });
    talker('RECRUIT', RECRUIT, lerp(-500, RX, k), 165, { view: 0.8, walk: k < 1 ? pace(RECRUIT, 270 * k) : undefined, expr: 'grin', armR: [[a, 'hold'], [T(17), 'cheer']], item: holdTray(1) });
  }, { tr: 'whip' });
}
// 4 — he ducks and weaves behind the tray, proud of his invention
{ const a = T(18) - 0.06;
  cshot(a, parallaxTrack(-300, -80, 165, { z: 1.12, z1: 1.23 }), ({ dof }) => {
    SET.rome({ tod: 'dawn', doorX: 900, dof });
    const ph = (U - a) * 5;
    talker('RECRUIT', RECRUIT, RX + Math.sin(ph) * 65, 165, { view: 0.45, expr: 'smug', tilt: Math.sin(ph) * 0.10, jump: Math.abs(Math.sin(ph)) * 28, armR: 'cheer', armL: 'hip', item: holdTray(1) });
    shield(-560, 85, -1.2, 1.0);
    talker('CENTURION', CENTURION, CX + 60, 160, { view: -0.5, expr: 'deadpan', armL: 'face' });
  });
}
// 5 — COOK cut-in: "Hey, that's my lunch."
{ const a = BT('record-scratch', 0) - 0.02;
  cshot(a, cutawayGag(400, 165, { z0: 1.22, z1: 1.32 }), ({ dof }) => {
    SET.rome({ tod: 'dawn', doorX: 900, dof });
    talker('COOK', COOK, 640, 165, { view: -0.4, expr: 'annoyed', armL: 'hip', armR: [[a, 'down'], [LS(2) + 0.2, 'point']] });
    talker('RECRUIT', RECRUIT, 100, 170, { view: 0.5, expr: 'nervous', armR: 'hold', item: holdTray(1), bubble: false });
  }, { tr: 'push' });
}
// 6 — reaction: snap zoom on the recruit
{ const a = BT('reaction', 0) - 0.02;
  cshot(a, snapZoomReaction(RX, 165, { at: BT('reaction', 0) + 0.05, z0: 1.6, z1: 2.05 }), ({ dof }) => {
    SET.rome({ tod: 'dawn', doorX: 900, dof });
    talker('RECRUIT', RECRUIT, RX, 165, { view: 0.2, expr: ex([[0, 'happy'], [BT('reaction', 0), 'shocked']]), armR: 'cheer', item: holdTray(1), shockLines: true });
  }, { tr: 'flash' });
}
// 7 — javelin practice, wide; the recruit runs past the mark and back
{ const a = LS(3) - 0.1;
  cshot(a, whipArrive(-150, 165, { span: 260, dir: 1, z: 0.98 }), ({ dof }) => {
    SET.rome({ tod: 'dawn', doorX: 900, dof });
    targetPost(560, 150); fence(980, 140, 420);
    const x = -650 + 300 * sm(a + 0.15, T(33));
    talker('RECRUIT', RECRUIT, x, 165, { view: U < T(33) ? 1 : 0.6, walk: U > a + 0.15 && U < T(33) ? pace(RECRUIT, x + 650) : undefined, expr: 'determined', armR: 'hold', item: (hx, hy) => javelin(hx + 40, hy - 20, -0.5) });
    talker('CENTURION', CENTURION, 30, 160, { view: -0.5, expr: 'deadpan', armL: 'hip' });
  });
}
// 8 — an absurdly elaborate wind-up
{ const a = T(33) - 0.06;
  cshot(a, dollyPushBlurCrowd(-200, 165, { z0: 1.1, z1: 1.4, dof0: 2, dof1: 6 }), ({ dof }) => {
    SET.rome({ tod: 'dawn', doorX: 900, dof });
    targetPost(440, 150);
    const ph = (U - a) * 7;
    talker('RECRUIT', RECRUIT, -350 + Math.sin(ph) * 12, 165, { view: 0.8, expr: 'determined', bend: -0.16 + Math.sin(ph) * 0.13, armR: Math.sin(ph) > 0 ? 'draw' : 'aim', armL: 'point', item: (hx, hy) => javelin(hx + 30, hy - 20, -0.8 + Math.sin(ph) * 0.65) });
    talker('CENTURION', CENTURION, 100, 160, { view: -0.5, expr: 'deadpan', armL: 'hip' });
  });
}
// 9 — "Watch this, sir."
{ const a = LS(4) - 0.08;
  cshot(a, reactionPunch(-420, 165, { punchAt: LE(4) }), ({ dof }) => {
    SET.rome({ tod: 'dawn', doorX: 900, dof });
    targetPost(760, 150);
    talker('RECRUIT', RECRUIT, -420, 165, { view: 0.5, expr: 'smug', armR: 'hold', item: (hx, hy) => javelin(hx + 30, hy - 60, -1.9) });
  });
}
// 10 — narrator: missed the target, the fence, and hit a cloud. Javelin flies up.
{ const a = BT('beat', 1);
  cshot(a, parallaxTrack(-300, 300, 165, { z: 1.0, z1: 1.06 }), ({ dof }) => {
    SET.rome({ tod: 'dawn', doorX: 900, dof });
    targetPost(560, 150); fence(980, 140, 420);
    const k = clamp((U - LS(5)) / 1.6);
    if (k < 1) put(400, () => javelin(lerp(-380, 520, k), lerp(-260, -1250, k) + 300 * k * k * 0.2, -1.2 + k * 0.3));
    const spin = sm(LS(5), LS(5) + 0.8);
    talker('RECRUIT', RECRUIT, -420 + 40 * spin, 165, { view: 0.6, expr: ex([[0, 'determined'], [LS(5) + 0.5, 'wow']]), tilt: Math.sin(spin * Math.PI) * 0.25, armR: [[a, 'hold'], [LS(5), 'pointUp']] });
    talker('CENTURION', CENTURION, 0, 160, { view: 0.6, expr: 'deadpan', armL: 'hip', headTilt: -0.18 * sm(LS(5) + 0.3, LS(5) + 1) });
  });
}
// 11 — the cloud, before and during the hit
{ const a = T(49) - 0.06;
  cshot(a, parallaxTrack(-120, 80, 165, { z: 1.05, z1: 1.16 }), ({ dof }) => {
    SET.rome({ tod: 'afternoon', doorX: 900, dof });
    const hit = T(53), k = clamp((U - a) / (hit - a));
    back(() => {
      if (k < 1) javelin(lerp(-750, 30, k), lerp(0, -455, k), -0.95);
      cloudPuff(70 + Math.sin(U * 2) * 12, -460, 1.45, { face: true });
      if (k >= 1) javelin(150, -370, -1.15);
    });
    talker('RECRUIT', RECRUIT, -360, 165, { view: 0.3, expr: ex([[0, 'wow'], [hit, 'shocked']]), armR: 'pointUp', shockLines: U >= hit, bubble: false });
    talker('CENTURION', CENTURION, 80, 160, { view: -0.2, expr: 'deadpan', armL: 'hip', bubble: false });
  });
}
// 12 — reaction: the confused cloud (cutaway gag)
{ const a = BT('reaction', 1) - 0.05;
  cshot(a, cutawayGag(0, 165, { z0: 1.25, z1: 1.4, kind: 'wide' }), ({ dof }) => {
    SET.rome({ tod: 'dawn', doorX: 900, dof });
    back(() => { cloudPuff(-190, -430, 1.35, { face: true }); javelin(-110, -330, -1.15); });
    talker('RECRUIT', RECRUIT, -420, 165, { view: 0.3, expr: 'sweat', bubble: false });
    talker('CENTURION', CENTURION, 40, 160, { view: -0.2, expr: 'side-eye', bubble: false });
  }, { tr: 'push' });
}
// 13 — centurion: "The cloud's just confused."
{ const a = LS(6) - 0.08;
  cshot(a, punchInCloseup(40, 160, { z0: 1.75, z1: 1.88 }), ({ dof }) => {
    SET.rome({ tod: 'dawn', doorX: 900, dof });
    talker('CENTURION', CENTURION, 40, 160, { view: -0.3, expr: 'deadpan', armL: 'hip' });
  });
}
// 14 — the march: the recruit races ahead of everyone
{ const a = LS(7) - 0.08;
  cshot(a, parallaxTrack(-220, 160, 165, { z: 1.0, z1: 1.04 }), ({ dof }) => {
    SET.rome({ tod: 'afternoon', doorX: 900, dof });
    const t = U - a;
    SQUADD.slice(0, 3).forEach((sp, i) => actor(sp, -1100 + i * 200 + t * 100, 120, { view: 1, s: 0.88, walk: pace(sp, t * 100), expr: 'determined', armR: 'hold' }));
    talker('CENTURION', CENTURION, -420 + t * 110, 160, { view: 1, expr: 'determined', walk: pace(CENTURION, t * 110), armL: 'hip' });
    talker('RECRUIT', RECRUIT, -130 + t * 165, 190, { view: 1, walk: pace(RECRUIT, t * 165), run: true, expr: 'grin', armR: 'cheer', item: holdShield() });
  }, { tr: 'whip' });
}
// 15 — his enthusiasm runs out almost immediately
{ const a = T(69) - 0.06;
  cshot(a, parallaxTrack(120, -80, 165, { z: 1.1, z1: 1.18 }), ({ dof }) => {
    SET.rome({ tod: 'afternoon', doorX: 900, dof });
    fence(350, 120, 420);
    const t = U - a;
    talker('RECRUIT', RECRUIT, -220 + t * 25, 170, { view: 0.8, walk: pace(RECRUIT, t * 25), bend: 0.28 + Math.sin(t * 4) * 0.05, expr: 'tired', sweatDrop: true, armR: 'down', item: (hx, hy) => shield(hx + 50, hy + 20, 0.5, 0.95) });
    SQUADD.slice(0, 2).forEach((sp, i) => actor(sp, -1000 + i * 300 + t * 220, 100, { view: 1, s: 0.92, walk: pace(sp, t * 210), expr: 'determined', armR: 'hold' }));
    talker('CENTURION', CENTURION, 380, 160, { view: -0.6, expr: 'deadpan', armL: 'hip' });
  });
}
// 16 — "Sir, are we there yet?" / "We left four minutes ago." whip pan between speakers
{ const a = LS(8) - 0.08;
  cshot(a, twoShotWhipPan(-120, 330, 165, { at: LS(9) - 0.06, z: 1.52 }), ({ dof }) => {
    SET.rome({ tod: 'afternoon', doorX: 900, dof });
    talker('RECRUIT', RECRUIT, -120, 170, { view: 0.6, expr: ex([[0, 'tired'], [LS(9), 'happy']]), armR: 'hold' });
    talker('CENTURION', CENTURION, 330, 160, { view: -0.6, expr: 'deadpan', armL: 'hip' });
  });
}
// 17 — he sits down to celebrate while the legion walks away
{ const a = LS(10) - 0.06;
  cshot(a, dialogueTwoShot(0, 165, { z0: 1.0, z1: 1.08 }), ({ dof }) => {
    SET.rome({ tod: 'afternoon', doorX: 900, dof });
    const t = U - a, sitting = U >= T(88);
    SQUADD.forEach((sp, i) => actor(sp, 80 + i * 260 + t * 160, 125 + (i % 2) * 12, { view: 1, s: 0.92, walk: pace(sp, t * 180), expr: 'determined', armR: 'hold' }));
    put(168, () => { rr(-310, 105, 180, 65, 10, '#9b815e'); rr(-320, 96, 200, 20, 8, '#b49a73'); });
    const clap = Math.floor(t * 5) % 2 ? 'clap' : 'open';
    talker('RECRUIT', RECRUIT, -220, 170, { view: 0.6, sit: sitting ? 65 : 0, expr: ex([[0, 'happy'], [T(92), 'nervous']]), armL: U < T(92) ? clap : 'relax', armR: U < T(92) ? clap : 'wave', headTilt: sitting ? Math.sin(t * 8) * 0.06 : 0 });
    shield(-430, 130, -0.3, 0.7);
  });
}
// 18 — rimshot reaction
{ const a = BT('rimshot', 0) - 0.04;
  cshot(a, snapZoomReaction(-220, 170, { at: BT('rimshot', 0) + 0.08, z0: 1.25, z1: 1.4, y0: -110, y1: -80 }), ({ dof }) => {
    SET.rome({ tod: 'afternoon', doorX: 900, dof });
    put(168, () => { rr(-330, 105, 220, 65, 10, '#9b815e'); rr(-340, 96, 240, 20, 8, '#b49a73'); });
    talker('RECRUIT', RECRUIT, -220, 170, { view: 0.2, sit: 65, expr: 'nervous', armL: 'shrug', armR: 'shrug' });
  });
}
// 19 — inspection: the goat carries the helmet in; the recruit tries to hide his head
{ const a = LS(11) - 0.08;
  cshot(a, establishingCrane(0, 165, { z0: 0.86, z1: 1.0, tr: 'fade' }), ({ dof }) => {
    SET.rome({ tod: 'afternoon', doorX: 900, dof });
    SQUADD.slice(0, 2).forEach((sp, i) => actor(sp, -760 + i * 170, 140, { view: 0.4, s: 0.94, expr: 'determined' }));
    const t = U - a;
    talker('RECRUIT', RECRUIT, RX, 165, { view: 0.3, expr: 'nervous', armL: [[a, 'relax'], [T(97), 'up']], armR: [[a, 'relax'], [T(97), 'up']], bend: Math.sin(t * 3) * 0.06, headTilt: Math.sin(t * 5) * 0.08 });
    const gx = 200 - 140 * sm(a, T(101));
    goat(gx, 160 - Math.abs(Math.sin(t * 7)) * 8, 0.9, { helmet: true, dir: -1, chew: true });
    actor(GOAT_RECRUIT, 330, 150, { view: -0.3, s: 0.95, expr: 'neutral' });
    talker('CENTURION', CENTURION, 440 + 160 * sm(a, T(99)), 160, { view: -0.5, walk: U < T(99) ? pace(CENTURION, 160 * sm(a, T(99))) : undefined, expr: 'deadpan', armL: 'hip' });
  });
}
// 20 — the centurion walks over; reveal where the helmet actually is
{ const a = T(101) - 0.06;
  cshot(a, parallaxTrack(-260, 100, 165, { z: 1.08, z1: 1.16 }), ({ dof }) => {
    SET.rome({ tod: 'afternoon', doorX: 900, dof });
    const t = U - a;
    talker('RECRUIT', RECRUIT, RX - 100, 165, { view: U < T(103) ? -0.4 : 0.5, walk: U < T(103) ? pace(RECRUIT, t * 70) : undefined, expr: 'sweat', armL: 'behind', armR: [[a, 'down'], [T(103), 'show']], tilt: U < T(103) ? -0.08 : 0 });
    goat(100 + Math.sin(t * 3) * 20, 165 - Math.abs(Math.sin(t * 6)) * 18, 1.15, { helmet: true, chew: true });
    talker('CENTURION', CENTURION, 460, 160, { view: -0.45, expr: ex([[0, 'suspicious'], [T(103), 'shocked']]), armL: 'hip', bubble: false });
  });
}
// 21 — "He needed it more." then FREEZE: meanwhile in the third row
{ const a = LS(12) - 0.06;
  cshot(a, freezeFrameShot(50, 160, { z: 1.08, cy: -215 }), ({ dof }) => {
    SET.rome({ tod: 'afternoon', doorX: 900, dof });
    talker('RECRUIT', RECRUIT, RX - 200, 165, { view: 0.5, expr: 'grin', armR: 'point' });
    goat(60, 165, 1.15, { helmet: true, chew: true });
    actor(GOAT_RECRUIT, 340, 150, { view: -0.3, expr: 'side' });
    talker('CENTURION', CENTURION, 530, 160, { view: -0.6, expr: 'side-eye', armL: 'hip', bubble: false });
  });
}
// 22 — sunset: the recruit bows proudly, certain he has won something
{ const a = LS(13) - 0.08;
  cshot(a, dollyPushBlurCrowd(60, 165, { z0: 1.05, z1: 1.35, dof0: 2, dof1: 6 }), ({ dof }) => {
    SET.rome({ tod: 'evening', doorX: 900, dof });
    const bow = Math.max(0, Math.sin(clamp((U - T(117)) / 1.8) * Math.PI * 2));
    talker('RECRUIT', RECRUIT, RX, 165, { view: 0.45, expr: 'grin', bend: bow * 0.38, armL: [[a, 'relax'], [T(116), 'cheer']], armR: [[a, 'relax'], [T(116), 'wave']], jump: U < T(117) ? Math.abs(Math.sin((U - a) * 5)) * 25 : 0 });
    talker('CENTURION', CENTURION, CX, 160, { view: -0.45, expr: 'deadpan', armL: [[a, 'hip'], [T(119), 'point']] });
  }, { tr: 'fade' });
}
// 23 — "Do I get a prize?"
{ const a = LS(14) - 0.06;
  cshot(a, reactionPunch(RX, 165, { punchAt: LE(14) }), ({ dof }) => {
    SET.rome({ tod: 'evening', doorX: 900, dof });
    talker('RECRUIT', RECRUIT, RX, 165, { view: 0.4, expr: 'happy', armR: [[LS(14), 'down'], [LS(14) + 0.2, 'show']] });
  });
}
// 24 — the recruit holds out his hands; the goat trots over instead of a prize
{ const a = LS(15) - 0.06;
  cshot(a, parallaxTrack(-100, 140, 165, { z: 1.08, z1: 1.13 }), ({ dof }) => {
    SET.rome({ tod: 'evening', doorX: 900, dof });
    const t = U - a;
    talker('RECRUIT', RECRUIT, -260, 165, { view: 0.5, expr: 'grin', armL: 'open', armR: 'reach', jump: Math.abs(Math.sin(t * 6)) * 12 });
    goat(lerp(330, 40, sm(a, LE(15))), 165 - Math.abs(Math.sin(t * 10)) * 12, 1.05, { helmet: true, dir: -1, chew: true });
    talker('CENTURION', CENTURION, 520, 160, { view: -0.45, expr: 'smug', armL: 'hip' });
  });
}
// 25 — "Night watch. With the goat." + awkward pause
{ const a = LS(16) - 0.06;
  cshot(a, awkwardPauseHold(-60, 165, { z: 1.16 }), ({ dof }) => {
    SET.rome({ tod: 'afternoon', doorX: 900, dof });
    talker('CENTURION', CENTURION, CX + 80, 160, { view: -0.45, expr: 'smug', armL: 'hip' });
    talker('RECRUIT', RECRUIT, RX, 165, { view: 0.45, expr: ex([[0, 'happy'], [LE(16) - 0.3, 'shock']]), bubble: false });
    goat(RX - 330, 165, 1.0, { helmet: true, chew: U > LE(16) });
  });
}
// 26 — night watch: the goat patrols while the recruit sleeps
{ const a = LS(17) - 0.08;
  cshot(a, parallaxTrack(-130, 130, 165, { z: 1.06, z1: 1.13 }), ({ dof }) => {
    SET.rome({ tod: 'night', doorX: 900, dof });
    const t = U - a, gx = 230 + Math.sin(t * 1.5) * 150;
    put(168, () => { rr(-310, 105, 180, 65, 10, '#9b815e'); rr(-320, 96, 200, 20, 8, '#b49a73'); });
    talker('RECRUIT', RECRUIT, -220, 170, { view: 0.4, sit: 65, expr: 'sleepy', zzz: true, headTilt: 0.2 + Math.sin(t * 3) * 0.08, bend: Math.sin(t * 3) * 0.04, armR: 'hold', item: (hx, hy) => javelin(hx + 20, hy - 60, -1.3) });
    goat(gx, 165 - Math.abs(Math.sin(t * 10)) * 7, 1.15, { helmet: true, dir: Math.cos(t * 1.5) >= 0 ? 1 : -1, chew: true });
  }, { tr: 'fade' });
}
// 27 — morning: the goat is promoted and the recruit hurries over to salute
{ const a = LS(18) - 0.06;
  cshot(a, dialogueTwoShot(-60, 165, { z0: 1.08, z1: 1.3 }), ({ dof }) => {
    SET.rome({ tod: 'morning', doorX: 900, dof });
    const k = sm(a, LE(18) - 0.1);
    put(168, () => { rr(0, 105, 300, 65, 8, '#a68c66'); });
    goat(150, 105 - Math.abs(Math.sin((U - a) * 6)) * 10, 1.15, { helmet: true, dir: -1, chew: true });
    talker('RECRUIT', RECRUIT, lerp(-650, -300, k), 170, { view: 0.7, walk: k < 1 ? pace(RECRUIT, 350 * k) : undefined, expr: 'nervous', armR: [[a, 'down'], [LE(18) - 0.2, 'face']] });
  }, { tr: 'fade' });
}
// 28 — callback ending: the goat, promoted
{ const a = LS(19) - 0.1;
  cshot(a, punchInCloseup(-60, 165, { z0: 1.3, z1: 1.48, punchAt: LE(19) - 0.3 }), ({ dof }) => {
    SET.rome({ tod: 'morning', doorX: 900, dof });
    goat(100, 170, 1.35, { helmet: true, dir: -1, chew: true });
    talker('RECRUIT', RECRUIT, -350, 165, { view: 0.5, expr: 'grin', armR: [[a, 'face'], [LE(19) + 0.1, 'face']], bend: 0.12 * sm(LS(19), LS(19) + 0.3) });
    shield(340, 110, 0.1, 0.8);
  });
}
