// Shared in-scene signs, crates and fitted lettering. All labels are real, editable words.
import { g, rr, poly, line, ell, text, tw, FONT, put, rgba } from './core.js';

export function fittedText(value, x, y, maxW, maxH, size = 60, color = '#2b2118', o = {}) {
  if (value == null || value === false || value === '') return;
  const font = o.font || FONT.osw || FONT.head;
  const weight = o.w ?? 700;
  const paragraphs = (Array.isArray(value) ? value : [value]).flatMap(v => String(v).split('\n'));
  let lines = [], s = size;
  for (; s >= 10; s -= 2) {
    lines = [];
    for (const para of paragraphs) {
      let cur = '';
      for (const word of para.split(/\s+/).filter(Boolean)) {
        const next = cur ? cur + ' ' + word : word;
        if (cur && tw(next, s, font, 0, String(weight)) > maxW) { lines.push(cur); cur = word; }
        else cur = next;
      }
      lines.push(cur);
    }
    if (lines.length * s * 1.12 <= maxH && lines.every(l => tw(l, s, font, 0, String(weight)) <= maxW)) break;
  }
  s = Math.max(10, s);
  lines.forEach((l, i) => text(l, x, y + (i - (lines.length - 1) / 2) * s * 1.12, s, color,
    { font, w: String(weight), align: o.align || 'center', stroke: false, shadow: false }));
}

/** Immediate plaque centered at (x, y). Call inside back()/put(). style: wood | stone | metal | danger | paper */
export function drawPlaque(x, y, value, o = {}) {
  if (value == null || value === false || value === '') return;
  const style = o.style || 'wood';
  const styles = {
    wood:   ['#4a3020', '#e5cfa4', '#2e2015'],
    stone:  ['#9c8c70', '#e6dabe', '#382c20'],
    metal:  ['#27332d', '#f1e8cc', '#263026'],
    danger: ['#5c211b', '#f5dfad', '#8f2119'],
    paper:  ['#8c7755', '#f6eedb', '#28231d'],
    dark:   ['#1d2525', '#263b36', '#fff4d6'],
  };
  const [border, bg, fg] = styles[style] || styles.wood;
  const w = o.w || 420, h = o.h || 110;
  g.save(); g.translate(x, y); g.rotate(o.angle || 0);
  rr(-w / 2 + 5, -h / 2 + 8, w, h, 7, 'rgba(20,15,12,.25)');
  rr(-w / 2 - 7, -h / 2 - 7, w + 14, h + 14, 8, border);
  rr(-w / 2, -h / 2, w, h, 5, o.bg || bg);
  if (style === 'wood') {
    line([[-w / 2 + 10, -h * .18], [w / 2 - 10, -h * .18]], 2, 'rgba(80,50,25,.12)');
    line([[-w / 2 + 10, h * .2], [w / 2 - 10, h * .2]], 2, 'rgba(80,50,25,.12)');
  }
  if (style !== 'paper') for (const sd of [-1, 1]) ell(sd * (w / 2 - 13), 0, 4, 4, border);
  fittedText(value, 0, 1, w - 54, h - 18, o.size || Math.min(72, h * .62), o.color || fg,
    { font: o.font || (style === 'stone' ? FONT.roman : FONT.osw) });
  g.restore();
}

/** A standing sign. (x, y) is the foot of the post. sign(0, 150, 'DANGER MINES'). */
export function sceneSign(x, y, value, o = {}) {
  if (value == null || value === false || value === '') return;
  const w = o.w || 420, h = o.h || 112, height = o.height || 240;
  const draw = () => {
    const cy = y - height;
    rr(x - 10, cy, 20, height, 3, o.post || '#4c3928');
    if (w > 560) { rr(x - w * .35 - 9, cy, 18, height, 3, o.post || '#4c3928'); rr(x + w * .35 - 9, cy, 18, height, 3, o.post || '#4c3928'); }
    ell(x, y + 2, 48, 10, 'rgba(20,15,12,.22)');
    drawPlaque(x, cy, value, { ...o, w, h });
  };
  put(o.z ?? y, draw);
}

/** Wooden supply crate with a readable stencilled label. */
export function sceneCrate(x, y, value = 'RATIONS', o = {}) {
  const s = o.s || 1, w = o.w || 250, h = o.h || 165;
  put(o.z ?? y, () => {
    g.save(); g.translate(x, y); g.scale(s, s);
    ell(0, 3, w * .58, 15, 'rgba(20,15,12,.25)');
    poly([[-w / 2, -h], [-w / 2 + 25, -h - 25], [w / 2 + 25, -h - 25], [w / 2, -h]], o.top || '#a58052');
    poly([[w / 2, -h], [w / 2 + 25, -h - 25], [w / 2 + 25, -25], [w / 2, 0]], '#65472d');
    rr(-w / 2, -h, w, h, 4, o.col || '#8d6840');
    for (let k = 1; k < 3; k++) line([[-w / 2, -h + k * h / 3], [w / 2, -h + k * h / 3]], 3, rgba('#3e2b1b', .35));
    rr(-w / 2, -h, 18, h, 2, '#5d4229'); rr(w / 2 - 18, -h, 18, h, 2, '#5d4229');
    if (value != null && value !== false && value !== '') {
      rr(-w / 2 + 23, -h * .78, w - 46, h * .56, 3, '#eadbb8');
      fittedText(value, 0, -h * .5, w - 60, h * .48, o.size || 48, '#2c2218', { font: o.font || FONT.type, w: 400 });
    }
    g.restore();
  });
}

/** Per-set default sign. Disable with { sign: false }; override with { sign: {...}, text/label: '...' }. */
export function setSign(o, defaults) {
  if (o.sign === false || o.signs === false || o.text === false || o.label === false) return;
  const custom = o.sign && typeof o.sign === 'object' ? o.sign : {};
  const d = { ...defaults, ...custom };
  const value = typeof o.sign === 'string' ? o.sign : (custom.text ?? o.text ?? o.label ?? defaults.text);
  sceneSign(d.x ?? 520, d.y ?? 95, value, d);
}
