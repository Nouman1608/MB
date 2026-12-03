// Figure for OxfordAQA IGCSE Chemistry 9202, Preparation of salts: choosing a method in three questions.
import { C, t, tc, rect, arrow, lines, finish } from './_oaqa-igcse-chem-9202-helpers.mjs';
export const slug = 'oxfordaqa-igcse-chemistry-9202-preparation-of-salts';
const H = 110;
function q(o, y, head, sub) {
  o.push(rect(50, y, 440, H, C.tealLight, C.tealDark, 3, 12));
  o.push(t(68, y + 36, head, { size: 18, weight: 700, fill: C.tealDark }));
  if (sub) lines(o, 68, y + 62, [sub], 400, { size: 15, lh: 1.35 });
}
function ans(o, y, head, body) {
  o.push(rect(570, y, 280, H, C.cream, C.olive, 3, 12));
  o.push(t(586, y + 34, head, { size: 18, weight: 700, fill: C.olive }));
  lines(o, 586, y + 58, [body], 250, { size: 15, lh: 1.35 });
}
function fig() {
  const o = [];
  q(o, 100, '1. Is the salt soluble?');
  ans(o, 100, 'No: precipitation', 'Mix two solutions, filter, keep the residue, wash with distilled water.');
  q(o, 260, '2. Can the metal go straight into the acid?', 'Yes for Mg, Zn, Fe. No for Na, K, Li (too reactive) or Cu, Ag (too unreactive).');
  ans(o, 260, 'Yes: metal in excess', 'Add the metal to the acid in excess, then filter.');
  q(o, 420, '3. Is the metal’s oxide or hydroxide insoluble?');
  ans(o, 420, 'Yes: add it in excess', 'Add the oxide or hydroxide to the acid in excess, then filter.');
  o.push(rect(50, 580, 440, 96, C.cream, C.olive, 3, 12));
  o.push(t(68, 614, 'No: indicator method', { size: 18, weight: 700, fill: C.olive }));
  lines(o, 68, 640, ['Soluble hydroxide, or ammonia for ammonium salts'], 400, { size: 15 });
  const lab = (x, y, s) => t(x, y, s, { size: 16, weight: 700 });
  o.push(arrow(496, 155, 564, 155, { color: C.olive, marker: 'ahO' })); o.push(lab(512, 143, 'No'));
  o.push(arrow(496, 315, 564, 315, { color: C.olive, marker: 'ahO' })); o.push(lab(508, 303, 'Yes'));
  o.push(arrow(496, 475, 564, 475, { color: C.olive, marker: 'ahO' })); o.push(lab(508, 463, 'Yes'));
  o.push(arrow(270, 214, 270, 256, { color: C.tealDark, marker: 'ahT' })); o.push(lab(284, 242, 'Yes'));
  o.push(arrow(270, 374, 270, 416, { color: C.tealDark, marker: 'ahT' })); o.push(lab(284, 402, 'No'));
  o.push(arrow(270, 534, 270, 576, { color: C.tealDark, marker: 'ahT' })); o.push(lab(284, 562, 'No'));
  return finish(o, 676, 'Choosing a method to make a salt', ['For a soluble salt, filter off the excess solid, keep the filtrate, evaporate some water to make a saturated solution, then cool so crystals form.']);
}
export const figures = [{
  name: '01-choose-a-method', after: '## Step 2 for a soluble salt: which starting material?', svg: fig(),
  alt: 'A flowchart of three questions. Question 1, is the salt soluble: if no, use precipitation by mixing two solutions, filtering, keeping the residue and washing it with distilled water. If yes, question 2, can the metal go straight into the acid: yes for Mg, Zn and Fe, no for Na, K and Li (too reactive) or Cu and Ag (too unreactive). If yes, add the metal in excess and filter. If no, question 3, is the metal oxide or hydroxide insoluble: if yes, add it in excess and filter. If no, use the indicator method with a soluble hydroxide, or ammonia for ammonium salts. For a soluble salt, filter off excess solid, keep the filtrate, evaporate some water to saturate it, then cool so crystals form.',
  caption: 'Three questions lead to the right method for making a salt.' }];
