// AQA GCSE Physics 8463, Nuclear fission and fusion (4.4.4). Controlled and uncontrolled chain reactions by generation.
import { svg, panel, t, arrow } from '../style.mjs';
import { C } from '../aqa-gcse-physics-helpers.mjs';

export const slug = 'aqa-gcse-physics-8463-nuclear-fission-and-fusion';

const nuc = (x, y, fill) => `<circle cx="${x}" cy="${y}" r="15" fill="${fill}" stroke="${C.ink}" stroke-width="2.5"/>`;

function chain() {
  const o = [];
  const gx = [160, 250, 340, 430];
  o.push(t(40, 112, 'Generation', { size: 15, weight: 700, fill: C.muted }));
  gx.forEach((x, i) => o.push(t(x, 112, String(i + 1), { size: 16, weight: 700, anchor: 'middle', fill: C.muted })));
  // controlled: one each generation
  o.push(panel(30, 125, 840, 135));
  o.push(t(50, 152, 'Controlled', { size: 18, weight: 700, fill: C.tealDark }));
  gx.forEach((x, i) => {
    o.push(nuc(x, 200, C.tealLight));
    if (i < 3) o.push(arrow(x + 17, 200, gx[i + 1] - 19, 200, { color: C.tealDark, marker: 'ahT', w: 3 }));
  });
  o.push(t(520, 172, 'On average one neutron per fission goes', { size: 16 }));
  o.push(t(520, 194, 'on to cause another fission.', { size: 16 }));
  o.push(t(520, 220, 'Steady release of energy: a reactor.', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(t(520, 244, 'Fissions: 1, 1, 1, 1', { size: 15, fill: C.muted }));
  // uncontrolled: doubling
  o.push(panel(30, 275, 840, 300));
  o.push(t(50, 303, 'Uncontrolled (each fission causes two more)', { size: 18, weight: 700, fill: C.rust }));
  const c = 440;
  const rows = [0, 1, 2, 3].map((g) => { const n = 2 ** g; return Array.from({ length: n }, (_, i) => (n === 1 ? c : c + (i - (n - 1) / 2) * (160 / n))); });
  for (let g = 0; g < 4; g++) rows[g].forEach((y, k) => {
    const rad = g === 3 ? 8 : 12;
    if (g > 0) { const pr = g === 3 ? 12 : 12; o.push(`<line x1="${gx[g - 1] + pr}" y1="${rows[g - 1][Math.floor(k / 2)]}" x2="${gx[g] - rad}" y2="${y}" stroke="${C.rust}" stroke-width="2.5"/>`); }
    o.push(`<circle cx="${gx[g]}" cy="${y}" r="${rad}" fill="#efe0a8" stroke="${C.ink}" stroke-width="2.5"/>`);
  });
  o.push(t(520, 390, 'More than one neutron per fission', { size: 16 }));
  o.push(t(520, 412, 'goes on to cause fission.', { size: 16 }));
  o.push(t(520, 440, 'Very rapid release of energy:', { size: 16, weight: 700, fill: C.rust }));
  o.push(t(520, 462, 'an explosion (nuclear weapon).', { size: 16, weight: 700, fill: C.rust }));
  o.push(t(520, 492, 'Fissions: 1, 2, 4, 8 (doubles each generation)', { size: 15, fill: C.muted }));
  o.push(t(520, 540, 'Energy released per second follows the', { size: 15, fill: C.muted }));
  o.push(t(520, 560, 'number of fissions per second.', { size: 15, fill: C.muted }));
  return svg(900, 600, 'Chain reactions', o.join('\n'));
}

export const figures = [
  { name: '01-chain-reactions', after: '## 4.4.4.1 Nuclear fission', svg: chain(),
    alt: 'Chain reactions by generation. In a controlled chain reaction on average one neutron per fission goes on to cause another fission, so the number of fissions stays at 1, 1, 1, 1 and energy is released steadily in a reactor. In an uncontrolled chain reaction each fission causes two more, so the numbers double, 1, 2, 4, 8, and energy is released very rapidly, as in a nuclear weapon.',
    caption: 'Chain reactions: a controlled reaction stays steady; an uncontrolled one grows (1, 2, 4, 8).' },
];
