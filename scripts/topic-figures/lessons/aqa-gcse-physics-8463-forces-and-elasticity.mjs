// AQA GCSE Physics 8463, Forces and elasticity (4.5.3). Force-extension graph.
import { svg, panel, t, arrow } from '../style.mjs';
import { C, poly } from '../aqa-gcse-physics-helpers.mjs';

export const slug = 'aqa-gcse-physics-8463-forces-and-elasticity';

function graph() {
  const o = [];
  const x0 = 90, y0 = 420, w = 460, h = 280;
  o.push(`<line x1="${x0}" y1="${y0}" x2="${x0 + w}" y2="${y0}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
  o.push(`<line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 - h}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
  o.push(t(x0 + w, y0 + 36, 'Extension e (m)', { size: 18, weight: 700, anchor: 'end' }));
  o.push(t(x0 - 10, y0 - h - 14, 'Force F (N)', { size: 18, weight: 700 }));
  // straight section to the limit, then curving
  const lx = x0 + 230, ly = y0 - 190;
  const pts = [[x0, y0], [lx, ly]];
  for (let i = 1; i <= 24; i++) { const u = i / 24; pts.push([lx + u * 170, ly - 60 * (1 - Math.exp(-u * 2.2)) / (1 - Math.exp(-2.2)) - 0]); }
  o.push(`<path d="M${x0} ${y0} L${lx} ${ly} L${lx} ${y0} Z" fill="${C.tealLight}" opacity="0.9"/>`);
  o.push(poly(pts, C.rust, 4.5));
  o.push(`<line x1="${lx}" y1="${ly}" x2="${lx}" y2="${y0}" stroke="${C.ink}" stroke-width="2" stroke-dasharray="6 6"/>`);
  o.push(`<circle cx="${lx}" cy="${ly}" r="9" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`);
  o.push(t(lx - 14, ly - 18, 'Limit of proportionality', { size: 16, weight: 700, anchor: 'end' }));
  o.push(t(x0 + 100, y0 - 24, 'Linear: F ∝ e', { size: 15, fill: C.rust, weight: 700 }));
  o.push(t(lx + 20, y0 - 70, 'Area under the line =', { size: 15, fill: C.tealDark, weight: 700 }));
  o.push(t(lx + 20, y0 - 50, 'work done = energy stored', { size: 15, fill: C.tealDark, weight: 700 }));
  o.push(t(lx + 20, y0 - 150, 'Beyond the limit: curve,', { size: 15, fill: C.muted }));
  o.push(t(lx + 20, y0 - 130, 'F = k e no longer applies', { size: 15, fill: C.muted }));
  // side panel
  o.push(panel(610, 130, 270, 300));
  o.push(t(745, 166, 'Key relationships', { size: 19, weight: 700, anchor: 'middle' }));
  o.push(t(634, 210, 'F = k e', { size: 24, weight: 700, fill: C.rust }));
  o.push(t(634, 238, 'k = spring constant (N/m)', { size: 15, fill: C.muted }));
  o.push(t(634, 284, 'Gradient of the straight', { size: 16 }));
  o.push(t(634, 306, 'section (F on y) = k', { size: 16, weight: 700, fill: C.rust }));
  o.push(t(634, 352, 'Eₑ = ½ k e²', { size: 24, weight: 700, fill: C.tealDark }));
  o.push(t(634, 380, 'valid up to the limit', { size: 15, fill: C.muted }));
  o.push(t(634, 402, 'of proportionality', { size: 15, fill: C.muted }));
  return svg(900, 490, 'Force–extension graph for a spring', o.join('\n'));
}

export const figures = [
  { name: '01-force-extension', after: '## Linear and non-linear relationships', svg: graph(),
    alt: 'A force–extension graph with force on the vertical axis and extension on the horizontal axis. A straight line through the origin shows extension proportional to force up to the limit of proportionality, then the graph curves. The gradient of the straight section is the spring constant k, F equals k e, and the area under the line is the work done, equal to the energy stored, Ee equals half k e squared, valid up to the limit of proportionality.',
    caption: 'Force–extension: straight to the limit of proportionality; gradient = k; area under the line = energy stored.' },
];
