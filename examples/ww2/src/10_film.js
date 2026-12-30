// ===== 10_film.js — Documentary-Rhythm 60.7 s WW2 D-Day Morning Film (26 shots) =====
// Interleaves 12 no-character B-roll / environment / insert shots (46.2%) with 14 character beats.
// Never more than 2 character shots in a row; exact same narration timing (WT/WE) so audio stays 100% synced.
mus(0, 3); mus(T(12), 2); mus(T(27), 2); mus(T(50), 3); mus(T(69), 2); mus(T(113), 4); mus(T(137), 3); mus(T(160), 2); mus(T(173), 3);

// 1 [B-ROLL] — LANDING CRAFT AT SEA (0:00): "Grip the cold steel rail as the boat pitches through dark surf."
{ const a = 0;
  cshot(a, horizonHold(0, -30, { z0: 0.96, z1: 1.14, dx: 150, shakeAt: 0.25, shakeDur: 0.45, shakeAmt: 7 }), ({ dof }) => {
    BROLL.ww2.shipsAtSea({ tod: 'dawn', weather: 'fog', landingCraft: true, dof, location: 'English Channel', sub: '05:30 — June 6, 1944' });
  });
}

// 2 [B-ROLL] — GLOBE INTRO, NO PRESENTER (0:03): "Imagine you wake up as an ordinary soldier on D-Day morning, June sixth, nineteen forty-four."
{ const a = T(12);
  cshot(a, globeZoomIn(), () => {
    MAP.map({
      t0: a, style: 'globe',
      cam: [[a, { at: [-20, 38], zoom: 0.98 }], [T(21), { at: [-0.8, 49.35], zoom: 2.25, dur: T(22) - a }]],
      cities: [{ at: 'Paris', cap: 1, t0: T(21) }],
      highlight: [{ c: 'France', t0: T(21), col: '#ffd23f', label: false }],
      
      traffic: { ships: 5, planes: 0, cars: 0, people: 0 }
    });
    if (U >= T(21)) BROLL.locationCard('Normandy', 'June 6, 1944', { pos: 'top', t0: T(21) });
    reg('sparkle2', T(21) + 0.05, 0.35);
  });
}

// 3 [CHAR] — CAMP ESTABLISH (0:08.5): "Hours ago, you were shivering inside a canvas camp tent in southern England,"
{ const a = T(27);
  cshot(a, establishingCrane(-120, 170, { z0: 0.84, z1: 1.04, dx: 110, dof: 1.5, tr: 'fade' }), ({ dof }) => {
    WW2.armyCamp({ tod: 'dawn', dof, crate: { x: 150, y: 260, s: .9, text: 'SUPPLIES' } });
    WW2.jeep(610, 155, 0.92, -1);
    SQUAD.slice(0, 3).forEach((sp, i) => actor(sp, -540 + i * 210, 145 + (i % 2) * 18, { view: 0.4, expr: 'tired', armL: 'cross', armR: 'cross' }));
    actor(HERO, -80, 175, { view: 0.25, expr: 'worried', armL: 'cross', armR: 'cross' });
  });
}

// 4 [B-ROLL] — LETTER INSERT (0:12.5): "folding one last letter from home into your wool pocket."
{ const a = T(40);
  cshot(a, insertPush(0, 0, { z0: 1.04, z1: 1.34, dx: 26, dof0: 2.2, dof1: 5.5 }), ({ dof }) => {
    BROLL.ww2.insert({
      object: 'letter', surface: 'wood', tod: 'dawn', flicker: true, dof,
      text: {
        date: 'June 3, 1944',
        salutation: 'Dear Tom,',
        body: ['The garden is in bloom at home.', 'We are all thinking of you.', 'Come home safe to us.'],
        signature: 'Love, Mom',
      },
      writeOn: { delay: 0, duration: 0.85 },
    });
  });
}

// 5 [CHAR] — MAP ROOM WHIP (0:15.5): "Miles away, officers leaned over a quiet map room,"
{ const a = T(50);
  cshot(a, whipArrive(0, 175, { span: 480, z: 1.06, dof: 2.0 }), ({ dof }) => {
    WW2.mapRoom({ tod: 'night', dof });
    actor(OFFICERS[0], -360, 165, { view: 0.6, expr: 'determined', armR: 'point' });
    actor(OFFICERS[1], 40, 170, { view: -0.3, expr: 'think', armR: 'think' });
    actor(OFFICERS[2], 370, 165, { view: -0.65, expr: 'neutral', armL: 'hip' });
  });
}

