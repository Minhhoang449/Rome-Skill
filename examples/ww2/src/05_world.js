// ===== 05_world.js — WW2 D-Day Morning Cast & Look =====
// Uses the built-in neutral WW2 library (engine/web/ww2_world.js).
PROD.pack = 'history';
PROD.mood = 'history';
PROD.band = 'strings';
PROD.grade = 'film';

// Dress HERO as an ordinary US GI (olive jacket, M1 helmet, pack)
HERO = WW2.gi(1, { pack: true });

const SQUAD = [11, 22, 33, 44, 55].map((s) => WW2.gi(s, { pack: s % 2 === 1 }));
const TOMMIES = [12, 24, 36, 48].map((s) => WW2.tommy(s));
const LOOKOUT = WW2.german(71); // generic field-grey, no symbols
const OFFICERS = [15, 29, 43].map((s, i) => WW2.officer(s, i === 1 ? 'british' : 'allied'));
const NURSE1 = WW2.nurse(61);
const FAMILY = [81, 82, 83, 84].map((s) => WW2.civilian(s));
