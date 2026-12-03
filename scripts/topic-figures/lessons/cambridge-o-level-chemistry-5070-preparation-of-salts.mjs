// Figure for Cambridge O Level Chemistry 5070, Preparation of salts: choosing a method.
import { C, t, tc, rect, arrow, box, lines, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-preparation-of-salts';
function fig() {
  const o = [];
  o.push(rect(50, 100, 800, 508, '#ffffff', C.panelEdge, 2.5, 14));
  // question 1 and answer
  box(o, 70, 124, 260, 64, ['Is the salt insoluble?'], { fill: C.cream, edge: C.olive, head: true, size: 18 });
  o.push(arrow(332, 156, 438, 156, { w: 3.5 })); o.push(t(372, 144, 'yes', { size: 17, weight: 700, fill: C.rust }));
  o.push(rect(440, 120, 390, 134, C.tealLight, C.tealDark, 3, 12));
  o.push(t(456, 148, 'PRECIPITATION', { size: 17, weight: 700, fill: C.tealDark }));
  lines(o, 456, 172, ['Mix two soluble solutions; filter, wash with distilled water, dry.', 'e.g. lead(II) nitrate(aq) + sodium sulfate(aq) for lead(II) sulfate'], 360, { size: 14.5, lh: 1.35 });
  // question 2 and answer
  o.push(arrow(200, 190, 200, 262, { w: 3.5 })); o.push(t(214, 232, 'no', { size: 17, weight: 700, fill: C.blue }));
  box(o, 70, 264, 260, 64, ['Is it a Na, K or NH₄ salt?'], { fill: C.cream, edge: C.olive, head: true, size: 18 });
  o.push(arrow(332, 296, 438, 296, { w: 3.5 })); o.push(t(372, 284, 'yes', { size: 17, weight: 700, fill: C.rust }));
  o.push(rect(440, 268, 390, 134, C.tealLight, C.tealDark, 3, 12));
  o.push(t(456, 296, 'TITRATION', { size: 17, weight: 700, fill: C.tealDark }));
  lines(o, 456, 320, ['Acid + alkali with indicator; repeat without indicator, then crystallise.', 'e.g. aqueous ammonia + dilute sulfuric acid for ammonium sulfate'], 360, { size: 14.5, lh: 1.35 });
  // otherwise
  o.push(arrow(200, 330, 200, 418, { w: 3.5 })); o.push(t(214, 380, 'no: a soluble salt', { size: 16, weight: 700, fill: C.blue }));
  o.push(rect(70, 420, 760, 168, C.tealLight, C.tealDark, 3, 12));
  o.push(t(90, 450, 'ACID + EXCESS SOLID', { size: 17, weight: 700, fill: C.tealDark }));
  lines(o, 90, 476, ['The solid is a metal (not Na or K, and not Cu), an insoluble base (oxide or hydroxide) or an insoluble carbonate.', 'Warm; add the solid until in excess; filter; evaporate to the point of crystallisation; cool; filter, wash with a little cold water, dry between filter papers.', 'e.g. iron + dilute sulfuric acid for iron(II) sulfate; copper(II) oxide or carbonate + dilute nitric acid for copper(II) nitrate'], 720, { size: 14.5, lh: 1.4 });
  return finish(o, 608, 'Choosing a method for a salt', ['Check the product too: if it is insoluble (for example CaSO₄ from CaCO₃ + H₂SO₄), it coats the solid and stops the reaction. Do not evaporate to dryness: that removes water of crystallisation.']);
}
export const figures = [{
  name: '01-choosing-salt-method', after: '## Step 2: choosing a route for a soluble salt', notesAfter: '## Choosing a method',
  check: ['precipitation', 'titration', 'excess'], svg: fig(),
  alt: 'A decision chart for preparing a salt. Is the salt insoluble? If yes, use precipitation: mix two soluble solutions, then filter, wash with distilled water and dry, for example lead(II) nitrate and sodium sulfate for lead(II) sulfate. If no, is it a sodium, potassium or ammonium salt? If yes, use titration: acid and alkali with indicator, then repeat without indicator and crystallise, for example aqueous ammonia and dilute sulfuric acid for ammonium sulfate. If no, it is another soluble salt: use an acid with an excess of a metal that is not sodium, potassium or copper, an insoluble base or an insoluble carbonate, then filter, evaporate to the point of crystallisation, cool, filter, wash and dry.',
  caption: 'Choosing a method: precipitation for insoluble salts, titration for Na, K and NH₄ salts, otherwise acid plus excess solid.' }];