// 6 [B-ROLL] — OPERATIONS MAP INSERT WITH ARROWS (0:17.1): "leaned over a quiet map room, pinning the Normandy coast"
{ const a = T(54);
  cshot(a, globeZoomIn({ tr: 'cut' }), () => {
    BROLL.mapInsert({
      t0: a, dur: T(64) - a,
      style: 'war', from: 'London', to: 'Normandy',
      camStart: { at: [-0.65, 51.05], zoom: 25 }, camEnd: { at: [-0.65, 50.98], zoom: 28, dur: T(64) - a },
      arrows: [['London', 'Normandy'], [[-1.65, 51.05], [-1.85, 49.65]], [[0.85, 50.95], [0.15, 49.40]]],
      arrowW: 25,
      cities: [
        { at: 'London', name: 'LONDON', t0: a, size: 58, dx: 26, dy: -8 },
        { at: 'Normandy', name: 'NORMANDY', cap: 1, t0: a + .3, size: 58, dx: -80, dy: 55 },
      ],
      traffic: { ships: 0, planes: 0, cars: 0, people: 0 },
      title: 'Operation Overlord', sub: 'Normandy Coast — June 6, 1944',
    });
  });
}

// 7 [B-ROLL] — SEARCHLIGHTS SWEEP NIGHT SKY (0:20.0): "while searchlights swept the night sky."
{ const a = T(64);
  cshot(a, skyTilt(0, -250, -40, { z0: 1.02, z1: 1.12, tr: 'cut' }), ({ dof }) => {
    BROLL.ww2.searchlightsSky({ tod: 'night', planes: true, dof });
  });
}

// 8 [CHAR] — STORY QUESTION PART 1 (0:21.9): "Wait. Everyone knows that beach"
{ const a = T(69);
  cshot(a, punchInCloseup(-120, 175, { tr: 'cut', punchAt: T(69), punchAmt: 0.1 }), ({ dof }) => {
    WW2.beachLanding({ tod: 'dawn', dof, craft: false });
    actor(HERO, -120, 175, { view: 0.35, expr: ex([[a, 'suspicious'], [T(72), 'worried']]), armR: 'think', headTilt: -0.06 });
  });
}

// 9 [B-ROLL] — TRENCH & BEACH OBSTACLES TRACK (0:23.6): "is lined with steel traps, barbed wire,"
{ const a = T(75);
  cshot(a, slowLateralTrack(-420, 420, -20, { z0: 1.04, z1: 1.12, dof: 1.4 }), ({ dof }) => {
    BROLL.ww2.trenchTrack({ tod: 'dawn', weather: 'smoke', beachTraps: true, text: 'DANGER MINES', sign: { style: 'danger' }, crate: 'SUPPLIES', dof });
  });
}

// 10 [CHAR] — SANDBAGGED BLUFFS (0:26.1): "and sandbagged bluffs."
{ const a = T(81);
  cshot(a, dollyPushBlurCrowd(240, 175, { z0: 1.18, z1: 1.65, dof0: 2.5, dof1: 7.5 }), ({ dof }) => {
    WW2.trench({ tod: 'overcast', dof });
    WW2.sandbags(240, 182, 3, 5, 1.05);
    actor(LOOKOUT, 240, 165, { view: -0.65, expr: 'determined', armR: 'hold' });
  });
}

// 11 [CHAR] — STORY QUESTION PART 2 (0:27.1): "So why are thousands of young men"
{ const a = T(84);
  cshot(a, reactionPunch(-220, 175, { z0: 1.75, z1: 2.08, punchAt: T(85), punchAmt: 0.08 }), ({ dof }) => {
    WW2.beachLanding({ tod: 'dawn', dof, craftX: -540, rampOpen: false });
    SQUAD.slice(0, 3).forEach((sp, i) => actor(sp, -440 + i * 180, 165, { view: 0.6, expr: 'nervous' }));
    actor(HERO, -220, 175, { view: 0.35, expr: 'skeptical', armR: 'think' });
  });
}

