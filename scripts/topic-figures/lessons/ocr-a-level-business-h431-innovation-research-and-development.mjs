// Figures for OCR A Level Business H431: innovation, research and development (R&D cycle; expected value of a risky project).
import { C, svg, t, box, arrow, rect, dot, lines, eq } from './_ocr-bus-12-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-innovation-research-and-development';

function cycle() {
  const o = [];
  const w = 190, h = 105, xs = [25, 245, 465, 685];
  const st = [
    ['1. Idea generation', ''], ['2. Research and screening', ''], ['3. Development', 'prototypes'], ['4. Testing', 'laboratory and market'],
    ['5. Protection', 'patents, trademarks'], ['6. Commercialisation', ''], ['7. Review', 'feeds the next cycle'],
  ];
  const pos = [[xs[0], 110], [xs[1], 110], [xs[2], 110], [xs[3], 110], [xs[3], 290], [xs[2], 290], [xs[1], 290]];
  st.forEach((s, i) => o.push(box(pos[i][0], pos[i][1], w, { title: s[0], body: s[1] ? [s[1]] : [], size: 15, tsize: 17, tone: i === 6 ? 'cream' : 'teal', h }).svg));
  // arrows along the snake
  [0, 1, 2].forEach((i) => o.push(arrow(pos[i][0] + w + 3, 162, pos[i + 1][0] - 3, 162, { color: C.tealDark, marker: 'ahT' })));
  o.push(arrow(xs[3] + w / 2, 218, xs[3] + w / 2, 286, { color: C.tealDark, marker: 'ahT' }));
  [4, 5].forEach((i) => o.push(arrow(pos[i][0] - 3, 342, pos[i + 1][0] + w + 3, 342, { color: C.tealDark, marker: 'ahT' })));
  // return path: Review -> Idea generation
  o.push(`<path d="M ${xs[1] - 3},362 L ${xs[0] + w / 2},362 L ${xs[0] + w / 2},218" fill="none" stroke="${C.olive}" stroke-width="3.5" stroke-linejoin="round" marker-end="url(#ahO)"/>`);
  o.push(t(xs[0] + w / 2 + 12, 330, 'Next cycle', { size: 15, weight: 700, fill: C.olive }));
  o.push(t(450, 460, 'Fewer ideas survive at each stage, so R&amp;D is risky.', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
  return svg(900, 490, 'The R&amp;D cycle', o.join(''));
}

// Expected net value against chance of success for the Cobalt Devices project.
const benefit = 900000 * 5;
eq(benefit, 4500000, 'benefit'); eq(0.4 * benefit, 1800000, 'expected'); eq(0.4 * benefit - 1200000, 600000, 'net'); eq(Math.round(1200000 / benefit * 1000) / 10, 26.7, 'breakeven');
eq(0.25 * benefit - 1200000, -75000, 'net at 25');

function ev() {
  const o = [];
  const x0 = 110, kx = 14, y0 = 310, ky = 150; // y0 = zero value, ky px per £m
  const X = (p) => x0 + kx * p, Y = (v) => y0 - ky * v, val = (p) => (benefit * p / 100 - 1200000) / 1e6;
  // grid and axes
  [-1, -0.5, 0.5, 1].forEach((v) => o.push(`<line x1="${x0}" y1="${Y(v)}" x2="${X(50)}" y2="${Y(v)}" stroke="${C.panelEdge}" stroke-width="1.5"/>`));
  o.push(`<line x1="${x0}" y1="${Y(0)}" x2="${X(50)}" y2="${Y(0)}" stroke="${C.ink}" stroke-width="2" stroke-dasharray="6 5"/>`);
  o.push(`<line x1="${x0}" y1="130" x2="${x0}" y2="490" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(`<line x1="${x0}" y1="490" x2="${X(50)}" y2="490" stroke="${C.ink}" stroke-width="3"/>`);
  [['+1.0', 1], ['+0.5', 0.5], ['0', 0], ['−0.5', -0.5], ['−1.0', -1]].forEach(([s, v]) => o.push(t(x0 - 12, Y(v) + 5, s, { size: 15, anchor: 'end' })));
  [0, 10, 20, 30, 40, 50].forEach((p) => o.push(t(X(p), 514, p + '%', { size: 15, anchor: 'middle' })));
  o.push(t(x0 - 12, 112, 'Expected net value (£ million)', { size: 17, weight: 700 }));
  o.push(t(X(25), 548, 'Chance of success', { size: 17, weight: 700, anchor: 'middle' }));
  // the line, ending at the 50% edge
  o.push(`<line x1="${X(0)}" y1="${Y(val(0))}" x2="${X(50)}" y2="${Y(val(50))}" stroke="${C.tealDark}" stroke-width="4.5" stroke-linecap="round"/>`);
  // points
  o.push(dot(X(25), Y(val(25)), C.rust, 8), dot(X(1200000 / benefit * 100), Y(0), C.mustard, 9), dot(X(40), Y(val(40)), C.tealDark, 9));
  o.push(t(X(25) - 14, Y(val(25)) - 26, '25%: −£0.075m', { size: 16, weight: 700, anchor: 'end', fill: C.rust }));
  o.push(t(X(1200000 / benefit * 100) + 16, Y(0) + 40, 'Break-even 26.7%', { size: 16, weight: 700, fill: C.olive }));
  o.push(t(X(40) - 16, Y(val(40)) - 12, '40%: +£0.6m', { size: 16, weight: 700, anchor: 'end', fill: C.tealDark }));
  o.push(lines(x0 + 30, 192, ['R&amp;D costs £1.2m; benefit if successful £4.5m', 'Expected net value = chance × £4.5m − £1.2m'], { size: 15, lh: 24 }));
  return svg(900, 575, 'Is the risky R&amp;D project worth it?', o.join(''));
}

export const figures = [
  { name: '01-rd-cycle', after: '## The R&D cycle', svg: cycle(),
    alt: 'Seven stages of the R&D cycle in order: idea generation, research and screening, development (prototypes), testing (laboratory and market), protection (patents, trademarks), commercialisation, and review, which feeds the next cycle by leading back to idea generation. Fewer ideas survive at each stage, so R&D is risky.',
    caption: 'The R&D cycle: seven stages, with review feeding the next cycle.' },
  { name: '02-expected-val', after: '### Worked example 1: valuing a risky R&D project', svg: ev(),
    alt: 'Line graph of expected net value in millions of pounds against the chance of success, for a project costing 1.2 million pounds with a benefit of 4.5 million if successful. The line rises from minus 1.2 million at 0 percent. It crosses zero at the break-even chance of 26.7 percent. At 25 percent the expected net value is minus 0.075 million; at 40 percent it is plus 0.6 million.',
    caption: 'Cobalt Devices: expected net value turns positive above a 26.7% chance of success.' },
];
