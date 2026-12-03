// Figure for Cambridge A Level Geography 9696, 8.1 Coastal processes: wave refraction (plan view, schematic).
import { C, svg, tx, card } from '../cambridge-a-geography-helpers.mjs';

export const slug = 'cambridge-a-level-geography-9696-coastal-processes';
const W = 900;

function refraction() {
  const o = [];
  o.push(`<rect x="30" y="90" width="840" height="540" rx="14" fill="#dfe9f6"/>`);
  const coast = 'M30,330 C100,330 120,255 180,255 C240,255 262,330 300,378 C350,400 550,400 600,378 C640,330 660,255 720,255 C780,255 800,330 870,330';
  o.push(`<path d="${coast} L870,630 L30,630 Z" fill="${C.sand}" stroke="${C.rockDark}" stroke-width="3" stroke-linejoin="round"/>`);
  o.push(tx(60, 130, 'Sea', { size: 18, weight: 700, fill: C.blue }));
  o.push(tx(60, 612, 'Land', { size: 18, weight: 700, fill: C.olive }));
  const orth = (sx, ex, ey, col, marker) => `<path d="M${sx},120 C${sx},${Math.round(120 + (ey - 120) * 0.45)} ${ex},${Math.round(120 + (ey - 120) * 0.55)} ${ex},${ey}" fill="none" stroke="${col}" stroke-width="3.5" marker-end="url(#${marker})"/>`;
  [[110, 160], [180, 180], [250, 200]].forEach(([s, e]) => o.push(orth(s, e, 238, C.rust, 'ahR')));
  [[650, 700], [720, 720], [790, 740]].forEach(([s, e]) => o.push(orth(s, e, 238, C.rust, 'ahR')));
  [[370, 330, 366], [450, 450, 383], [530, 570, 366]].forEach(([s, e, ey]) => o.push(orth(s, e, ey, C.tealDark, 'ahT')));
  o.push(tx(180, 292, 'Headland', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(tx(720, 292, 'Headland', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(tx(450, 440, 'Bay', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(tx(450, 108, 'Arrows are orthogonals: lines at right angles to the wave crests', { size: 15, anchor: 'middle', fill: C.muted }));
  const c1 = card(50, 470, 380, 'Headlands: orthogonals converge', ['Energy concentrated, so erosion'], { fill: '#f3d9c8', edge: C.rust, tfill: C.rust, size: 17, h: 80 });
  const c2 = card(470, 470, 380, 'Bays: orthogonals diverge', ['Energy spread out, so deposition'], { fill: C.tealLight, edge: C.tealDark, tfill: C.tealDark, size: 17, h: 80 });
  o.push(c1.svg, c2.svg);
  o.push(tx(450, 585, 'Long-term result: refraction tends to straighten an indented coastline.', { size: 17, anchor: 'middle', weight: 700 }));
  return svg(W, 660, 'Wave refraction at headlands and bays', o.join('\n'));
}

export const figures = [
  { name: '01-wave-refraction', after: '### Refraction', svg: refraction(),
    alt: 'Plan view of an indented coastline. Orthogonals, lines at right angles to the wave crests, converge on each headland, concentrating energy and causing erosion, and diverge in the bay between, spreading energy and causing deposition. Over time refraction tends to straighten an indented coastline.',
    caption: 'Wave refraction: orthogonals converge on headlands (erosion) and diverge in bays (deposition). Schematic.' },
];
