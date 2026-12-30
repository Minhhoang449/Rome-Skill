// What If — shot list header. Every beat is tied to an SRT word time with T(i). Build: cat src/*.js > web/shots.js
import { g, cv, W, H, FPS, TAU, CAM, ST, setGrade, rays, clamp, lerp, ramp, smooth, easeOut, easeIn, easeIO, ovs, wob, hsh, rng, shade, rgba, P, fill, rr, ell, poly, blob, line, curve, vgrad, glow, cshadow, text, tw, FONT, begin, flush, back, put, front, light, glowL, dof, setCam, setFrame, toScreen, loadFonts, ui } from './core.js';
import * as C from './rig.js';
import { actor, walkTo, heroIn, heroFor, heroLook, HERO_MAINS, MOM, MOM_FIT, DAD, DETECTIVE, POLICE, FRIEND1, FRIEND2, KID1, KID2, TEACHER, DOCTOR, GRAN, SCIENTIST, extra, ancient, withTop, hand, spring } from './rig.js';
import * as S from './sets.js';
import { SET, fgPlant, fgBlock, table, chair, desk, plant, lamp, car, tree, bench, bus, vehicle, drive, wheel, basket, shoes, boxes, floorLamp, stool, wallFrames, stringLights, trafficLight, bicycle, planter, powerLine, sideTable, tv, trash, mug, books, laptop, stick, threadCoil, sharpStone, rockSlab, bow, arrow, deer, campfire, grass, acacia, bush, caveArt } from './sets.js';
import * as UI from './ui.js';
import { hud, bubble, title, chip, stamp, typed, rollNum, tally, chat, mark, clickCard, lens, impact, rules, label, note, neon, lowerThird, kinetic, sticker } from './ui.js';
import * as EXP from './explain.js';
import { EX, pickExplainer } from './explain.js';
import * as MAP from './maps.js';
import { WT, WE, DUR } from './words.js';
import { ENV, BRI, EHZ } from './env.js';
import * as CP from './camera_presets.js';
import { globeZoomIn, whipArrive, dollyPushBlurCrowd, parallaxTrack, rackFocus, punchInCloseup, handheldDrift, establishingCrane, reactionPunch, createRhythm, bindPresetShot } from './camera_presets.js';
import * as WW2 from './ww2_world.js';
await loadFonts(); await C.loadParts(); await MAP.loadMap();
// ---- production identity: ONE seed per video picks the hero's outfit, the colour grade, the text pack and the transition mix ----
const VIDEO_SEED = 11; // change per video (e.g. a number from the title) so every video looks different
const PROD = (() => { const r = (k) => hsh(VIDEO_SEED * 13.7 + k * 3.1);
  const grade = ['warm', 'golden', 'film', 'teal', 'cool', 'vivid', 'dusk', 'none'][Math.floor(r(1) * 8)], pack = ['classic', 'cinema', 'editorial', 'tech', 'bold', 'history', 'marker'][Math.floor(r(2) * 7)];
  const fancy = ['whip', 'push', 'iris', 'zoom', 'ink', 'blinds', 'leak', 'page', 'object', 'flash'].sort((a, b) => hsh(VIDEO_SEED + a.length * 7.1 + a.charCodeAt(1)) - hsh(VIDEO_SEED + b.length * 7.1 + b.charCodeAt(1))).slice(0, 4);
  return { grade, pack, fancy, mood: 'modern', band: null }; })(); // mood: modern|home|history|ancient|war|mystery|tech|science|travel|sad -> picks the music band (sound.py); band forces one
