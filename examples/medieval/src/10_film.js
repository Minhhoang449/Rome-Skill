// Auto-generated shot list by kit.mjs plan (era: medieval — Medieval Europe)
// Renderable as-is; customize characters, props, or camera presets freely.
PROD.grade = 'film';
HERO = MEDIEVAL.knight(1);
const CAST_0 = MEDIEVAL.knight(11);
const CAST_1 = MEDIEVAL.peasant(2);
const CAST_2 = MEDIEVAL.lord(3);
const CAST_3 = MEDIEVAL.monk(4);
const RHYTHM = createRhythm({ seed: 145 });
function nextPreset(kind, x, y, o = {}) {
  const p = RHYTHM.next(kind);
  if (p === 'establishingCrane') return establishingCrane(x, y, o);
  if (p === 'whipArrive') return whipArrive(x, y, { span: 380, dir: 1, ...o });
  if (p === 'parallaxTrack') return parallaxTrack(x - 180, x + 180, y, o);
  if (p === 'dollyPushBlurCrowd') return dollyPushBlurCrowd(x, y, o);
  if (p === 'rackFocus') return rackFocus(x, y, o);
  if (p === 'reactionPunch') return reactionPunch(x, y, o);
  return punchInCloseup(x, y, o);
}

// Shot 1: What if you woke up as a young knight in fourteenth-century Medieval Europe?
{ const a = 0;
  cshot(a, globeZoomIn(), () => {
    MAP.map({ t0: a, style: 'globe', cam: [[a, { at: [-15.65, 40.85], zoom: 0.98 }], [a + 1.8, { at: [2.35, 48.85], zoom: 2.25, dur: 2.2 }]], title: { text: 'EUROPE', t0: a + 0.6 }, traffic: { ships: 3, planes: 0, cars: 0, people: 0 } });
    actor(HERO, -640, 290, { s: 0.72, view: 0.5, expr: ex([[a, 'think'], [a + 0.9, 'wow']]), armR: [[a, 'point'], [a + 0.6, 'show'], [a + 1.6, 'point']], headTilt: Math.sin((U - a) * 1.8) * 0.04 });
  }, { tr: 'fade' });
}
// Shot 2: At dawn, the castle bells ring across the stone courtyard while red banners sn
{ const a = T(13);
  cshot(a, nextPreset('medium', 0, 165), ({ dof }) => {
    MEDIEVAL.castleCourtyard({ tod: 'dawn', dof: dof });
    MEDIEVAL.banner(-520, 145, 0.9);
    actor(HERO, -170, 165, { view: 0.35, expr: ex([[a, 'neutral'], [a + 0.9, 'happy']]), armR: [[a, 'hip'], [a + 0.6, 'open'], [a + 1.6, 'hip']], headTilt: Math.sin((U - a) * 1.8) * 0.04 });
    actor(CAST_0, 170, 160, { view: -0.45, expr: 'neutral', armL: 'hip', headTilt: Math.sin((U - a) * 1.5 + 2) * 0.035, bend: Math.max(0, Math.sin((U - a) * 1.7)) * 0.04 });
  });
}
// Shot 3: Down in the village square,
{ const a = T(30);
  cshot(a, nextPreset('close', 0, 165), ({ dof }) => {
    MEDIEVAL.villageSquare({ tod: 'day', dof: dof });
    MEDIEVAL.woodenCart(-520, 145, 0.9);
    actor(HERO, 0, 165, { view: 0.35, expr: ex([[a, 'neutral'], [a + 0.9, 'happy']]), armR: [[a, 'point'], [a + 0.6, 'relax'], [a + 1.6, 'point']], headTilt: Math.sin((U - a) * 1.8) * 0.04 });
  });
}
// Shot 4: peasants haul wooden carts to pay the lord's heavy tax.
{ const a = T(35);
  cshot(a, nextPreset('wide', 0, 165), ({ dof }) => {
    MEDIEVAL.villageSquare({ tod: 'day', dof: dof });
    MEDIEVAL.banner(-520, 145, 0.9);
    MEDIEVAL.woodenCart(540, 145, 0.9);
    actor(HERO, -170, 165, { view: 0.35, expr: ex([[a, 'worried'], [a + 0.9, 'determined']]), armR: [[a, 'hip'], [a + 0.6, 'show'], [a + 1.6, 'hip']], headTilt: Math.sin((U - a) * 1.8) * 0.04 });
    actor(CAST_1, 170, 160, { view: -0.45, expr: 'neutral', armL: 'hip', headTilt: Math.sin((U - a) * 1.5 + 4) * 0.035, bend: Math.max(0, Math.sin((U - a) * 1.7)) * 0.04 });
    actor(CAST_0, 520, 145, { view: -0.4, s: 0.94, expr: 'neutral', headTilt: Math.sin((U - a) * 1.5 + 4) * 0.035, bend: Math.max(0, Math.sin((U - a) * 1.7)) * 0.04 });
  });
}
// Shot 5: By dusk, a monk whispers a secret beside the glowing tavern fire.
{ const a = T(45);
  cshot(a, nextPreset('medium', 0, 165), ({ dof }) => {
    MEDIEVAL.tavern({ tod: 'dusk', dof: dof });
    actor(HERO, -170, 165, { view: 0.35, expr: ex([[a, 'think'], [a + 0.9, 'wow']]), armR: [[a, 'point'], [a + 0.6, 'relax'], [a + 1.6, 'point']], headTilt: Math.sin((U - a) * 1.8) * 0.04 });
    actor(CAST_3, 170, 160, { view: -0.45, expr: 'neutral', armL: 'hip', headTilt: Math.sin((U - a) * 1.5 + 5) * 0.035, bend: Math.max(0, Math.sin((U - a) * 1.7)) * 0.04 });
  });
}
// Shot 6: Suddenly, alarm horns echo from the battlefield camp outside the walls.
{ const a = T(57);
  cshot(a, nextPreset('close', 0, 165), ({ dof }) => {
    MEDIEVAL.battlefieldCamp({ tod: 'day', dof: dof });
    MEDIEVAL.banner(-520, 145, 0.9);
    MEDIEVAL.shield(540, 145, 0.9);
    actor(HERO, 0, 165, { view: 0.35, expr: ex([[a, 'wow'], [a + 0.9, 'determined']]), armR: [[a, 'hip'], [a + 0.6, 'point'], [a + 1.6, 'hip']], headTilt: Math.sin((U - a) * 1.8) * 0.04 });
  });
}
// Shot 7: Rival riders gather on the ridge under overcast skies.
{ const a = T(68);
  cshot(a, nextPreset('wide', 0, 165), ({ dof }) => {
    MEDIEVAL.villageSquare({ tod: 'overcast', dof: dof });
    actor(HERO, -170, 165, { view: 0.35, expr: ex([[a, 'neutral'], [a + 0.9, 'determined']]), armR: [[a, 'point'], [a + 0.6, 'show'], [a + 1.6, 'point']], headTilt: Math.sin((U - a) * 1.8) * 0.04 });
    actor(CAST_0, 170, 160, { view: -0.45, expr: 'neutral', armL: 'hip', headTilt: Math.sin((U - a) * 1.5 + 7) * 0.035, bend: Math.max(0, Math.sin((U - a) * 1.7)) * 0.04 });
    actor(CAST_3, 520, 145, { view: -0.4, s: 0.94, expr: 'neutral', headTilt: Math.sin((U - a) * 1.5 + 7) * 0.035, bend: Math.max(0, Math.sin((U - a) * 1.7)) * 0.04 });
  });
}
// Shot 8: You raise your shield, draw your sword,
{ const a = T(77);
  cshot(a, nextPreset('medium', 0, 165), ({ dof }) => {
    MEDIEVAL.battlefieldCamp({ tod: 'day', dof: dof });
    MEDIEVAL.shield(-520, 145, 0.9);
    MEDIEVAL.sword(540, 145, -0.4, 0.9);
    actor(HERO, -170, 165, { view: 0.35, expr: ex([[a, 'neutral'], [a + 0.9, 'determined']]), armR: [[a, 'hip'], [a + 0.6, 'cheer'], [a + 1.6, 'hip']], headTilt: Math.sin((U - a) * 1.8) * 0.04 });
    actor(CAST_0, 170, 160, { view: -0.45, expr: 'neutral', armL: 'hip', headTilt: Math.sin((U - a) * 1.5 + 8) * 0.035, bend: Math.max(0, Math.sin((U - a) * 1.7)) * 0.04 });
  });
}
// Shot 9: and stand firm with your fellow knights until victory brings peace back home.
{ const a = T(84);
  cshot(a, nextPreset('close', 0, 165), ({ dof }) => {
    MEDIEVAL.castleCourtyard({ tod: 'day', dof: dof });
    MEDIEVAL.shield(-520, 145, 0.9);
    actor(HERO, 0, 165, { view: 0.35, expr: ex([[a, 'happy'], [a + 0.9, 'joy']]), armR: [[a, 'point'], [a + 0.6, 'cheer'], [a + 1.6, 'point']], headTilt: Math.sin((U - a) * 1.8) * 0.04 });
  });
}
