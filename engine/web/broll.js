import { periodDetail } from './period_details.js';
// Documentary B-roll & Environment Shot Library for Alix2D What-If Kit.
// Pure flat 2D parallax environments, weather passes, map inserts, and macro object inserts
// designed to read strongly with NO characters (or only tiny incidental distant figures).
// Keep every shot tasteful and neutral: no gore, no Nazi symbols, no national war insignia.
import {
  g, W, H, TAU, ST, CAM, tw, clamp, lerp, smooth, easeOut, easeIO, hsh, rng, shade, rgba,
  P, fill, rr, ell, poly, blob, line, curve, vgrad, glow, cshadow, text, FONT,
  back, put, front, light, glowL, ui, dof, rays, markBroll,
} from './core.js';
import * as MAP from './maps.js';
import { bomberPlane } from './silence.js';
import { silenceBeat as drawBeat } from './silence.js';
export * as actionKit from './action/index.js';
import { historySet } from './history_scenes.js';
import { historyScenes } from './history_catalog.js';
export { sceneSign, sceneCrate, drawPlaque } from './signage.js';

let U = 0;
export const setBrollU = (t) => (U = t);
function shotTiming(o = {}) {
  const c = ST.timing;
  const t0 = o.t0 ?? c?.t0 ?? 0;
  const dur = Math.max(0.1, o.dur ?? c?.dur ?? 3);
  return { t0, dur, elapsed: U - t0, p: clamp((U - t0) / dur) };
}

const SKY = {
  dawn:     { sky: ['#324460', '#db9b74'], haze: '#9c8a92', tint: '#8d96ad', sun: '#f9c28b', ground: '#4f5547' },
  morning:  { sky: ['#4d7394', '#cad7de'], haze: '#99a8b2', tint: null,      sun: '#fff4d4', ground: '#5c664c' },
  day:      { sky: ['#3f6f9c', '#bfd9eb'], haze: '#93aec0', tint: null,      sun: '#fff7de', ground: '#63704d' },
  overcast: { sky: ['#49545f', '#a2acb3'], haze: '#7c868e', tint: '#8c97a3', sun: '#dde3e8', ground: '#53584f' },
  dusk:     { sky: ['#2b314a', '#bd6c4c'], haze: '#7d5f68', tint: '#7b606e', sun: '#f49558', ground: '#44413e' },
  night:    { sky: ['#0e1729', '#253856'], haze: '#1e2c44', tint: '#465878', sun: null,      ground: '#222830' },
  desert:   { sky: ['#3c6794', '#f0cf99'], haze: '#d8b482', tint: null,      sun: '#fff1c1', ground: '#c89e64' },
};
const pal = (tod = 'morning') => SKY[tod] || SKY.morning;
const vrect = (x, y, w, h, c0, c1) => { P.rr(x, y, w, h, 0); vgrad(y, y + h, c0, c1); };

function mixHex(a, b, k) {
  const p = (s) => [parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16)];
  const [r1, g1, b1] = p(a), [r2, g2, b2] = p(b);
  const h = (v) => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0');
  return '#' + h(lerp(r1, r2, k)) + h(lerp(g1, g2, k)) + h(lerp(b1, b2, k));
}

function drawSky(tod = 'morning', o = {}) {
  const c = pal(tod);
  back(() => {
    vrect(-2600, -1400, 5200, 2200, c.sky[0], c.sky[1]);
    if (tod === 'night') {
      const r = rng(41);
      for (let i = 0; i < 65; i++) {
        const sx = -1900 + r() * 3800, sy = -1100 + r() * 980;
        const twk = 0.35 + 0.65 * Math.abs(Math.sin(U * (1.2 + r() * 2) + i));
        ell(sx, sy, 1.5 + r() * 2, 1.5 + r() * 2, rgba('#eef4ff', twk * 0.8));
      }
      if (o.moon !== false) {
        const mx = o.moonX ?? 540, my = o.moonY ?? -430;
        glow(mx, my, 170, '#9db8e6', 0.25);
        ell(mx, my, 42, 42, '#e8effa');
        ell(mx + 12, my - 6, 36, 36, c.sky[0]);
      }
    } else if (c.sun && o.sun !== false) {
      const sx = o.sunX ?? 420, sy = o.sunY ?? (tod === 'dawn' || tod === 'dusk' ? -150 : -380);
      glow(sx, sy, tod === 'dawn' || tod === 'dusk' ? 380 : 280, c.sun, tod === 'overcast' ? 0.22 : 0.45);
      ell(sx, sy, tod === 'dawn' || tod === 'dusk' ? 68 : 50, tod === 'dawn' || tod === 'dusk' ? 68 : 50, c.sun);
      if (o.rays !== false && tod !== 'overcast') {
        rays(sx, sy, 0.42, 7, 1500, c.sun, 0.11, U);
      }
    }
  }, { par: 0 });
  if (c.tint && o.applyTint !== false) ST.tint = c.tint;
  return c;
}

function drawClouds(tod = 'morning', speed = 22, count = 10, seed = 11, yMin = -620, yMax = -180) {
  const col = tod === 'night' ? '#2c3d59' : tod === 'dusk' ? '#c98068' : tod === 'dawn' ? '#e8b99a' : tod === 'overcast' ? '#8c969e' : '#f4f6f8';
  const alpha = tod === 'overcast' ? 0.65 : tod === 'night' ? 0.45 : 0.52;
  back(() => {
    const r = rng(seed);
    for (let i = 0; i < count; i++) {
      const base = -2200 + r() * 4400;
      const x = ((base + U * speed * (0.6 + r() * 0.8) + 2400) % 4800) - 2400;
      const y = yMin + r() * (yMax - yMin);
      const w = 150 + r() * 260, h = 34 + r() * 44;
      ell(x, y, w, h, rgba(col, alpha));
      ell(x - w * 0.35, y + h * 0.18, w * 0.62, h * 0.72, rgba(col, alpha * 0.9));
      ell(x + w * 0.36, y + h * 0.2, w * 0.58, h * 0.68, rgba(col, alpha * 0.85));
    }
  }, { par: 0.14 });
}

/** Reusable animated atmospheric weather overlay: rain | snow | fog | smoke | dust | embers */
export function weatherOverlay(weather, strength = 1) {
  if (!weather || weather === 'none') return;
  const k = clamp(strength, 0.2, 1.5);
  if (weather === 'rain') {
    front(() => {
      const n = Math.round(95 * k);
      g.strokeStyle = 'rgba(210,226,242,0.34)';
      g.lineWidth = 2;
      g.beginPath();
      for (let i = 0; i < n; i++) {
        const rx = ((hsh(i * 19.3) * 3200 - U * 260) % 3200 + 3200) % 3200 - 1600;
        const ry = ((hsh(i * 31.7) * 1800 + U * 1150) % 1800) - 900;
        g.moveTo(rx, ry);
        g.lineTo(rx - 14, ry + 56);
      }
      g.stroke();
    }, { par: 1.15, blur: 0 });
  } else if (weather === 'snow') {
    front(() => {
      const n = Math.round(70 * k);
      for (let i = 0; i < n; i++) {
        const sx = ((hsh(i * 13.7) * 3000 + Math.sin(U * 1.4 + i) * 60 - U * 55) % 3000 + 3000) % 3000 - 1500;
        const sy = ((hsh(i * 29.1) * 1600 + U * (130 + (i % 5) * 28)) % 1600) - 800;
        const rad = 3 + (i % 4) * 1.8;
        ell(sx, sy, rad, rad, 'rgba(245,250,255,0.68)');
      }
    }, { par: 1.1, blur: 2 });
  } else if (weather === 'fog' || weather === 'mist') {
    front(() => {
      for (let i = 0; i < 6; i++) {
        const fx = ((i * 760 + U * (22 + (i % 3) * 9)) % 4600) - 2300;
        const fy = 120 + (i % 3) * 110;
        ell(fx, fy, 980, 95, rgba('#d8e0e6', 0.11 * k));
      }
    }, { par: 0.85, blur: 26 });
  } else if (weather === 'smoke') {
    front(() => {
      for (let i = 0; i < 10; i++) {
        const phase = (U * 0.22 + i * 0.37) % 1;
        const sx = -1200 + i * 280 + phase * 220;
        const sy = 140 - phase * 420;
        const r = 90 + phase * 180;
        ell(sx, sy, r * 1.3, r * 0.72, rgba('#4e4c49', 0.24 * (1 - phase) * k));
      }
    }, { par: 0.85, blur: 16 });
  } else if (weather === 'dust') {
    front(() => {
      for (let i = 0; i < 36; i++) {
        const dx = ((hsh(i * 17.1) * 2800 + U * (95 + (i % 5) * 20)) % 2800) - 1400;
        const dy = -420 + hsh(i * 43.3) * 860 + Math.sin(U * 1.6 + i) * 18;
        ell(dx, dy, 3.5 + (i % 3) * 2, 2.5 + (i % 3) * 1.5, rgba('#f5deb3', 0.35 * k));
      }
    }, { par: 1.08, blur: 2 });
  } else if (weather === 'embers') {
    glowL(() => {
      for (let i = 0; i < 28; i++) {
        const phase = (U * 0.45 + hsh(i * 11.3)) % 1;
        const ex = -1100 + hsh(i * 23.9) * 2200 + Math.sin(U * 2.5 + i) * 55;
        const ey = 320 - phase * 920;
        ell(ex, ey, 3.5, 3.5, rgba('#ff9d3b', 0.85 * (1 - phase) * k));
      }
    });
  }
}

/** Small cartoon location / date title card (screen space), shared by every era. */
export function locationCard(titleStr, subStr = '', o = {}) {
  if (!titleStr) return;
  ui(() => {
    const pos = o.pos || 'bl'; // bl | tl | center
    const x = pos === 'center' ? W / 2 : 96;
    const y = pos === 'center' ? H * 0.5 : pos === 'tl' ? 110 : H - 125;
    const align = pos === 'center' ? 'center' : 'left';
    const alpha = o.alpha ?? 0.94;
    const inkColor = '#1d1420';
    g.save();
    g.globalAlpha = alpha;

    const font = FONT.hand || FONT.bub;
    let titleSize = o.size || 46, subSize = 32;
    if (pos !== 'center') {
      // Same footprint as before: the former outer accent stripe now sits inside the frame.
      const left = x - 16, top = y - 52;
      const w = Math.max(380, titleStr.length * 24 + 44) + 2;
      const h = subStr ? 94 : 62;
      const right = left + w, bottom = top + h;
      const frame = () => {
        g.beginPath();
        g.moveTo(left + 19, top + 1);
        g.bezierCurveTo(left + w * .32, top - 1, left + w * .69, top + 2, right - 18, top - 1);
        g.bezierCurveTo(right - 5, top - 1, right + 2, top + 5, right + 1, top + 18);
        g.bezierCurveTo(right - 1, top + h * .43, right + 2, bottom - 27, right, bottom - 17);
        g.bezierCurveTo(right - 1, bottom - 4, right - 8, bottom + 1, right - 21, bottom);
        g.bezierCurveTo(left + w * .64, bottom + 2, left + w * .29, bottom - 2, left + 18, bottom + 1);
        g.bezierCurveTo(left + 5, bottom + 1, left - 1, bottom - 5, left, bottom - 19);
        g.bezierCurveTo(left + 2, top + h * .52, left - 2, top + 30, left + 1, top + 20);
        g.bezierCurveTo(left + 1, top + 6, left + 7, top, left + 19, top + 1);
        g.closePath();
      };
      g.lineJoin = 'round'; g.lineCap = 'round';
      g.save();
      g.translate(3, 4);
      frame(); g.fillStyle = 'rgba(29,20,32,0.45)'; g.fill();
      g.restore();
      frame();
      g.fillStyle = '#58483d'; g.fill();
      g.lineWidth = 5; g.strokeStyle = inkColor; g.stroke();

      // Hand-drawn yellow accent, contained within the cartoon frame.
      g.beginPath();
      g.moveTo(left + 14, top + 15);
      g.quadraticCurveTo(left + 11.5, top + h * .5, left + 13.5, bottom - 15);
      g.lineWidth = 8; g.strokeStyle = o.accent || '#f0c65e'; g.stroke();

      const available = right - (x + 12) - 13;
      const titleWidth = tw(titleStr, titleSize, font, .5, '700');
      if (!o.size && titleWidth > available) titleSize *= available / titleWidth;
      if (subStr) {
        const subWidth = tw(subStr, subSize, font, .3, '600');
        if (subWidth > available) subSize *= available / subWidth;
      }
    }
    text(titleStr, x + (pos === 'center' ? 0 : 12), y - (subStr ? 15 : 19), titleSize, '#fff4da', { font, w: '700', align, sp: .5, stroke: false, shadow: pos === 'center' });
    if (subStr) {
      text(subStr, x + (pos === 'center' ? 0 : 12), y + 23, subSize, '#f4e5c6', { font, w: '600', align, sp: .3, stroke: false, shadow: pos === 'center' });
    }
    g.restore();
  });
}

