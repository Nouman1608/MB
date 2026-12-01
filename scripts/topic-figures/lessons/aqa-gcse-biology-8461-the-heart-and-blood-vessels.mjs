// AQA GCSE Biology 4.2.2.1: route of blood round the double circulation (notes).
import { C, svg, t } from '../style.mjs';
import { card } from '../aqa-gcse-biology-helpers.mjs';
export const slug = 'aqa-gcse-biology-8461-the-heart-and-blood-vessels';
function build() {
  const W = 1000, bw = 150, gap = 50, x0 = 35, h = 70;
  const DE = '#cfe0f1', OX = '#f3d9c8', N = '#ffffff';
  const top = ['Vena cava', 'Right atrium', 'Right ventricle', 'Pulmonary artery', 'Lungs'];
  const bot = ['Body', 'Aorta', 'Left ventricle', 'Left atrium', 'Pulmonary vein'];
  const yT = 150, yB = 340;
  const X = (i) => x0 + i * (bw + gap);
  let o = '';
  o += t(X(0), 132, 'Right side of the heart: deoxygenated blood', { size: 18, weight: 700, fill: C.blue });
  top.forEach((s, i) => { o += card(X(i), yT, bw, { head: s, fill: i === 4 ? N : DE, size: 18, h }).svg; });
  bot.forEach((s, i) => { o += card(X(i), yB, bw, { head: s, fill: i === 0 ? N : OX, size: 18, h }).svg; });
  o += t(X(0), yB + h + 30, 'Left side of the heart: oxygenated blood', { size: 18, weight: 700, fill: C.rust });
  const ar = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.ink}" stroke-width="3.5" marker-end="url(#ah)"/>`;
  for (let i = 0; i < 4; i++) o += ar(X(i) + bw + 4, yT + h / 2, X(i + 1) - 4, yT + h / 2);
  for (let i = 4; i > 0; i--) o += ar(X(i) - 4, yB + h / 2, X(i - 1) + bw + 4, yB + h / 2);
  o += ar(X(4) + bw / 2, yT + h + 4, X(4) + bw / 2, yB - 4);
  o += ar(X(0) + bw / 2, yB - 4, X(0) + bw / 2, yT + h + 4);
  return svg(W, yB + h + 60, 'The route of blood', o, 'Round the body and lungs, passing through the heart twice');
}
export const figures = [{
  name: '01-route-of-blood', after: '## How one heartbeat moves blood', svg: build(),
  alt: 'A loop of ten boxes showing the route of blood. On the top row, left to right: vena cava, right atrium, right ventricle, pulmonary artery and lungs, which hold deoxygenated blood on the right side of the heart. An arrow leads down from the lungs to the pulmonary vein. On the bottom row, right to left: pulmonary vein, left atrium, left ventricle, aorta and body, which hold oxygenated blood on the left side of the heart. An arrow leads up from the body to the vena cava.',
  caption: 'Blood passes through the heart twice on each circuit: right side deoxygenated, left side oxygenated.',
}];
