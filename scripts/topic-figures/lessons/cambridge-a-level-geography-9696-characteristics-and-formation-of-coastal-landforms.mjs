// Figure for Cambridge A Level Geography 9696, 8.2 Characteristics and formation of coastal landforms.
// Content: wave-cut platform (usually under about 4 degrees, best developed in the intertidal zone) and the platform feedback.
import { C, svg, tx, card, arr, line, dash } from '../cambridge-a-geography-helpers.mjs';

export const slug = 'cambridge-a-level-geography-9696-characteristics-and-formation-of-coastal-landforms';
const W = 900;

function platform() {
  const o = [];
  const slope = Math.tan(4 * Math.PI / 180); // drawn at 4 degrees
  const fx = 300, fy = 330, ex = 790;
  const ey = Math.round(fy + (ex - fx) * slope);
  o.push(`<rect x="${fx}" y="318" width="${ex - fx}" height="180" fill="#cfe0f2"/>`);
  o.push(`<polygon points="40,150 ${fx},150 ${fx},${fy} ${ex},${ey} ${ex},497 40,497" fill="${C.rock}" stroke="${C.rockDark}" stroke-width="3" stroke-linejoin="round"/>`);
  const hy = 318, ly = 352;
  o.push(dash(fx + 4, hy, ex, hy, C.blue, 2.5), dash(fx + 4, ly, ex, ly, C.blue, 2.5));
  o.push(tx(ex + 10, hy + 5, 'High tide', { size: 15, anchor: 'start', fill: C.blue, weight: 700 }));
  o.push(tx(ex + 10, ly + 5, 'Low tide', { size: 15, anchor: 'start', fill: C.blue, weight: 700 }));
  o.push(tx(170, 300, 'Cliff', { size: 22, weight: 700, anchor: 'middle' }));
  o.push(tx(580, 450, 'Wave-cut platform', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(tx(580, 476, 'rock surface sloping gently seaward, usually under about 4°', { size: 15, anchor: 'middle' }));
  const xl = fx + 6, xr = Math.round(fx + (ly - fy) / slope);
  o.push(line(xl, 392, xr, 392, C.tealDark, 3), line(xl, 384, xl, 400, C.tealDark, 3), line(xr, 384, xr, 400, C.tealDark, 3));
  o.push(tx((xl + xr) / 2, 418, 'Intertidal zone: platform best developed here', { size: 15, anchor: 'middle', fill: C.tealDark, weight: 700 }));
  o.push(tx(330, 190, 'Waves break further out and lose energy crossing the platform', { size: 17, weight: 700 }));
  o.push(arr(760, 262, 420, 262, { color: C.blue }));
  o.push(tx(330, 300, 'Less energy reaches the cliff foot', { size: 17, fill: C.rust, weight: 700 }));
  const fb = card(40, 515, 820, 'Feedback', ['Platform widens → waves lose more energy crossing it → cliff retreat slows (negative feedback).'], { fill: '#ffffff', edge: C.tealDark, tfill: C.tealDark, size: 17 });
  o.push(fb.svg);
  o.push(tx(450, 515 + fb.h + 28, 'Cross-section; platform slope drawn at 4°.', { size: 14, anchor: 'middle', fill: C.muted }));
  const H = 515 + fb.h + 48;
  return svg(W, H, 'Cliff and wave-cut platform', o.join('\n'));
}

export const figures = [
  { name: '01-wave-cut-platform', after: '### Wave-cut platforms', svg: platform(),
    alt: 'Cross-section of a cliff and wave-cut platform. The platform slopes gently seaward from the cliff foot at usually under about 4 degrees and is best developed in the intertidal zone between the high and low tide lines. Waves break further out and lose energy crossing the platform, so less energy reaches the cliff foot and cliff retreat slows.',
    caption: 'A wave-cut platform: gentle slope, best developed in the intertidal zone. As it widens, waves lose energy crossing it and cliff retreat slows.' },
];
