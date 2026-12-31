// Reusable Rome-calibrated cinematic camera presets + shot-rhythm helper.
// Every preset clamps values safely under MAXZ=3, keeps handheld drift active,
// and auto-scales easing/DOF to shot progress p (0..1) regardless of shot duration.
import { clamp, lerp, smooth, dof, ST } from './core.js';
import * as C from './rig.js';

const MAX_SAFE_Z = 2.85;
const MIN_SAFE_Z = 0.62;
const MAX_PAN_SPAN = 880; // keeps camera inside standard ±3500 sets
const clampZ = (z) => clamp(z, MIN_SAFE_Z, MAX_SAFE_Z);
const clampDof = (d) => clamp(d, 0, 12);
const clampDrift = (d) => clamp(d ?? 1.1, 0.75, 1.8);
const clampPunch = (a) => clamp(a ?? 0.08, 0.04, 0.14);

// Same cinematic ease as 99_play.js: slow start, long soft landing.
export const camEase = (p) => {
  const q = clamp(p);
  return q < 0.35
    ? 0.35 * Math.pow(q / 0.35, 2.2) * 0.62 / 0.35
    : 0.62 + 0.38 * (1 - Math.pow(1 - (q - 0.35) / 0.65, 3));
};

// Head-safe framing centers for an actor standing at feet (x, y) with scale s.
// Prevents top-of-head cropping even at close-up zoom.
function headSafeY(kind, y, s = 1) {
  const hc = y - 372 * s;
  if (kind === 'wide') return y - 410 * s;
  if (kind === 'full') return y - 310 * s;
  if (kind === 'medium') return hc + 70 * s;
  return hc + 42 * s; // close: keeps full head + hair + helmet cleanly inside frame
}

function buildPunch(o) {
  if (Array.isArray(o.punch) && o.punch.length) {
    return o.punch.map(([t, amt]) => [t, clampPunch(amt)]);
  }
  if (o.punchAt != null) return [[o.punchAt, clampPunch(o.punchAmt)]];
  return [];
}

function buildShake(o) {
  if (Array.isArray(o.shake) && o.shake.length) {
    return o.shake.map(([t, dur, amp]) => [t, clamp(dur ?? 0.35, 0.12, 0.8), clamp(amp ?? 8, 3, 12)]);
  }
  if (o.shakeAt != null) return [[o.shakeAt, clamp(o.shakeDur ?? 0.38, 0.12, 0.8), clamp(o.shakeAmt ?? 8, 3, 12)]];
  return [];
}

/** Always-on organic handheld camera feel (baked into every non-globe preset). */
export function handheldDrift(o = {}) {
  return { drift: clampDrift(typeof o === 'number' ? o : o.amount ?? 1.15) };
}

/** 1. Globe / map intro (Rome shot 1). Camera is null; use with MAP.map + presenter(). */
export function globeZoomIn(o = {}) {
  return {
    name: 'globeZoomIn',
    size: 'wide',
    cam: null,
    dofAt: () => 0,
    opts: { tr: o.tr || 'cut', drift: 0 },
  };
}

/** 2. Whip-pan arrival into a wide lateral parallax track (Rome shot 6). */
export function whipArrive(x = 0, y = 165, o = {}) {
  const s = clamp(o.s ?? 1, 0.7, 1.3);
  const span = clamp(o.span ?? 540, 220, MAX_PAN_SPAN);
  const dir = o.dir === -1 ? -1 : 1;
  const x0 = x - dir * span * 0.5;
  const x1 = x + dir * span * 0.5;
  const z0 = clampZ(o.z ?? 1.04);
  const z1 = clampZ(o.z1 ?? (z0 + 0.08));
  const cy = o.cy ?? headSafeY('wide', y, s);
  const d0 = clampDof(o.dof ?? 2.0);
  return {
    name: 'whipArrive',
    size: 'wide',
    cam: (u, p) => {
      const e = camEase(p);
      return { x: lerp(x0, x1, e), y: cy, z: lerp(z0, z1, e) };
    },
    dofAt: () => d0,
    opts: {
      tr: 'whip',
      dir,
      ...handheldDrift(o.drift ?? 1.15),
      punch: buildPunch(o),
      shake: buildShake(o),
    },
  };
}