// ============================================================================
// 1. GENERIC B-ROLL (EVERY ERA)
// ============================================================================

/** Multi-layer parallax landscape establishing pan with weather & optional road/river. */
export function landscapePan(o = {}) {
  markBroll('landscapePan');
  const tod = o.tod || 'morning';
  const c = drawSky(tod, o);
  drawClouds(tod, 18 * (o.motion ?? 1), 9, o.seed || 14);
  if (o.dof) dof(o.dof);

  const farCol = o.farCol || mixHex(c.haze, '#394652', 0.35);
  const midCol = o.midCol || mixHex(c.ground, c.haze, 0.38);
  const nearCol = o.nearCol || shade(c.ground, -0.18);

  // Far mountain ridge
  back(() => {
    const pts = [[-2600, 420]];
    for (let x = -2600; x <= 2600; x += 260) {
      const h = -190 - hsh(x * 0.01 + (o.seed || 3)) * 180;
      pts.push([x, h]);
    }
    pts.push([2600, 420]);
    poly(pts, farCol);
  }, { par: 0.22 });

  // Midground rolling hills + distant treeline
  back(() => {
    const pts = [[-2600, 520]];
    for (let x = -2600; x <= 2600; x += 220) {
      pts.push([x, -40 + Math.sin(x * 0.0022 + (o.seed || 1)) * 70]);
    }
    pts.push([2600, 520]);
    poly(pts, midCol);
    // Distant river glint
    if (o.river !== false) {
      poly([[-2400, 88], [2400, 62], [2400, 128], [-2400, 150]], rgba(mixHex(c.sky[1], '#7aa3bf', 0.5), 0.55));
    }
  }, { par: 0.48 });

  // Near meadow + silhouettes of trees / bushes
  back(() => {
    rr(-2600, 115, 5200, 950, 0, nearCol);
    for (let x = -2000; x <= 2000; x += 340) {
      const j = (hsh(x * 0.03) - 0.5) * 90;
      const th = 120 + hsh(x * 0.07) * 90;
      rr(x + j - 8, 125 - th * 0.45, 16, th * 0.5, 4, shade(nearCol, -0.35));
      ell(x + j, 125 - th * 0.65, 54, 48, shade(nearCol, -0.22));
    }
    // Incidental distant birds
    for (let i = 0; i < 5; i++) {
      const bx = -900 + ((U * 48 + i * 380) % 2400);
      const by = -240 + Math.sin(U * 2 + i) * 28 + (i % 3) * 35;
      const flap = Math.sin(U * 7 + i * 1.4) * 6;
      line([[bx - 12, by - flap], [bx, by], [bx + 12, by - flap]], 2, rgba('#2a2d34', 0.55));
    }
  }, { par: 0.82 });

  // Soft foreground grass / foliage silhouette
  front(() => {
    for (let x = -1800; x <= 1800; x += 280) {
      ell(x, 440, 190, 95, shade(nearCol, -0.45));
    }
  }, { par: 1.25, blur: 12 });

  weatherOverlay(o.weather, o.weatherStrength ?? 1);
  if (o.location) locationCard(o.location, o.sub || '');
}

/** Sky pass with layered drifting clouds and optional time-lapse sun-to-night sweep. */
export function skyPass(o = {}) {
  markBroll('skyPass');
  const timelapse = !!o.timelapse;
  const k = timelapse ? clamp((U * (o.speed || 0.18)) % 1) : 0;
  const tod = o.tod || 'dusk';
  if (o.dof) dof(o.dof);

  back(() => {
    if (timelapse) {
      const top = k < 0.5 ? mixHex('#3f6f9c', '#2b314a', k * 2) : mixHex('#2b314a', '#0e1729', (k - 0.5) * 2);
      const bot = k < 0.5 ? mixHex('#bfd9eb', '#c86f4d', k * 2) : mixHex('#c86f4d', '#243552', (k - 0.5) * 2);
      vrect(-2600, -1400, 5200, 2400, top, bot);
      const sunX = lerp(-620, 620, k);
      const sunY = -460 + Math.pow(k * 2 - 0.7, 2) * 380;
      if (k < 0.78) {
        const sc = mixHex('#fff3c4', '#f27c44', clamp(k * 1.3));
        glow(sunX, sunY, 360, sc, 0.55 * (1 - k * 0.6));
        ell(sunX, sunY, 64, 64, sc);
      }
      if (k > 0.45) {
        const sa = clamp((k - 0.45) / 0.45);
        const r = rng(73);
        for (let i = 0; i < 70; i++) {
          ell(-1800 + r() * 3600, -1000 + r() * 900, 2, 2, rgba('#eef5ff', sa * (0.4 + r() * 0.6)));
        }
      }
    } else {
      const c = pal(tod);
      vrect(-2600, -1400, 5200, 2400, c.sky[0], c.sky[1]);
      if (c.sun) {
        const sx = o.sunX ?? 340, sy = o.sunY ?? -210;
        glow(sx, sy, 420, c.sun, 0.5);
        ell(sx, sy, 72, 72, c.sun);
        rays(sx, sy, 0.42, 8, 1700, c.sun, 0.12, U);
      }
    }
  }, { par: 0 });

  drawClouds(timelapse ? (k > 0.65 ? 'night' : 'dusk') : tod, 36 * (o.motion ?? 1), 14, o.seed || 29, -760, -40);

  // Low silhouetted horizon band so skyTilt lands cleanly
  back(() => {
    const pts = [[-2600, 720]];
    for (let x = -2600; x <= 2600; x += 240) {
      pts.push([x, 150 + Math.sin(x * 0.003) * 45 + (hsh(x * 0.02) - 0.5) * 35]);
    }
    pts.push([2600, 720]);
    poly(pts, timelapse && k > 0.6 ? '#141a24' : '#262b34');
  }, { par: 0.42 });

  weatherOverlay(o.weather, o.weatherStrength ?? 0.9);
  if (o.location) locationCard(o.location, o.sub || '');
}

/** Documentary map insert with animated campaign arrows / routes (reuses maps.js, NO presenter!). */
export function mapInsert(o = {}) {
  markBroll('mapInsert');
  const t0 = o.t0 ?? 0;
  const dur = o.dur ?? 3.2;
  const style = o.style || 'war';
  const from = o.from || 'London';
  const to = o.to || 'Normandy';
  const camStart = o.camStart || { at: from, zoom: o.z0 ?? 3.2 };
  const camEnd = o.camEnd || { at: to, zoom: o.z1 ?? 5.0, dur: dur * 0.85 };
  const rawArrows = o.arrows || [[from, to]];
  const routes = rawArrows.map((pair, idx) => ({
    kind: o.routeKind || 'arrow',
    path: pair,
    t0: t0 + 0.15 + idx * 0.25,
    t1: t0 + Math.min(dur * 0.85, 1.5 + idx * 0.25),
    w: o.arrowW || 34,
    col: o.arrowCol || (style === 'war' ? '#d9483b' : '#b83b2a'),
  }));
  const cities = o.cities || [
    { at: from, name: typeof from === 'string' ? from : '', t0 },
    { at: to, name: typeof to === 'string' ? to : '', cap: 1, t0: t0 + 0.35 },
  ];
  MAP.map({
    t0,
    style,
    cam: [[t0, camStart], [t0 + 0.1, camEnd]],
    routes,
    cities,
    highlight: o.highlight || [],
    fronts: o.fronts || [],
    units: o.units || [],
    title: o.title ? { text: o.title, sub: o.sub || '', t0: t0 + 0.2 } : undefined,
    traffic: o.traffic || { ships: 4, planes: style === 'war' ? 3 : 0, cars: 0, people: 0 },
  });
}

const DOCUMENTS = new Set(['letter', 'postcard', 'scroll', 'papyrus', 'note', 'typed', 'telegram', 'parchment']);
const warnedDocuments = new Set();

