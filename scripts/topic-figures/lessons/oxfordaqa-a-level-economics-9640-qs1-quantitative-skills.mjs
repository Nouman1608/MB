// QS1: the multiplier as a ratio (lesson worked example 3).
import { C, svg, panel, t } from '../style.mjs';
import { rect } from '../shapes.mjs';

export const slug = 'oxfordaqa-a-level-economics-9640-qs1-quantitative-skills';
const W = 900;

function multiplier() {
  const o = [];
  o.push(panel(40, 90, 820, 150, '#ffffff'));
  o.push(t(64, 126, 'Closed economy, no government', { size: 21, weight: 700 }));
  o.push(t(64, 160, 'MPC = 0.8, so MPS = 1 − 0.8 = 0.2', { size: 19 }));
  o.push(t(64, 192, 'Multiplier = 1 / (1 − MPC) = 1 / 0.2 = 5', { size: 19, weight: 700, fill: C.tealDark }));
  o.push(t(64, 224, 'An injection of 40 cu million raises national income by 5 × 40 = 200 cu million', { size: 17, fill: C.muted }));
  o.push(panel(40, 260, 820, 250, '#ffffff'));
  o.push(t(64, 296, 'Open economy with a government: where each extra unit of income goes', { size: 21, weight: 700 }));
  const x0 = 80, sc = 700, y = 330;
  const parts = [['MPS', 0.15, C.cream, C.olive], ['MPT', 0.25, '#f3d9c8', C.rust], ['MPM', 0.1, '#dfe9f6', C.blue]];
  let x = x0;
  parts.forEach(([n, v, f, e]) => {
    o.push(rect(x, y, v * sc, 60, f, e, 3));
    o.push(t(x + (v * sc) / 2, y + 28, n, { size: 18, weight: 700, anchor: 'middle', fill: e }));
    o.push(t(x + (v * sc) / 2, y + 50, String(v), { size: 17, anchor: 'middle', fill: e }));
    x += v * sc;
  });
  o.push(rect(x, y, 0.5 * sc, 60, C.tealLight, C.tealDark, 3));
  o.push(t(x + 0.25 * sc, y + 28, 'does not leak', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(x + 0.25 * sc, y + 50, '0.5', { size: 17, anchor: 'middle', fill: C.tealDark }));
  o.push(t(x0, y + 90, 'Leakages: 0.15 + 0.25 + 0.1 = 0.5 of each extra unit of income', { size: 18 }));
  o.push(t(x0, y + 124, 'Multiplier = 1 / (MPS + MPT + MPM) = 1 / 0.5 = 2', { size: 19, weight: 700, fill: C.tealDark }));
  o.push(t(x0, y + 154, 'The bigger the leakage fraction, the smaller the multiplier.', { size: 17, fill: C.muted }));
  return svg(W, 540, 'The multiplier is a reciprocal fraction', o.join('\n'));
}

export const figures = [
  { name: '01-multiplier-ratio', after: '## 3. Marginal propensities and the multiplier', svg: multiplier(),
    alt: 'Two worked multiplier calculations. In a closed economy with no government, MPC is 0.8 and MPS is 0.2, so the multiplier is 1 divided by 0.2, which is 5, and an injection of 40 cu million raises income by 200 cu million. In an open economy, a bar for one extra unit of income shows leakages MPS 0.15, MPT 0.25 and MPM 0.1, totalling 0.5, so the multiplier is 1 divided by 0.5, which is 2.',
    caption: 'The multiplier is 1 divided by the fraction of each extra unit of income that leaks out.' },
];