// 12 [B-ROLL] — PLANES OVERHEAD FORMATION (0:28.9): "stepping off this ramp into freezing water anyway?"
{ const a = T(91);
  cshot(a, flyover(-460, 460, -120, { z0: 0.98, z1: 1.10 }), ({ dof }) => {
    BROLL.ww2.planesFormation({ t0: a, tod: 'dawn', count: 7, flak: true, dof });
  });
}

// 13 [CHAR] — ANSWER / TURN (0:31.5): "Because this morning, the whole war turns"
{ const a = T(99);
  cshot(a, punchInCloseup(-140, 175, { tr: 'cut', punchAt: T(104), punchAmt: 0.09 }), ({ dof }) => {
    WW2.beachLanding({ tod: 'morning', dof, craftX: -620, rampOpen: true });
    actor(HERO, -140, 175, { view: 0.5, expr: 'determined', armR: 'point', headTilt: -0.05 });
  });
}

// 14 [B-ROLL] — DENSE INVASION FLEET AT SEA (0:33.8): "on one narrow strip of wet sand."
{ const a = T(107);
  cshot(a, slowLateralTrack(-380, 380, -10, { z0: 1.0, z1: 1.08, tr: 'cut' }), ({ dof }) => {
    BROLL.ww2.shipsAtSea({ tod: 'morning', weather: 'fog', landingCraft: true, dense: true, dof });
  });
}

// 15 [CHAR] — RAMP DROPS WITH CLANG (0:35.5): "The steel ramp drops with a clang."
{ const a = T(113);
  cshot(a, reactionPunch(-160, 175, { z0: 1.55, z1: 1.95, punchAt: T(116), punchAmt: 0.12, shakeAt: T(116), shakeDur: 0.4, shakeAmt: 10 }), ({ dof }) => {
    WW2.beachLanding({ tod: 'morning', dof, craftX: -480, rampOpen: true });
    WW2.explosionFX(520, 80, T(116), 0.9);
    actor(HERO, -160, 175, { view: 0.85, expr: 'shock', armL: 'open', armR: 'open' });
  });
}

// 16 [CHAR] — SPLASH ASHORE (0:37.1): "You splash ashore beside your squad,"
{ const a = T(120);
  cshot(a, whipArrive(-40, 175, { span: 580, z: 1.12, dof: 2.0 }), ({ dof }) => {
    WW2.beachLanding({ tod: 'morning', dof, craftX: -660, rampOpen: true });
    const w1 = walkTo(HERO, -320, 180, a, { speed: 240, endView: 0.8 });
    const w2 = walkTo(SQUAD[0], -140, 340, a, { speed: 235, endView: 0.8 });
    actor(SQUAD[0], w2.x, 160, { walk: w2.walk, view: w2.view, expr: 'determined', run: 1 });
    actor(HERO, w1.x, 175, { walk: w1.walk, view: w1.view, expr: 'determined', run: 1 });
  });
}

// 17 [B-ROLL] — HELMET IN MUD INSERT (0:39.2): "ducking behind steel obstacles"
{ const a = T(126);
  cshot(a, insertPush(0, 0, { z0: 1.04, z1: 1.32, dx: -24, shakeAt: T(128), shakeDur: 0.35, shakeAmt: 6 }), ({ dof }) => {
    BROLL.objectInsert({ object: 'helmet', surface: 'mud', tod: 'overcast', weather: 'rain', dof });
  });
}

// 18 [B-ROLL] — ARTILLERY FLASHES ON HORIZON (0:41.0): "while shells erupt along the ridge."
{ const a = T(131);
  cshot(a, horizonHold(0, -40, { z0: 0.94, z1: 1.10, dx: 130, shakeAt: T(132), shakeDur: 0.4, shakeAmt: 8 }), ({ dof }) => {
    BROLL.ww2.artilleryHorizon({ tod: 'night', flashes: true, smoke: true, dof });
  });
}

// 19 [CHAR] — BRITISH TOMMIES IN TRENCH (0:43.2): "Inland, British Tommies hold a muddy trench line"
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