/** Readable document insert. text: string | string[] | { date, title, salutation, body, closing, signature } */
function drawDocument(obj, o, timing) {
  let content = o.text ?? o.label;
  if (typeof content === 'string' || Array.isArray(content)) content = { body: content };
  content = { ...(content || {}) };
  for (const k of ['date', 'salutation', 'body', 'closing', 'signature']) if (o[k] != null && content[k] == null) content[k] = o[k];

  const typed = o.typed || obj === 'typed' || obj === 'telegram';
  const fontOpt = o.font || content.font || (typed ? 'type' : ['scroll', 'parchment', 'papyrus'].includes(obj) ? 'book' : 'hand');
  const font = FONT[fontOpt] || fontOpt;
  const weight = font === FONT.hand ? '700' : '400';
  const ink = o.ink || '#211b17';
  const blocks = [];
  const add = (v, align = 'left') => {
    if (v == null || v === '') return;
    for (const part of (Array.isArray(v) ? v : [v])) {
      for (const lineStr of String(part).split('\n')) {
        if (lineStr.trim()) blocks.push({ text: lineStr.trim(), align });
      }
    }
  };
  add(content.date, 'right');
  add(content.title, 'center');
  add(content.salutation);
  add(content.body ?? content.lines);
  add(content.closing, 'right');
  add(content.signature, 'right');
  if (!blocks.length && !warnedDocuments.has(obj)) {
    warnedDocuments.add(obj);
    console.warn('BROLL.objectInsert (' + obj + '): provide script-relevant text; no placeholder writing is drawn.');
  }

  const scroll = ['scroll', 'papyrus', 'parchment'].includes(obj);
  const paperW = 1510, paperH = 850;
  const outer = 48;
  const padX = scroll ? 105 : 90, padY = 48;
  const maxW = paperW - padX * 2;
  const maxH = paperH - padY * 2 - (scroll ? 8 : 0);

  function layout(size) {
    const out = [];
    for (const bl of blocks) {
      let cur = '';
      const push = () => { if (cur) out.push({ ...bl, text: cur }); cur = ''; };
      for (let word of bl.text.split(/\s+/)) {
        const candidate = cur ? cur + ' ' + word : word;
        if (tw(candidate, size, font, 0, weight) <= maxW) { cur = candidate; continue; }
        push();
        while (word && tw(word, size, font, 0, weight) > maxW) {
          let n = 1;
          while (n < word.length && tw(word.slice(0, n + 1), size, font, 0, weight) <= maxW) n++;
          out.push({ ...bl, text: word.slice(0, n) });
          word = word.slice(n);
        }
        cur = word;
      }
      push();
    }
    return out;
  }
  let size = Math.min(140, o.fontSize || (typed ? 86 : font === FONT.hand ? 108 : 88));
  let lines = layout(size);
  while (lines.length * size * 1.08 > maxH && size > 32) {
    size -= 2;
    lines = layout(size);
  }
  if (size < 64 && !warnedDocuments.has(obj + ':small')) {
    warnedDocuments.add(obj + ':small');
    console.warn('BROLL.objectInsert: too much text for comfortable phone reading; shorten the insert text.');
  }

  // Keep the whole document in frame while allowing a gentle push over the moving background.
  const angle = o.angle ?? -0.035;
  const target = lerp(0.96, 1.065, smooth(timing.p));
  g.translate(CAM.x, CAM.y);
  if (CAM.r) g.rotate(-CAM.r);
  g.scale(target / Math.max(0.1, CAM.z), target / Math.max(0.1, CAM.z));
  g.rotate(angle);

  const L = -paperW / 2, R = paperW / 2, Tp = -paperH / 2, B = paperH / 2;
  rr(L + 18, Tp + 22, paperW, paperH, 12, 'rgba(0,0,0,.36)');
  if (scroll) {
    rr(L, Tp, paperW, paperH, 8, '#e8d3a6');
    rr(L + 12, Tp + 10, paperW - 24, paperH - 20, 6, obj === 'papyrus' ? '#f1dfb4' : '#f4e6c3');
    for (const x of [L, R]) {
      rr(x - outer / 2, Tp - 16, outer, paperH + 32, 20, '#a98450');
      rr(x - outer / 2 + 9, Tp - 12, 15, paperH + 24, 7, '#d9bb86');
    }
  } else {
    rr(L, Tp, paperW, paperH, 10, obj === 'postcard' ? '#d8c49e' : '#e5d8ba');
    rr(L + 8, Tp + 8, paperW - 16, paperH - 16, 8, '#fbf3df');
    if (obj === 'postcard') {
      g.strokeStyle = '#a95043'; g.lineWidth = 4; g.strokeRect(L + 24, Tp + 24, paperW - 48, paperH - 48);
    } else {
      
    }
    poly([[R - 48, B], [R, B], [R, B - 48]], '#d6c8a8');
  }

  // Optional sequential write-on, synchronized to the current shot.
  const reveal = o.writeOn ?? content.writeOn ?? false;
  const cfg = reveal && typeof reveal === 'object' ? reveal : {};
  const delay = cfg.delay ?? Math.min(0.08, timing.dur * 0.04);
  const duration = Math.max(0.05, cfg.duration ?? Math.max(0.1, timing.dur * 0.76 - delay));
  const progress = reveal ? clamp((timing.elapsed - delay) / duration) : 1;
  const step = Math.min(size * 1.22, maxH / Math.max(1, lines.length));
  const top = -((lines.length - 1) * step) / 2;

  lines.forEach((ln, i) => {
    const k = reveal ? clamp(progress * lines.length - i) : 1;
    if (k <= 0) return;
    const y = top + i * step;
    const width = tw(ln.text, size, font, 0, weight);
    const x = ln.align === 'right' ? R - padX - width : ln.align === 'center' ? -width / 2 : L + padX;
    g.save();
    if (k < 1) {
      g.beginPath(); g.rect(x - 8, y - size * .72, (width + 16) * k, size * 1.44); g.clip();
    }
    text(ln.text, x, y, size, ink, { font, w: weight, align: 'left', stroke: false, shadow: false });
    g.restore();
  });
}

/** Close-up object insert on a wooden table, stone, or muddy ground with soft DOF & light flicker. */
export function objectInsert(o = {}) {
  markBroll('objectInsert:' + (o.object || 'letter'));
  const obj = o.object || 'letter';
  const timing = shotTiming(o);
  const surface = o.surface || (obj === 'helmet' ? 'mud' : 'wood');
  const flicker = o.flicker !== false ? (0.88 + 0.12 * Math.sin(U * 9.3) * Math.cos(U * 4.1)) : 1;
  if (o.dof) dof(o.dof);

  // Soft out-of-focus background surface
  back(() => {
    if (surface === 'mud') {
      vrect(-2200, -1200, 4400, 2400, '#3a342c', '#25211c');
      for (let i = 0; i < 24; i++) {
        ell(-1100 + hsh(i * 13.1) * 2200, -520 + hsh(i * 29.7) * 1040, 120 + (i % 4) * 65, 55 + (i % 3) * 30, rgba('#1b1814', 0.32));
      }
      // Rain puddle sheen
      ell(260, 185, 420, 120, rgba('#6b7e8f', 0.18));
      const rp = (U * 0.9) % 1;
      g.strokeStyle = rgba('#c7d6e2', 0.35 * (1 - rp));
      g.lineWidth = 3;
      g.beginPath(); g.ellipse(260, 160, 28 + rp * 110, 10 + rp * 38, 0, 0, TAU); g.stroke();
    } else if (surface === 'stone') {
      vrect(-2200, -1200, 4400, 2400, '#5a5650', '#3a3733');
      for (let y = -600; y <= 600; y += 220) line([[-2000, y], [2000, y]], 4, rgba('#22201d', 0.4));
    } else {
      vrect(-2200, -1200, 4400, 2400, '#5c412c', '#362417');
      for (let y = -580; y <= 620; y += 145) {
        rr(-2200, y, 4400, 138, 0, rgba(y % 290 === 0 ? '#6e4f36' : '#4a3322', 0.45));
        line([[-2200, y], [2200, y]], 3, rgba('#24160c', 0.55));
      }
    }
  }, { par: 0.72, blur: o.dof ? Math.min(8, o.dof) : 3 });

  // Hero object on action plane
  put(100, () => {
    g.save();
    if (DOCUMENTS.has(obj)) {
      drawDocument(obj, o, timing);    } else if (obj === 'watch') {
      ell(14, 34, 210, 210, 'rgba(0,0,0,0.38)');
      // Brass chain
      for (let i = 0; i < 9; i++) {
        ell(180 + i * 34, -80 + Math.sin(i * 0.7) * 24, 22, 12, '#b8944a');
      }
      // Case
      ell(0, 0, 195, 195, '#b68f40');
      ell(0, 0, 176, 176, '#d9b563');
      ell(0, 0, 158, 158, '#f5efe0');
      // Crown
      rr(-24, -236, 48, 44, 8, '#b68f40');
      // Hour ticks
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * TAU - Math.PI / 2;
        line([[Math.cos(a) * 124, Math.sin(a) * 124], [Math.cos(a) * 144, Math.sin(a) * 144]], i % 3 === 0 ? 6 : 3, '#2d2926');
      }
      // Moving hands
      const secA = (U * 0.9) - Math.PI / 2;
      const minA = 0.75 + U * 0.04;
      const hrA = -1.1;
      line([[0, 0], [Math.cos(hrA) * 78, Math.sin(hrA) * 78]], 9, '#23201e');
      line([[0, 0], [Math.cos(minA) * 116, Math.sin(minA) * 116]], 6, '#23201e');
      line([[0, 0], [Math.cos(secA) * 128, Math.sin(secA) * 128]], 2.5, '#a8332a');
      ell(0, 0, 11, 11, '#b68f40');
    } else if (obj === 'radio') {
      ell(0, 185, 390, 62, 'rgba(0,0,0,0.42)');
      // Wooden vintage cabinet
      rr(-320, -180, 640, 360, 26, '#5c3c24');
      rr(-302, -162, 604, 324, 20, '#724c2e');
      // Speaker grille
      rr(-260, -125, 300, 245, 14, '#362316');
      for (let y = -105; y <= 105; y += 22) rr(-246, y, 272, 10, 4, '#b89f78');
      // Glowing tuning dial
      rr(75, -118, 195, 128, 10, '#2a2219');
      rr(86, -106, 173, 104, 8, rgba('#f5be62', 0.85 * flicker));
      for (let x = 104; x <= 242; x += 17) line([[x, -86], [x, -38]], 2.5, '#4c3219');
      const needleX = 165 + Math.sin(U * 1.4) * 26;
      line([[needleX, -100], [needleX, -8]], 4, '#b83226');
      // Knobs
      ell(122, 74, 34, 34, '#2b2018'); ell(122, 74, 18, 18, '#c2a679');
      ell(224, 74, 34, 34, '#2b2018'); ell(224, 74, 18, 18, '#c2a679');
    } else if (obj === 'helmet') {
      ell(10, 118, 230, 52, 'rgba(0,0,0,0.42)');
      g.rotate(-0.18);
      // M1 steel helmet resting in mud (neutral, no insignia)
      poly([[-215, 78], [-195, -55], [-125, -145], [0, -172], [125, -145], [195, -55], [225, 72], [160, 96], [-170, 96]], '#4a543c');
      // Helmet rim + highlight
      curve([[-215, 78], [0, 112], [225, 72]], 14, '#3a422f');
      ell(-55, -82, 72, 34, rgba('#859472', 0.32));
      // Mud splatters
      ell(-120, 44, 48, 22, '#3b3024');
      ell(95, 58, 56, 24, '#3b3024');
      // Chin strap lying in mud
      curve([[170, 74], [240, 112], [310, 95]], 10, '#6e644b');
    } else if (obj === 'compass') {
      ell(12, 26, 196, 196, 'rgba(0,0,0,0.36)');
      ell(0, 0, 185, 185, '#8f723c');
      ell(0, 0, 162, 162, '#efe5cc');
      text('N', 0, -112, 34, '#2b241c', { font: FONT.roman || FONT.head });
      text('S', 0, 134, 28, '#2b241c', { font: FONT.roman || FONT.head });
      const ang = -0.35 + Math.sin(U * 1.8) * 0.22;
      g.rotate(ang);
      poly([[0, -118], [18, 0], [-18, 0]], '#b8332a');
      poly([[0, 118], [18, 0], [-18, 0]], '#34383d');
      ell(0, 0, 14, 14, '#c4a259');
    } else if (obj === 'sword') {
      ell(0, 56, 360, 48, 'rgba(0,0,0,0.38)');
      g.rotate(-0.08);
      // Flat 2D blade + fuller + crossguard + pommel
      poly([[-240, -16], [230, -14], [320, 0], [230, 14], [-240, 16]], '#b8c0c8');
      poly([[-240, 0], [230, 0], [320, 0], [230, 14], [-240, 16]], '#8f98a2');
      line([[-210, 0], [180, 0]], 3, '#6d757e');
      rr(-264, -76, 26, 152, 6, '#8f723c');
      rr(-354, -14, 92, 28, 6, '#5c3c24');
      ell(-368, 0, 26, 26, '#8f723c');
    }
    g.restore();
  });

  // Warm lamp / candle / vacuum-tube glow pool
  glowL(() => {
    const gx = obj === 'radio' ? 170 : -140;
    const gy = obj === 'radio' ? -55 : -120;
    if (DOCUMENTS.has(obj)) return; // Preserve dark-ink contrast on paper.
    glow(gx, gy, obj === 'radio' ? 420 : 620, '#ffbd69', (obj === 'radio' ? 0.34 : 0.24) * flicker);
  });

  weatherOverlay(o.weather, o.weatherStrength ?? 0.8);
  if (o.caption || o.location) locationCard(o.location || o.caption, o.sub || '');
}

// ============================================================================
// 2. WW2 B-ROLL (NEUTRAL — NO GORE, NO NAZI SYMBOLS, NO NATIONAL INSIGNIA)
// ============================================================================

function drawSandbagRow(x0, y0, cols, rows, s = 1) {
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const bx = x0 + (c + (r % 2) * 0.45) * 58 * s;
      const by = y0 - r * 24 * s;
      rr(bx, by, 54 * s, 26 * s, 11 * s, (r + c) % 2 ? '#8d8166' : '#7d7258');
    }
  }
}

function drawBarbedWireStrip(x0, y, len = 460) {
  const posts = Math.max(2, Math.round(len / 140));
  for (let i = 0; i <= posts; i++) {
    const px = x0 + (i / posts) * len;
    line([[px, y + 8], [px - 6, y - 54]], 6, '#3b352d');
  }
  for (let h = -44; h <= -12; h += 16) {
    const pts = [];
    for (let x = x0; x <= x0 + len; x += 28) pts.push([x, y + h + Math.sin(x * 0.08) * 6]);
    line(pts, 2.5, '#2b2c2e');
  }
}

