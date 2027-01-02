// Cross-platform helper (Windows PowerShell, Linux, macOS). Run from anywhere.
// node kit.mjs new <project> [--egypt | --rome | --ww2 | --comedy | --era medieval|viking|japan|wildwest|greece|ww2|rome|egypt]
// node kit.mjs plan <project> [--era <name>] [--motion none]   auto shot list from script.txt + voice/words.json
// node kit.mjs qc <project>                    auto QC checks + annotated contact sheet
// node kit.mjs lint-script <project>           script specificity & cliché lint
// node kit.mjs audit <project>                 unified PASS/WARN/FAIL anti-mass-production audit
// node kit.mjs record <project> --channel <c>  record project into channel_registry/<c>.json
// node kit.mjs channels                        list the six channel profiles
// node kit.mjs channel <slug>                  print one channel profile
// node kit.mjs link <project>               point an existing project at this kit after moving it
// node kit.mjs build <project>
// node kit.mjs preview <project>            one still near the middle of every shot + contact sheet
// node kit.mjs sfx list | new <name> --from <similar> | build [name ...] | preview <name> [--play]
// node kit.mjs render <project> [--start 0] [--end 89] [--workers 4] [--resume] [--fast | --draft]
import fs from 'fs'; import path from 'path'; import { fileURLToPath, pathToFileURL } from 'url';
import { spawn, spawnSync } from 'child_process';
import {renderWorkers} from './engine/tools/render_workers.mjs';

const KIT = path.dirname(fileURLToPath(import.meta.url));
const ENGINE = path.join(KIT, 'engine');
const [cmd, target, ...rest] = process.argv.slice(2);
const FF = process.env.FFMPEG || 'ffmpeg';
const opt = (k, d) => { const i = rest.indexOf('--' + k); return i < 0 ? d : rest[i + 1]; };
const has = k => rest.includes('--' + k);
function die(m) { console.error(m); process.exit(1); }
if (cmd === 'sfx') {
  const candidates = [];
  if (process.env.PYTHON) candidates.push([process.env.PYTHON, []]);
  if (process.platform === 'win32') candidates.push(['py', ['-3']], ['python', []], ['python3', []]);
  else candidates.push(['python3', []], ['python', []]);
  let chosen = null;
  for (const [exe, pre] of candidates) {
    const r = spawnSync(exe, [...pre, '-c', 'import numpy, scipy'], { stdio: 'ignore', windowsHide: true });
    if (!r.error && r.status === 0) { chosen = [exe, pre]; break; }
  }
  if (!chosen) die('Python with numpy and scipy is required. Install: py -3 -m pip install numpy scipy (Linux/macOS: python3 -m pip install numpy scipy).');
  const args = process.argv.slice(3);
  const r = spawnSync(chosen[0], [...chosen[1], '-B', path.join(KIT, 'assets', 'sfx', 'make_sfx.py'), ...args], { stdio: 'inherit', windowsHide: true });
  if (r.error) die('Could not run SFX engine: ' + r.error.message);
  process.exit(r.status ?? 1);
}

if (cmd === 'channels' || cmd === 'channel') {
  const { listChannelProfiles, resolveChannelProfile } = await import(pathToFileURL(path.join(ENGINE, 'tools', 'channel_profiles.mjs')).href);
  if (cmd === 'channels') {
    for (const ch of listChannelProfiles()) {
      console.log([ch.slug, ch.name, ch.handle, 'era=' + ch.defaultEra, 'mode=' + ch.narrativeMode.split('.')[0]].join(' | '));
    }
    process.exit(0);
  }
  const slug = target;
  if (!slug) die('usage: node kit.mjs channel <slug>');
  const profile = resolveChannelProfile(slug);
  if (!profile) die('Unknown channel: ' + slug);
  console.log(JSON.stringify(profile, null, 2));
  process.exit(0);
}
if (!cmd || !target) die('usage: node kit.mjs new|link|build|preview|render|plan|qc|lint-script|audit|record|channels|channel <project|slug> [options]');
const P = path.resolve(target);
const frameFile = (dir, f) => path.join(dir, 'f' + String(f).padStart(4, '0') + '.jpg');