/** 3. Cinematic dolly push-in on subject with growing crowd/background blur (Rome shot 7). */
export function dollyPushBlurCrowd(x = 0, y = 165, o = {}) {
  const s = clamp(o.s ?? 1, 0.7, 1.3);
  const z0 = clampZ(o.z0 ?? 1.08);
  const z1 = clampZ(o.z1 ?? Math.min(MAX_SAFE_Z, z0 + 0.62));
  const y0 = o.y0 ?? (y - 315 * s);
  const y1 = o.y1 ?? headSafeY('medium', y, s);
  const x1 = x + clamp(o.dx ?? 0, -180, 180);
  const d0 = clampDof(o.dof0 ?? 3.5);
  const d1 = clampDof(o.dof1 ?? 8.5);
  return {
    name: 'dollyPushBlurCrowd',
    size: 'medium',
    cam: (u, p) => {
      const e = camEase(p);
      return { x: lerp(x, x1, e), y: lerp(y0, y1, e), z: lerp(z0, z1, e) };
    },
    dofAt: (p) => lerp(d0, d1, smooth(clamp(p))),
    opts: {
      tr: o.tr || 'cut',
      ...handheldDrift(o.drift ?? 1.1),
      punch: buildPunch(o),
      shake: buildShake(o),
    },
  };
}

/** 4. Smooth lateral parallax track across multi-layer sets (Rome shots 3 & 6). */
export function parallaxTrack(x0 = -340, x1 = 220, y = 165, o = {}) {
  const s = clamp(o.s ?? 1, 0.7, 1.3);
  const mid = (x0 + x1) / 2;
  const halfSpan = clamp(Math.abs(x1 - x0) / 2, 90, MAX_PAN_SPAN / 2);
  const dir = x1 >= x0 ? 1 : -1;
  const a = mid - dir * halfSpan;
  const b = mid + dir * halfSpan;
  const z0 = clampZ(o.z ?? 1.14);
  const z1 = clampZ(o.z1 ?? (z0 + 0.07));
  const cy = o.cy ?? (y - 330 * s);
  const d0 = clampDof(o.dof ?? 2.2);
  return {
    name: 'parallaxTrack',
    size: z0 < 1.25 ? 'wide' : 'full',
    cam: (u, p) => {
      const e = camEase(p);
      return { x: lerp(a, b, e), y: cy, z: lerp(z0, z1, e) };
    },
    dofAt: () => d0,
    opts: {
      tr: o.tr || 'cut',
      dir: o.dir,
      ...handheldDrift(o.drift ?? 1.1),
      punch: buildPunch(o),
      shake: buildShake(o),
    },
  };
}

/** 5. Focus pull across the set, auto-scaled to shot progress p (Rome shot 8). */
export function rackFocus(x = 0, y = 165, o = {}) {
  const s = clamp(o.s ?? 1, 0.7, 1.3);
  const pullIn = (o.dir || 'in') !== 'out';
  const d0 = clampDof(o.dof0 ?? (pullIn ? 2.0 : 9.0));
  const d1 = clampDof(o.dof1 ?? (pullIn ? 9.0 : 2.0));
  const z0 = clampZ(o.z0 ?? 1.18);
  const z1 = clampZ(o.z1 ?? (z0 + 0.16));
  const x1 = x + clamp(o.dx ?? 45, -220, 220);
  const cy = o.cy ?? (y - 325 * s);
  return {
    name: 'rackFocus',
    size: 'full',
    cam: (u, p) => {
      const e = camEase(p);
      return { x: lerp(x, x1, e), y: cy, z: lerp(z0, z1, e) };
    },
    dofAt: (p) => lerp(d0, d1, smooth(clamp(p * 1.15))),
    opts: {
      tr: o.tr || 'cut',
      ...handheldDrift(o.drift ?? 1.05),
      punch: buildPunch(o),
      shake: buildShake(o),
    },
  };
}

/** 6. Close-up with head-safe framing, soft push-in and beat punch (Rome shot 9). */
export function punchInCloseup(x = 0, y = 165, o = {}) {
  const s = clamp(o.s ?? 1, 0.7, 1.3);
  const z0 = clampZ(o.z0 ?? 2.38);
  const z1 = clampZ(o.z1 ?? Math.min(MAX_SAFE_Z, z0 + 0.22));
  const cy = o.cy ?? headSafeY('close', y, s);
  const d0 = clampDof(o.dof ?? 9.0);
  const absPunches = buildPunch(o);
  const autoFrac = absPunches.length === 0 ? clamp(o.punchFrac ?? 0.35, 0.15, 0.75) : null;
  const autoAmt = clampPunch(o.punchAmt ?? 0.08);
  return {
    name: 'punchInCloseup',
    size: 'close',
    cam: (u, p) => {
      const e = camEase(p);
      let z = lerp(z0, z1, e);
      if (autoFrac != null && p >= autoFrac) {
        z = clampZ(z * (1 + autoAmt * C.spring((p - autoFrac) * 2.2, 16, 0.5)));
      }
      return { x: x + (o.dx || 0), y: cy, z };
    },
    dofAt: () => d0,
    opts: {
      tr: o.tr || 'push',
      dir: o.dir,
      ...handheldDrift(o.drift ?? 1.2),
      punch: absPunches,
      shake: buildShake(o),
    },
  };
}