/** WW2: Empty muddy trench lateral track with sandbags, duckboards, barbed wire, smoke/rain. */
function ww2TrenchTrack(o = {}) {
  markBroll('ww2.trenchTrack');
  periodDetail('camp', U);
  const tod = o.tod || 'overcast';
  const c = drawSky(tod, o);
  drawClouds(tod, 20, 10, 51);
  if (o.dof) dof(o.dof);

  // Distant no-man's-land ridge & broken tree trunks
  back(() => {
    poly([[-2600, 320], [-1600, -10], [-600, -45], [400, -15], [1400, -55], [2600, 10], [2600, 320]], mixHex(c.haze, '#3b3d38', 0.45));
    for (let x = -1800; x <= 1800; x += 480) {
      line([[x, 20], [x - 10, -120], [x + 18, -150]], 8, '#363430');
    }
  }, { par: 0.35 });

  // Parapet earth wall + sandbags + barbed wire (or beach steel hedgehogs if beachTraps)
  back(() => {
    rr(-2600, 10, 5200, 650, 0, '#4a4134');
    rr(-2600, 10, 5200, 42, 0, '#5d5342');
    for (let x = -2000; x <= 1800; x += 420) {
      drawSandbagRow(x, 18, 4, 3, 0.95);
      drawBarbedWireStrip(x + 60, -28, 320);
      if (o.beachTraps) {
        const hx = x + 220, hy = -16;
        line([[hx - 48, hy + 46], [hx + 48, hy - 46]], 10, '#2e3136');
        line([[hx + 48, hy + 46], [hx - 48, hy - 46]], 10, '#2e3136');
        line([[hx, hy + 52], [hx, hy - 54]], 10, '#26292e');
      }
    }
  }, { par: 0.72 });

  // Trench interior: timber revetment, muddy floor, duckboards, puddles
  put(120, () => {
    rr(-2600, 150, 5200, 720, 0, '#362e24');
    // Timber wall posts
    for (let x = -2200; x <= 2200; x += 110) {
      rr(x, 30, 20, 170, 3, '#4f4030');
    }
    // Duckboards along trench floor
    rr(-2400, 225, 4800, 52, 0, '#584937');
    for (let x = -2300; x <= 2300; x += 44) {
      rr(x, 228, 30, 46, 2, '#6c5a44');
    }
    // Mud puddles
    ell(-360, 295, 190, 24, rgba('#7d8c96', 0.35));
    ell(420, 310, 220, 26, rgba('#7d8c96', 0.32));
  });

  // Foreground dark sandbag lip
  front(() => {
    drawSandbagRow(-1600, 465, 18, 2, 1.35);
  }, { par: 1.24, blur: 10 });

  weatherOverlay(o.weather || 'smoke', o.weatherStrength ?? 0.9);
  if (o.location) locationCard(o.location, o.sub || '');
}

/** Four-engine bombers in V formation. */
function ww2PlanesFormation(o = {}) {
  markBroll('ww2.planesFormation');
  periodDetail('sky', U);
  const tod = o.tod || 'dawn';
  drawSky(tod, o);
  drawClouds(tod, 44, 14, 63, -680, 180);
  if (o.dof) dof(o.dof);

  const count = clamp(o.count ?? 7, 3, 11);
  const col = tod === 'night' ? '#283244' : '#505e59';
  const speed = 155 * (o.motion ?? 1);

  const drawPlane = (x, y, scale) => {
    line([[x-66,y],[x-235,y+9]],5,rgba('#eef2f6',.24));
    bomberPlane(x, y, scale * .33, col, U * 43 + y, 1, true);
  };

  put(80, () => {
    const localT = shotTiming(o).elapsed;
    const baseShift = 215 + localT * (speed * 0.85);
    for (let i = 0; i < count; i++) {
      const rank = Math.ceil(i / 2);
      const side = i % 2 === 0 ? 1 : -1;
      const px = baseShift - rank * 165 + (i === 0 ? 0 : (hsh(i * 7.1) - 0.5) * 20);
      const py = -125 + (i === 0 ? 0 : side * rank * 78) + Math.sin(U * 1.6 + i) * 7;
      const sc = 1.48 - rank * 0.12;
      drawPlane(px, py, Math.max(0.75, sc));
    }
    // Optional distant flak puffs
    if (o.flak) {
      for (let i = 0; i < 6; i++) {
        const ph = (U * 0.55 + i * 0.31) % 1;
        const fx = -700 + i * 290;
        const fy = -220 + (i % 3) * 110;
        const r = 18 + ph * 46;
        ell(fx, fy, r, r * 0.85, rgba('#2b2a29', 0.42 * (1 - ph)));
        if (ph < 0.18) glow(fx, fy, 45, '#ffae42', 0.65);
      }
    }
  });

  // Foreground cloud wisp
  front(() => {
    for (let i = 0; i < 4; i++) {
      const cx = (((i * 920 - U * 120) % 3400) + 3400) % 3400 - 1700;
      ell(cx, 320 - (i % 2) * 520, 420, 95, rgba('#dce3ea', 0.22));
    }
  }, { par: 1.25, blur: 18 });

  weatherOverlay(o.weather, o.weatherStrength ?? 0.8);
  if (o.location) locationCard(o.location, o.sub || '');
}

/** WW2: Ships and landing craft pitching across dark rolling sea waves. */
function ww2ShipsAtSea(o = {}) {
  markBroll('ww2.shipsAtSea');
  periodDetail('coast', U);
  const tod = o.tod || 'dawn';
  const c = drawSky(tod, o);
  drawClouds(tod, 22, 9, 77);
  if (o.dof) dof(o.dof);

  const seaFar = tod === 'night' ? '#172336' : mixHex(c.sky[0], '#273a4c', 0.55);
  const seaMid = shade(seaFar, -0.14);
  const seaNear = shade(seaFar, -0.28);

  // Distant naval convoy silhouettes on horizon
  back(() => {
    rr(-2600, -10, 5200, 900, 0, seaFar);
    const ships = [-1150, -580, 120, 680, 1240];
    ships.forEach((sx, i) => {
      const x = sx + shotTiming(o).elapsed * (10 + (i % 3) * 4);
      const y = -12 + Math.sin(U * 1.2 + i) * 3;
      const sc = 0.75 + (i % 3) * 0.22;
      poly([[x - 110 * sc, y], [x + 120 * sc, y], [x + 100 * sc, y - 22 * sc], [x - 95 * sc, y - 20 * sc]], '#2e3844');
      rr(x - 30 * sc, y - 54 * sc, 54 * sc, 34 * sc, 2, '#28323d');
      line([[x - 6 * sc, y - 54 * sc], [x - 6 * sc, y - 82 * sc]], 3, '#28323d');
      // Funnel smoke
      ell(x - 35 * sc, y - 74 * sc, 46 * sc, 16 * sc, rgba('#4f5761', 0.35));
    });
  }, { par: 0.32 });

  // Mid wave band + Higgins landing craft
  put(80, () => {
    const drawWave = (yBase, col, amp, freq, spd) => {
      const pts = [[-2600, 900]];
      for (let x = -2600; x <= 2600; x += 90) {
        pts.push([x, yBase + Math.sin(x * freq + U * spd) * amp]);
      }
      pts.push([2600, 900]);
      poly(pts, col);
    };
    drawWave(60, seaMid, 14, 0.008, 2.2);

    if (o.landingCraft !== false) {
      const crafts = o.dense ? [-620, -40, 520] : [-240, 380];
      crafts.forEach((cx0, i) => {
        const cx = cx0 + shotTiming(o).elapsed * (38 + i * 8);
        const pitch = Math.sin(U * 2.4 + i * 1.7) * 0.045;
        const cy = 120 + (i % 2) * 35 + Math.sin(U * 2.4 + i) * 10;
        g.save();
        g.translate(cx, cy);
        g.rotate(pitch);
        // Wake foam
        ell(-175, 22, 120, 16, rgba('#dce8f0', 0.42));
        // Steel hull (neutral grey-olive, no markings)
        poly([[-135, -36], [130, -32], [148, 26], [-125, 28]], '#525b56');
        // Raised steel bow ramp
        rr(122, -62, 18, 86, 3, '#3f4743');
        // Side gunwale + tiny incidental helmet silhouettes
        rr(-128, -42, 250, 10, 2, '#3d4540');
        for (let k = -80; k <= 70; k += 36) {
          ell(k, -50, 11, 9, '#394138');
        }
        g.restore();
      });
    }
    drawWave(175, seaNear, 20, 0.006, 2.9);
  });

  // Foreground sea spray ribbon
  front(() => {
    for (let i = 0; i < 5; i++) {
      const sx = -1400 + i * 700 + Math.sin(U * 1.7 + i) * 55;
      ell(sx, 410, 360, 28, rgba('#cfe0eb', 0.16));
    }
  }, { par: 1.2, blur: 14 });

  weatherOverlay(o.weather || 'fog', o.weatherStrength ?? 0.75);
  if (o.location) locationCard(o.location, o.sub || '');
}

/** WW2: Distant artillery flashes on a dark horizon ridge with smoke plumes. */
function ww2ArtilleryHorizon(o = {}) {
  markBroll('ww2.artilleryHorizon');
  periodDetail('field', U);
  const tod = o.tod || 'night';
  drawSky(tod, { ...o, moon: tod === 'night' });
  drawClouds(tod, 16, 10, 89, -620, -60);
  if (o.dof) dof(o.dof);

  const flashes = [
    { x: -580, freq: 1.35, ph: 0.2 },
    { x: -80,  freq: 1.75, ph: 1.4 },
    { x: 420,  freq: 1.15, ph: 2.5 },
    { x: 780,  freq: 1.55, ph: 0.9 },
  ];

  // Horizon glow from artillery flashes
  glowL(() => {
    if (o.flashes === false) return;
    for (const fl of flashes) {
      const pulse = Math.pow(Math.max(0, Math.sin(U * fl.freq * 2.0 + fl.ph)), 3);
      if (pulse > 0.08) {
        glow(fl.x, 70, 320 + pulse * 320, '#ff9430', 0.72 * pulse);
        ell(fl.x, 84, 52 * pulse, 26 * pulse, '#fff3c4');
      }
    }
  });

  // Silhouetted treeline / ridge + rising smoke pillars
  back(() => {
    const pts = [[-2600, 800]];
    for (let x = -2600; x <= 2600; x += 180) {
      pts.push([x, 80 + Math.sin(x * 0.003) * 32 + (hsh(x * 0.05) - 0.5) * 34]);
    }
    pts.push([2600, 800]);
    poly(pts, tod === 'night' ? '#12161e' : '#2d3033');

    if (o.smoke !== false) {
      for (const fl of flashes) {
        for (let k = 0; k < 4; k++) {
          const lift = ((U * 0.25 + k * 0.25 + fl.ph) % 1);
          ell(fl.x + lift * 90, 75 - lift * 360, 48 + lift * 95, 34 + lift * 60, rgba('#3e3c3a', 0.35 * (1 - lift)));
        }
      }
    }
  }, { par: 0.48 });

  // Foreground dark hedgerow + barbed wire
  front(() => {
    rr(-2400, 275, 4800, 520, 0, '#0f1217');
    drawBarbedWireStrip(-1200, 275, 2400);
  }, { par: 1.18, blur: 6 });

  weatherOverlay(o.weather || 'embers', o.weatherStrength ?? 0.7);
  if (o.location) locationCard(o.location, o.sub || '');
}

