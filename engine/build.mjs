// Concatenate src/*.js in filename order into web/shots.js. Cross-platform replacement for cat.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url));
const dir = process.argv[2] ? path.resolve(process.argv[2]) : here;
const files = fs.readdirSync(path.join(dir, 'src')).filter(f => /^\d.*\.js$/.test(f)).sort();
const body = files.map(f => fs.readFileSync(path.join(dir, 'src', f), 'utf8').replace(/^\uFEFF/, '')).join('\n');
fs.writeFileSync(path.join(dir, 'web', 'shots.js'), body, 'utf8');
// Syntax-check the module without running it.
const check = path.join(dir, 'web', '.check.mjs');
const vm = await import('vm');
try {
  // Remove only line-leading imports; the remaining film is plain JavaScript.
  const stripped = body.replace(/^import\s[\s\S]*?from\s*['"][^'"]+['"];?/gm, '').replace(/await loadFonts\(\); await C\.loadParts\(\); await MAP\.loadMap\(\);/, '');
  new vm.Script('(async()=>{\n' + stripped + '\n})', { filename: 'shots.js' });
} catch (e) { console.error('Syntax error in src: ' + e.message); process.exit(1); }
finally { fs.rmSync(check, { force: true }); }
console.log('built web/shots.js from ' + files.join(', '));
