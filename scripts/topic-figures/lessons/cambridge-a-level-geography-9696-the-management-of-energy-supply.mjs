// Figure for Cambridge A Level Geography 9696, 12.2 The management of energy supply: the planning grid for the two case studies.
import { C, svg, tx, rect, wrap, lines } from '../cambridge-a-geography-helpers.mjs';

export const slug = 'cambridge-a-level-geography-9696-the-management-of-energy-supply';
const W = 900;

function grid() {
  const o = [];
  const cols = [[30, 210, ''], [250, 300, 'Country strategy'], [570, 300, 'Named scheme']];
  const rows = [
    ['Changes in demand', 'National trend and causes', 'Demand the scheme meets'],
    ['Changes in supply', 'Change in the mix of sources', 'Contribution to supply'],
    ['Power production and its location', 'Old and new pattern of generation', 'Site factors'],
    ['Evaluation', 'Success of the strategy', 'Success of the scheme'],
  ];
  let y = 110;
  o.push(rect(30, y, 840, 46, C.ink, C.ink, 2, 8));
  cols.forEach(([x, , h]) => o.push(tx(x + 16, y + 30, h, { size: 19, weight: 700, fill: '#ffffff' })));
  y += 58;
  const fills = ['#dfe9f6', C.tealLight, C.cream, '#f3d9c8'], edges = [C.blue, C.tealDark, C.olive, C.rust];
  rows.forEach((r, k) => {
    const h = 86;
    o.push(rect(30, y, 840, h, fills[k], edges[k], 2.5, 8));
    r.forEach((s, i) => {
      const [x, w] = cols[i];
      const ls = wrap(s, w - 28, 17);
      const y0 = y + h / 2 - ((ls.length - 1) * 22) / 2 + 6;
      o.push(lines(x + 16, y0, ls, { size: 17, weight: i === 0 ? 700 : 400, fill: i === 0 ? edges[k] : C.ink }, 22));
    });
    y += h + 10;
  });
  o.push(tx(450, y + 24, 'Keep the two case studies distinct: each needs its own evaluation.', { size: 16, anchor: 'middle', fill: C.muted }));
  return svg(W, y + 50, 'Planning grid for the two case studies', o.join('\n'));
}

export const figures = [
  { name: '01-planning-grid', after: '## The shared checklist', svg: grid(),
    alt: 'Planning grid with four rows and two columns. Changes in demand: national trend and causes for the country strategy, and the demand the scheme meets for the named scheme. Changes in supply: change in the mix of sources, and contribution to supply. Power production and its location: old and new pattern of generation, and site factors. Evaluation: success of the strategy, and success of the scheme.',
    caption: 'Planning grid: the same four headings for the country strategy and for the named scheme.' },
];