/** WW2: Empty shattered European village street with rubble, smoke, and optional rolling jeep. */
function ww2RuinedStreet(o = {}) {
  markBroll('ww2.ruinedStreet');
  periodDetail('field', U);
  const tod = o.tod || 'overcast';
  const c = drawSky(tod, o);
  drawClouds(tod, 18, 9, 95);
  if (o.dof) dof(o.dof);

  // Far broken skyline
  back(() => {
    for (let x = -2000; x <= 2000; x += 260) {
      const bh = 160 + hsh(x * 0.03) * 190;
      rr(x, 120 - bh, 210, bh + 80, 0, mixHex(c.haze, '#4a4742', 0.55));
    }
  }, { par: 0.38 });

  // Midground ruined stone facades with jagged roofs & empty window frames
  back(() => {
    const bldgs = [
      { x: -1350, w: 360, h: 420, col: '#7c7265' },
      { x: -940,  w: 320, h: 340, col: '#6d655b' },
      { x: -560,  w: 400, h: 460, col: '#84796a' },
      { x: -90,   w: 350, h: 310, col: '#6f675d' },
      { x: 320,   w: 410, h: 440, col: '#7b7164' },
      { x: 790,   w: 340, h: 360, col: '#686158' },
      { x: 1180,  w: 380, h: 410, col: '#7d7367' },
    ];
    for (const b of bldgs) {
      // Jagged broken roofline
      poly([
        [b.x, 190], [b.x, 190 - b.h],
        [b.x + b.w * 0.28, 190 - b.h + 55],
        [b.x + b.w * 0.55, 190 - b.h + 18],
        [b.x + b.w * 0.82, 190 - b.h + 95],
        [b.x + b.w, 190 - b.h + 62],
        [b.x + b.w, 190],
      ], b.col);
      // Dark empty windows
      for (let wx = b.x + 42; wx < b.x + b.w - 65; wx += 92) {
        for (let wy = 190 - b.h + 125; wy < 120; wy += 105) {
          rr(wx, wy, 48, 66, 3, '#2d2b2a');
        }
      }
      // Rubble pile at base
      poly([[b.x - 20, 200], [b.x + b.w * 0.35, 148], [b.x + b.w * 0.72, 162], [b.x + b.w + 25, 200]], '#565048');
    }
  }, { par: 0.72 });

  // Cobblestone street + puddles + optional distant rolling jeep (no close character)
  put(140, () => {
    rr(-2600, 185, 5200, 700, 0, '#4a4845');
    for (let x = -2000; x <= 2000; x += 150) {
      rr(x, 220 + (Math.abs(x) % 3) * 18, 86, 12, 4, rgba('#625f5a', 0.45));
    }
    ell(-180, 270, 175, 22, rgba('#8a9aa6', 0.35));
    if (o.jeep) {
      const jx = -520 + shotTiming(o).elapsed * 110;
      g.save(); g.translate(jx, 195);
      rr(-76, -42, 152, 34, 6, '#4f5940');
      rr(-32, -68, 72, 28, 4, '#5e694c');
      line([[34, -42], [44, -76]], 4, '#363d2d');
      ell(-46, -4, 22, 22, '#222426'); ell(-46, -4, 10, 10, '#6a7062');
      ell(46, -4, 22, 22, '#222426'); ell(46, -4, 10, 10, '#6a7062');
      g.restore();
    }
  });

  weatherOverlay(o.weather || 'smoke', o.weatherStrength ?? 0.9);
  if (o.location) locationCard(o.location, o.sub || '');
}

// Blackout skyline shared by the two night exteriors.
function blackoutRow(y, col) {
  const r = rng(1941);
  for (let x = -2800; x < 2800;) {
    const w = 60 + r() * 86, top = y - r() * 95;
    rr(x, top, w + 2, 820, 0, col);
    rr(x + 12, top - 28, 12, 32, 0, col);
    poly([[x - 4, top], [x + w * 0.55, top - 12 - r() * 42], [x + w + 4, top]], col);
    for (let j = 14; j < w - 8; j += 21) {
      if (r() < 0.35) rr(x + j, top + 14, 7, 12, 1, '#bb8059');
    }
    x += w;
  }
}

/** WW2: Sweeping night searchlights across clouds & silhouetted rooftops/sandbags. */
function ww2SearchlightsSky(o = {}) {
  markBroll('ww2.searchlightsSky');
  periodDetail('sky', U);
  const tod = o.tod || 'night';
  drawSky(tod, { ...o, moon: true });
  drawClouds(tod, 24, 12, 101, -660, -80);
  if (o.dof) dof(o.dof);

  glowL(() => {
    const beams = [
      { x: -640, ang: 0.34 + Math.sin(U * 0.85) * 0.24 },
      { x: -120, ang: -0.22 + Math.cos(U * 0.72) * 0.28 },
      { x: 480,  ang: -0.38 - Math.sin(U * 0.95) * 0.22 },
      { x: 920,  ang: -0.52 + Math.sin(U * 0.65) * 0.18 },
    ];
    for (const b of beams) {
      g.save();
      g.translate(b.x, 300);
      g.rotate(b.ang);
      const gr = g.createLinearGradient(0, 0, 0, -1700);
      gr.addColorStop(0, 'rgba(235,244,255,0.42)');
      gr.addColorStop(0.55, 'rgba(210,228,255,0.16)');
      gr.addColorStop(1, 'rgba(210,228,255,0)');
      g.fillStyle = gr;
      g.beginPath(); g.moveTo(-18, 0); g.lineTo(-145, -1700); g.lineTo(145, -1700); g.lineTo(18, 0); g.closePath(); g.fill();
      g.restore();
    }
  });

  if (o.planes) {
    put(50, () => {
      for (let i = 0; i < 4; i++) {
        const px = ((U * 95 + i * 420) % 2400) - 1200;
        const py = -310 + (i % 2) * 85;
        poly([[px - 22, py], [px + 28, py - 2], [px + 6, py - 20], [px - 4, py], [px + 6, py + 20]], '#1a2436');
      }
    });
  }

  back(() => {
    blackoutRow(105, '#151c29');
  }, { par: 0.72 });

  if (o.location) locationCard(o.location, o.sub || '');
}

// A row of slate roofs, with a few windows catching the firelight.
function raidRoofs() {
  const r = rng(52), ink = '#121626';
  for (let x = -2600; x < 2600;) {
    const w = 145 + r() * 104, y = 205 + r() * 98, pitch = 38 + r() * 55;
    rr(x, y, w, 550, 0, r() < 0.5 ? '#493643' : '#333041');
    rr(x, y, w * 0.26, 550, 0, '#252537');
    rr(x + 32, y - pitch - 28, 23, 92, 1, ink);
    rr(x + 28, y - pitch - 32, 31, 9, 1, '#7e5050');
    const roof = [[x - 6, y], [x + 38, y - pitch], [x + w - 29, y - pitch], [x + w + 5, y]];
    poly(roof, '#232337');
    line([...roof, roof[0]], 6, ink);
    line(roof.slice(0, 3), 4, '#da7951');
    for (let k = 1; k < 4; k++) {
      line([[x + 40 - k * 9, y - pitch * (1 - k / 4)], [x + w - 30 + k * 7, y - pitch * (1 - k / 4)]], 3, '#383044');
    }
    for (let j = 22; j < w - 24; j += 43) for (let row = 0; row < 3; row++) {
      const a = x + j, b = y + 23 + row * 62;
      rr(a - 4, b - 4, 29, 41, 2, ink);
      if (r() < 0.29) {
        rr(a, b, 21, 33, 1, '#ffad55');
        rr(a + 9, b, 3, 33, 0, ink);
        rr(a, b + 12, 21, 3, 0, ink);
      }
      rr(a - 6, b + 36, 33, 4, 0, '#825052');
    }
    x += w;
  }
}

function raidFire(x, y, s, t) {
  g.save(); g.translate(x, y); g.scale(s, s);
  for (let i = 8; i >= 0; i--) {
    const p = (t * 0.23 + i / 9) % 1;
    const size = 46 + p * 70;
    ell(230 * p * p + 25 * Math.sin(p * 12 + t), -65 - p * 356, size, size * 0.85,
      rgba('#2b2335', 0.88 * (1 - p * p)));
  }
  glow(0, -45, 285, '#ff5620', 0.86);
  for (const [scale, color] of [[1,'#fa4921'],[0.77,'#ff9124'],[0.48,'#ffe580']]) {
    g.save(); g.scale(scale, scale);
    for (let i = -3; i <= 3; i++) {
      const a = i * 32, h = 191 - Math.abs(i) * 32 + 34 * Math.sin(t * 6 + i * 4 + scale);
      const tip = a + 23 + 23 * Math.sin(t * 5 + i * 2);
      g.beginPath(); g.moveTo(a - 42, 55);
      g.bezierCurveTo(a - 58, -h * 0.54, tip - 6, -h * 0.51, tip, -h);
      g.bezierCurveTo(tip + 12, -h * 0.56, a + 62, -h * 0.37, a + 39, 55);
      g.closePath(); fill(color);
    }
    g.restore();
  }
  for (let i = 0; i < 9; i++) {
    const p = (t * 0.72 + i / 9) % 1;
    ell(174 * hsh(i + 1) - 88 + 88 * p, -55 - 185 * p, 3, 7, rgba('#ffce68', 1 - p), 0.5);
  }
  g.restore();
}

/** WW2: Night raid over a clock tower, seen from the next rooftop. */
function ww2NightRaid(o = {}) {
  markBroll('ww2.nightRaid');
  const { elapsed, p } = shotTiming(o);
  const t = elapsed * (o.motion ?? 1), ink = '#111728';
  if (o.dof) dof(o.dof);
  back(() => {
    vrect(-3000, -1100, 6000, 880, '#080e24', '#385782');
    vrect(-3000, -221, 6000, 510, '#385782', '#f27a4e');
    const r = rng(17);
    for (let i = 0; i < 110; i++) ell(r() * 3000 - 1500, -r() * 760, 1.6, 1.6, '#adc4d9');
    glow(595, -420, 205, '#afdeff', 0.5);
    ell(595, -420, 62, 62, '#f6f2d6');
    for (const [x, y, s] of [[-810,-420,1], [450,-373,0.7], [-235,-530,0.6], [925,-204,0.8]]) {
      for (let i = -2; i <= 2; i++) ell(x + t * 14 + i * 88 * s, y, 117 * s, (51 - 17 * Math.abs(i)) * s, '#45577a');
    }
  }, { par: 0.2 });
  back(() => {
    for (const [x, angle, speed] of [[-790,0.5,1], [-350,0.2,-1], [310,-0.44,0.8], [810,-0.28,-0.9]]) {
      g.save(); g.translate(x, 120); g.rotate(angle + 0.45 * Math.sin(t * speed + x));
      const beam = g.createLinearGradient(0, 0, 0, -1150);
      beam.addColorStop(0, 'rgba(255,250,205,0.78)');
      beam.addColorStop(1, 'rgba(184,224,255,0)');
      poly([[-6,0], [-148,-1150], [148,-1150], [6,0]], beam);
      g.restore();
    }
    for (const [x,s] of [[-860,0.85], [-270,1.12], [175,0.68], [585,1.25], [980,0.8]]) raidFire(x, 118, s, t + s);
    blackoutRow(141, '#393047');
  }, { par: 0.45 });
  put(0, () => {
    // Clock tower with louvres, copper spire and a weather vane.
    g.save(); g.translate(-550, 0);
    rr(-62, -94, 124, 510, 0, ink);
    rr(-53, -85, 86, 405, 0, '#443748');
    poly([[-78,-94], [-28,-164], [0,-278], [28,-164], [78,-94]], ink);
    line([[0,-278],[28,-164],[78,-94]], 5, '#f08652');
    line([[0,-260],[0,-311]], 5, ink);
    poly([[0,-306],[38,-298],[0,-289]], ink);
    ell(-8,-31,43,43,ink); ell(-8,-31,36,36,'#ffc679');
    for (let i = 0; i < 12; i++) {
      const a = i * TAU / 12;
      ell(-8 + 29 * Math.cos(a), -31 + 29 * Math.sin(a), 2, 2, ink);
    }
    line([[-20,-45],[-8,-31],[14,-42]], 5, ink);
    for (let i = 0; i < 7; i++) rr(-39, 31 + i * 12, 62, 8, 2, ink);
    g.restore();
    const lead = lerp(-490, 810, p);
    for (const [dx,y,s] of [[-480,-390,0.44],[-330,-140,0.56],[0,-280,0.91]]) {
      bomberPlane(lead + dx, y + Math.sin(t * 2 + dx) * 8, s, '#283244', t * 43);
    }
    for (let i = 0; i < 6; i++) {
      const age = (t * 0.72 + i / 6) % 1;
      const x = -720 + i * 282 + 48 * Math.sin(t * 1.4 + i), y = [-357,-210,-428,-126,-245,-153][i];
      const size = 15 + 52 * age;
      g.save(); g.translate(x, y - age * 30); g.globalAlpha *= 1 - age * age;
      ell(0, 0, size, size, '#212132');
      for (let k = 0; k < 7; k++) {
        const a = k * TAU / 7;
        ell(size * Math.cos(a) * 0.68, size * Math.sin(a) * 0.6, size * 0.59, size * 0.59, '#212132');
      }
      if (age < 0.24) {
        glow(0, 0, 115, '#ff8929', 0.95);
        const pts = Array.from({ length: 16 }, (_, j) => {
          const a = j * TAU / 16, d = (j % 2 ? 13 : 58) * (1 - age * 4);
          return [d * Math.cos(a), d * Math.sin(a)];
        });
        poly(pts, '#ffed9e');
      }
      g.restore();
    }
  }, { par: 0.88 });
  put(1, () => {
    raidFire(-45, 235, 1.1, t);
    raidFire(760, 246, 0.92, t + 1);
    raidRoofs();
  }, { par: 1 });
  front(() => {
    poly([[-3000,360],[-745,275],[-290,433],[325,362],[1050,218],[3000,300],[3000,950],[-3000,950]], '#0c1020');
    for (const x of [-795, 674, 785]) {
      rr(x, 115, 76, 291, 2, ink);
      rr(x - 9, 103, 94, 29, 2, ink);
      rr(x - 9, 103, 94, 6, 2, '#cd694d');
    }
  }, { par: 1.25, blur: 8 });
  if (o.location) locationCard(o.location, o.sub || '');
}

