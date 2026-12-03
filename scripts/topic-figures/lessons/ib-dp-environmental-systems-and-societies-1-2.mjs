// IB DP ESS 1.2 Systems: negative and positive feedback loops written as chains. Forest chain is in both the guide and the notes.
import { C, svg, panel, t } from '../style.mjs';
import { box, arr, mpath, F, head } from '../ibdp-ess-helpers.mjs';

export const slug = 'ib-dp-environmental-systems-and-societies-1-2';

function fig() {
  const o = [];
  // left: negative
  o.push(panel(20, 110, 420, 470));
  o.push(head(230, 144, 'Negative feedback', { size: 22, fill: C.tealDark }));
  const nb = [175, 285, 395];
  ['More prey', 'More predators', 'Fewer prey'].forEach((s, i) => o.push(box(60, nb[i], 250, 60, [s], { fill: i === 2 ? F.cream : F.teal, size: 19 })));
  o.push(arr(185, 237, 185, 283)); o.push(arr(185, 347, 185, 393));
  o.push(mpath('M312,425 L385,425 L385,205 L312,205', { color: C.tealDark, marker: 'ahT' }));
  o.push(t(230, 500, 'The response reduces the original change.', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(230, 528, 'The system is stabilised.', { size: 17, anchor: 'middle' }));
  // right: positive
  o.push(panel(460, 110, 420, 470));
  o.push(head(670, 144, 'Positive feedback', { size: 22, fill: C.rust }));
  const pb = [170, 255, 340, 425];
  ['Clearing reduces forest cover', 'Less transpiration, less rain', 'Drier forest, more fires', 'Further loss of forest'].forEach((s, i) => o.push(box(500, pb[i], 270, 56, [s], { fill: i === 3 ? F.rose : F.cream, size: 18 })));
  for (let i = 0; i < 3; i++) o.push(arr(635, pb[i] + 58, 635, pb[i + 1] - 2));
  o.push(mpath('M772,453 L845,453 L845,198 L772,198', { color: C.rust, marker: 'ahR' }));
  o.push(t(670, 520, 'The response amplifies the original change.', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(670, 548, 'The system moves away from its state.', { size: 17, anchor: 'middle' }));
  return svg(900, 620, 'Feedback loops as chains', o.join('\n'), 'Write the full chain, then judge the direction of the last step');
}

export const figures = [
  { name: '01-feedback-chains', after: '## Feedback loops in practice', svg: fig(),
    alt: 'Two panels. Negative feedback: more prey leads to more predators, which leads to fewer prey, and an arrow returns to more prey; the response reduces the original change. Positive feedback: clearing reduces forest cover, which means less transpiration and less rain, then a drier forest with more fires, then further loss of forest, with an arrow returning to the start; the response amplifies the original change.',
    caption: 'Negative feedback reduces a change and stabilises a system; positive feedback amplifies it.' },
];
