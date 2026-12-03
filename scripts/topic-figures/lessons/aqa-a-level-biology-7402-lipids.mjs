// AQA A-level Biology 7402 3.1.3: phospholipid arrangements (from the notes: monolayer, micelle, bilayer).
import { C, svg, t, panel } from '../style.mjs';
import { footer, W } from '../aqa-a-bio-helpers.mjs';

export const slug = 'aqa-a-level-biology-7402-lipids';

// A phospholipid: head circle at (x,y), tails pointing in direction angle (degrees, 0 = right, 90 = down)
function pl(x, y, ang, scale = 1) {
  const a = (ang * Math.PI) / 180;
  const dx = Math.cos(a), dy = Math.sin(a);
  const px = -dy, py = dx;
  const r = 9 * scale, L = 30 * scale, off = 5 * scale;
  let s = '';
  for (const k of [-1, 1]) {
    s += `<line x1="${(x + dx * r + px * off * k).toFixed(1)}" y1="${(y + dy * r + py * off * k).toFixed(1)}" x2="${(x + dx * (r + L) + px * off * k).toFixed(1)}" y2="${(y + dy * (r + L) + py * off * k).toFixed(1)}" stroke="${C.ink}" stroke-width="2.5" stroke-linecap="round"/>`;
  }
  s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`;
  return s;
}

function fig() {
  let b = '';
  const pw = 260, py = 100, ph = 350;
  [0, 1, 2].forEach((i) => { b += panel(40 + i * 280, py, pw, ph); });
  // 1 monolayer
  let x0 = 40;
  b += t(x0 + 130, 136, 'Air–water surface', { size: 20, weight: 700, anchor: 'middle' });
  b += `<rect x="${x0 + 14}" y="270" width="${pw - 28}" height="120" fill="#dfe9f6"/>`;
  b += t(x0 + 130, 168, 'air', { size: 17, anchor: 'middle', fill: C.muted }) + t(x0 + 130, 376, 'water', { size: 17, anchor: 'middle', fill: C.blue });
  for (let i = 0; i < 6; i++) b += pl(x0 + 40 + i * 38, 292, -90);
  b += t(x0 + 130, 448, '', {});
  // 2 micelle
  x0 = 320;
  b += t(x0 + 130, 136, 'In water', { size: 20, weight: 700, anchor: 'middle' });
  b += `<circle cx="${x0 + 130}" cy="272" r="108" fill="#dfe9f6"/>`;
  for (let i = 0; i < 10; i++) { const a = (i * 36 * Math.PI) / 180; b += pl(x0 + 130 + Math.cos(a) * 85, 272 + Math.sin(a) * 85, i * 36 + 180, 1); }
  // 3 bilayer
  x0 = 600;
  b += t(x0 + 130, 136, 'Water on both sides', { size: 20, weight: 700, anchor: 'middle' });
  b += `<rect x="${x0 + 14}" y="150" width="${pw - 28}" height="62" fill="#dfe9f6"/><rect x="${x0 + 14}" y="316" width="${pw - 28}" height="62" fill="#dfe9f6"/>`;
  b += t(x0 + 130, 186, 'water', { size: 17, anchor: 'middle', fill: C.blue }) + t(x0 + 130, 352, 'water', { size: 17, anchor: 'middle', fill: C.blue });
  for (let i = 0; i < 6; i++) { b += pl(x0 + 40 + i * 38, 226, 90); b += pl(x0 + 40 + i * 38, 302, -90); }
  [['Monolayer', 0], ['Micelle', 1], ['Bilayer', 2]].forEach(([n, i]) => { b += t(170 + i * 280, 432, n, { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }); });
  b += t(175, 452, '', {});
  // legend
  b += `<circle cx="70" cy="484" r="9" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>` + t(88, 490, 'Phosphate-containing head: hydrophilic', { size: 17 });
  b += `<line x1="470" y1="466" x2="470" y2="496" stroke="${C.ink}" stroke-width="2.5"/><line x1="480" y1="466" x2="480" y2="496" stroke="${C.ink}" stroke-width="2.5"/>` + t(498, 490, 'Fatty acid tails: hydrophobic', { size: 17 });
  const f = footer(516, ['Bilayers are the basis of membranes; the hydrophobic core is a barrier to ions and water-soluble molecules.']);
  b += f.svg;
  return svg(W, Math.round(516 + f.h + 30), 'How phospholipids arrange themselves', b);
}

export const figures = [
  { name: '01-phospholipid-arrangements', after: '## How phospholipids arrange themselves', svg: fig(),
    alt: 'Three panels showing phospholipids, each with a hydrophilic phosphate-containing head and two hydrophobic fatty acid tails. At an air-water surface they form a monolayer with the heads in the water and the tails up into the air. In water they form a micelle, with the heads facing outwards and the tails together in the centre. With water on both sides they form a bilayer, with the heads facing the water on each side and the tails inside.',
    caption: 'Phospholipids form a monolayer at a surface, a micelle in water, and a bilayer with water on both sides.' },
];