function run(exe, args, cwd = P) {
  const r = spawnSync(exe, args, { cwd, stdio: 'inherit', windowsHide: true });
  if (r.error) die('Could not run ' + exe + ': ' + r.error.message);
  if (r.status !== 0) die(exe + ' failed with exit code ' + r.status);
}
function runQuiet(exe, args) {
  return spawnSync(exe, args, { cwd: P, encoding: 'utf8', windowsHide: true, maxBuffer: 1 << 28 });
}
function link() {
  fs.writeFileSync(path.join(P, 'kit-location.json'), JSON.stringify({ engine: ENGINE }, null, 2));
}
function renderOverride() {
  const f = path.join(P, 'render-duration.json');
  if (!fs.existsSync(f)) return null;
  const d = Number(JSON.parse(fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, '')).duration);
  if (!Number.isFinite(d) || d <= 0) die('Invalid duration in render-duration.json');
  return d;
}
function duration() {
  const override = renderOverride();
  if (override !== null) return override;
  const s = fs.readFileSync(path.join(P, 'web', 'words.js'), 'utf8');
  const m = s.match(/DUR\s*=\s*([\d.]+)/);
  if (!m) die('No DUR in web/words.js');
  return Number(m[1]);
}
function build() { run(process.execPath, [path.join(P, 'build.mjs'), P]); }