const ww2 = {
  nightRaid: ww2NightRaid,
  trenchTrack: ww2TrenchTrack,
  planesFormation: ww2PlanesFormation,
  shipsAtSea: ww2ShipsAtSea,
  artilleryHorizon: ww2ArtilleryHorizon,
  ruinedStreet: ww2RuinedStreet,
  searchlightsSky: ww2SearchlightsSky,
  insert: (o = {}) => objectInsert({ surface: o.object === 'helmet' ? 'mud' : 'wood', ...o }),
};

// ============================================================================
// 3. ROME B-ROLL (4 SHOTS)
// ============================================================================

function romeAqueductPan(o = {}) {
  markBroll('rome.aqueductPan');
  periodDetail('wheat', U);
  const tod = o.tod || 'morning';
  const c = drawSky(tod, o);
  drawClouds(tod, 16, 8, 111);
  if (o.dof) dof(o.dof);

  back(() => {
    poly([[-2600, 420], [-1400, -40], [-200, -85], [900, -30], [2200, -90], [2600, 420]], '#9e977e');
  }, { par: 0.25 });

  // Iconic two-tier Roman stone aqueduct marching across the valley
  back(() => {
    rr(-2600, -185, 5200, 42, 0, '#d8c49e');
    rr(-2600, -195, 5200, 12, 0, '#c0a980');
    for (let x = -2200; x <= 2200; x += 220) {
      rr(x, -145, 54, 340, 0, '#cfb991');
      rr(x + 4, -145, 14, 340, 0, '#decba5');
      for (let y = -114; y < 155; y += 37) line([[x,y],[x+53,y]],3,'#a08364');
      rr(x-9,115,72,37,3,'#b29370');
      rr(x-9,-150,72,19,2,'#a98e67');
      // Arch top
      poly([[x + 54, -145], [x + 220, -145], [x + 220, -82], [x + 195, -118], [x + 137, -132], [x + 79, -118], [x + 54, -82]], '#c5ae86');
    }
  }, { par: 0.56 });

  // Rolling golden hills + Italian cypress trees
  put(140, () => {
    rr(-2600, 150, 5200, 720, 0, '#8d8754');
    for (let x = -1900; x <= 1900; x += 310) {
      const h = 150 + (Math.abs(x) % 90);
      ell(x, 160 - h * 0.55, 22, h * 0.58, '#3f5734');
      rr(x - 5, 140, 10, 34, 2, '#5a432c');
    }
  });

  weatherOverlay(o.weather, o.weatherStrength ?? 0.8);
  if (o.location) locationCard(o.location, o.sub || '');
}

function romeForumColumns(o = {}) {
  markBroll('rome.forumColumns');
  periodDetail('olive', U);
  const tod = o.tod || 'day';
  drawSky(tod, o);
  drawClouds(tod, 14, 7, 118);
  if (o.dof) dof(o.dof);

  back(() => {
    // Distant temple pediment
    rr(-900, -120, 1800, 340, 0, '#d9cbb2');
    poly([[-960, -120], [0, -260], [960, -120]], '#cbb899');
    for (let x = -780; x <= 780; x += 156) rr(x - 24, -120, 48, 340, 4, '#e8dec9');
  }, { par: 0.45 });

  // Foreground marble colonnade + fluttering red banners
  put(120, () => {
    rr(-2600, 180, 5200, 680, 0, '#cbbba0');
    for (let x = -1600; x <= 1600; x += 380) {
      rr(x - 42, -320, 84, 520, 4, '#ebe3d3');
      for (let k=-2;k<=2;k++) rr(x+k*15-4,-307,8,473,4,'#cebea5');
      for (const y of [-306,163]) rr(x-47,y,94,11,2,'#b49e76');
      rr(x - 54, -340, 108, 28, 4, '#d9ccb6');
      rr(x - 52, 178, 104, 28, 4, '#d9ccb6');
      // Fluttering banner
      const sway = Math.sin(U * 2.6 + x) * 14;
      poly([[x + 42, -260], [x + 115, -260], [x + 115 + sway, -90], [x + 78 + sway * 0.6, -125], [x + 42 + sway * 0.4, -90]], '#9c2f28');
    }
  });

  weatherOverlay(o.weather || 'dust', o.weatherStrength ?? 0.6);
  if (o.location) locationCard(o.location, o.sub || '');
}

function romeGalleysAtSea(o = {}) {
  markBroll('rome.galleysAtSea');
  periodDetail('coast', U);
  const tod = o.tod || 'morning';
  drawSky(tod, o);
  drawClouds(tod, 18, 8, 123);
  if (o.dof) dof(o.dof);

  back(() => {
    rr(-2600, 10, 5200, 860, 0, '#36688a');
    poly([[800, 20], [1400, -140], [2200, -90], [2600, 20]], '#9c8c72');
  }, { par: 0.35 });

  put(110, () => {
    const galleys = [-560, 120, 740];
    galleys.forEach((gx0, i) => {
      const gx = gx0 + shotTiming(o).elapsed * (34 + i * 6);
      const gy = 95 + (i % 2) * 50 + Math.sin(U * 2.1 + i) * 7;
      g.save(); g.translate(gx, gy);
      // Hull + curved prow
      poly([[-145, -18], [140, -18], [165, -48], [135, 22], [-125, 22]], '#6d4c32');
      // Mast + billowing square sail with red stripe
      line([[0, -18], [0, -175]], 7, '#4a3320');
      poly([[-78, -155], [82, -155], [96, -55], [-68, -55]], '#f2ead8');
      rr(-70, -116, 152, 18, 0, '#a6342a');
      // Rhythmic oars
      const stroke = Math.sin(U * 3.8 + i) * 14;
      for (let ox = -95; ox <= 85; ox += 26) {
        line([[ox, 6], [ox - 18 + stroke, 42]], 3, '#4e3522');
      }
      g.restore();
    });
    const pts = [[-2600, 900]];
    for (let x = -2600; x <= 2600; x += 100) pts.push([x, 195 + Math.sin(x * 0.007 + U * 2.4) * 16]);
    pts.push([2600, 900]);
    poly(pts, '#285270');
  });

  if (o.location) locationCard(o.location, o.sub || '');
}

function romeRoad(o = {}) {
  markBroll('rome.romanRoad');
  periodDetail('olive', U);
  const tod = o.tod || 'dusk';
  drawSky(tod, o);
  drawClouds(tod, 15, 7, 131);
  if (o.dof) dof(o.dof);

  back(() => {
    poly([[-2600, 380], [-1100, -15], [200, -60], [1600, -10], [2600, 380]], '#7c764e');
  }, { par: 0.35 });

  put(120, () => {
    rr(-2600, 120, 5200, 740, 0, '#8d8353');
    // Via Appia perspective flagstone road
    poly([[-140, 120], [140, 120], [640, 620], [-640, 620]], '#b4a58a');
    for (let y = 155; y <= 540; y += 54) {
      const w = lerp(140, 540, (y - 120) / 500);
      line([[-w, y], [w, y]], 3, rgba('#7d705a', 0.55));
    }
    // Umbrella pines lining the road
    [-580, -340, 340, 590].forEach((px, i) => {
      const s = i === 0 || i === 3 ? 1.15 : 0.82;
      rr(px - 10 * s, 145 - 220 * s, 20 * s, 220 * s, 4, '#5a412d');
      ell(px, 145 - 235 * s, 115 * s, 42 * s, '#3b5332');
    });
    // Roman milestone
    rr(240, 110, 42, 118, 18, '#d4c7ad');
  });

  weatherOverlay(o.weather || 'dust', o.weatherStrength ?? 0.65);
  if (o.location) locationCard(o.location, o.sub || '');
}

const rome = { aqueductPan: romeAqueductPan, forumColumns: romeForumColumns, galleysAtSea: romeGalleysAtSea, romanRoad: romeRoad };

// ============================================================================
// 4. EGYPT B-ROLL (4 SHOTS)
// ============================================================================

function egyptPyramidsDawn(o = {}) {
  markBroll('egypt.pyramidsDawn');
  periodDetail('lotus', U);
  const tod = o.tod || 'dawn';
  drawSky(tod, { ...o, sunX: 280, sunY: -120 });
  drawClouds(tod, 14, 6, 141);
  if (o.dof) dof(o.dof);

  // Great Pyramids of Giza
  back(() => {
    const pyr = (cx, baseY, w, h, colL, colR) => {
      poly([[cx - w / 2, baseY], [cx, baseY - h], [cx + w * 0.08, baseY]], colL);
      poly([[cx, baseY - h], [cx + w / 2, baseY], [cx + w * 0.08, baseY]], colR);
      for(let j=2;j<15;j++) {
        const f=j/15, y=baseY-h+h*f;
        line([[cx-w*f/2,y],[cx+w*f/2,y]],2,rgba('#733d2a',0.26));
        const x=cx-w*f*0.38;
        for(let a=x;a<cx+w*f*0.39;a+=66) line([[a,y],[a,y+h/15]],2,rgba('#733d2a',0.18));
      }
    };
    pyr(-520, 130, 520, 310, '#c89b62', '#9d7243');
    pyr(80,   140, 680, 410, '#d8aa6d', '#a97b49');
    pyr(680,  145, 380, 225, '#c79960', '#966c3f');
  }, { par: 0.35 });

  // Sweeping Sahara sand dunes + palm silhouettes
  put(120, () => {
    poly([[-2600, 720], [-1400, 125], [-200, 175], [900, 118], [2600, 185], [2600, 720]], '#d6a96c');
    poly([[-2600, 720], [-900, 215], [300, 178], [1600, 240], [2600, 200], [2600, 720]], '#be8e52');
  });

  weatherOverlay(o.weather || 'dust', o.weatherStrength ?? 0.7);
  if (o.location) locationCard(o.location, o.sub || '');
}