// 20 [B-ROLL] — RUINED VILLAGE STREET TRACK (0:45.7): "while supply jeeps roll through a shattered Norman village street."
{ const a = T(145);
  cshot(a, slowLateralTrack(-440, 440, -10, { z0: 1.02, z1: 1.10, tr: 'cut' }), ({ dof }) => {
    BROLL.ww2.ruinedStreet({ tod: 'overcast', weather: 'smoke', jeep: true, dof, location: 'Inland Normandy', sub: 'June 6, 1944', sign: false, shopSigns: ['CAFÉ', 'BOULANGERIE', 'CAFÉ DU CENTRE', 'RUE DU MARCHÉ', 'PHARMACIE', 'HÔTEL', 'LIBRAIRIE'], crate: 'SUPPLIES' });
  });
}

// 21 [CHAR] — FIELD NURSES STEADY WOUNDED (0:48.8): "Field nurses steady the wounded,"
{ const a = T(155);
  cshot(a, dollyPushBlurCrowd(40, 175, { z0: 1.24, z1: 1.7, dof0: 3.0, dof1: 8.0 }), ({ dof }) => {
    WW2.armyCamp({ tod: 'day', dof, text: 'FIRST AID', tentSigns: { '-1': 'SUPPLY DEPOT', '1': 'WARD' }, crate: { x: 480, y: 100, text: 'BANDAGES' } });
    WW2.sandbags(-360, 175, 2, 3, 0.9);
    actor(NURSE1, -40, 175, { view: 0.5, expr: 'happy', armR: 'show' });
    actor(SQUAD[1], 160, 175, { view: -0.5, expr: 'tired', armL: 'relax' });
  });
}

// 22 [B-ROLL] — GLOWING KITCHEN RADIO INSERT (0:50.5): "and back home, families gather around a glowing kitchen radio,"
{ const a = T(160);
  cshot(a, insertPush(0, 0, { z0: 1.04, z1: 1.34, dx: 24, tr: 'fade' }), ({ dof }) => {
    BROLL.objectInsert({ object: 'radio', surface: 'wood', tod: 'dusk', flicker: true, dof, label: 'EVENING NEWS' });
  });
}

// 23 [CHAR] — WAITING FOR WORD (0:53.8): "waiting for word."
{ const a = T(170);
  cshot(a, punchInCloseup(-220, 175, { tr: 'cut', punchAt: T(171), punchAmt: 0.07 }), ({ dof }) => {
    WW2.homeFront({ tod: 'dusk', dof });
    actor(FAMILY[0], -220, 175, { view: 0.5, expr: 'worried', armR: 'think', headTilt: 0.06 });
  });
}

// 24 [B-ROLL] — DUSK SKY PASS (0:54.7): "By dusk, the foothold holds,"
{ const a = T(173);
  cshot(a, skyTilt(0, -230, -20, { z0: 1.0, z1: 1.12, tr: 'leak' }), ({ dof }) => {
    BROLL.skyPass({ tod: 'dusk', weather: 'smoke', dof, location: 'Normandy', sub: 'Dusk — June 6, 1944' });
  });
}

// 25 [CHAR] — RATION TIN (0:56.6): "and you sit beside a warm ration tin,"
{ const a = T(178);
  cshot(a, dollyPushBlurCrowd(-40, 175, { z0: 1.32, z1: 1.76, dof0: 3.5, dof1: 8.0 }), ({ dof }) => {
    WW2.armyCamp({ tod: 'dusk', dof });
    WW2.rationTin(95, 178, 1.25, { text: 'BEANS' });
    WW2.helmet(-190, 178, 0.95, 'm1');
    actor(HERO, -40, 175, { view: 0.35, expr: 'happy', armL: 'relax', armR: 'show' });
  });
}

// 26 [CHAR] — READING LETTER FROM HOME (0:58.9): "reading that letter from home."
{ const a = T(186);
  cshot(a, punchInCloseup(-40, 175, { tr: 'cut', punchAt: T(188), punchAmt: 0.08 }), ({ dof }) => {
    WW2.armyCamp({ tod: 'dusk', dof });
    put(182, () => { g.save(); g.translate(20, -34); g.rotate(-0.08); rr(-26, -16, 52, 32, 3, '#efe6cf'); BROLL.fittedText('Love, Mom', -3, 3, 43, 25, 15, '#282018', { font: FONT.hand }); rr(12, -12, 9, 9, 1, '#9d534a'); g.restore(); });
    actor(HERO, -40, 175, { view: 0.3, expr: 'joy', armL: 'hold', armR: 'hold' });
  });
}