let HERO = heroFor(VIDEO_SEED); // let: 05_world may dress the hero for this story (HERO = heroIn({...}))
let TRN = 0; /** next transition from this video's mix: mostly hard cuts (reference), a signature move every ~3 shots, never the same twice running */
const nextTr = () => { TRN++; return TRN % 3 === 0 ? PROD.fancy[(TRN / 3) % PROD.fancy.length] : 'cut'; };
/** vanish / appear helpers for actor(): actor(sp, x, y, { ...vanish('poof', T(5), 0.6) }) */
const vanish = (kind, t0, dur = 0.6) => ({ vanish: { kind, t0, dur } }), appear = (kind, t0, dur = 0.6) => ({ vanish: { kind, t0, dur, rev: 1 } });
const T = (i) => WT[i], TE = (i) => WE[i];
let U = 0;
const SH = [], SFX = [], MUS = [], AMB = [];
C.setSfxHook((k, t, v) => reg(k, t, v)); UI.setUiSfx((k, t, v) => reg(k, t, v)); // automatic soft sounds: steps, cloth, claps, snores, text whooshes / pops
/** music energy cue (top level, story order): mus(T(i), 3). 0 silence, 1 almost nothing (a line people must really hear), 2 calm, 3 steady, 4 busier, 5 fullest.
 *  ONE band for the whole video (PROD.mood / PROD.band); cues only make it calmer or busier. */
const mus = (t, energy) => MUS.push([+(+t).toFixed(3), energy]);
/** place ambience override: amb(T(i), 'city'|'room'|'office'|'park'|'forest'|'savanna'|'cave'|'night'|'bus'|'sea'|'war'|'rain'|'crowd'|'none', db = -26). Without it the set picks one. */
const amb = (t, kind, dbv = -26) => AMB.push([+(+t).toFixed(3), kind, dbv]);
/** reg('pop', T(12)) inside a shot — the SAME time drives picture and sound. Call it UNCONDITIONALLY (not inside if/on()):
 *  sounds are collected once at load by a dry pass over every shot; during rendering reg() only returns the time. */
let COLLECT = false; const SEEN = new Set();
const reg = (k, ts, v = 1) => { if (COLLECT) (Array.isArray(ts) ? ts : [ts]).forEach((t) => { const key = k + '@' + (+t).toFixed(3); if (!SEEN.has(key)) { SEEN.add(key); SFX.push([+(+t).toFixed(3), k, v]); } }); return ts; };
/** shot(t0, cam, fn, o): cam {x,y,z, to:{x,y,z}} (eased move) or (u,p,dt)=>({x,y,z}); o.tr 'cut'|'flash'|'fade'; o.push (default 0.03) */
const shot = (t0, cam, fn, o = {}) => SH.push({ t0, cam, fn, ...o });
const cshot = bindPresetShot(shot);
const on = (t) => U >= t, rp = (a, b) => ramp(U, a, b), sm = (a, b) => smooth(ramp(U, a, b));
const talk = (a, b) => U >= a && U < b;
// narrator lip sync: ONLY the hero gets it (hsay). Other characters use talk windows + 'lip' only for their own quoted lines.
const envAt = (s, t) => { if (!s || !s.length) return 0; const x = clamp(t, 0, DUR - 0.05) * EHZ, i = Math.floor(x), f = x - i; return lerp(+s[i], +s[Math.min(s.length - 1, i + 1)], f) / 9; };
// lip sync: loudness envelope, gated by the SRT word windows (mouth closes between words), soft attack / faster release
const inWord = (t) => { let lo = 0, hi = WT.length - 1; while (lo <= hi) { const m = (lo + hi) >> 1; if (t < WT[m] - 0.04) hi = m - 1; else if (t > WE[m] + 0.03) lo = m + 1; else return 1; } return 0; };
const hsay = () => { const e = Math.max(envAt(ENV, U + 0.02), envAt(ENV, U + 0.05) * 0.85, envAt(ENV, U - 0.02) * 0.7), w = inWord(U + 0.02); return { lip: w ? clamp(e * 1.2) : e * 0.12, lipW: envAt(BRI, U + 0.02) }; };
/** NARRATOR MODE. In story scenes the hero is only a character (no hsay). Inside an explainer or map he becomes the narrator:
 *  presenter(t0, t1, { side: 'L'|'R', expr, armR, s }) draws him over the graphic, lip-synced to the voice. */