/** 7. High wide establishing crane descent (Rome shot 2). */
export function establishingCrane(x = 0, y = 165, o = {}) {
  const s = clamp(o.s ?? 1, 0.7, 1.3);
  const z0 = clampZ(o.z0 ?? 0.78);
  const z1 = clampZ(o.z1 ?? Math.min(1.15, z0 + 0.14));
  const y0 = o.y0 ?? (y - 540 * s);
  const y1 = o.y1 ?? (y - 435 * s);
  const x1 = x + clamp(o.dx ?? 90, -260, 260);
  const d0 = clampDof(o.dof ?? 1.0);
  return {
    name: 'establishingCrane',
    size: 'wide',
    cam: (u, p) => {
      const e = camEase(p);
      return { x: lerp(x, x1, e), y: lerp(y0, y1, e), z: lerp(z0, z1, e) };
    },
    dofAt: () => d0,
    opts: {
      tr: o.tr || 'fade',
      ...handheldDrift(o.drift ?? 0.95),
      punch: buildPunch(o),
      shake: buildShake(o),
    },
  };
}

/** 8. Medium-close reaction shot with beat punch & optional impact shake (Rome shot 4). */
export function reactionPunch(x = 0, y = 165, o = {}) {
  const s = clamp(o.s ?? 1, 0.7, 1.3);
  const z0 = clampZ(o.z0 ?? 1.88);
  const z1 = clampZ(o.z1 ?? Math.min(MAX_SAFE_Z, z0 + 0.24));
  const cy = o.cy ?? headSafeY('medium', y, s);
  const d0 = clampDof(o.dof ?? 8.2);
  const absPunches = buildPunch(o);
  const autoFrac = absPunches.length === 0 ? clamp(o.punchFrac ?? 0.25, 0.1, 0.75) : null;
  const autoAmt = clampPunch(o.punchAmt ?? 0.09);
  return {
    name: 'reactionPunch',
    size: 'medium',
    cam: (u, p) => {
      const e = camEase(p);
      let z = lerp(z0, z1, e);
      if (autoFrac != null && p >= autoFrac) {
        z = clampZ(z * (1 + autoAmt * C.spring((p - autoFrac) * 2.2, 16, 0.5)));
      }
      return { x: x + (o.dx || 0), y: cy, z };
    },
    dofAt: () => d0,
    opts: {
      tr: o.tr || 'cut',
      ...handheldDrift(o.drift ?? 1.25),
      punch: absPunches,
      shake: buildShake(o),
    },
  };
}


// ==================== DOCUMENTARY B-ROLL CAMERA PRESETS ====================
// Guaranteed >= 12% normalized camera motion so QC never flags STATIC_SHOT.

/** 9. Slow documentary lateral tracking shot across trenches, streets, landscapes, aqueducts. */
export function slowLateralTrack(x0 = -420, x1 = 420, y = -40, o = {}) {
  const mid = (x0 + x1) / 2;
  const halfSpan = clamp(Math.abs(x1 - x0) / 2, 180, MAX_PAN_SPAN / 2);
  const dir = x1 >= x0 ? 1 : -1;
  const a = mid - dir * halfSpan;
  const b = mid + dir * halfSpan;
  const z0 = clampZ(o.z0 ?? o.z ?? 1.04);
  const z1 = clampZ(o.z1 ?? (z0 + 0.08));
  const cy = o.cy ?? y;
  const d0 = clampDof(o.dof ?? 1.2);
  return {
    name: 'slowLateralTrack',
    size: 'wide',
    cam: (u, p) => {
      const e = camEase(p);
      return { x: lerp(a, b, e), y: cy + (o.dy ? lerp(0, o.dy, e) : 0), z: lerp(z0, z1, e) };
    },
    dofAt: () => d0,
    opts: {
      tr: o.tr || 'cut',
      dir: o.dir,
      ...handheldDrift(o.drift ?? 0.9),
      punch: buildPunch(o),
      shake: buildShake(o),
    },
  };
}

