// ===== 05_world.js — Comedy demo: Roman legion training yard props =====
// Uses the built-in Rome street (SET.rome) and Roman characters (C.roman). Adds a few comic props.
PROD.pack = 'history'; PROD.mood = 'history'; PROD.band = 'strings'; PROD.grade = 'golden';

// Cast
const RECRUIT = { ...C.roman(12, 'worker'), top: { kind: 'tunic', col: '#c9b48a', belt: '#6a4a2a' }, hair: { ...(C.roman(12, 'worker').hair || {}), } };
const CENTURION = { ...C.roman(5, 'guard'), top: { kind: 'tunic', col: '#9e2b25', belt: '#d4af37' }, acc: ['cap'], hat: '#b08a3a' };
const COOK = { ...C.roman(33, 'citizen'), top: { kind: 'dress', col: '#7a8f5a', belt: '#e8dcc0' }, hair: { id: '21', bun: 1, col: '#2a1d16' } };
const GOAT_RECRUIT = { ...C.roman(44, 'citizen'), top: { kind: 'tunic', col: '#8a8f9a', belt: '#4a3a2a' } };
const SQUADD = [3, 17, 26, 38].map((s) => C.roman(s, 'citizen'));
// Roman leg wraps avoid the default white sneaker soles when the cast walks.
for (const sp of new Set([RECRUIT, CENTURION, COOK, GOAT_RECRUIT, ...SQUADD])) sp.shoes = { ...sp.shoes, kind: 'wrap', col: '#8a5a36', sole: '#5a3a22' };
HERO = RECRUIT;

