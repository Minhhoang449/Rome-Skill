// Export window.SOUND declarations collected by reg()/mus()/amb() into out/sound_decl.json.
// Usage: node engine/tools/export_sound.mjs <projectDir>
import fs from 'fs';
import path from 'path';
import http from 'http';
import { pathToFileURL } from 'url';

const P = path.resolve(process.argv[2] || '.');
const { findChrome, loadChromium } = await import(pathToFileURL(path.join(P, 'platform.mjs')).href);
const root = path.join(P, 'web');
const MIME = { js: 'text/javascript', mjs: 'text/javascript', html: 'text/html', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', json: 'application/json', ttf: 'font/ttf', svg: 'image/svg+xml', css: 'text/css' };
const srv = http.createServer((q, s) => {
  const p = path.join(root, decodeURIComponent(q.url.split('?')[0]));
  if (!p.startsWith(root) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { s.writeHead(404); return s.end(); }
  s.writeHead(200, { 'Content-Type': MIME[path.extname(p).slice(1).toLowerCase()] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(s);
}).listen(0, '127.0.0.1');
await new Promise(r => srv.on('listening', r));
const browser = await loadChromium(P).launch({ executablePath: findChrome(), args: [] });
try {
  const pg = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  await pg.goto('http://127.0.0.1:' + srv.address().port + '/index.html');
  await pg.waitForFunction(() => window.ready || window.err, null, { timeout: 180000 });
  const err = await pg.evaluate(() => window.err || null);
  if (err) throw new Error('page error: ' + err);
  const sound = await pg.evaluate(() => window.SOUND || null);
  fs.mkdirSync(path.join(P, 'out'), { recursive: true });
  const dest = path.join(P, 'out', 'sound_decl.json');
  fs.writeFileSync(dest, JSON.stringify(sound || { sfx: [], music: [], amb: [] }, null, 2) + '\n');
  console.log('Wrote ' + dest);
} finally {
  await browser.close();
  srv.close();
}