async function shotTimes() {
  const { findChrome, loadChromium } = await import(pathToFileURL(path.join(P, 'platform.mjs')).href);
  const http = await import('http');
  const root = path.join(P, 'web');
  const mime = { js:'text/javascript', html:'text/html', png:'image/png', json:'application/json', ttf:'font/ttf' };
  const srv = http.createServer((q, s) => {
    const p = path.join(root, decodeURIComponent(q.url.split('?')[0]));
    if (!p.startsWith(root) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { s.writeHead(404); return s.end(); }
    s.writeHead(200, { 'Content-Type': mime[path.extname(p).slice(1)] || 'application/octet-stream' });
    fs.createReadStream(p).pipe(s);
  }).listen(0, '127.0.0.1');
  await new Promise(r => srv.on('listening', r));
  const browser = await loadChromium(P).launch({ executablePath: findChrome(), args: [] });
  try {
    const pg = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
    await pg.goto('http://127.0.0.1:' + srv.address().port + '/index.html');
    await pg.waitForFunction(() => window.ready || window.err, null, { timeout: 180000 });
    const info = await pg.evaluate(() => ({ shots: window.SHOTS, total: window.TOTAL, err: window.err }));
    if (info.err) throw new Error(info.err);
    return info;
  } finally { await browser.close(); srv.close(); }
}

async function sheetFrom(files, dest) {
  // Build a contact sheet with ffmpeg without any text filter dependency.
  const tmp = path.join(P, 'out', '.sheet');
  fs.rmSync(tmp, { recursive: true, force: true }); fs.mkdirSync(tmp, { recursive: true });
  files.forEach((f, i) => fs.copyFileSync(f, path.join(tmp, 's' + String(i).padStart(4, '0') + '.jpg')));
  const cols = Math.min(6, files.length), rows = Math.ceil(files.length / cols);
  run(FF, ['-v','error','-y','-framerate','1','-i',path.join(tmp,'s%04d.jpg'),'-vf','scale=480:270,tile=' + cols + 'x' + rows,'-frames:v','1','-q:v','3',dest]);
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log('contact sheet: ' + dest);
}
async function preview() {
  build();
  run(process.execPath, [path.join(ENGINE, 'tools', 'export_sound.mjs'), P]);
  const info = await shotTimes();
  if (renderOverride() !== null) info.total = Math.round(renderOverride() * 30);
  const dir = path.join(P, 'out', 'preview');
  fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  const frames = info.shots.map((t, i) => {
    const end = i + 1 < info.shots.length ? info.shots[i + 1] : duration();
    return Math.min(info.total - 1, Math.floor((t + end) / 2 * 30));
  });
  if (!frames.includes(0)) frames.unshift(0);
  run(process.execPath, [path.join(P, 'render.mjs'), dir, frames.join(',')]);
  const lines = info.shots.map((t, i) => {
    const end = i + 1 < info.shots.length ? info.shots[i + 1] : duration();
    return 'shot ' + (i + 1) + ': ' + t.toFixed(2) + '-' + end.toFixed(2) + ' s (' + (end - t).toFixed(2) + ' s)';
  });
  fs.writeFileSync(path.join(P, 'out', 'preview', 'shots.txt'), 'Contact sheet order, left to right, top to bottom: frame 0, then the middle of each shot.\n' + lines.join('\n') + '\n');
  await sheetFrom(frames.map(f => frameFile(dir, f)), path.join(P, 'out', 'preview_sheet.jpg'));
  console.log(lines.join('\n'));
}

async function renderAll() {
  if (!has('force')) {
    const { runAudit } = await import(pathToFileURL(path.join(ENGINE, 'tools', 'audit.mjs')).href);
    const { report, text } = runAudit(P, {
      channel: opt('channel', null),
      registryDir: opt('registry', null) || undefined,
    });
    if (report.status === 'FAIL') {
      process.stderr.write(text + '\n');
      die('Render refused: anti-mass-production audit FAILED (' + report.summary.errors + ' error(s)). Fix the issues above or pass --force to override.');
    }
  }
  build();
  const total = Math.round(duration() * 30);
  const start = Number(opt('start', 0));
  const end = Math.min(total - 1, Number(opt('end', total - 1)));
  if (!Number.isInteger(start) || !Number.isInteger(end) || start < 0 || end < start) die('Invalid frame range');
  const count = end - start + 1;
  const draft = has('draft'), fast = has('fast');
  if (draft && fast) die('Choose --fast or --draft.');
  const optimized = fast || draft;
  const samples = draft ? Math.ceil(count / 2) : count;
  const first = draft ? 0 : start;
  const requested = Number(opt('workers', 4));
  if (!Number.isInteger(requested) || requested < 1) die('Invalid --workers');
  const {workers,gib,capped}=renderWorkers(samples,requested);
  console.log('Physical RAM '+gib.toFixed(2)+' GiB. '+(capped?'8 GiB or less, limiting Chrome workers to 2.':'Using '+workers+' Chrome worker(s).'));
  const full = start === 0 && end === total - 1;
  const mode = draft ? 'draft' : fast ? 'fast' : 'standard';
  const dir = optimized ? path.join(P,'out',mode+'-frames',full ? 'full' : start+'-'+end)
                        : path.join(P, full ? 'frames' : 'frames-preview-range');
  const resume = has('resume');
  if (!resume) fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true }); fs.mkdirSync(path.join(P, 'out'), { recursive: true });

  // Find audio before spending time on frames. A missing full-length mix is an error for full renders.
  const audio = path.resolve(P, opt('audio', path.join('out', 'mix.wav')));
  if (!fs.existsSync(audio) && !has('silent')) die('Audio not found: ' + audio + '. Mix audio first (see SKILL.md), pass --audio <file>, or pass --silent.');

  const t0 = Date.now();
  console.log('Rendering frames ' + start + '-' + end + ' (' + count + ') with ' + workers + ' workers, ' + mode + ', '+samples+' sampled frames, no swiftshader.');
  const jobs = [];
  for (let i = 0; i < workers; i++) {
    const a = start + Math.floor(i * count / workers), b = start + Math.floor((i + 1) * count / workers) - 1;
    // Interleave heavy and light shots so a single worker does not draw the whole globe intro.
    const range = optimized ? [path.join(ENGINE,'render.mjs'),dir,(first+i)+'-'+(first+samples-1),String(workers),draft?'0.83':'0.93']
                            : [path.join(P,'render.mjs'),dir,a+'-'+b];
    jobs.push(new Promise(resolve => {
      const env = { ...process.env }; delete env.RESUME; if (resume) env.RESUME = '1'; if (has('no-shade')) env.NO_SHADE = '1';
      if (optimized) env.WEB = path.join(P,'web');
      if (draft) env.ALIX_DRAFT_START = String(start);
      const ch = spawn(process.execPath, range, { cwd: P, env, windowsHide: true });
      ch.stdout.on('data', d => process.stdout.write('[worker ' + i + '] ' + d));
      ch.stderr.on('data', d => process.stderr.write('[worker ' + i + '] ' + d));
      ch.on('error', e => { console.error(e); resolve(1); });
      ch.on('close', c => resolve(c ?? 1));
    }));
  }
  const codes = await Promise.all(jobs);
  if (codes.some(c => c !== 0)) die('A render worker failed: ' + codes.join(',') + '. Fix the error and rerun with --resume.');
  const missing = []; for (let f = first; f < first+samples; f++) if (!fs.existsSync(frameFile(dir, f))) missing.push(f);
  if (missing.length) die('Missing ' + missing.length + ' frames; first missing: ' + missing[0]);
  const frameSec = (Date.now() - t0) / 1000;

  const name = opt('out', draft ? 'draft_'+start+'_'+end+'.mp4' : full ? 'final.mp4' : 'range_' + start + '_' + end + '.mp4');
  const dest = path.resolve(P, 'out', name);
  const videoSec = count / 30;
  const args = ['-v','error','-y','-framerate',draft?'15':'30','-start_number',String(first),'-i',path.join(dir,'f%04d.jpg')];
  if (fs.existsSync(audio) && !has('silent')) {
    if (start > 0) args.push('-ss', String(start / 30));
    args.push('-i', audio, '-map','0:v:0','-map','1:a:0','-c:a','aac','-b:a','192k','-af','apad');
  } else args.push('-map','0:v:0');
  if (draft) args.push('-vf','fps=30');
  args.push('-c:v','libx264','-preset',draft?'ultrafast':fast?'veryfast':'medium','-crf',draft?'23':'18','-pix_fmt','yuv420p','-t',videoSec.toFixed(3),'-movflags','+faststart',dest);
  run(FF, args);
  const totalSec = (Date.now() - t0) / 1000;
  const timing = [
    'mode: '+mode, 'samples: '+samples, 'workers: ' + workers, 'physical_ram_gib: '+gib.toFixed(2),
    'frames: ' + count + ' (' + start + '-' + end + ')',
    'video_duration_s: ' + videoSec.toFixed(2),
    'frame_render_wall_s: ' + frameSec.toFixed(2),
    'total_wall_incl_encode_s: ' + totalSec.toFixed(2),
    'render_min_per_video_min_frames_only: ' + (frameSec / videoSec).toFixed(2),
    'render_min_per_video_min_total: ' + (totalSec / videoSec).toFixed(2)
  ].join('\n') + '\n';
  fs.writeFileSync(path.join(P, 'out', draft ? 'draft_timing.txt' : full ? 'render_timing.txt' : 'range_timing.txt'), timing);
  console.log(timing + 'video: ' + dest);
  const picked = []; const n = Math.min(samples, 36);
  for (let i = 0; i < n; i++) picked.push(first + Math.min(samples - 1, Math.floor((i + 0.5) * samples / n)));
  await sheetFrom(picked.map(f => frameFile(dir, f)), path.join(P, 'out', draft ? 'draft_sheet.jpg' : full ? 'frame_sheet.jpg' : 'range_sheet.jpg'));
  if (full && !draft) {
    const { recordRender } = await import(pathToFileURL(path.join(ENGINE, 'tools', 'channel_registry.mjs')).href);
    const rec = recordRender(P, { channel: opt('channel', null), registryDir: opt('registry', null) || undefined });
    if (rec) console.log('channel registry updated: ' + rec.file + ' (' + rec.totalVideos + ' video(s))');
  }
}