function egyptNileBoats(o = {}) {
  markBroll('egypt.nileBoats');
  periodDetail('river', U);
  const tod = o.tod || 'morning';
  drawSky(tod, o);
  drawClouds(tod, 16, 6, 148);
  if (o.dof) dof(o.dof);

  back(() => {
    poly([[-2600, 120], [-1200, -45], [400, -25], [1800, -65], [2600, 120]], '#cfa56e');
    rr(-2600, 40, 5200, 780, 0, '#3e7b94');
  }, { par: 0.38 });

  // Felucca sailboats gliding along the Nile
  put(110, () => {
    [-480, 120, 660].forEach((bx0, i) => {
      const bx = bx0 + shotTiming(o).elapsed * (32 + i * 7);
      const by = 115 + (i % 2) * 45 + Math.sin(U * 1.8 + i) * 5;
      g.save(); g.translate(bx, by);
      poly([[-92, 0], [92, -6], [70, 22], [-72, 22]], '#6b492c');
      // Tall curved lateen sail
      poly([[0, -170], [72, -14], [-18, -14]], '#f5edd6');
      line([[0, -174], [4, 0]], 4, '#4c321d');
      line([[-75,-3],[0,-166],[83,-7]],3,'#805739');
      line([[-15,-39],[60,-39]],8,'#bb6137');
      curve([83,19],[-68,46],[-203,15],5,'#a3d7d8');
      g.restore();
    });
    // Reed banks in lower foreground
    for (let x = -1800; x <= 1800; x += 65) {
      const sway = Math.sin(U * 2.2 + x * 0.03) * 8;
      line([[x, 380], [x + sway, 240 - (Math.abs(x) % 55)]], 5, '#4c6638');
    }
  });

  if (o.location) locationCard(o.location, o.sub || '');
}

function egyptTemplePillars(o = {}) {
  markBroll('egypt.templePillars');
  periodDetail('lotus', U);
  const tod = o.tod || 'day';
  drawSky(tod, o);
  if (o.dof) dof(o.dof);

  back(() => {
    rr(-2600, -680, 5200, 1300, 0, '#8f6b43');
    rr(-2600, -560, 5200, 120, 0, '#6e5030');
  }, { par: 0.35 });

  put(110, () => {
    rr(-2600, 200, 5200, 620, 0, '#b68e5c');
    for (let x = -1500; x <= 1500; x += 340) {
      rr(x - 62, -460, 124, 680, 6, '#d4ae78');
      rr(x - 76, -485, 152, 42, 6, '#c29a63');
      // Decorative hieroglyphic bands
      rr(x - 62, -240, 124, 24, 0, '#9c4e32');
      rr(x - 62, -190, 124, 18, 0, '#2c5a6e');
      rr(x - 62, 60, 124, 22, 0, '#9c4e32');
    }
  });

  glowL(() => {
    rays(-420, -520, 0.55, 5, 1400, '#ffe8a6', 0.15, U);
  });
  weatherOverlay('dust', 0.85);
  if (o.location) locationCard(o.location, o.sub || '');
}

function egyptDesertDunes(o = {}) {
  markBroll('egypt.desertDunes');
  periodDetail('alpine', U);
  const tod = o.tod || 'desert';
  drawSky(tod, o);
  if (o.dof) dof(o.dof);

  back(() => {
    poly([[-2600, 620], [-1500, 15], [-300, -25], [850, 35], [2000, -30], [2600, 620]], '#cfa064');
  }, { par: 0.32 });
  put(120, () => {
    poly([[-2600, 740], [-1000, 110], [200, 65], [1500, 140], [2600, 85], [2600, 740]], '#dfae6f');
    poly([[-2600, 740], [-600, 210], [700, 160], [2200, 250], [2600, 740]], '#c28f52');
  });
  weatherOverlay(o.weather || 'dust', o.weatherStrength ?? 1.0);
  if (o.location) locationCard(o.location, o.sub || '');
}

const egypt = { pyramidsDawn: egyptPyramidsDawn, nileBoats: egyptNileBoats, templePillars: egyptTemplePillars, desertDunes: egyptDesertDunes };

// ============================================================================
// 5. MEDIEVAL B-ROLL (4 SHOTS)
// ============================================================================

function medievalCastleFog(o = {}) {
  markBroll('medieval.castleFog');
  periodDetail('wheat', U);
  const tod = o.tod || 'overcast';
  drawSky(tod, o);
  drawClouds(tod, 18, 10, 161);
  if (o.dof) dof(o.dof);

  back(() => {
    // Hilltop stone fortress
    poly([[-1100, 360], [-360, -30], [360, -30], [1100, 360]], '#485443');
    rr(-260, -210, 520, 200, 0, '#6c6c6e');
    // Towers + crenelations + fluttering pennants
    [-280, -40, 200].forEach((tx, i) => {
      const th = i === 1 ? 280 : 230;
      rr(tx, -210 - (th - 180), 96, th, 0, '#78787c');
      for (let c = 0; c < 4; c++) rr(tx + c * 24, -228 - (th - 180), 14, 18, 0, '#78787c');
      const fl = Math.sin(U * 3.4 + i) * 10;
      line([[tx + 48, -228 - (th - 180)], [tx + 48, -285 - (th - 180)]], 3, '#3c3a38');
      poly([[tx + 48, -285 - (th - 180)], [tx + 108, -274 - (th - 180) + fl], [tx + 48, -260 - (th - 180)]], '#9c2f28');
    });
  }, { par: 0.42 });

  // Pine treeline below
  put(140, () => {
    rr(-2600, 175, 5200, 680, 0, '#364234');
    for (let x = -1900; x <= 1900; x += 130) {
      const h = 110 + (Math.abs(x * 3) % 85);
      poly([[x - 42, 195], [x, 195 - h], [x + 42, 195]], '#283628');
    }
  });

  weatherOverlay(o.weather || 'fog', o.weatherStrength ?? 1.1);
  if (o.location) locationCard(o.location, o.sub || '');
}

function medievalTorchWall(o = {}) {
  markBroll('medieval.torchWall');
  periodDetail('guard', U);
  const tod = o.tod || 'night';
  drawSky(tod, { ...o, moon: true });
  drawClouds(tod, 16, 8, 169);
  if (o.dof) dof(o.dof);

  const torches = [-680, -180, 320, 820];
  put(110, () => {
    // Stone rampart wall
    rr(-2600, -120, 5200, 880, 0, '#44454a');
    for (let x = -2200; x <= 2200; x += 150) rr(x, -175, 86, 58, 0, '#4b4c52');
    for (let y = -60; y <= 380; y += 68) {
      line([[-2400, y], [2400, y]], 3, 'rgba(20,22,26,0.45)');
    }
    // Iron brackets & flickering flames
    for (const tx of torches) {
      rr(tx - 6, -40, 12, 62, 2, '#222428');
      const flk = 1 + Math.sin(U * 11 + tx) * 0.16;
      ell(tx, -58, 16 * flk, 28 * flk, '#ff8e2b');
      ell(tx, -54, 8 * flk, 16 * flk, '#fff0a6');
    }
  });

  glowL(() => {
    for (const tx of torches) {
      const flk = 0.85 + 0.15 * Math.sin(U * 10 + tx);
      glow(tx, -55, 290 * flk, '#ff9c3b', 0.42 * flk);
    }
  });

  weatherOverlay(o.weather || 'embers', 0.75);
  if (o.location) locationCard(o.location, o.sub || '');
}

function medievalMarketDistance(o = {}) {
  markBroll('medieval.marketDistance');
  periodDetail('market', U);
  const tod = o.tod || 'morning';
  drawSky(tod, o);
  drawClouds(tod, 14, 7, 173);
  if (o.dof) dof(o.dof);

  back(() => {
    // Timber-framed medieval townhouses
    for (let x = -1600; x <= 1600; x += 310) {
      const bh = 250 + (Math.abs(x) % 90);
      rr(x, 120 - bh, 260, bh + 60, 0, '#d8ccb4');
      poly([[x - 16, 120 - bh], [x + 130, 120 - bh - 110], [x + 276, 120 - bh]], '#6b4232');
      // Timber beams
      line([[x, 120 - bh + 90], [x + 260, 120 - bh + 90]], 7, '#4d3726');
      line([[x + 130, 120 - bh], [x + 130, 120]], 7, '#4d3726');
    }
  }, { par: 0.55 });

  put(120, () => {
    rr(-2600, 140, 5200, 720, 0, '#787062');
    // Colorful market stall awnings
    const cols = ['#a8382e', '#2f6582', '#b88934', '#467042'];
    for (let i = 0; i < 8; i++) {
      const sx = -1260 + i * 360;
      rr(sx, 72, 220, 96, 4, '#5e442c');
      for(const dx of [8,204]) rr(sx+dx,-47,11,144,1,'#503626');
      for(let k=0;k<13;k++) {
        const x=sx+13+k*16;
        ell(x,67+Math.sin(k)*4,10,12,['#e9bd4b','#d85c35','#96a349'][(i+k)%3]);
        ell(x-3,58,5,2,'#41634b');
      }
      for(let k=0;k<6;k++) rr(sx+k*36,94,4,70,0,'#402a20');
      poly([[sx-14,8],[sx+234,8],[sx+214,-52],[sx+6,-52]],cols[i%cols.length]);
      for(let j=0;j<8;j++) ell(sx+1+j*31,8,16,15,j%2?'#f2dcaa':cols[i%cols.length]);
    }
  });

  weatherOverlay(o.weather || 'smoke', 0.45);
  if (o.location) locationCard(o.location, o.sub || '');
}

function medievalRainyFields(o = {}) {
  markBroll('medieval.rainyFields');
  periodDetail('wheat', U);
  const tod = o.tod || 'overcast';
  drawSky(tod, o);
  drawClouds(tod, 24, 11, 181);
  if (o.dof) dof(o.dof);

  back(() => {
    poly([[-2600, 480], [-1200, 10], [400, -35], [1800, 20], [2600, 480]], '#565c49');
    // Distant turning wooden windmill
    const wx = 340, wy = -25;
    poly([[wx - 44, wy + 130], [wx - 24, wy - 40], [wx + 24, wy - 40], [wx + 44, wy + 130]], '#5c4b3b');
    g.save(); g.translate(wx, wy - 18); g.rotate(U * 0.55);
    for (let i = 0; i < 4; i++) {
      g.rotate(Math.PI / 2);
      line([[0, 0], [0, -108]], 5, '#3d3024');
      rr(4, -102, 22, 74, 2, rgba('#d8cfb8', 0.72));
    }
    g.restore();
  }, { par: 0.42 });

  put(120, () => {
    rr(-2600, 130, 5200, 740, 0, '#4f4536');
    for (let x = -1800; x <= 1800; x += 220) {
      line([[x, 140], [x - 240, 580]], 8, rgba('#3b3226', 0.55));
    }
  });

  weatherOverlay(o.weather || 'rain', o.weatherStrength ?? 1.0);
  if (o.location) locationCard(o.location, o.sub || '');
}

const medieval = { castleFog: medievalCastleFog, torchWall: medievalTorchWall, marketDistance: medievalMarketDistance, rainyFields: medievalRainyFields };

// ============================================================================
// 6. BONUS ERAS: VIKING, JAPAN, WILD WEST (3 SHOTS EACH)
// ============================================================================

