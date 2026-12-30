import fs from 'fs'; import path from 'path'; import os from 'os';
import { createRequire } from 'module';
import { fileURLToPath } from 'url';
export const ENGINE = path.dirname(fileURLToPath(import.meta.url));
export function findChrome() {
  if (process.env.CHROME) {
    if (fs.existsSync(process.env.CHROME)) return process.env.CHROME;
    throw new Error('CHROME is set but the file does not exist: ' + process.env.CHROME);
  }
  const c = [];
  if (process.platform === 'win32') {
    for (const base of [process.env.PROGRAMFILES, process.env['PROGRAMFILES(X86)'], process.env.LOCALAPPDATA, process.env.ProgramW6432]) {
      if (base) c.push(path.join(base, 'Google', 'Chrome', 'Application', 'chrome.exe'));
    }
    c.push('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe');
  } else if (process.platform === 'darwin') {
    c.push('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', path.join(os.homedir(), 'Applications/Google Chrome.app/Contents/MacOS/Google Chrome'));
  } else {
    c.push('/home/box/bin/google-chrome', '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/snap/bin/chromium');
  }
  return c.find(p => fs.existsSync(p));
}
export function loadChromium(here = ENGINE) {
  const roots = [here];
  const link = path.join(here, 'kit-location.json');
  if (fs.existsSync(link)) { try { roots.push(JSON.parse(fs.readFileSync(link, 'utf8')).engine); } catch {} }
  roots.push(path.resolve(here, '..', '..', 'engine'));
  for (const r of roots) for (const name of ['playwright-core', 'playwright']) {
    try { const req = createRequire(path.join(r, 'package.json')); return req(req.resolve(name)).chromium; } catch {}
  }
  throw new Error('Playwright not found. Run npm install inside the kit engine folder, then recreate or rebuild the project link with: node kit.mjs link "project"');
}
