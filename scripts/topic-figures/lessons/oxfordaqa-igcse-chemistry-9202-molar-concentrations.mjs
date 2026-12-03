// Figure for OxfordAQA IGCSE Chemistry 9202, Molar concentrations: titration apparatus and the four-step calculation.
import { C, t, tc, rect, line, lines, card, finish } from './_oaqa-igcse-chem-9202-helpers.mjs';
export const slug = 'oxfordaqa-igcse-chemistry-9202-molar-concentrations';
function fig() {
  const o = []; const y0 = 100, h = 450;
  card(o, 50, y0, 400, h, 'Titration apparatus', '#ffffff', C.tealDark);
  const bx = 130, by = 160;
  o.push(rect(bx, by, 40, 150, '#e8f0f8', C.ink, 3, 3));
  for (let i = 0; i < 7; i++) o.push(line(bx, by + 18 + i * 19, bx + (i % 2 ? 12 : 20), by + 18 + i * 19, C.ink, 2));
  o.push(rect(bx + 12, by + 150, 16, 12, C.mustard, C.ink, 2.5, 2));
  o.push(line(bx + 20, by + 162, bx + 20, by + 192, C.ink, 4));
  o.push(`<path d="M${bx + 5},375 L${bx + 5},405 L${bx - 45},485 L${bx + 85},485 L${bx + 35},405 L${bx + 35},375" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>`);
  o.push(`<path d="M${bx - 20},445 L${bx + 60},445 L${bx + 85},485 L${bx - 45},485 Z" fill="#f3d9c8" stroke="none"/>`);
  o.push(rect(bx - 60, 485, 160, 14, '#ffffff', C.ink, 2.5, 2));
  o.push(t(bx - 55, 522, 'White tile', { size: 14, fill: C.muted }));
  o.push(t(bx + 70, by + 30, 'Burette:', { size: 17, weight: 700 })); o.push(t(bx + 70, by + 54, 'acid', { size: 17 }));
  o.push(t(bx + 70, by + 84, 'Read the bottom of', { size: 15 })); o.push(t(bx + 70, by + 104, 'the meniscus at eye level', { size: 15 }));
  o.push(t(bx + 112, 440, 'Conical flask:', { size: 17, weight: 700 })); o.push(t(bx + 112, 464, '25.0 cm³ of alkali', { size: 17 }));
  o.push(t(bx + 112, 488, 'plus a few drops', { size: 15 })); o.push(t(bx + 112, 508, 'of indicator', { size: 15 }));
  card(o, 470, y0, 380, h, 'Calculation in four steps', C.tealLight, C.tealDark);
  let y = lines(o, 488, 176, ['1. Moles known = c × V (V in dm³)', '2. Use the mole ratio from the equation', '3. Moles unknown', '4. c unknown = moles ÷ V (dm³); × Mᵣ for g/dm³'], 345, { size: 16, lh: 1.4 }) + 8;
  o.push(t(488, y + 6, 'Ratio acid : alkali', { size: 16, weight: 700, fill: C.tealDark }));
  y = lines(o, 488, y + 32, ['HCl + NaOH, HNO₃ + KOH: 1 : 1', 'H₂SO₄ + 2NaOH, H₂SO₄ + 2KOH: 1 : 2'], 345, { size: 16, lh: 1.4 }) + 8;
  lines(o, 488, y + 10, ['Use the mean of the concordant titres only (within 0.10 cm³). Rinse the pipette with alkali and the burette with acid, not with water.'], 345, { size: 16, lh: 1.4, fill: C.tealDark });
  return finish(o, y0 + h, 'Titration: set-up and calculation', ['Convert cm³ to dm³ by dividing by 1000 before using c = moles ÷ V.']);
}
export const figures = [{
  name: '01-titration-set-up', after: '## The titration required practical (3.6.4 b)', svg: fig(),
  alt: 'Titration apparatus and calculation. A burette of acid sits above a conical flask holding 25.0 cm³ of alkali with a few drops of indicator, standing on a white tile. Four calculation steps: moles known = c × V with V in dm³; use the mole ratio from the equation; moles unknown; concentration unknown = moles ÷ V in dm³, times Mᵣ for g/dm³. Mole ratios acid to alkali: HCl with NaOH, or HNO₃ with KOH, is 1 : 1; H₂SO₄ with 2NaOH, or with 2KOH, is 1 : 2. Use the mean of concordant titres within 0.10 cm³, and rinse the pipette with alkali and the burette with acid, not water.',
  caption: 'Burette of acid over a flask of alkali with indicator; then the four calculation steps.' }];