const presenter = (t0, t1, o = {}) => ui(() => { const k = easeOut(ramp(U, t0, t0 + 0.45)) * (1 - smooth(ramp(U, t1 - 0.3, t1))); if (k <= 0) return; const L = o.side === 'L', x = o.x ?? (L ? 250 : W - 250), y = (o.y ?? H + 30) + (1 - k) * 300, s = o.s ?? 1.05;
  g.save(); g.translate(x, y); g.scale(s, s); C.chr(HERO, { view: L ? 0.3 : -0.3, expr: typeof o.expr === 'function' ? o.expr() : o.expr || 'happy', armR: o.armR || [[t0, 'down'], [t0 + 0.5, L ? 'point' : 'show'], [t0 + 1.6, 'relax']], armL: o.armL || 'relax', ...hsay() }); g.restore(); });
const say = (a, b) => (U >= a && U < b ? { lip: 0.25 + 0.55 * Math.abs(Math.sin(U * 13)) * (0.6 + 0.4 * Math.sin(U * 5)) } : {});
/** framing like the reference: fr('full'|'medium'|'close'|'wide', x, y, s) -> camera {x,y,z} on an actor standing at (x,y) with scale s.
 *  wide = set establishing (z 1.0), full = head-to-toe (z 1.45, the default story shot), medium = waist up (z 2.0), close = head + shoulders (z 2.7) */
const fr = (kind, x, y, s = 1, dx = 0) => { const hc = y - 372 * s; if (kind === 'wide') return { x: x + dx, y: y - 420, z: 1 }; if (kind === 'full') return { x: x + dx, y: y - 385 / 1.45 - 40, z: 1.45 };
  if (kind === 'medium') return { x: x + dx, y: hc + 130 / 2.0, z: 2.0 }; return { x: x + dx, y: hc + 110 / 2.7, z: 2.7 }; };
/** expression by time: ex([[t, 'happy'], [t2, 'shock']]) */
const ex = (list) => { let e = list[0][1]; for (const [t, v] of list) if (U >= t) e = v; return e; };
/** walk helper: walkTo(spec, a, b, t0, t1) -> { x, walk, view } with feet locked to distance (profile walk) */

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
  rays(-1000,-1500,0.5,5,2200,'#fff2c4',0.14,U);
}

function crate(x, y, s = 1) {
  put(y, () => {
    g.save(); g.translate(x, y); g.scale(s, s);
    cshadow(0, 4, 120, 0.28);
    rr(-60, -100, 120, 100, 5, '#8f633c');
    line([[-50,-80],[50,-80]], 4, '#6e4626');
    g.restore();
  });
}

// Starter only. Replace with the episode's own shots, timed to script.txt.
{ const a=0;
  shot(a,{x:-160,y:-250,z:1.5,to:{x:-140,y:-265,z:1.75}},()=>{
    myVillage(); crate(180,165);
    actor(HERO,-160,175,{view:0.5,expr:'worried',armL:'open',armR:'open'});
  },{tr:'cut'});
}
{ const a=DUR*0.2;
shot(a, null, () => {
  MAP.map({
    t0: a, style: 'globe',
    cam: [[a, { at: [-10, 24], zoom: 0.95 }],
          [a + 1.2, { at: [31.1, 29.98], zoom: 2.15, dur: 1.2 }]], // [longitude, latitude]
    highlight: [{ c: 'Egypt', t0: a + 1.2, col: '#ffd23f', label: false }],
    cities: [{ at: 'Cairo', cap: 1, t0: a + 1.2 }],
    traffic: { ships: 3, planes: 0, cars: 0, people: 0 }
  });
  presenter(a + 0.08, DUR * 0.5, { side: 'L', expr: () => 'wow' });
}, { tr: 'cut' });

}
{ const a=DUR*0.5;
  shot(a,(u,p)=>({x:lerp(-200,200,smooth(p)),y:-300,z:1.3}),()=>{
    myVillage({dof:3}); crate(350,165);
    const w=walkTo(HERO,-300,0,a,{speed:120,endView:0.5});
    actor(HERO,w.x,175,{walk:w.walk,view:w.view,expr:'neutral'});
  },{tr:'whip'});
}
{ const a=DUR*0.75;
  shot(a,fr('medium',0,175),()=>{
    myVillage({dof:2+6*smooth(clamp((U-a)/2))}); crate(350,165);
    actor(HERO,0,175,{view:0.3,expr:ex([[a,'neutral'],[a+1,'wow']]),armR:[[a,'down'],[a+1,'point']]});
  },{tr:'push',punch:[[a+1,0.08]],shake:[[a+1.5,0.4,9]]});
}

