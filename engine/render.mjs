// usage: node render.mjs <outdir> <frames: "a-b" or "1,2,3"> [step] [quality]
// Run from the project folder. Uses installed Google Chrome. Never adds swiftshader flags.
import http from 'http'; import fs from 'fs'; import path from 'path';
import { fileURLToPath } from 'url';
import { findChrome, loadChromium } from './platform.mjs';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const [,, outdir, spec, step = '1', qual = '0.96'] = process.argv;
if (!outdir || !spec) { console.error('usage: node render.mjs <outdir> <a-b or 1,2,3> [step] [quality]'); process.exit(2); }
fs.mkdirSync(outdir, { recursive: true });
let frames = [];
for (const part of spec.split(',')) { if (part.includes('-')) { const [a, b] = part.split('-').map(Number); for (let f = a; f <= b; f += +step) frames.push(f); } else frames.push(+part); }
const root = path.resolve(process.env.WEB || path.join(HERE, 'web'));
const MIME = { js:'text/javascript', mjs:'text/javascript', html:'text/html', png:'image/png', jpg:'image/jpeg', jpeg:'image/jpeg', webp:'image/webp', svg:'image/svg+xml', ttf:'font/ttf', otf:'font/otf', woff:'font/woff', woff2:'font/woff2', json:'application/json', css:'text/css' };
const srv = http.createServer((q, s) => {
  const p = path.join(root, decodeURIComponent(q.url.split('?')[0]));
  if (!p.startsWith(root) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { s.writeHead(404); return s.end(); }
  s.writeHead(200, { 'Content-Type': MIME[path.extname(p).slice(1).toLowerCase()] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(s);
}).listen(0, '127.0.0.1');
await new Promise(r => srv.on('listening', r));
const chromium = loadChromium(HERE);
const chrome = findChrome();
if (!chrome) { console.error('Google Chrome not found. Install Chrome or set CHROME to the full path of chrome.exe.'); process.exit(1); }
const b = await chromium.launch({ executablePath: chrome, args: [] });
try {
  const pg = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  if (process.env.NO_SHADE === '1') await pg.addInitScript(() => { window.NO_INNER_SHADE = true; });
  pg.on('console', m => { const t = m.text(); if (!t.includes('Failed to load resource')) console.log('PAGE', t); });
  pg.on('pageerror', e => { console.error('ERR', e.message); process.exitCode = 1; });
  await pg.goto('http://127.0.0.1:' + srv.address().port + '/index.html');
  await pg.waitForFunction(() => window.ready || window.err, null, { timeout: 180000 });
  const err = await pg.evaluate(() => window.err);
  if (err) throw new Error('page error: ' + err);
  const draftStart = process.env.ALIX_DRAFT_START;
  const t0 = Date.now();
  for (const f of frames) {
    const file = path.join(outdir, 'f' + String(f).padStart(4, '0') + '.jpg');
    if (process.env.RESUME && fs.existsSync(file)) continue;
    const d = await pg.evaluate(([frame, q, draft]) => {
      window.renderFrame(frame);
      let canvas = document.getElementById('c');
      if (draft) {
        const small = window.__draftCanvas ??= Object.assign(document.createElement('canvas'), {width:1280,height:720});
        small.getContext('2d').drawImage(canvas,0,0,1280,720);
        canvas = small;
      }
      return canvas.toDataURL('image/jpeg', q);
    }, [draftStart == null ? f : Number(draftStart)+2*f, +qual, draftStart != null]);
    fs.writeFileSync(file+'.part', Buffer.from(d.split(',')[1], 'base64'));
    fs.renameSync(file+'.part',file);
  }
  console.log('done ' + frames.length + ' frames, ' + ((Date.now() - t0) / frames.length / 1000).toFixed(2) + ' s/frame');
} finally { await b.close(); srv.close(); }
