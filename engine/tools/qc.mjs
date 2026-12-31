// Auto QC tool for Alix2D What-If projects.
// Usage: node engine/tools/qc.mjs <projectDir>
// Or via: node kit.mjs qc <projectDir>
// Checks:
//   1. Heads cropped by top of frame
//   2. Characters cut at left/right edges in close shots
//   3. Speech bubbles / text overlapping faces, overlapping each other, or off-screen
//   4. Static shots (<5% normalized camera motion)
//   5. Black or blank frames
//   6. Audio/video duration mismatch and audio clipping
// Outputs: <projectDir>/out/qc_report.json, <projectDir>/out/qc_report.txt, <projectDir>/out/qc_sheet.jpg
import fs from 'fs';
import path from 'path';
import http from 'http';
import { pathToFileURL } from 'url';
import { sfxDirs, missingSfxMessage, scriptSfx } from './sfx_lookup.mjs';
import { spawnSync } from 'child_process';
import { lintScript } from './script_lint.mjs';
import { checkUniqueness } from './channel_registry.mjs';

const P = path.resolve(process.argv[2] || '.');
const FF = process.env.FFMPEG || 'ffmpeg';
const FFPROBE = process.env.FFPROBE || 'ffprobe';

function rectOverlap(a, b) {
  const ox = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0);
  const oy = Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0);
  return ox > 0 && oy > 0 ? ox * oy : 0;
}
function rectArea(a) {
  return Math.max(0, a.x1 - a.x0) * Math.max(0, a.y1 - a.y0);
}

function getVideoDuration() {
  const ov = path.join(P, 'render-duration.json');
  if (fs.existsSync(ov)) {
    const d = Number(JSON.parse(fs.readFileSync(ov, 'utf8').replace(/^\uFEFF/, '')).duration);
    if (Number.isFinite(d) && d > 0) return d;
  }
  const wj = path.join(P, 'web', 'words.js');
  if (fs.existsSync(wj)) {
    const m = fs.readFileSync(wj, 'utf8').match(/DUR\s*=\s*([\d.]+)/);
    if (m) return Number(m[1]);
  }
  return 0;
}

