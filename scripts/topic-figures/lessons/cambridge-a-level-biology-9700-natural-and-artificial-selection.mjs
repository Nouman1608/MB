// Cambridge 9700 17.2: three forces of selection (schematic distributions; text from the revision notes' table).
import { C, svg, t, panel, W, fig } from '../cambridge-a-bio-helpers.mjs';
export const slug = 'cambridge-a-level-biology-9700-natural-and-artificial-selection';
const pdf = (x, m, s) => Math.exp(-0.5 * ((x - m) / s) ** 2) / (s * Math.sqrt(2 * Math.PI));
function curve(px, base, ux, fn, stroke, dashA) {
  const pts = [];
  for (let u = -3.5; u <= 3.5001; u += 0.1) pts.push(`${(px + 130 + u * ux).toFixed(1)},${(base - fn(u) * 300).toFixed(1)}`);
  return `<polyline points="${pts.join(' ')}" fill="none" stroke="${stroke}" stroke-width="4" stroke-linejoin="round"${dashA ? ` stroke-dasharray="${dashA}"` : ''}/>`;
}
function f() {
  const panels = [
    { head: 'Stabilising', after: (u) => pdf(u, 0, 0.6), lines: ['Favours intermediates', 'Mean unchanged', 'Variation reduced'], ex: 'Stable environment (human birth mass)' },
    { head: 'Directional', after: (u) => pdf(u, 1.0, 1), lines: ['Favours one extreme', 'Mean shifts', 'Variation may fall'], ex: 'Changing environment (antibiotic resistance)' },
    { head: 'Disruptive', after: (u) => 0.5 * pdf(u, -1.3, 0.7) + 0.5 * pdf(u, 1.3, 0.7), lines: ['Favours both extremes', 'May split into two peaks', 'Variation increased'], ex: 'Two niches or backgrounds favour two extremes' },
  ];
  let b = '';
  // key
  b += `<line x1="250" y1="108" x2="310" y2="108" stroke="${C.muted}" stroke-width="4" stroke-dasharray="8 6"/>` + t(320, 114, 'Before selection', { size: 17 });
  b += `<line x1="520" y1="108" x2="580" y2="108" stroke="${C.rust}" stroke-width="4"/>` + t(590, 114, 'After selection', { size: 17 });
  panels.forEach((p, i) => {
    const px = 40 + i * 280, py = 140, base = py + 250;
    b += panel(px, py, 260, 470);
    b += t(px + 130, py + 34, p.head, { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark });
    b += `<line x1="${px + 20}" y1="${base}" x2="${px + 240}" y2="${base}" stroke="${C.ink}" stroke-width="3"/>`;
    b += t(px + 130, base + 26, 'Value of the trait', { size: 16, anchor: 'middle', fill: C.muted });
    b += curve(px, base, 31, (u) => pdf(u, 0, 1), C.muted, '8 6');
    b += curve(px, base, 31, p.after, C.rust);
    p.lines.forEach((l, k) => { b += t(px + 130, base + 70 + k * 28, l, { size: 18, weight: k === 0 ? 700 : 400, anchor: 'middle' }); });
    const ex = p.ex.length > 30 ? [p.ex.slice(0, p.ex.lastIndexOf(' ', 30)), p.ex.slice(p.ex.lastIndexOf(' ', 30) + 1)] : [p.ex];
    ex.forEach((l, k) => { b += t(px + 130, base + 170 + k * 24, l, { size: 16, anchor: 'middle', fill: C.muted }); });
  });
  return svg(W, 650, 'Three forces of selection on a trait', b);
}
export const figures = [
  fig('01-forces-of-selection', '## Three forces of selection', f(),
    'Three panels each show a bell-shaped distribution of a trait before selection (dashed) and after selection (solid). Stabilising selection favours intermediates: the mean is unchanged and variation is reduced, as in human birth mass in a stable environment. Directional selection favours one extreme: the mean shifts and variation may fall, as in antibiotic resistance in a changing environment. Disruptive selection favours both extremes: the population may split into two peaks and variation is increased, when two niches or backgrounds favour two extremes. The curves are schematic.',
    'Stabilising, directional and disruptive selection change the distribution of a trait in different ways.'),
];
