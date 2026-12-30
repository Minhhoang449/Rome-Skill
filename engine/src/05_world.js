// Starter only. Replace with new costumes, sets and props for this episode.
PROD.pack='history'; PROD.mood='history'; PROD.grade='golden';

function viking(seed, role = 'farmer') {
  const b = extra(seed + 40);
  return {
    ...b,
    age: b.age === 'kid' ? 'adult' : b.age,
    top: { kind: 'tunic', col: role === 'leader' ? '#8a3a32' : '#6f7f68', belt: '#5a3a22' },
    legs: { kind: 'pants', col: '#5b5046' },
    shoes: { kind: 'boot', col: '#4a3020' },
    acc: [],            // e.g. 'headband', 'scarf', 'cap', 'necklace', 'backpack'
    band: '#a8743e'
  };
}
HERO = { ...viking(1), top: { kind: 'tunic', col: '#3f78a8', belt: '#c99a3a' }, acc: ['headband'], band: '#2e8b8a' };

function myVillage(o = {}) {
  ST.tint = o.tod === 'sunset' ? '#d98f6a' : null;   // set explicitly; begin() resets each shot
  dof(o.dof || 0);
  back(() => { P.rr(-4000,-2600,8000,2700,0); vgrad(-2600,0,'#2b6cb0','#d6d4be'); ell(800,-1000,120,120,'#fff4cc'); }, { par: 0.2 }); // sky
  back(() => { /* distant mountains, landmark */ }, { par: 0.45 });
  back(() => { /* buildings */ }, { par: 0.88 });
  back(() => { P.rr(-4000,-10,8000,1300,0); vgrad(-10,900,'#d8ba88','#b5905c'); }, { par: 1.0 });
  if (o.fg !== false) front(() => { ell(-1280,320,260,180,'#4a6b3a'); }, { par: 1.25, blur: 12 });
  if (o.signs !== false && o.sign !== false) S.sceneSign(500, 60, typeof o.sign === 'string' ? o.sign : (o.sign?.text ?? o.text ?? o.label ?? 'VILLAGE MARKET'), { w: 480, h: 120, height: 390 });
  rays(-1000,-1500,0.5,5,2200,'#fff2c4',0.14,U);
}

function crate(x, y, s = 1, o = {}) {
  put(y, () => {
    g.save(); g.translate(x, y); g.scale(s, s);
    cshadow(0, 4, 120, 0.28);
    rr(-60, -100, 120, 100, 5, '#8f633c');
    line([[-50,-80],[50,-80]], 4, '#6e4626');
    S.drawPlaque(0, -42, o.text ?? o.label ?? 'GRAIN', { w: 104, h: 48, size: 34, style: 'paper' });
    g.restore();
  });
}