function checkAudio(videoDur) {
  const issues = [];
  const audioInfo = { checked: [] };
  const candidates = [
    { label: 'mix', file: path.join(P, 'out', 'mix.wav') },
    { label: 'narration', file: path.join(P, 'voice', 'narration.wav') },
  ];
  for (const c of candidates) {
    if (!fs.existsSync(c.file)) continue;
    const pr = spawnSync(FFPROBE, ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', c.file], { encoding: 'utf8', windowsHide: true });
    const aDur = pr.status === 0 ? parseFloat(pr.stdout.trim()) : NaN;
    const vd = spawnSync(FF, ['-v', 'info', '-i', c.file, '-af', 'volumedetect', '-f', 'null', '-'], { encoding: 'utf8', windowsHide: true, maxBuffer: 1 << 24 });
    const stderr = vd.stderr || '';
    const mMax = stderr.match(/max_volume:\s*([-\d.]+)\s*dB/);
    const mMean = stderr.match(/mean_volume:\s*([-\d.]+)\s*dB/);
    const maxDb = mMax ? parseFloat(mMax[1]) : null;
    const meanDb = mMean ? parseFloat(mMean[1]) : null;
    audioInfo.checked.push({ label: c.label, file: path.relative(P, c.file), duration_s: Number.isFinite(aDur) ? +aDur.toFixed(3) : null, max_db: maxDb, mean_db: meanDb });
    if (Number.isFinite(aDur) && videoDur > 0 && Math.abs(aDur - videoDur) > 0.45) {
      // Only error if mix.wav mismatches videoDur, or narration mismatches when no render-duration override exists
      const hasOverride = fs.existsSync(path.join(P, 'render-duration.json'));
      const sev = (c.label === 'mix' || !hasOverride) ? 'ERROR' : 'INFO';
      issues.push({
        severity: sev,
        code: 'AUDIO_DURATION_MISMATCH',
        shot: null,
        frame: null,
        detail: `${c.label} (${aDur.toFixed(2)}s) vs video (${videoDur.toFixed(2)}s), diff=${(aDur - videoDur).toFixed(2)}s`,
      });
    }
    if (maxDb !== null && maxDb >= -0.05) {
      const sev = c.label === 'mix' ? 'ERROR' : 'WARN';
      issues.push({
        severity: sev,
        code: 'AUDIO_CLIPPING',
        shot: null,
        frame: null,
        detail: `${c.label} max_volume=${maxDb.toFixed(2)} dB (0 dBFS${c.label === 'narration' ? '; mix_audio.mjs normalizes to -1.5 dBTP' : ' clipping'})`,
      });
    }
  }
  if (audioInfo.checked.length === 0) {
    issues.push({ severity: 'WARN', code: 'NO_AUDIO_FOUND', shot: null, frame: null, detail: 'Neither out/mix.wav nor voice/narration.wav found' });
  }
  return { audioInfo, issues };
}

async function runQC() {
  const { findChrome, loadChromium } = await import(pathToFileURL(path.join(P, 'platform.mjs')).href);
  const root = path.join(P, 'web');
  const MIME = { js:'text/javascript', mjs:'text/javascript', html:'text/html', png:'image/png', jpg:'image/jpeg', jpeg:'image/jpeg', json:'application/json', ttf:'font/ttf', svg:'image/svg+xml' };
  const srv = http.createServer((q, s) => {
    const p = path.join(root, decodeURIComponent(q.url.split('?')[0]));
    if (!p.startsWith(root) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { s.writeHead(404); return s.end(); }
    s.writeHead(200, { 'Content-Type': MIME[path.extname(p).slice(1).toLowerCase()] || 'application/octet-stream' });
    // LY-170: projects keep their own copy of web/rig.js. If that copy predates the character-motion
    // telemetry, add the same read-only telemetry on the fly (only while QC serves the page).
    if (path.basename(p) === 'rig.js') {
      let src = fs.readFileSync(p, 'utf8');
      const push = 'scale: s, camZ: CAM.z });';
      if (!src.includes('wx: +(+x)') && src.includes(push) && src.includes('function armTarget(') && src.includes('export function actor(')) {
        src = src.replace(push, `scale: s, camZ: CAM.z,
      wx: +(+x).toFixed(1), wy: +(+y).toFixed(1), view: +(+(o.view ?? o.dir ?? 0)).toFixed(3),
      walk: o.walk == null ? null : +(+o.walk).toFixed(3),
      expr: typeof o.expr === 'function' ? 'fn' : String(o.expr || 'neutral'),
      armL: __qcArmKey(o.armL), armR: __qcArmKey(o.armR), headTilt: +(+(o.headTilt || 0)).toFixed(3),
      tilt: +(+(o.tilt || 0)).toFixed(3), bend: +(+(o.bend || 0)).toFixed(3), jump: +(+(o.jump || 0)).toFixed(1),
      sit: o.sit ? 1 : 0, item: (o.item || o.itemL) ? 1 : 0 });`);
        src = src.replace('export function actor(', `function __qcArmKey(spec) {
  try {
    if (Array.isArray(spec) && typeof spec[0] === 'number') return 'xy' + spec.map(v => Math.round(v * 20)).join(',');
    const a = armTarget(spec, NOW, 40);
    return Array.isArray(a.key) ? 'xy' + a.key.map(v => Math.round(v * 20)).join(',') : String(a.key);
  } catch { return 'down'; }
}
export function actor(`);
      }
      s.end(src);
      return;
    }
    fs.createReadStream(p).pipe(s);
  }).listen(0, '127.0.0.1');
  await new Promise(r => srv.on('listening', r));

  const videoDur = getVideoDuration();
  const browser = await loadChromium(P).launch({ executablePath: findChrome(), args: [] });
  try {
    const pg = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
    await pg.addInitScript(() => { window.__QC_ON = true; });
    await pg.goto('http://127.0.0.1:' + srv.address().port + '/index.html');
    await pg.waitForFunction(() => window.ready || window.err, null, { timeout: 180000 });
    const meta = await pg.evaluate(() => ({ shots: window.SHOTS || [], total: window.TOTAL || 0, err: window.err }));
    if (meta.err) throw new Error('page error: ' + meta.err);

    const dur = videoDur || (meta.total / 30);
    const maxFrame = Math.max(0, Math.round(dur * 30) - 1);
    const shots = meta.shots.map((t0, i) => {
      const t1 = i + 1 < meta.shots.length ? meta.shots[i + 1] : dur;
      return { idx: i + 1, t0, t1: Math.min(dur, t1) };
    }).filter(s => s.t0 < dur - 0.05);

    // Sample 3 points per shot (start+0.3s, mid, end-0.25s)
    const samples = [];
    for (const s of shots) {
      const sd = s.t1 - s.t0;
      const pts = sd < 0.9
        ? [{ pos: 'mid', t: (s.t0 + s.t1) / 2 }]
        : [
            { pos: 'start', t: s.t0 + Math.min(0.35, sd * 0.2) },
            { pos: 'mid', t: (s.t0 + s.t1) / 2 },
            { pos: 'end', t: s.t1 - Math.min(0.25, sd * 0.15) },
          ];
      for (const pt of pts) {
        const f = Math.max(0, Math.min(maxFrame, Math.round(pt.t * 30)));
        samples.push({ shot: s.idx, shotDur: sd, pos: pt.pos, t: pt.t, frame: f });
      }
    }

    const issues = [];
    const perShotCams = new Map();
    const perShotChars = new Map();
    const frameResults = [];

    for (const sp of samples) {
      const data = await pg.evaluate((f) => {
        window.renderFrame(f);
        const cv = document.getElementById('c');
        // Downscale to 160x90 for fast black/blank frame pixel analysis
        if (!window.__qcSm) {
          window.__qcSm = document.createElement('canvas');
          window.__qcSm.width = 160; window.__qcSm.height = 90;
          window.__qcSmG = window.__qcSm.getContext('2d', { willReadFrequently: true });
        }
        window.__qcSmG.drawImage(cv, 0, 0, 160, 90);
        const px = window.__qcSmG.getImageData(0, 0, 160, 90).data;
        let sum = 0, sum2 = 0, dark = 0;
        const n = 160 * 90;
        for (let i = 0; i < px.length; i += 4) {
          const y = 0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2];
          sum += y; sum2 += y * y;
          if (y < 12) dark++;
        }
        const mean = sum / n;
        const std = Math.sqrt(Math.max(0, sum2 / n - mean * mean));
        const qc = window.__QC || { actors: [], bubbles: [], texts: [], cam: null };
        const sig = [];
        for (let py = 2; py < 90; py += 5) for (let px0 = 2; px0 < 160; px0 += 5) {
          const idx = (py * 160 + px0) * 4;
          sig.push(Math.round(0.299 * px[idx] + 0.587 * px[idx + 1] + 0.114 * px[idx + 2]));
        }
        return {
          mean, std, darkFrac: dark / n, sig,
          cam: qc.cam ? { ...qc.cam } : null,
          broll: !!qc.broll,
          brollKind: qc.brollKind || null,
          actors: qc.actors.map(a => ({ ...a })),
          bubbles: qc.bubbles.map(b => ({ ...b })),
        };
      }, sp.frame);

      const frameIssues = [];
      const highlights = [];

      // Track B-roll vs character shot telemetry per shot
      if (!perShotChars.has(sp.shot)) perShotChars.set(sp.shot, { broll: false, brollKind: null, mainActors: 0, hasBubbles: false });
      const ps = perShotChars.get(sp.shot);
      if (data.broll) { ps.broll = true; ps.brollKind = data.brollKind; }
      if (data.bubbles.length > 0) ps.hasBubbles = true;
      const onScreenMain = data.actors.filter(a => !a.isExtra && a.headRight > 30 && a.headLeft < 1890 && a.headBot > 10 && a.y0 < 1070).length;
      if (onScreenMain > ps.mainActors) ps.mainActors = onScreenMain;

      // Track camera motion + pixel motion per shot
      if (data.cam) {
        if (!perShotCams.has(sp.shot)) perShotCams.set(sp.shot, { dur: sp.shotDur, cams: [], sigs: [] });
        perShotCams.get(sp.shot).cams.push(data.cam);
        perShotCams.get(sp.shot).sigs.push(data.sig);
      }

      // 5. Black / blank frame check
      if (data.mean < 8 && data.std < 6) {
        frameIssues.push({ severity: 'ERROR', code: 'BLACK_FRAME', shot: sp.shot, frame: sp.frame, detail: `mean=${data.mean.toFixed(1)}, std=${data.std.toFixed(1)}` });
      } else if (data.std < 3.5 && data.darkFrac > 0.95) {
        frameIssues.push({ severity: 'ERROR', code: 'BLANK_FRAME', shot: sp.shot, frame: sp.frame, detail: `mean=${data.mean.toFixed(1)}, std=${data.std.toFixed(1)}` });
      }

      // 1. Heads cropped by top of frame + 2. Characters cut at edges in close shots
      for (const a of data.actors) {
        const onScreen = a.headRight > 30 && a.headLeft < 1890 && a.headBot > 10 && a.y0 < 1070;
        if (!onScreen) continue;
        if (a.headTop < 6) {
          const sev = a.headTop < -12 ? 'ERROR' : 'WARN';
          frameIssues.push({
            severity: sev,
            code: 'HEAD_CROPPED',
            shot: sp.shot,
            frame: sp.frame,
            detail: `${a.name} headTop=${a.headTop.toFixed(0)}px (camZ=${(a.camZ||1).toFixed(2)})`,
          });
          highlights.push({ color: sev === 'ERROR' ? '#ff3b30' : '#ff9f0a', x0: a.headLeft, y0: Math.max(0, a.headTop), x1: a.headRight, y1: a.headBot, label: 'HEAD' });
        }
        // Edge cut in close shots (camZ >= 1.55 or big head)
        const isClose = (a.camZ || 1) >= 1.55 || (a.headBot - a.headTop) > 220;
        if (isClose && !a.isExtra) {
          const cutLeft = a.x0 < -20 && a.x1 > 90;
          const cutRight = a.x1 > 1940 && a.x0 < 1830;
          if (cutLeft || cutRight) {
            frameIssues.push({
              severity: 'WARN',
              code: 'EDGE_CUT_CLOSE',
              shot: sp.shot,
              frame: sp.frame,
              detail: `${a.name} cut on ${cutLeft ? 'left' : 'right'} edge (x=[${a.x0.toFixed(0)}..${a.x1.toFixed(0)}], camZ=${(a.camZ||1).toFixed(2)})`,
            });
            highlights.push({ color: '#ff9f0a', x0: Math.max(0, a.x0), y0: Math.max(0, a.y0), x1: Math.min(1920, a.x1), y1: Math.min(1080, a.y1), label: 'EDGE' });
          }
        }
      }

      // 3. Speech bubbles / text off-screen, overlapping faces, or overlapping each other
      for (let bi = 0; bi < data.bubbles.length; bi++) {
        const b = data.bubbles[bi];
        if (b.x0 < 4 || b.x1 > 1916 || b.y0 < 4 || b.y1 > 1076) {
          frameIssues.push({
            severity: 'ERROR',
            code: 'BUBBLE_OFFSCREEN',
            shot: sp.shot,
            frame: sp.frame,
            detail: `${b.kind} out of bounds [${b.x0.toFixed(0)},${b.y0.toFixed(0)},${b.x1.toFixed(0)},${b.y1.toFixed(0)}]`,
          });
          highlights.push({ color: '#ff3b30', x0: Math.max(0, b.x0), y0: Math.max(0, b.y0), x1: Math.min(1920, b.x1), y1: Math.min(1080, b.y1), label: 'OFFSCR' });
        }
        for (const a of data.actors) {
          if (a.isExtra) continue;
          const hbox = { x0: a.headLeft, y0: a.headTop, x1: a.headRight, y1: a.headBot };
          const ov = rectOverlap(b, hbox);
          const ha = rectArea(hbox);
          if (ha > 0 && ov / ha > 0.15) {
            frameIssues.push({
              severity: 'ERROR',
              code: 'BUBBLE_OVERLAPS_FACE',
              shot: sp.shot,
              frame: sp.frame,
              detail: `${b.kind} overlaps ${a.name}'s face by ${Math.round(100 * ov / ha)}%`,
            });
            highlights.push({ color: '#ff3b30', x0: b.x0, y0: b.y0, x1: b.x1, y1: b.y1, label: 'FACE_OV' });
          }
        }
        for (let bj = bi + 1; bj < data.bubbles.length; bj++) {
          const b2 = data.bubbles[bj];
          const ov = rectOverlap(b, b2);
          const ma = Math.min(rectArea(b), rectArea(b2));
          if (ma > 0 && ov / ma > 0.10) {
            frameIssues.push({
              severity: 'ERROR',
              code: 'BUBBLE_OVERLAP',
              shot: sp.shot,
              frame: sp.frame,
              detail: `${b.kind} overlaps ${b2.kind} by ${Math.round(100 * ov / ma)}%`,
            });
            highlights.push({ color: '#ff3b30', x0: b.x0, y0: b.y0, x1: b.x1, y1: b.y1, label: 'OVERLAP' });
          }
        }
      }

      issues.push(...frameIssues);
      frameResults.push({ ...sp, issues: frameIssues, highlights, cam: data.cam });
    }

    // 4. Static shot check (<5% normalized camera motion across shots >= 1.5s)
    const staticShots = new Set();
    for (const [shotIdx, entry] of perShotCams.entries()) {
      if (entry.dur < 1.5 || entry.cams.length < 2) continue;
      let maxMotion = 0;
      const c0 = entry.cams[0];
      for (const c of entry.cams.slice(1)) {
        const dx = Math.abs(c.x - c0.x) / 1920;
        const dy = Math.abs(c.y - c0.y) / 1080;
        const dz = Math.abs(c.z - c0.z) / Math.max(0.5, c0.z);
        maxMotion = Math.max(maxMotion, dx + dy + dz);
      }
      // If CAM is at identity {0,0,1} (globe/map/explainer shot), check pixel motion instead
      let isAnimatedScreen = false;
      if (Math.abs(c0.x) < 1 && Math.abs(c0.y) < 1 && Math.abs(c0.z - 1) < 0.02 && entry.sigs.length >= 2) {
        const s0 = entry.sigs[0], s1 = entry.sigs[entry.sigs.length - 1];
        let diff = 0;
        for (let k = 0; k < s0.length; k++) diff += Math.abs(s0[k] - s1[k]);
        if (diff / (s0.length * 255) > 0.015) isAnimatedScreen = true;
      }
      if (maxMotion < 0.05 && !isAnimatedScreen) {
        staticShots.add(shotIdx);
        issues.push({
          severity: 'WARN',
          code: 'STATIC_SHOT',
          shot: shotIdx,
          frame: frameResults.find(fr => fr.shot === shotIdx && fr.pos === 'mid')?.frame ?? null,
          detail: `shot ${shotIdx} (${entry.dur.toFixed(1)}s) camera motion=${(maxMotion * 100).toFixed(1)}% (<5%)`,
        });
      }
    }

    // 5b. Documentary B-roll ratio & consecutive character-shot check
    let brollShots = 0, charShots = 0, curRun = 0, maxRun = 0, runStart = 0;
    const longRuns = [];
    let dialogueBubbleShots = 0;
    for (const s of shots) {
      const ps = perShotChars.get(s.idx) || { broll: false, mainActors: 0, hasBubbles: false };
      if (ps.hasBubbles) dialogueBubbleShots++;
      const isBroll = ps.broll || ps.mainActors === 0;
      if (isBroll) {
        brollShots++;
        if (curRun > 3) longRuns.push({ from: runStart, to: s.idx - 1, len: curRun });
        curRun = 0;
      } else {
        charShots++;
        if (curRun === 0) runStart = s.idx;
        curRun++;
        if (curRun > maxRun) maxRun = curRun;
      }
    }
    if (curRun > 3) longRuns.push({ from: runStart, to: shots[shots.length - 1].idx, len: curRun });
    const brollRatio = shots.length > 0 ? brollShots / shots.length : 0;
    const isComedyDialogue = dialogueBubbleShots >= Math.max(3, Math.floor(shots.length * 0.25));
    if (shots.length >= 6 && !isComedyDialogue) {
      if (brollRatio < 0.25) {
        issues.push({
          severity: 'WARN',
          code: 'LOW_BROLL_RATIO',
          shot: null,
          frame: null,
          detail: `B-roll/environment shots = ${brollShots}/${shots.length} (${(brollRatio * 100).toFixed(1)}%, target 35-50% for documentary pacing)`,
        });
      }
      for (const r of longRuns) {
        issues.push({
          severity: 'WARN',
          code: 'CONSECUTIVE_CHAR_SHOTS',
          shot: r.from,
          frame: frameResults.find(fr => fr.shot === r.from && fr.pos === 'mid')?.frame ?? null,
          detail: `S${String(r.from).padStart(2,'0')}-S${String(r.to).padStart(2,'0')} has ${r.len} consecutive character shots (recommended max 2-3)`,
        });
      }
    }
    const brollSummary = {
      broll_shots: brollShots,
      character_shots: charShots,
      ratio: +(brollRatio.toFixed(3)),
      max_consecutive_character_shots: maxRun,
      is_comedy_dialogue: isComedyDialogue,
    };

    // 6. Audio check
    const { audioInfo, issues: audioIssues } = checkAudio(dur);
    issues.push(...audioIssues);

    // Build annotated contact sheet (one tile per shot, preferring problem frames if a shot has issues)
    const tiles = [];
    for (const s of shots) {
      const sFrames = frameResults.filter(fr => fr.shot === s.idx);
      const worst = sFrames.find(fr => fr.issues.some(x => x.severity === 'ERROR'))
        || sFrames.find(fr => fr.issues.length > 0)
        || sFrames.find(fr => fr.pos === 'mid')
        || sFrames[0];
      if (!worst) continue;
      const codes = [...new Set([
        ...worst.issues.map(x => x.code),
        ...(staticShots.has(s.idx) ? ['STATIC_SHOT'] : []),
      ])];
      const sev = worst.issues.some(x => x.severity === 'ERROR') ? 'ERROR'
        : (codes.length > 0 ? 'WARN' : 'OK');
      tiles.push({ shot: s.idx, frame: worst.frame, sev, codes, highlights: worst.highlights });
    }

    // Render annotated contact sheet on an offscreen canvas inside Chromium
    const sheetB64 = await pg.evaluate((tiles) => {
      const cols = Math.min(5, Math.max(1, tiles.length));
      const rows = Math.ceil(tiles.length / cols);
      const tw = 480, th = 270;
      const sc = document.createElement('canvas');
      sc.width = cols * tw; sc.height = rows * th;
      const sg = sc.getContext('2d');
      sg.fillStyle = '#121216'; sg.fillRect(0, 0, sc.width, sc.height);
      const cv = document.getElementById('c');
      tiles.forEach((tile, idx) => {
        window.renderFrame(tile.frame);
        const col = idx % cols, row = Math.floor(idx / cols);
        const ox = col * tw, oy = row * th;
        sg.drawImage(cv, ox, oy, tw, th);
        // Draw highlight boxes
        const sx = tw / 1920, sy = th / 1080;
        for (const h of tile.highlights || []) {
          sg.strokeStyle = h.color; sg.lineWidth = 3;
          sg.strokeRect(ox + h.x0 * sx, oy + h.y0 * sy, Math.max(4, (h.x1 - h.x0) * sx), Math.max(4, (h.y1 - h.y0) * sy));
        }
        // Border color by severity
        const bcol = tile.sev === 'ERROR' ? '#ff3b30' : tile.sev === 'WARN' ? '#ff9f0a' : '#34c759';
        sg.strokeStyle = bcol; sg.lineWidth = 6;
        sg.strokeRect(ox + 3, oy + 3, tw - 6, th - 6);
        // Label bar
        const label = `S${String(tile.shot).padStart(2, '0')} f${tile.frame} | ${tile.codes.length ? tile.codes.join(',') : 'OK'}`;
        sg.fillStyle = 'rgba(12,12,16,0.82)';
        sg.fillRect(ox + 6, oy + 6, tw - 12, 26);
        sg.fillStyle = bcol;
        sg.font = 'bold 14px monospace';
        sg.fillText(label.slice(0, 56), ox + 12, oy + 24);
      });
      return sc.toDataURL('image/jpeg', 0.90).split(',')[1];
    }, tiles);

    fs.mkdirSync(path.join(P, 'out'), { recursive: true });
    const sheetPath = path.join(P, 'out', 'qc_sheet.jpg');
    fs.writeFileSync(sheetPath, Buffer.from(sheetB64, 'base64'));

    // Silent beats: too long, too frequent, or missing SFX files
    {
      const sp = path.join(P, 'voice', 'silences.json');
      if (fs.existsSync(sp)) {
        const sil = JSON.parse(fs.readFileSync(sp, 'utf8').replace(/^\uFEFF/, '')).silences || [];
        const dirs = sfxDirs(P);

        const exists = (name) => dirs.some(d => ['.wav', '.ogg', '.mp3', '.flac'].some(e => fs.existsSync(path.join(d, name + e))));
        for (const sb of sil) {
          if (sb.dur > 6.05) issues.push({ severity: 'WARN', code: 'SILENCE_TOO_LONG', shot: null, frame: Math.round(sb.t * 30), detail: 'silent beat at ' + sb.t.toFixed(2) + 's lasts ' + sb.dur.toFixed(2) + 's (recommended 3-6 s)' });
          if (sb.dur < 1.5) issues.push({ severity: 'WARN', code: 'SILENCE_TOO_SHORT', shot: null, frame: Math.round(sb.t * 30), detail: 'silent beat at ' + sb.t.toFixed(2) + 's lasts only ' + sb.dur.toFixed(2) + 's' });
          if (!(sb.sfx || []).length) issues.push({ severity: 'WARN', code: 'SILENCE_NO_SFX', shot: null, frame: Math.round(sb.t * 30), detail: 'silent beat at ' + sb.t.toFixed(2) + 's has no SFX cues' });
          for (const c of sb.sfx || []) {
            if (c.file ? !fs.existsSync(path.resolve(P, c.file)) : !exists(c.name)) issues.push({ severity: 'ERROR', code: 'SILENCE_SFX_MISSING', shot: null, frame: Math.round(sb.t * 30), detail: 'Silent beat at ' + sb.t.toFixed(2) + 's: ' + missingSfxMessage(P, c) });
            if ((c.offset || 0) > sb.dur + 0.01) issues.push({ severity: 'WARN', code: 'SILENCE_SFX_OUTSIDE', shot: null, frame: Math.round(sb.t * 30), detail: 'SFX ' + c.name + ' starts ' + c.offset + 's into a ' + sb.dur + 's silence' });
          }
        }
        const sorted = [...sil].sort((a, b) => a.t - b.t);
        for (let i = 1; i < sorted.length; i++) {
          const gap = sorted[i].t - sorted[i - 1].t;
          if (gap < 45) issues.push({ severity: 'WARN', code: 'SILENCE_TOO_FREQUENT', shot: null, frame: Math.round(sorted[i].t * 30), detail: 'silent beats at ' + sorted[i - 1].t.toFixed(2) + 's and ' + sorted[i].t.toFixed(2) + 's are only ' + gap.toFixed(1) + 's apart (aim for one per 60-90 s)' });
        }
        if (dur > 0 && sil.length > Math.max(1, Math.ceil(dur / 60) + 1)) issues.push({ severity: 'WARN', code: 'SILENCE_TOO_FREQUENT', shot: null, frame: null, detail: sil.length + ' silent beats in ' + dur.toFixed(1) + 's (aim for about one per 60-90 s)' });
      }
    }

    // Current script tags: catch missing sounds even if the voice has not been prepared again.
    {
      const dirs = sfxDirs(P);
      const seen = new Set();
      const sp = path.join(P, 'voice', 'silences.json');
      if (fs.existsSync(sp)) {
        for (const sb of JSON.parse(fs.readFileSync(sp, 'utf8').replace(/^\uFEFF/, '')).silences || [])
          for (const c of sb.sfx || []) if (!c.file) seen.add(c.name);
      }
      for (const c of scriptSfx(P)) {
        if (seen.has(c.name)) continue;
        seen.add(c.name);
        if (!dirs.some(d => ['.wav', '.ogg', '.mp3', '.flac'].some(e => fs.existsSync(path.join(d, c.name + e)))))
          issues.push({ severity: 'ERROR', code: 'SILENCE_SFX_MISSING', shot: null, frame: null, detail: 'script.txt: ' + missingSfxMessage(P, c) });
      }
    }

    // 7. Script specificity lint & cross-video uniqueness checks (anti-mass-production)
    let scriptLintSummary = null;
    let uniquenessSummary = null;
    try {
      const sl = lintScript(P, { strict: false });
      scriptLintSummary = { status: sl.status, words: sl.metrics.words, specificsPer150: sl.metrics.specificsPer150, cliches: sl.metrics.cliches, sourceEntries: sl.metrics.sourceEntries };
      for (const it of sl.issues) {
        // Keep QC non-blocking for legacy demo scripts without sources.md; audit enforces strict gate
        issues.push({ severity: 'WARN', code: 'SCRIPT_' + it.code, shot: null, frame: null, detail: it.detail });
      }
    } catch (err) {
      console.error('QC script lint failed: ' + (err && err.stack ? err.stack : err));
    }
    try {
      const uq = checkUniqueness(P);
      uniquenessSummary = { status: uq.status, channel: uq.channel, comparedCount: uq.comparedCount };
      for (const it of uq.issues) {
        if (it.code === 'NO_CHANNEL_SET') continue;
        issues.push({ severity: it.severity === 'ERROR' ? 'WARN' : 'WARN', code: 'UNIQUE_' + it.code, shot: null, frame: null, detail: it.detail });
      }
    } catch (err) {
      console.error('QC uniqueness check failed: ' + (err && err.stack ? err.stack : err));
    }

    // 8. Character motion check (LY-170)
    // Measures how much the characters themselves move inside each character shot: world position,
    // walk cycle, arm poses, expression, head tilt, facing. Mouth flaps, blinking and the rig's built-in
    // breathing/weight sway are ignored. A character shot is STATIC when nothing but the mouth moves.
    // Thresholds (share of static character shots): WARN above warnShare (default 0.30), FAIL above
    // failShare (default 0.60). Configure in project.json:
    //   "qc": { "characterMotion": { "warnShare": 0.3, "failShare": 0.6, "minShotSec": 2.0 } }
    // or on the CLI: node kit.mjs qc <dir> --motion-warn 0.3 --motion-fail 0.6
    // Deliberate stills are excluded: stillShot() in the shot, project.json "scenes": [{"shot": N, "motion": "none"}]
    // or {"static": true}, or "staticShots": [N].
    let characterMotionSummary = null;
    {
      const argv = process.argv.slice(2);
      const cliOpt = (k) => { const i = argv.indexOf('--' + k); return i < 0 ? null : argv[i + 1]; };
      let cfg = {};
      try { cfg = JSON.parse(fs.readFileSync(path.join(P, 'project.json'), 'utf8').replace(/^\uFEFF/, '')); } catch {}
      const cm = (cfg.qc && cfg.qc.characterMotion) || {};
      const num = (v, d) => (v != null && Number.isFinite(Number(v)) ? Number(v) : d);
      const warnShare = num(cliOpt('motion-warn'), num(cm.warnShare, 0.30));
      const failShare = num(cliOpt('motion-fail'), num(cm.failShare, 0.60));
      const minShotSec = num(cm.minShotSec, 2.0);
      const optOut = new Set((Array.isArray(cfg.staticShots) ? cfg.staticShots : []).map(Number));
      const sceneRules = Array.isArray(cfg.scenes) ? cfg.scenes : [];
      for (const r of sceneRules) {
        if (!r || typeof r !== 'object' || !(r.motion === 'none' || r.static === true)) continue;
        if (r.shot != null) optOut.add(Number(r.shot));
        else if (r.t != null) {
          const hit = shots.find(s => Math.abs(s.t0 - Number(r.t)) < 0.35);
          if (hit) optOut.add(hit.idx);
        }
      }

      const motionSamples = [];
      for (const s of shots) {
        const sd = s.t1 - s.t0;
        // Sampling about every 0.3 s; authored arm keyframes are also read directly from the telemetry.
        // The first ~0.3 s can still show the previous shot during a transition; those frames are dropped below.
        const n = Math.max(4, Math.min(24, Math.ceil(sd / 0.3) + 1));
        for (let k = 0; k < n; k++) {
          const t = s.t0 + 0.04 + (sd - 0.14) * (k / (n - 1));
          motionSamples.push({ shot: s.idx, t, frame: Math.max(0, Math.min(maxFrame, Math.round(t * 30))) });
        }
      }
      const perShot = new Map();
      for (const ms of motionSamples) {
        const data = await pg.evaluate((f) => {
          if (window.__QC) window.__QC.still = false;
          window.renderFrame(f);
          const cv = document.getElementById('c');
          if (!window.__qcMo) {
            window.__qcMo = document.createElement('canvas');
            window.__qcMo.width = 1920; window.__qcMo.height = 1080;
            window.__qcMoG = window.__qcMo.getContext('2d', { willReadFrequently: true });
          }
          const qc = window.__QC || { actors: [] };
          const cam = qc.cam ? { ...qc.cam } : { x: 0, y: 0, z: 1 };
          const actors = (qc.actors || []).filter(a => !a.isExtra).map(a => {
            const out = { ...a };
            // Fallback for projects whose rig copy predates the motion telemetry: compare pixels inside
            // the character box, resampled to a fixed 28x56 grid so camera pans/zooms do not count.
            if (a.wx === undefined) {
              const w = a.x1 - a.x0, h = a.y1 - a.y0;
              if (w > 4 && h > 4) {
                window.__qcMoG.drawImage(cv, 0, 0);
                const GW = 28, GH = 56, grid = [];
                const sx0 = Math.max(0, a.x0), sy0 = Math.max(0, a.y0);
                const img = window.__qcMoG.getImageData(Math.floor(sx0), Math.floor(sy0), Math.max(1, Math.min(1920 - Math.floor(sx0), Math.ceil(a.x1 - sx0))), Math.max(1, Math.min(1080 - Math.floor(sy0), Math.ceil(a.y1 - sy0))));
                for (let gy = 0; gy < GH; gy++) for (let gx = 0; gx < GW; gx++) {
                  const px = Math.min(img.width - 1, Math.floor((gx + 0.5) / GW * img.width));
                  const py = Math.min(img.height - 1, Math.floor((gy + 0.5) / GH * img.height));
                  const idx = (py * img.width + px) * 4;
                  grid.push(Math.round(0.299 * img.data[idx] + 0.587 * img.data[idx + 1] + 0.114 * img.data[idx + 2]));
                }
                out.grid = grid;
              }
              const z = cam.z || 1;
              out.wx = +(((a.x0 + a.x1) / 2 - 960) / z + cam.x).toFixed(1);
              out.wy = +((a.y1 - 540) / z + cam.y).toFixed(1);
              out.fallback = true;
            }
            return out;
          });
          return { actors, broll: !!qc.broll, still: !!qc.still, cam };
        }, ms.frame);
        if (!perShot.has(ms.shot)) perShot.set(ms.shot, []);
        perShot.get(ms.shot).push({ ...ms, ...data });
      }

      const results = [];
      for (const s of shots) {
        const frAll = perShot.get(s.idx) || [];
        // Drop frames still showing the previous shot through an incoming transition (longest transition 0.55 s, previous shot
        // visible for its first half), so its actors are not mixed into this shot.
        const fr = frAll.filter(f => f.t >= s.t0 + Math.min(0.3, (s.t1 - s.t0) * 0.2));
        if (!fr.length) continue;
        const isBroll = fr.some(f => f.broll);
        const withActors = fr.filter(f => f.actors.length > 0);
        if (isBroll || withActors.length < 2) continue;
        const dur = s.t1 - s.t0;
        const still = fr.some(f => f.still) || optOut.has(s.idx);
        // Track each character by name + left-to-right rank among same-named actors.
        const tracks = new Map();
        for (const f of fr) {
          const sorted = [...f.actors].sort((a, b) => a.wx - b.wx);
          const seen = {};
          for (const a of sorted) {
            const nm = a.name || 'actor';
            seen[nm] = (seen[nm] || 0) + 1;
            const key = nm + '#' + seen[nm];
            if (!tracks.has(key)) tracks.set(key, []);
            tracks.get(key).push(a);
          }
        }
        const reasons = new Set();
        let usedFallback = false;
        const counts = fr.map(f => f.actors.length);
        if (Math.max(...counts) !== Math.min(...counts)) reasons.add('characters enter/leave');
        for (const [, tr] of tracks) {
          if (tr.length < 2) continue;
          const a0 = tr[0];
          const maxDx = Math.max(...tr.map(a => Math.abs(a.wx - a0.wx)));
          if (maxDx > 18) reasons.add('walk/position');
          if (tr.some(a => a.walk != null)) reasons.add('walk cycle');
          if (a0.fallback) {
            usedFallback = true;
            const grids = tr.filter(a => a.grid).map(a => a.grid);
            if (grids.length >= 2) {
              const g0 = grids[0];
              let changedFrames = 0;
              for (const g of grids.slice(1)) {
                let diff = 0, cnt = 0;
                for (let k = 0; k < g0.length; k++) {
                  const row = Math.floor(k / 28);
                  // skip the mouth band (rows ~16-22 of 56) so lip sync alone never counts as motion
                  if (row >= 15 && row <= 23) continue;
                  cnt++;
                  if (Math.abs(g[k] - g0[k]) > 28) diff++;
                }
                if (cnt && diff / cnt > 0.035) changedFrames++;
              }
              if (changedFrames > 0) reasons.add('pose pixels changed');
            }
            continue;
          }
          if (new Set(tr.map(a => a.armL)).size > 1 || new Set(tr.map(a => a.armR)).size > 1) reasons.add('arm pose');
          // Authored arm keyframes that change pose inside this shot count even if a sample lands between them.
          for (const seq of tr.flatMap(a => [a.armSeqL, a.armSeqR])) {
            if (!Array.isArray(seq) || seq.length < 2) continue;
            const inside = seq.filter(([kt], j) => j > 0 && kt > s.t0 + 0.05 && kt < s.t1 - 0.05);
            if (inside.length && new Set(seq.map(k => k[1])).size > 1) reasons.add('arm pose');
          }
          if (tr.some(a => a.yawn != null && a.yawn >= s.t0 - 0.3 && a.yawn < s.t1)) reasons.add('yawn');
          if (new Set(tr.map(a => a.expr)).size > 1) reasons.add('expression');
          if (Math.max(...tr.map(a => a.headTilt)) - Math.min(...tr.map(a => a.headTilt)) > 0.045) reasons.add('head tilt/nod');
          if (Math.max(...tr.map(a => a.view)) - Math.min(...tr.map(a => a.view)) > 0.3) reasons.add('turn');
          if (tr.some(a => Math.abs(a.jump || 0) > 2) || new Set(tr.map(a => a.sit)).size > 1) reasons.add('jump/sit');
        }
        const moved = reasons.size > 0;
        results.push({ shot: s.idx, t0: +s.t0.toFixed(2), dur: +dur.toFixed(2), still, moved, reasons: [...reasons], fallback: usedFallback, evaluated: dur >= minShotSec });
      }
      const evaluated = results.filter(r => r.evaluated && !r.still);
      const staticOnes = evaluated.filter(r => !r.moved);
      const share = evaluated.length ? staticOnes.length / evaluated.length : 0;
      let verdict = 'PASS';
      if (evaluated.length >= 2 && share > failShare) verdict = 'FAIL';
      else if (evaluated.length >= 1 && share > warnShare) verdict = 'WARN';
      for (const r of staticOnes) {
        issues.push({ severity: 'WARN', code: 'STATIC_CHARACTERS', shot: r.shot, frame: frameResults.find(x => x.shot === r.shot && x.pos === 'mid')?.frame ?? null,
          detail: `shot ${r.shot} (${r.dur.toFixed(1)}s): characters only move their mouths (no walk, arm, expression, head or position change)` });
      }
      if (verdict !== 'PASS') {
        issues.push({ severity: verdict === 'FAIL' ? 'ERROR' : 'WARN', code: verdict === 'FAIL' ? 'CHARACTER_MOTION_STATIC' : 'CHARACTER_MOTION_LOW',
          shot: null, frame: null,
          detail: `${staticOnes.length}/${evaluated.length} character shots are static (${(share * 100).toFixed(0)}%; warn >${Math.round(warnShare * 100)}%, fail >${Math.round(failShare * 100)}%). Add character motion: walkTo(), arm keyframes [[t,'pose']], ex([[t,'expr']]), headTilt.` });
      }
      characterMotionSummary = {
        character_shots_evaluated: evaluated.length,
        static_character_shots: staticOnes.length,
        static_share: +share.toFixed(3),
        warn_share: warnShare,
        fail_share: failShare,
        min_shot_sec: minShotSec,
        deliberate_stills: results.filter(r => r.still).map(r => r.shot),
        verdict,
        shots: results,
      };
    }

    // 9. Date / event captions (LY-171): warn when the script names dates or key events but the film draws no caption.
    let captionSummary = null;
    {
      let script = '';
      try { script = fs.readFileSync(path.join(P, 'script.txt'), 'utf8'); } catch {}
      let film = '';
      try { film = fs.readFileSync(path.join(P, 'src', '10_film.js'), 'utf8'); } catch {}
      let cfg = {};
      try { cfg = JSON.parse(fs.readFileSync(path.join(P, 'project.json'), 'utf8').replace(/^\uFEFF/, '')); } catch {}
      const dateRes = [
        /\b\d{1,4}\s*(?:A\.?\s?D\.?|B\.?\s?C\.?(?:E\.?)?|C\.?\s?E\.?)(?![a-z])/,
        /\b(?:\d{1,2}(?:st|nd|rd|th)|first|second|third|fourth|fifth|\w+teenth|twentieth)[- ]century\b/i,
        /\b(?:in|by|around)\s+(?:the\s+year\s+)?\d{3,4}\b/i,
        /\b(?:1\d{3}|20[0-2]\d)\b/,
        /\b(?:Day|Night|Year)\s+\d{1,3}\b/i,
        /\b(?:January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{1,2}/,
        /\b(?:Great Fire|Black Death|Great Plague|French Revolution|Civil War|World War (?:One|Two|I|II)|Great Depression|Gold Rush|Boston Tea Party|Crusades?|Battle of [A-Z][a-z]+|Siege of [A-Z][a-z]+)\b/,
      ];
      const hits = [];
      for (const sent of script.split(/(?<=[.!?])\s+|\n/)) if (dateRes.some(re => re.test(sent))) hits.push(sent.trim().slice(0, 80));
      const captionCalls = (film.match(/\b(?:hud|lowerThird|stamp|kinetic|title)\s*\(/g) || []).length + (film.match(/title:\s*\{\s*text/g) || []).length;
      const optedOut = cfg.captions === 'none' || cfg.captions === false;
      captionSummary = { script_date_or_event_lines: hits.length, caption_calls: captionCalls, opted_out: optedOut, examples: hits.slice(0, 4) };
      if (hits.length && captionCalls === 0 && !optedOut) {
        issues.push({ severity: 'WARN', code: 'CAPTIONS_MISSING', shot: null, frame: null,
          detail: `script mentions dates/events (${hits.length} line(s), e.g. "${hits[0]}") but the film has no on-screen date/event caption. Run "node kit.mjs plan" or add hud(['1066', 'NORMAN LANDING'], a, a + 4) in the Rome style.` });
      }
    }

    const errors = issues.filter(i => i.severity === 'ERROR');
    const warns = issues.filter(i => i.severity === 'WARN');
    const report = {
      project: P,
      duration_s: +dur.toFixed(2),
      shots: shots.length,
      sampled_frames: samples.length,
      summary: { errors: errors.length, warnings: warns.length, status: errors.length === 0 ? (warns.length === 0 ? 'PASS' : 'PASS_WITH_WARNINGS') : 'FAIL' },
      broll: brollSummary,
      characterMotion: characterMotionSummary,
      captions: captionSummary,
      audio: audioInfo,
      scriptLint: scriptLintSummary,
      uniqueness: uniquenessSummary,
      issues,
      sheet: sheetPath,
    };
    const jsonPath = path.join(P, 'out', 'qc_report.json');
    const txtPath = path.join(P, 'out', 'qc_report.txt');
    fs.writeFileSync(jsonPath, JSON.stringify(report, null, 2));

    const lines = [
      `QC Report: ${path.basename(P)} (${dur.toFixed(2)}s, ${shots.length} shots, ${samples.length} sampled frames)`,
      `Status: ${report.summary.status} (errors=${errors.length}, warnings=${warns.length})`,
      `Character motion: ${characterMotionSummary ? characterMotionSummary.verdict + ' (' + characterMotionSummary.static_character_shots + '/' + characterMotionSummary.character_shots_evaluated + ' character shots static)' : 'n/a'}`,
      `B-roll: ${brollShots}/${shots.length} (${(brollRatio * 100).toFixed(1)}%), max consecutive character shots: ${maxRun}`,
      `Sheet: ${sheetPath}`,
      '',
    ];
    if (issues.length === 0) lines.push('No issues found.');
    else for (const it of issues) lines.push(`[${it.severity}] ${it.code} ${it.shot ? 'S' + it.shot : ''}${it.frame != null ? ' f' + it.frame : ''}: ${it.detail}`);
    const txt = lines.join('\n') + '\n';
    fs.writeFileSync(txtPath, txt);
    console.log(txt);
    if (report.summary.status === 'FAIL') process.exitCode = 1;
  } finally {
    await browser.close();
    srv.close();
  }
}

runQC().catch(e => { console.error(e); process.exit(1); });
