// Figure for AQA GCSE Chemistry 8462, Uses of nanoparticles: advantages and possible risks.
import { C, t, tc, card, lines, finish } from './_aqa-gcse-chem-8462-helpers.mjs';
export const slug = 'aqa-gcse-chemistry-8462-uses-of-nanoparticles';
function fig() {
  const o = []; const y0 = 104, w = 390, h = 360;
  card(o, 50, y0, w, h, 'Advantages', C.tealLight, C.tealDark);
  card(o, 460, y0, w, h, 'Possible risks and drawbacks', '#f3d9c8', C.rust);
  lines(o, 72, y0 + 76, ['• Smaller amounts of material may be needed', '• New medical treatments and electronics', '• Better cosmetics and catalysts', '• An active area of research'].map((s) => [s]), w - 44, { size: 18, lh: 1.4 });
  lines(o, 482, y0 + 76, ['• Very small particles may enter the body through the skin or lungs', '• Long-term health effects may be unknown', '• Nanoparticles might spread in the environment', '• Production can be costly and testing is incomplete'].map((s) => [s]), w - 44, { size: 18, lh: 1.4 });
  return finish(o, y0 + h, 'Evaluating nanoparticles', ['Use the word possible with risks: they are not all proven. A good evaluation gives a benefit linked to a property, a risk, evidence from the question, and a conclusion.']);
}
export const figures = [{
  name: '01-nanoparticles-advantages-risks', after: '## Advantages and disadvantages', svg: fig(),
  alt: 'Two panels. Advantages: smaller amounts of material may be needed, new medical treatments and electronics, better cosmetics and catalysts, and an active area of research. Possible risks and drawbacks: very small particles may enter the body through the skin or lungs, long-term health effects may be unknown, nanoparticles might spread in the environment, and production can be costly with testing incomplete.',
  caption: 'Nanoparticles: advantages set against the possible risks and drawbacks.' }];
