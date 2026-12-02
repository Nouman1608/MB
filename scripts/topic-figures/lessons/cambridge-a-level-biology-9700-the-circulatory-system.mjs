// Cambridge 9700 8.1: the four named vessels in a double circulation (from the revision notes' table).
import { C, svg, t, arrow, card, W, fig } from '../cambridge-a-bio-helpers.mjs';
export const slug = 'cambridge-a-level-biology-9700-the-circulatory-system';
const DEOX = '#2b5a9a', OXY = '#b5602e';
function f() {
  let b = '';
  const bw = 160, bh = 80, xs = [60, 370, 680], y1 = 140, y2 = 340;
  const node = (x, y, head, fill, edge) => card(x, y, bw, null, { head, size: 20, fill, edge, minH: bh }).svg;
  b += node(xs[0], y1, 'Right atrium', '#dfe9f6', DEOX) + node(xs[1], y1, 'Right ventricle', '#dfe9f6', DEOX) + node(xs[2], y1, 'Lungs', '#fff', C.ink);
  b += node(xs[0], y2, 'Body', '#fff', C.ink) + node(xs[1], y2, 'Left ventricle', '#f6e3d4', OXY) + node(xs[2], y2, 'Left atrium', '#f6e3d4', OXY);
  const ah = (c) => (c === DEOX ? 'ahD' : 'ahR');
  const mid1 = y1 + bh / 2, mid2 = y2 + bh / 2;
  // Body -> right atrium (vena cava), up
  b += arrow(xs[0] + bw / 2, y2 - 4, xs[0] + bw / 2, y1 + bh + 6, { color: DEOX, marker: 'ahD', w: 4.5 });
  b += t(xs[0] + bw / 2 + 16, 258, 'Vena cava', { size: 18, weight: 700, fill: DEOX });
  // right atrium -> right ventricle
  b += arrow(xs[0] + bw + 4, mid1, xs[1] - 6, mid1, { color: DEOX, marker: 'ahD', w: 4.5 });
  // right ventricle -> lungs (pulmonary artery)
  b += arrow(xs[1] + bw + 4, mid1, xs[2] - 6, mid1, { color: DEOX, marker: 'ahD', w: 4.5 });
  b += t((xs[1] + bw + xs[2]) / 2, mid1 - 40, 'Pulmonary', { size: 18, weight: 700, fill: DEOX, anchor: 'middle' }) + t((xs[1] + bw + xs[2]) / 2, mid1 - 16, 'artery', { size: 18, weight: 700, fill: DEOX, anchor: 'middle' });
  // lungs -> left atrium (pulmonary vein), down
  b += arrow(xs[2] + bw / 2, y1 + bh + 4, xs[2] + bw / 2, y2 - 6, { color: OXY, marker: 'ahR', w: 4.5 });
  b += t(xs[2] + bw / 2 - 16, 258, 'Pulmonary vein', { size: 18, weight: 700, fill: OXY, anchor: 'end' });
  // left atrium -> left ventricle (leftwards)
  b += arrow(xs[2] - 4, mid2, xs[1] + bw + 6, mid2, { color: OXY, marker: 'ahR', w: 4.5 });
  // left ventricle -> body (aorta), leftwards
  b += arrow(xs[1] - 4, mid2, xs[0] + bw + 6, mid2, { color: OXY, marker: 'ahR', w: 4.5 });
  b += t((xs[0] + bw + xs[1]) / 2, mid2 - 14, 'Aorta', { size: 18, weight: 700, fill: OXY, anchor: 'middle' });
  // key
  b += `<line x1="70" y1="478" x2="130" y2="478" stroke="${DEOX}" stroke-width="5"/>` + t(142, 485, 'Deoxygenated blood', { size: 18 });
  b += `<line x1="400" y1="478" x2="460" y2="478" stroke="${OXY}" stroke-width="5"/>` + t(472, 485, 'Oxygenated blood', { size: 18 });
  const foot = card(40, 520, 820, 'Arteries leave the heart; veins return to it.', { size: 18, fill: C.cream, edge: C.olive });
  b += foot.svg;
  return svg(W, 520 + foot.h + 36, 'Double circulation: the four named vessels', b)
    .replace('</defs>', `<marker id="ahD" viewBox="0 0 10 10" refX="8" refY="5" markerUnits="userSpaceOnUse" markerWidth="18" markerHeight="18" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${DEOX}"/></marker></defs>`);
}
export const figures = [
  fig('01-double-circulation-vessels', '## Closed and double: what each word buys', f(),
    'A loop diagram of the double circulation. Deoxygenated blood (blue arrows) flows from the body through the vena cava to the right atrium, then the right ventricle, then through the pulmonary artery to the lungs. Oxygenated blood (orange arrows) flows from the lungs through the pulmonary vein to the left atrium, then the left ventricle, then through the aorta to the body. Arteries leave the heart; veins return to it.',
    'Blood passes through the heart twice in each circuit: body to lungs, then lungs to body.'),
];