if (cmd === 'new') {
  const demos = ['egypt', 'rome', 'ww2', 'comedy'].filter(has);
  if (demos.length > 1) die('Choose only one of --egypt, --rome, --ww2, or --comedy');
  if (fs.existsSync(P) && fs.readdirSync(P).length) die('Target already exists and is not empty: ' + P);
  fs.mkdirSync(P, { recursive: true });
  fs.cpSync(ENGINE, P, { recursive: true, filter: src => !src.split(path.sep).includes('node_modules') });
  fs.mkdirSync(path.join(P, 'voice'), { recursive: true }); fs.mkdirSync(path.join(P, 'out'), { recursive: true });
  let eraName = opt('era', null);
  const demo = demos[0] || null;
  const channelArg = opt('channel', null);
  let channelProfile = null;
  if (channelArg) {
    const { resolveChannelProfile } = await import(pathToFileURL(path.join(ENGINE, 'tools', 'channel_profiles.mjs')).href);
    channelProfile = resolveChannelProfile(channelArg);
    if (!channelProfile) die('Unknown channel: ' + channelArg + '. Run: node kit.mjs channels');
    if (!eraName && !demo) eraName = channelProfile.defaultEra;
  }
  if (eraName && demo) die('Choose either a demo flag (--egypt/--rome/--ww2/--comedy) or --era <name>, not both');
  if (demo) {
    const ex = path.join(KIT, 'examples', demo);
    // Remove starter scenes so only the selected demo's source files are built.
    for (const f of fs.readdirSync(path.join(P, 'src'))) {
      if (/^\d.*\.js$/.test(f)) fs.rmSync(path.join(P, 'src', f));
    }
    for (const f of fs.readdirSync(path.join(ex, 'src'))) fs.copyFileSync(path.join(ex, 'src', f), path.join(P, 'src', f));
    fs.copyFileSync(path.join(ex, 'voice', 'words.js'), path.join(P, 'web', 'words.js'));
    fs.copyFileSync(path.join(ex, 'voice', 'env.js'), path.join(P, 'web', 'env.js'));
    for (const f of fs.readdirSync(path.join(ex, 'voice'))) fs.cpSync(path.join(ex, 'voice', f), path.join(P, 'voice', f), { recursive: true });
    fs.copyFileSync(path.join(ex, 'script.txt'), path.join(P, 'script.txt'));
    fs.copyFileSync(path.join(ex, 'tools', 'mix_audio.mjs'), path.join(P, 'tools', 'mix_' + demo + '.mjs'));
    if (fs.existsSync(path.join(ex, 'sound.json')))
      fs.copyFileSync(path.join(ex, 'sound.json'), path.join(P, 'sound.json'));
    if (fs.existsSync(path.join(ex, 'render-duration.json')))
      fs.copyFileSync(path.join(ex, 'render-duration.json'), path.join(P, 'render-duration.json'));
    if (fs.existsSync(path.join(ex, 'voice', 'dialogue.js')))
      fs.copyFileSync(path.join(ex, 'voice', 'dialogue.js'), path.join(P, 'web', 'dialogue.js'));
    if (fs.existsSync(path.join(ex, 'voices.json')))
      fs.copyFileSync(path.join(ex, 'voices.json'), path.join(P, 'voices.json'));
  }
  if (eraName) {
    const { ERA_CATALOG } = await import(pathToFileURL(path.join(ENGINE, 'tools', 'era_catalog.mjs')).href);
    const meta = ERA_CATALOG[eraName];
    if (!meta) die('Unknown era: ' + eraName + '. Available: ' + Object.keys(ERA_CATALOG).join(', '));
    // Write starter script.txt + minimal synthetic words.json/words.js/env.js + auto-planned 10_film.js
    fs.writeFileSync(path.join(P, 'script.txt'), meta.sampleScript + '\n');
    const wToks = meta.sampleScript.split(/\s+/).filter(Boolean);
    const wArr = wToks.map((w, i) => ({ w, s: +(i * 0.36).toFixed(2), e: +((i + 1) * 0.36 - 0.04).toFixed(2) }));
    const dur = +(wToks.length * 0.36 + 0.6).toFixed(2);
    fs.writeFileSync(path.join(P, 'voice', 'words.json'), JSON.stringify(wArr, null, 2));
    fs.writeFileSync(path.join(P, 'web', 'words.js'), `export const WT = ${JSON.stringify(wArr.map(x => x.s))};\nexport const WE = ${JSON.stringify(wArr.map(x => x.e))};\nexport const DUR = ${dur};\n`);
    fs.writeFileSync(path.join(P, 'web', 'env.js'), `export const ENV = new Array(${Math.ceil(dur * 60)}).fill(0.25);\nexport const BRI = new Array(${Math.ceil(dur * 60)}).fill(0.25);\nexport const EHZ = 60;\n`);
    const planArgs = [path.join(ENGINE, 'tools', 'plan_film.mjs'), P, '--era', eraName];
    if (channelProfile) planArgs.push('--channel', channelProfile.name);
    run(process.execPath, planArgs);
  }
  if (channelProfile) {
    const cfgPath = path.join(P, 'project.json');
    const cfg = fs.existsSync(cfgPath) ? JSON.parse(fs.readFileSync(cfgPath, 'utf8').replace(/^\uFEFF/, '')) : {};
    cfg.channel = channelProfile.name;
    if (eraName) cfg.era = eraName;
    if (!cfg.structure) cfg.structure = channelProfile.structures[0];
    fs.writeFileSync(cfgPath, JSON.stringify(cfg, null, 2) + '\n');
  }
  link(); build();
  console.log('Project ready: ' + P);
} else if (cmd === 'link') { link(); build(); console.log('Linked to ' + ENGINE); }
else if (cmd === 'build') build();
else if (cmd === 'preview') await preview();
else if (cmd === 'render') await renderAll();
else if (cmd === 'qc') {
  build();
  const qArgs = [path.join(ENGINE, 'tools', 'qc.mjs'), P];
  for (const flag of ['motion-warn', 'motion-fail']) { const v = opt(flag, null); if (v !== null) qArgs.push('--' + flag, v); }
  run(process.execPath, qArgs);
}
else if (cmd === 'plan') {
  const pArgs = [path.join(ENGINE, 'tools', 'plan_film.mjs'), P];
  for (const flag of ['era', 'globe-dur', 'globe-hold', 'globe-spin', 'globe-zoom', 'channel', 'seed', 'registry', 'motion', 'captions']) {
    const v = opt(flag, null);
    if (v !== null) pArgs.push('--' + flag, v);
  }
  run(process.execPath, pArgs); build();
  run(process.execPath, [path.join(ENGINE, 'tools', 'export_sound.mjs'), P]);
}
else if (cmd === 'lint-script') {
  const sArgs = [path.join(ENGINE, 'tools', 'script_lint.mjs'), P];
  for (const flag of ['channel', 'registry']) { const v = opt(flag, null); if (v !== null) sArgs.push('--' + flag, v); }
  if (has('strict')) sArgs.push('--strict');
  run(process.execPath, sArgs);
} else if (cmd === 'audit') {
  const aArgs = [path.join(ENGINE, 'tools', 'audit.mjs'), P];
  for (const flag of ['channel', 'registry']) { const v = opt(flag, null); if (v !== null) aArgs.push('--' + flag, v); }
  if (has('json')) aArgs.push('--json');
  run(process.execPath, aArgs);
} else if (cmd === 'record') {
  const { recordRender } = await import(pathToFileURL(path.join(ENGINE, 'tools', 'channel_registry.mjs')).href);
  const rec = recordRender(P, { channel: opt('channel', null), registryDir: opt('registry', null) || undefined });
  if (!rec) die('No channel specified. Pass --channel <name> or set "channel" in project.json.');
  console.log('Recorded "' + rec.id + '" in ' + rec.file + ' (' + rec.totalVideos + ' video(s))');
} else die('Unknown command: ' + cmd);