// ======================= playback: camera governor + transition engine =======================
// Reference DNA: mostly HARD cuts (wide -> punch-in), slow 3% push per shot, shake only on impacts.
// On top of that each video gets its own transition mix (PROD.trs): flash, fade, whip, push, iris, zoom, ink, blinds, leak, page, object.
SH.sort((a, b) => a.t0 - b.t0);
const MAXZ = 3, PUSH = 0.03, TR = { cut: 0, flash: 0.14, fade: 0.35, whip: 0.3, push: 0.4, iris: 0.55, zoom: 0.4, ink: 0.5, blinds: 0.45, leak: 0.5, page: 0.55, object: 0.42 };
const endOf = (i) => (i + 1 < SH.length ? SH[i + 1].t0 : DUR);
// camera feel: cinematic ease (slow start, long soft landing) for moves, a barely-there handheld drift (o.drift, 0 = locked),
// punch-ins on beats (o.punch [[t, amount]] springs the zoom), and a soft settle after every cut
const camEase = (p) => { const q = clamp(p); return q < 0.35 ? 0.35 * Math.pow(q / 0.35, 2.2) * 0.62 / 0.35 : 0.62 + 0.38 * (1 - Math.pow(1 - (q - 0.35) / 0.65, 3)); };
function camOf(s, u, p) {
  if (!s.cam) return { x: 0, y: 0, z: 1 };
  let c;
  if (typeof s.cam === 'function') c = { ...s.cam(u, p, u - s.t0) };
  else { const a = s.cam, b = a.to || { ...a, z: a.z * (1 + (s.push ?? PUSH)) }, e = a.to ? camEase(p) : p; c = { x: lerp(a.x, b.x ?? a.x, e), y: lerp(a.y, b.y ?? a.y, e), z: lerp(a.z, b.z ?? a.z, e), r: lerp(a.r || 0, b.r ?? a.r ?? 0, e) }; }
  for (const [t, amt] of s.punch || []) c.z *= 1 + amt * C.spring(u - t, 16, 0.5);
  const dr = (s.drift ?? 1) * 7 / Math.max(1, c.z), ph = s.t0 * 3.1;
  c.x += dr * (Math.sin(u * 0.53 + ph) + 0.5 * Math.sin(u * 1.27 + ph * 2)); c.y += dr * 0.6 * (Math.sin(u * 0.71 + ph * 1.3) + 0.4 * Math.sin(u * 1.9 + ph));
  c.r = (c.r || 0) + (s.drift ?? 1) * 0.0016 * Math.sin(u * 0.43 + ph);
  const settle = 1 - C.spring(u - s.t0, 13, 0.55); c.z *= 1 + 0.012 * settle * (s.settle ?? 1);
  c.z = Math.min(MAXZ, c.z); return c;
}
const mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return [c, c.getContext('2d')]; };
const [A, ag] = mk(), [B, bg] = mk();
function drawShot(i, u) { const s = SH[i], p = clamp((u - s.t0) / Math.max(0.01, endOf(i) - s.t0)); U = u; C.setNow(u); S.setU(u); UI.setUI(u); EXP.setEX(u); MAP.setMU(u); if (typeof WW2 !== 'undefined') WW2.setWW2U(u); begin(); if (PROD.grade) setGrade(s.grade || PROD.grade); UI.setPack(s.pack || PROD.pack);
  const c = camOf(s, u, p); setCam(c); let sx = 0, sy = 0; for (const [t, d, a] of s.shake || []) { const [x, y] = impact(t, d, a); sx += x; sy += y; } CAM.sx = sx; CAM.sy = sy;
  if (s.grade) setGrade(s.grade); g.save(); s.fn(u, p, u - s.t0); g.restore(); flush(); }
