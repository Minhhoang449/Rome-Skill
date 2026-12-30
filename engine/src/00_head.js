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
import { globeZoomIn, whipArrive, dollyPushBlurCrowd, parallaxTrack, rackFocus, punchInCloseup, handheldDrift, establishingCrane, reactionPunch, slowLateralTrack, skyTilt, insertPush, horizonHold, flyover, createRhythm, bindPresetShot } from './camera_presets.js';
import * as BROLL from './broll.js';
import * as WW2 from './ww2_world.js';
import * as ERA from './era_worlds.js';
import { MEDIEVAL, VIKING, JAPAN, WILDWEST } from './era_worlds.js';
import * as COMEDY from './comedy.js';
import { LS, LE, BT, talker as talkerBase, lipOf, isTalking, speakerNow, snapZoomReaction, awkwardPauseHold, freezeFrameShot, twoShotWhipPan, cutawayGag, dialogueTwoShot } from './comedy.js';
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
/** COMEDY MODE: talker(speaker, sp, x, y, o) draws a dialogue character with lip sync from that speaker's own lines,
 *  comic expressions ('deadpan','side-eye','shocked','smug','sweat','panic') and registers the head for speech bubbles. Inert when comedy is off. */
const talker = (speaker, sp, x, y, o = {}) => talkerBase(actor, speaker, sp, x, y, o);
/** walk helper: walkTo(spec, a, b, t0, t1) -> { x, walk, view } with feet locked to distance (profile walk) */
