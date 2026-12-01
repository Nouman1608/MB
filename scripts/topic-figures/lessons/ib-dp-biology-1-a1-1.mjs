// IB DP Biology A1.1 Water: the chain from polar covalent bonds to hydrogen bonds. Facts from the lesson's "From polarity to every property".
import { C, svg, panel, t } from '../style.mjs';
import { box, numBadge } from '../ibdp-bio-helpers.mjs';

export const slug = 'ib-dp-biology-1-a1-1';
const W = 900;

function chain() {
  const o = [];
  o.push(panel(30, 110, 840, 380));
  // molecule 1 (left): O at (230,380); H at (160,300) and (300,300)
  const mol = (ox, oy, hs) => {
    let s = '';
    for (const [hx, hy] of hs) s += `<line x1="${ox}" y1="${oy}" x2="${hx}" y2="${hy}" stroke="${C.ink}" stroke-width="5"/>`;
    s += `<circle cx="${ox}" cy="${oy}" r="38" fill="#e7b3a4" stroke="${C.ink}" stroke-width="3"/>` + t(ox, oy + 8, 'O', { size: 24, weight: 700, anchor: 'middle' });
    for (const [hx, hy] of hs) s += `<circle cx="${hx}" cy="${hy}" r="24" fill="#dce9e7" stroke="${C.ink}" stroke-width="3"/>` + t(hx, hy + 7, 'H', { size: 20, weight: 700, anchor: 'middle' });
    return s;
  };
  o.push(mol(230, 390, [[160, 306], [310, 306]]));
  o.push(mol(640, 330, [[560, 250], [716, 262]]));
  // hydrogen bond: H (310,306) -> O2 (640,330) is long; draw from H toward O2 edge
  o.push(`<line x1="334" y1="308" x2="602" y2="326" stroke="${C.rust}" stroke-width="4" stroke-dasharray="9 8"/>`);
  o.push(t(460, 368, 'hydrogen bond', { size: 20, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t(460, 392, '(between molecules)', { size: 17, fill: C.rust, anchor: 'middle' }));
  // partial charges
  o.push(t(230, 452, 'δ−', { size: 24, weight: 700, fill: C.blue, anchor: 'middle' }));
  o.push(t(150, 266, 'δ+', { size: 22, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t(318, 266, 'δ+', { size: 22, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t(640, 392, 'δ−', { size: 24, weight: 700, fill: C.blue, anchor: 'middle' }));
  o.push(t(556, 218, 'δ+', { size: 22, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t(724, 230, 'δ+', { size: 22, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t(60, 150, 'Covalent O–H bonds', { size: 19, weight: 700 }));
  o.push(t(60, 174, 'are inside each molecule', { size: 17, fill: C.muted }));
  // steps panel
  const steps = [
    'O is more electronegative than H, so electrons in each O–H bond are shared unequally.',
    'The O end is slightly negative (δ−) and each H slightly positive (δ+).',
    'The molecule is bent, so the charges do not cancel: water is polar.',
    'δ+ H of one molecule is attracted to δ− O of another: a hydrogen bond.',
    'Each bond is weak, but vast numbers together are strong.',
  ];
  steps.forEach((s, i) => {
    const y = 520 + i * 62;
    o.push(numBadge(60, y + 22, i + 1));
    o.push(t(92, y + 29, s, { size: 19 }));
  });
  return svg(W, 850, 'From polarity to hydrogen bonds', o.join('\n'), 'The chain behind every property of water');
}

export const figures = [
  { name: '01-polarity-chain', after: '## From polarity to every property', svg: chain(),
    alt: 'Two water molecules drawn as a bent arrangement of one oxygen and two hydrogen atoms. Oxygen is marked slightly negative and each hydrogen slightly positive. A dashed line between a hydrogen of one molecule and the oxygen of the other is labelled hydrogen bond. Below, five numbered steps lead from unequal sharing of electrons to many weak bonds that are strong together.',
    caption: 'Polar covalent bonds make water polar, and hydrogen bonds form between its molecules.' },
];