/** 10. Documentary vertical sky tilt (clouds/planes down to horizon or horizon up to sky). */
export function skyTilt(x = 0, y0 = -240, y1 = -30, o = {}) {
  const z0 = clampZ(o.z0 ?? o.z ?? 1.02);
  const z1 = clampZ(o.z1 ?? (z0 + 0.10));
  const dx = clamp(o.dx ?? 70, -240, 240);
  const d0 = clampDof(o.dof ?? 0.6);
  return {
    name: 'skyTilt',
    size: 'wide',
    cam: (u, p) => {
      const e = camEase(p);
      return { x: lerp(x - dx * 0.5, x + dx * 0.5, e), y: lerp(y0, y1, e), z: lerp(z0, z1, e) };
    },
    dofAt: () => d0,
    opts: {
      tr: o.tr || 'fade',
      ...handheldDrift(o.drift ?? 0.85),
      punch: buildPunch(o),
      shake: buildShake(o),
    },
  };
}

/** 11. Slow macro push-in for close-up object inserts (letter, radio, watch, helmet, scroll). */
export function insertPush(x = 0, y = 0, o = {}) {
  const z0 = clampZ(o.z0 ?? 1.04);
  const z1 = clampZ(o.z1 ?? Math.min(MAX_SAFE_Z, z0 + 0.30));
  const dx = clamp(o.dx ?? 28, -140, 140);
  const dy = clamp(o.dy ?? -14, -100, 100);
  const d0 = clampDof(o.dof0 ?? 2.2);
  const d1 = clampDof(o.dof1 ?? 5.5);
  return {
    name: 'insertPush',
    size: 'close',
    cam: (u, p) => {
      const e = camEase(p);
      return { x: lerp(x - dx * 0.4, x + dx * 0.6, e), y: lerp(y, y + dy, e), z: lerp(z0, z1, e) };
    },
    dofAt: (p) => lerp(d0, d1, smooth(clamp(p))),
    opts: {
      tr: o.tr || 'cut',
      ...handheldDrift(o.drift ?? 0.78),
      punch: buildPunch(o),
      shake: buildShake(o),
    },
  };
}

/** 12. Contemplative documentary hold on a wide horizon / sea / artillery skyline with creeping zoom. */
export function horizonHold(x = 0, y = -60, o = {}) {
  const z0 = clampZ(o.z0 ?? 0.94);
  const z1 = clampZ(o.z1 ?? Math.min(MAX_SAFE_Z, z0 + 0.16));
  const dx = clamp(o.dx ?? 130, -280, 280);
  const dy = clamp(o.dy ?? -20, -120, 120);
  const d0 = clampDof(o.dof ?? 0.9);
  return {
    name: 'horizonHold',
    size: 'wide',
    cam: (u, p) => {
      const e = camEase(p);
      return { x: lerp(x - dx * 0.5, x + dx * 0.5, e), y: lerp(y, y + dy, e), z: lerp(z0, z1, e) };
    },
    dofAt: () => d0,
    opts: {
      tr: o.tr || 'cut',
      ...handheldDrift(o.drift ?? 0.95),
      punch: buildPunch(o),
      shake: buildShake(o),
    },
  };
}

/** 13. Sweeping aerial flyover pan for plane formations, cities, seas and battlefields. */
export function flyover(x0 = -480, x1 = 480, y = -130, o = {}) {
  const mid = (x0 + x1) / 2;
  const halfSpan = clamp(Math.abs(x1 - x0) / 2, 220, MAX_PAN_SPAN / 2);
  const dir = x1 >= x0 ? 1 : -1;
  const a = mid - dir * halfSpan;
  const b = mid + dir * halfSpan;
  const z0 = clampZ(o.z0 ?? 0.98);
  const z1 = clampZ(o.z1 ?? (z0 + 0.12));
  const arcY = o.arcY ?? -36;
  const d0 = clampDof(o.dof ?? 0.7);
  return {
    name: 'flyover',
    size: 'wide',
    cam: (u, p) => {
      const e = camEase(p);
      return { x: lerp(a, b, e), y: y + Math.sin(e * Math.PI) * arcY, z: lerp(z0, z1, e) };
    },
    dofAt: () => d0,
    opts: {
      tr: o.tr || 'cut',
      dir: o.dir,
      ...handheldDrift(o.drift ?? 0.92),
      punch: buildPunch(o),
      shake: buildShake(o),
    },
  };
}

/**
 * Shot-rhythm helper: picks a varied wide -> medium -> close sequence and
 * guarantees the same preset is never used twice in a row.
 * Usage:
 *   const R = createRhythm();
 *   cshot(a, R.next('establish', 0, 165), ({ dof }) => { ... });
 */