window.renderFrame = (f) => { setFrame(f); const u = f / FPS; let i = SH.length - 1; while (i > 0 && SH[i].t0 > u + 1e-6) i--;
  const tr = SH[i].tr || 'cut', d = SH[i].trd ?? TR[tr] ?? 0, k = i > 0 && d > 0 ? clamp((u - SH[i].t0) / d) : 1;
  if (k >= 1 || tr === 'cut') { drawShot(i, u); return true; }
  if (tr === 'flash') { drawShot(i, u); g.fillStyle = `rgba(255,248,232,${0.92 * (1 - smooth(k))})`; g.fillRect(0, 0, W, H); return true; }
  if (tr === 'fade') { drawShot(k < 0.5 ? i - 1 : i, u); g.fillStyle = `rgba(6,6,10,${k < 0.5 ? smooth(k * 2) : smooth(2 - k * 2)})`; g.fillRect(0, 0, W, H); return true; }
  drawShot(i - 1, u); ag.clearRect(0, 0, W, H); ag.drawImage(cv, 0, 0); drawShot(i, u); bg.clearRect(0, 0, W, H); bg.drawImage(cv, 0, 0);
  const dir = SH[i].dir || 1; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  if (tr === 'whip' || tr === 'push') { const e = tr === 'whip' ? easeIO(k) : easeOut(k), bl = tr === 'whip' ? Math.sin(k * Math.PI) * 38 : 0; g.filter = bl > 1 ? `blur(${bl}px)` : 'none'; g.drawImage(A, -dir * W * e, 0); g.drawImage(B, dir * W * (1 - e), 0); g.filter = 'none'; }
  else if (tr === 'iris') { const [cx, cy] = SH[i].at || [W / 2, H / 2], Rm = Math.hypot(W, H); g.fillStyle = '#050508'; g.fillRect(0, 0, W, H); const r = k < 0.5 ? Rm * (1 - easeIn(k * 2)) : Rm * easeOut(k * 2 - 1); g.save(); g.beginPath(); g.arc(cx, cy, Math.max(1, r), 0, TAU); g.clip(); g.drawImage(k < 0.5 ? A : B, 0, 0); g.restore(); }
  else if (tr === 'zoom') { const e = easeIn(Math.min(1, k * 1.6)); g.save(); g.translate(W / 2, H / 2); g.scale(1 + e * 1.6, 1 + e * 1.6); g.filter = `blur(${e * 18}px)`; g.globalAlpha = 1 - smooth(k * 1.4); g.drawImage(A, -W / 2, -H / 2); g.restore(); g.save(); g.translate(W / 2, H / 2); const s2 = lerp(1.25, 1, easeOut(k)); g.scale(s2, s2); g.globalAlpha = smooth(k * 1.6 - 0.3); g.filter = `blur(${(1 - k) * 10}px)`; g.drawImage(B, -W / 2, -H / 2); g.restore(); g.filter = 'none'; g.globalAlpha = 1; }
  else if (tr === 'ink') { g.drawImage(A, 0, 0); g.save(); g.beginPath(); const [cx, cy] = SH[i].at || [W * 0.15, H * 0.85], r = easeIn(k) * Math.hypot(W, H) * 1.1; for (let j = 0; j <= 64; j++) { const an = j / 64 * TAU, rr2 = r * (0.86 + 0.14 * Math.sin(an * 7 + 1.3) * Math.sin(an * 3)); j ? g.lineTo(cx + Math.cos(an) * rr2, cy + Math.sin(an) * rr2) : g.moveTo(cx + Math.cos(an) * rr2, cy + Math.sin(an) * rr2); } g.closePath(); g.clip(); g.drawImage(B, 0, 0); g.restore(); }
  else if (tr === 'blinds') { g.drawImage(A, 0, 0); const n = 9, bh = H / n; for (let j = 0; j < n; j++) { const kk = easeOut(clamp(k * 1.6 - j * 0.06)); g.save(); g.beginPath(); g.rect(0, j * bh + bh / 2 * (1 - kk), W, bh * kk); g.clip(); g.drawImage(B, 0, 0); g.restore(); } }
  else if (tr === 'leak') { g.drawImage(A, 0, 0); g.globalAlpha = smooth(k); g.drawImage(B, 0, 0); g.globalAlpha = 1; g.save(); g.globalCompositeOperation = 'screen'; const lx = lerp(-W * 0.3, W * 1.3, k), a = Math.sin(k * Math.PI); for (const [dx, c, r] of [[0, '255,150,60', 900], [300, '255,90,120', 700], [-200, '255,230,160', 600]]) { const gr = g.createRadialGradient(lx + dx, H * 0.4, 0, lx + dx, H * 0.4, r); gr.addColorStop(0, `rgba(${c},${0.8 * a})`); gr.addColorStop(1, `rgba(${c},0)`); g.fillStyle = gr; g.fillRect(0, 0, W, H); } g.restore(); }
  else if (tr === 'page') { g.drawImage(B, 0, 0); const e = easeIn(k), fx = W * (1 - e); g.save(); g.beginPath(); g.rect(0, 0, fx, H); g.clip(); g.drawImage(A, 0, 0); g.restore(); const sw = 120 * (1 - e) + 20, gr = g.createLinearGradient(fx - sw, 0, fx + sw * 0.6, 0); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(0.6, 'rgba(0,0,0,.35)'); gr.addColorStop(0.62, 'rgba(255,255,255,.5)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(fx - sw, 0, sw * 1.6, H); }
  else if (tr === 'object') { const e = easeIO(k), x = lerp(W * 1.3, -W * 0.5, e) * (dir > 0 ? 1 : -1) + (dir > 0 ? 0 : W); g.drawImage(e < 0.5 ? A : B, 0, 0); g.save(); g.filter = 'blur(26px)'; g.fillStyle = SH[i].occ || '#151218'; g.beginPath(); g.ellipse(x, H * 0.55, W * 0.32, H * 0.9, 0.06, 0, TAU); g.fill(); g.restore(); g.filter = 'none'; }
  else g.drawImage(B, 0, 0);
  return true; };
// sound dry pass (reg() inside shots) + the place each shot is set in (automatic ambience), then expose to the renderer
const AMBK = { bedroom: 'room', kitchen: 'room', living: 'room', hallway: 'room', office: 'office', street: 'city', busstop: 'city', park: 'park', businside: 'bus', savanna: 'savanna', forest: 'forest', cave: 'cave', rome: 'town' };
const AUTO = []; COLLECT = true; for (let i = 0; i < SH.length; i++) { S.SETINFO.name = null; drawShot(i, SH[i].t0 + 0.01); const n = S.SETINFO.name; let k = n ? AMBK[n] || 'room' : 'none'; if (k === 'room' && (S.SETINFO.tod === 'night')) k = 'night'; if (!AUTO.length || AUTO[AUTO.length - 1][1] !== k) AUTO.push([+SH[i].t0.toFixed(3), k, k === 'room' || k === 'office' ? -30 : -26]); } COLLECT = false;
// transitions: a soft whoosh only on the moving ones (sound-kit rule: never a whoosh on every transition)
for (const s of SH) { const k = { whip: 'whoosh', push: 'whoosh', object: 'whoosh', page: 'page' }[s.tr]; if (k && s.t0 > 0.05) SFX.push([+(s.t0).toFixed(3), k, 0.5]); }
SFX.sort((a, b) => a[0] - b[0]);
window.SFX = SFX; window.SOUND = { sfx: SFX, music: MUS.sort((a, b) => a[0] - b[0]), amb: AMB.length ? AMB.sort((a, b) => a[0] - b[0]) : AUTO, mood: PROD.mood, band: PROD.band, seed: VIDEO_SEED };
window.SHOTS = SH.map((s) => s.t0); window.TOTAL = Math.round(DUR * FPS); window.ready = true;