// ---- props ----
function tray(x, y, ang = 0, s = 1) { // flat wooden lunch tray seen slightly from above, with bread, cheese, olives and a cup
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s);
  // tray slab: wide flat rounded rectangle with a raised rim
  rr(-128, -22, 256, 44, 14, '#6e4626');
  rr(-128, -30, 256, 44, 14, '#a8703e');
  rr(-116, -24, 232, 30, 10, '#c9924f');
  rr(-116, -24, 232, 8, 4, '#d9a463');
  // round loaf of bread
  ell(-62, -30, 40, 22, '#c98a3e'); ell(-62, -36, 36, 18, '#e2aa58');
  curve([-80, -40], [-62, -50], [-44, -40], 3, '#a86a2a'); curve([-74, -32], [-62, -40], [-50, -32], 3, '#a86a2a');
  // cheese wedge
  poly([[-8, -22], [44, -22], [40, -50], [-4, -44]], '#f2d16b'); poly([[-4, -44], [40, -50], [44, -56], [0, -50]], '#fbe39a');
  ell(20, -34, 4, 3, '#d9b24a'); ell(32, -30, 3, 2.5, '#d9b24a');
  // olives in a small bowl
  ell(80, -26, 28, 12, '#8a3a2a'); ell(80, -30, 26, 10, '#b5543a');
  for (const [dx, dy] of [[-12, -2], [0, -5], [12, -2], [-5, 1], [7, 1]]) ell(80 + dx, -34 + dy, 7, 6, '#3d4a22');
  // cup
  rr(50, -78, 30, 40, 5, '#b5543a'); rr(50, -78, 30, 8, 3, '#8a3a2a'); ell(65, -74, 11, 3, '#5a2030');
  g.restore();
}
function shield(x, y, ang = 0, s = 1) { // legionary scutum, red with a plain gold boss (no symbols)
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s);
  rr(-52, -80, 104, 160, 18, '#8e241f'); rr(-44, -72, 88, 144, 14, '#b8322a');
  rr(-44, -6, 88, 12, 2, '#d9a84a'); ell(0, 0, 16, 16, '#d9a84a');
  g.restore();
}
function javelin(x, y, ang = 0, len = 300) {
  g.save(); g.translate(x, y); g.rotate(ang);
  rr(-len / 2, -4, len, 8, 3, '#8a6238'); poly([[len / 2, -9], [len / 2 + 34, 0], [len / 2, 9]], '#9aa0a8');
  g.restore();
}
function fence(x, y, w = 520) {
  put(y, () => { for (let i = 0; i <= 4; i++) rr(x - w / 2 + i * w / 4 - 7, y - 190, 14, 190, 3, '#7a5636');
    rr(x - w / 2 - 10, y - 160, w + 20, 14, 3, '#8f6840'); rr(x - w / 2 - 10, y - 80, w + 20, 14, 3, '#8f6840'); });
}
function targetPost(x, y) {
  put(y, () => { cshadow(x, y + 2, 60, 0.25); rr(x - 8, y - 250, 16, 250, 3, '#6e4c2e');
    ell(x, y - 290, 62, 62, '#efe3c8'); ell(x, y - 290, 42, 42, '#b8322a'); ell(x, y - 290, 22, 22, '#efe3c8'); ell(x, y - 290, 8, 8, '#b8322a'); });
}
function goat(x, y, s = 1, o = {}) { // a funny cartoon goat: chubby body, stubby legs, big curved horns, beard, googly eyes
  put(y, () => { g.save(); g.translate(x, y); g.scale(s * (o.dir || 1), s);
    cshadow(0, 2, 120, 0.28);
    const chew = o.chew ? Math.sin(U * 10) : 0;
    const FUR = '#f1ebdd', FUR2 = '#d9d0bf', DARK = '#2a2320';
    // legs (stubby) with dark hooves
    for (const lx of [-58, -34, 36, 60]) { rr(lx - 9, -70, 18, 62, 7, FUR2); rr(lx - 10, -14, 20, 14, 4, '#4a3a30'); }
    // tail up
    poly([[-92, -128], [-118, -160], [-84, -118]], FUR2);
    // body
    ell(0, -112, 100, 62, FUR); ell(-6, -100, 76, 36, '#faf6ec');
    // neck
    poly([[50, -146], [66, -184], [104, -176], [92, -128]], FUR);
    const bob = o.chew ? chew * 3 : 0;
    g.save(); g.translate(96, -200 + bob); g.rotate(o.tilt ?? -0.08);
    // ears
    ell(-34, 6, 30, 12, FUR2, 0.35); ell(-30, 4, 22, 7, '#e8b8a8', 0.35);
    // horns: big curved
    g.lineWidth = 13; g.strokeStyle = '#9c8358'; g.lineCap = 'round';
    g.beginPath(); g.moveTo(-8, -30); g.quadraticCurveTo(-20, -86, -70, -78); g.stroke();
    g.beginPath(); g.moveTo(12, -32); g.quadraticCurveTo(6, -92, -44, -96); g.stroke();
    // head
    ell(0, 0, 50, 38, FUR); ell(44, 14, 28, 20, '#e9e1d0');
    // eyes: big googly, looking sideways
    for (const [ex0, r] of [[-8, 17], [26, 15]]) { ell(ex0, -8, r, r * 1.1, '#ffffff'); ell(ex0 + 6, -8, r * 0.5, r * 0.55, DARK); ell(ex0 + 9, -12, r * 0.18, r * 0.18, '#ffffff'); }
    // brow lines for a smug look
    line([[-22, -30], [4, -26]], 4, '#8a7a66'); line([[16, -28], [38, -30]], 4, '#8a7a66');
    // nose + mouth (chewing)
    ell(62, 8, 4, 3, DARK); ell(68, 12, 3, 2.5, DARK);
    line([[46, 24], [66, 24 + Math.abs(chew) * 5]], 3.5, '#6a5a4a');
    // beard
    poly([[52, 30], [44, 76], [66, 34]], '#e3d9c6'); poly([[50, 30], [56, 62], [62, 32]], '#f1ebdd');
    if (o.helmet) { // stolen legion helmet, sitting crookedly between the horns
      g.save(); g.translate(-2, -26); g.rotate(-0.12);
      P.blob([[-50, 8], [-46, -32], [0, -52], [46, -32], [50, 8]]); fill('#c49a3e');
      P.blob([[-40, 0], [-36, -28], [0, -44], [36, -28], [40, 0]]); fill('#d9b052');
      rr(-56, 2, 112, 13, 5, '#8a6a2a');
      poly([[-8, -50], [2, -104], [14, -50]], '#b8322a');
      g.restore();
    }
    g.restore();
    g.restore(); });
}
function cloudPuff(x, y, s = 1, o = {}) {
  g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha = o.a ?? 0.95;
  for (const [dx, dy, r] of [[-70, 10, 44], [-20, -16, 58], [40, -6, 50], [90, 14, 36], [10, 22, 50]]) ell(dx, dy, r, r * 0.8, '#ffffff');
  if (o.face) { ell(-16, 0, 6, 8, '#3a4a6a'); ell(26, 0, 6, 8, '#3a4a6a'); curve([-6, 22], [6, 14], [18, 22], 4, '#3a4a6a'); }
  g.restore();
}