export function createRhythm(opts = {}) {
  let lastPreset = null;
  let lastSize = null;
  let sameSizeRun = 0;
  let dirFlip = 1;
  const history = [];
  const seed = opts && opts.seed != null ? (Number(opts.seed) >>> 0) : null;
  let rngState = seed == null ? 0 : (seed || 1);
  const rand = () => {
    if (seed == null) return 0;
    rngState |= 0; rngState = (rngState + 0x6D2B79F5) | 0;
    let t = Math.imul(rngState ^ (rngState >>> 15), 1 | rngState);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  const POOLS = {
    tension:   ['reactionPunch', 'dollyPushBlurCrowd', 'punchInCloseup'],
    establish: ['establishingCrane', 'whipArrive', 'parallaxTrack'],
    travel:    ['parallaxTrack', 'whipArrive', 'dollyPushBlurCrowd'],
    crowd:     ['whipArrive', 'parallaxTrack', 'dollyPushBlurCrowd'],
    detail:    ['rackFocus', 'dollyPushBlurCrowd', 'reactionPunch'],
    question:  ['reactionPunch', 'punchInCloseup', 'dollyPushBlurCrowd'],
    reveal:    ['dollyPushBlurCrowd', 'rackFocus', 'punchInCloseup'],
    impact:    ['reactionPunch', 'punchInCloseup', 'whipArrive'],
    payoff:    ['establishingCrane', 'dollyPushBlurCrowd', 'parallaxTrack'],
  };

  function make(name, x, y, o = {}) {
    if (name === 'globeZoomIn') return globeZoomIn(o);
    if (name === 'whipArrive') return whipArrive(x, y, { dir: dirFlip, ...o });
    if (name === 'dollyPushBlurCrowd') return dollyPushBlurCrowd(x, y, o);
    if (name === 'parallaxTrack') {
      const span = o.span ?? 480;
      const x0 = o.x0 ?? (x - dirFlip * span * 0.5);
      const x1 = o.x1 ?? (x + dirFlip * span * 0.5);
      return parallaxTrack(x0, x1, y, o);
    }
    if (name === 'rackFocus') return rackFocus(x, y, o);
    if (name === 'punchInCloseup') return punchInCloseup(x, y, o);
    if (name === 'establishingCrane') return establishingCrane(x, y, o);
    return reactionPunch(x, y, o);
  }

  return {
    next(beat, x = 0, y = 165, o = {}) {
      if (beat === 'globe') {
        const pr = globeZoomIn(o);
        lastPreset = pr.name; lastSize = pr.size; sameSizeRun = 1;
        history.push({ name: pr.name, size: pr.size });
        return pr;
      }
      const pool = POOLS[beat] || ['parallaxTrack', 'dollyPushBlurCrowd', 'reactionPunch', 'rackFocus', 'punchInCloseup'];
      const eligible = pool.filter((n) => n !== lastPreset && !(sameSizeRun >= 2 && make(n, x, y, o).size === lastSize));
      const fallback = pool.filter((n) => n !== lastPreset);
      const choices = eligible.length ? eligible : (fallback.length ? fallback : pool);
      const chosen = seed == null ? choices[0] : choices[Math.floor(rand() * choices.length)];
      const pr = make(chosen, x, y, o);
      dirFlip = -dirFlip;
      sameSizeRun = pr.size === lastSize ? sameSizeRun + 1 : 1;
      lastPreset = pr.name;
      lastSize = pr.size;
      history.push({ name: pr.name, size: pr.size });
      return pr;
    },
    history: () => history.slice(),
  };
}

/** Convenience wrapper that connects a preset to shot() and auto-applies preset DOF. */
export function bindPresetShot(shotFn) {
  return function cshot(t0, preset, drawFn, extraOpts = {}) {
    const opts = { ...(preset.opts || {}), ...extraOpts };
    if (preset.cam !== null && (opts.drift == null || opts.drift < 0.75)) {
      opts.drift = clampDrift(opts.drift);
    }
    return shotFn(t0, preset.cam, (u, p, dt) => {
      if (!ST.timing || ST.timing.t0 !== t0) ST.timing = { t0, dur: p > 0.00001 ? Math.max(0.01, dt / p) : 3 };
      const d = preset.dofAt ? preset.dofAt(p) : 0;
      drawFn({ p, u, dt, dof: d });
      if (preset.dofAt && d > 0 && ST.dof === 0) dof(d);
    }, opts);
  };
}