const viking = {
  longshipsFjord(o = {}) {
    markBroll('viking.longshipsFjord');
    periodDetail('coast', U);
    const tod = o.tod || 'overcast';
    drawSky(tod, o); drawClouds(tod, 20, 9, 191);
    if (o.dof) dof(o.dof);
    back(() => {
      poly([[-2600, 320], [-1500, -280], [-700, 40], [200, -310], [1100, 20], [1900, -260], [2600, 320]], '#3f4f5c');
      rr(-2600, 50, 5200, 800, 0, '#294354');
    }, { par: 0.35 });
    put(120, () => {
      [-380, 320].forEach((sx0, i) => {
        const sx = sx0 + shotTiming(o).elapsed * (36 + i * 8), sy = 135 + i * 32 + Math.sin(U * 2 + i) * 6;
        g.save(); g.translate(sx, sy);
        poly([[-135, -18], [135, -18], [160, -72], [120, 22], [-120, 22], [-160, -68]], '#523824');
        line([[0, -18], [0, -170]], 6, '#3b2718');
        poly([[-72, -150], [72, -150], [82, -55], [-62, -55]], '#f0e6d2');
        for (let k = -60; k <= 60; k += 30) rr(k, -150, 14, 95, 0, '#9c3228');
        line([[-126,-18],[0,-168],[126,-18]],3,'#4c3628');
        for(let j=-3;j<=3;j++) {
          const x=j*34;
          ell(x,-7,17,17,'#332a29'); ell(x,-7,14,14,j%2?'#b54432':'#e7b755');
          ell(x,-7,5,5,'#424852');
          line([[x+12,8],[x-8+Math.sin(U*3)*15,37]],5,'#906042');
        }
        g.restore();
      });
    });
    weatherOverlay(o.weather || 'fog', 0.85);
    if (o.location) locationCard(o.location, o.sub || '');
  },
  snowyMountains(o = {}) {
    markBroll('viking.snowyMountains');
    periodDetail('alpine', U);
    landscapePan({ tod: o.tod || 'overcast', farCol: '#6d7f8e', midCol: '#8fa1ad', nearCol: '#cfd9e0', river: false, weather: o.weather || 'snow', ...o });
  },
  meadHallFire(o = {}) {
    markBroll('viking.meadHallFire');
    periodDetail('guard', U);
    objectInsert({ object: 'sword', surface: 'wood', flicker: true, ...o });
    put(125, () => {
      // A stave-built drinking cup with iron hoops and a brass handle.
      g.save();
      g.translate(384,-169);
      g.rotate(.16);
      ell(24,107,145,28,'#382322');
      for (const width of [35,18]) curve([61,-56],[193,-48],[70,61],width,width===35?'#251d24':'#c3914a');
      rr(-78,-83,156,183,18,'#a85f33');
      for(let x=-61;x<78;x+=31) line([[x,-74],[x,89]],5,'#693821');
      for(const y of [-53,58]){
        rr(-83,y,166,22,5,'#43434a');
        for(let x=-63;x<=63;x+=42) ell(x,y+10,5,5,'#d7ae68');
      }
      ell(0,-82,81,32,'#e4ad55');
      ell(0,-82,69,22,'#562e20');
      ell(0,-77,61,15,'#e08d21');
      for(let j=0;j<7;j++) ell(48*Math.sin(j+U*.4),-78+7*Math.cos(j),8,5,'#ffe7ac');
      g.restore();
      glow(-464,-215,207,'#ff9134',.41+.08*Math.sin(U*11));
      for(let i=-2;i<=2;i++){
        const x=-471+i*31;
        const height=130-22*Math.abs(i)+23*Math.sin(U*8+i);
        poly([[x-37,-115],[x+13*Math.sin(U*9+i),-115-height],[x+32,-115]],'#e85921');
        ell(x,-136,20,height*.31,'#ffc438');
      }
      ell(-473,-44,131,25,'#43251f');
      for(const x of [-544,-413]) rr(x,-83,19,41,6,'#29242d');
      poly([[-589,-119],[-356,-119],[-397,-63],[-547,-63]],'#37313a');
      rr(-599,-128,253,19,8,'#86736b');
      for(let x=-541;x<-384;x+=34) ell(x,-95,7,12,'#ffab38');
    });
  },
};

const japan = {
  toriiMist(o = {}) {
    markBroll('japan.toriiMist');
    periodDetail('shrine', U);
    const tod = o.tod || 'dawn';
    drawSky(tod, o); drawClouds(tod, 14, 7, 201);
    if (o.dof) dof(o.dof);
    back(() => {
      poly([[-2600, 420], [-900, -160], [0, -290], [900, -150], [2600, 420]], '#566473');
      rr(-2600, 110, 5200, 740, 0, '#3f6275');
    }, { par: 0.35 });
    put(120, () => {
      // Vermilion Torii gate over misty water
      rr(-165, -180, 32, 340, 4, '#b83728');
      rr(133, -180, 32, 340, 4, '#b83728');
      poly([[-245, -188], [245, -188], [225, -152], [-225, -152]], '#b83728');
      rr(-210, -112, 420, 26, 4, '#b83728');
      rr(-18, -155, 36, 52, 2, '#1f2326');
    });
    weatherOverlay(o.weather || 'fog', 0.9);
    if (o.location) locationCard(o.location, o.sub || '');
  },
  pagodaBlossoms(o = {}) {
    markBroll('japan.pagodaBlossoms');
    periodDetail('shrine', U);
    const tod = o.tod || 'morning';
    drawSky(tod, o); drawClouds(tod, 14, 7, 207);
    if (o.dof) dof(o.dof);
    back(() => {
      // Three-tier wooden pagoda silhouette
      for (let t = 0; t < 3; t++) {
        const w = 320 - t * 68, y = 40 - t * 115;
        rr(-w * 0.35, y, w * 0.7, 126, 0, '#5a3b2a');
        for(let j=-2;j<=2;j++) {
          rr(j*w*0.13-8,y+21,16,59,2,'#ffc167');
          rr(j*w*0.13-1,y+21,3,59,0,'#5a3b2a');
        }
        rr(-w*0.42,y+78,w*0.84,11,1,'#b23429');
        poly([[-w * 0.62, y + 12], [0, y - 34], [w * 0.62, y + 12]], '#2c3038');
      }
      line([[0, -230], [0, -320]], 6, '#2c3038');
    }, { par: 0.48 });
    put(120, () => { rr(-2600, 114, 5200, 720, 0, '#526343'); });
    // Drifting cherry blossom petals
    front(() => {
      for (let i = 0; i < 42; i++) {
        const px = ((hsh(i * 19.1) * 2800 + U * 110) % 2800) - 1400;
        const py = ((hsh(i * 37.3) * 1400 + U * 90) % 1400) - 700;
        ell(px, py, 7, 4, 'rgba(247,198,212,0.82)');
      }
    }, { par: 1.15, blur: 1 });
    if (o.location) locationCard(o.location, o.sub || '');
  },
  bambooWind(o = {}) {
    markBroll('japan.bambooWind');
    periodDetail('shrine', U);
    drawSky(o.tod || 'morning', o);
    if (o.dof) dof(o.dof);
    put(110, () => {
      for (let x = -1600; x <= 1600; x += 130) {
        const sway = Math.sin(U * 1.4 + x * 0.01) * 18;
        line([[x, 920], [x + sway, -920]], 18 + (Math.abs(x) % 12), '#4e7340');
        for(let y=-660;y<690;y+=128){
          const a=x+sway*(920-y)/1840;
          rr(a-16,y,32,8,4,'#315338');
          const d=Math.sin(x+y)>0?1:-1;
          line([[a,y],[a+d*73,y-41]],4,'#315338');
          for(let j=1;j<=3;j++) ell(a+d*j*26,y-j*13,31,7,'#739746',d*(j%2?0.4:-0.9));
        }
      }
    });
    weatherOverlay(o.weather || 'fog', 0.6);
    if (o.location) locationCard(o.location, o.sub || '');
  },
};

const wildwest = {
  canyonHorizon(o = {}) {
    markBroll('wildwest.canyonHorizon');
    periodDetail('prairie', U);
    drawSky(o.tod || 'dusk', o); drawClouds(o.tod || 'dusk', 16, 7, 211);
    if (o.dof) dof(o.dof);
    back(() => {
      // Red rock mesas
      poly([[-1400, 200], [-1250, -140], [-720, -140], [-560, 200]], '#9c5236');
      poly([[220, 200], [340, -190], [920, -190], [1080, 200]], '#8c472e');
    }, { par: 0.35 });
    put(120, () => {
      rr(-2600, 150, 5200, 720, 0, '#b56e43');
      // Saguaro cactus silhouettes
      [-640, 480].forEach((cx) => {
        rr(cx - 12, -20, 24, 190, 12, '#3d5434');
        rr(cx - 48, 35, 36, 18, 8, '#3d5434'); rr(cx - 48, -10, 18, 56, 8, '#3d5434');
      });
    });
    weatherOverlay(o.weather || 'dust', 0.85);
    if (o.location) locationCard(o.location, o.sub || '');
  },
  dustyMainStreet(o = {}) {
    markBroll('wildwest.dustyMainStreet');
    periodDetail('prairie', U);
    drawSky(o.tod || 'day', o); drawClouds(o.tod || 'day', 14, 6, 219);
    if (o.dof) dof(o.dof);
    back(() => {
      for (let x = -1500; x <= 1500; x += 340) {
        rr(x, -120, 280, 300, 0, '#8f6b47');
        rr(x - 10, -155, 300, 42, 0, '#785738');
        for(let j=-97;j<165;j+=24) rr(x,j,280,3,0,'#735237');
        rr(x + 42, 10, 66, 158, 2, '#3b2b1d');
        rr(x+151,10,84,87,2,'#382c26'); rr(x+159,18,68,71,2,'#f7b955');
        rr(x+189,13,7,84,0,'#543c31'); rr(x+155,47,80,7,0,'#543c31');
        rr(x-12,-17,304,18,2,'#583624');
        for(const dx of [0,263]) rr(x+dx,0,15,178,2,'#674533');
      }
    }, { par: 0.55 });
    put(120, () => { rr(-2600, 165, 5200, 720, 0, '#b88e5c'); });
    weatherOverlay(o.weather || 'dust', 1.0);
    if (o.location) locationCard(o.location, o.sub || '');
  },
  desertSunset(o = {}) {
    markBroll('wildwest.desertSunset');
    periodDetail('alpine', U);
    skyPass({ tod: 'dusk', weather: o.weather || 'dust', ...o });
  },
};

for (const [lib, object, surface] of [
  [rome, 'scroll', 'stone'], [egypt, 'papyrus', 'stone'], [medieval, 'parchment', 'wood'],
  [viking, 'parchment', 'wood'], [japan, 'scroll', 'wood'], [wildwest, 'note', 'wood'],
]) {
  lib.insert = (o = {}) => objectInsert({ object, surface, ...o });
}

const greece = {}, france = {}, ww1 = {}, napoleon = {}, victoria = {}, renaissance = {};
const libraries = { ww2, rome, egypt, medieval, viking, japan, wildwest, greece, france, ww1, napoleon, victoria, renaissance };
for (const { era, id } of historyScenes) {
  libraries[era][id] = (o = {}) => {
    markBroll(era + '.' + id);
    historySet(id, shotTiming(o).elapsed, o);
    if (o.location) locationCard(o.location, o.sub || '');
  };
}
export { ww2, rome, egypt, medieval, viking, japan, wildwest, greece, france, ww1, napoleon, victoria, renaissance };

// Documentary silent-beat visuals (see silence.js).
export function action(visual,options={}){
  const {t0,dur}=shotTiming(options);
  drawBeat({u:U,...options,t0,dur,visual});
}

export { silenceBeat, bomberSilence, firefightSilence, stoneDragSilence, visualForSfx, silenceShakes, SILENCE_VISUALS } from './silence.js';
