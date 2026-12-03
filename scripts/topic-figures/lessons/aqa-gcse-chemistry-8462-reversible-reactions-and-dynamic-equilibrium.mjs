// Figure for AQA GCSE Chemistry 8462, Reversible reactions and dynamic equilibrium: rates become equal.
import { C, t, tc, line, arrow, card, lines, finish } from './_aqa-gcse-chem-8462-helpers.mjs';
export const slug = 'aqa-gcse-chemistry-8462-reversible-reactions-and-dynamic-equilibrium';
function fig() {
  const o = []; const x0 = 100, y0 = 450, xe = 430;
  o.push(arrow(x0, y0, x0, 130, { w: 3 })); o.push(arrow(x0, y0, 610, y0, { w: 3 }));
  o.push(t(x0 + 14, 136, 'Rate of reaction', { size: 17, weight: 700 })); o.push(tc(355, y0 + 40, 'Time', { size: 17, weight: 700 }));
  // forward falls from fastest, reverse rises from zero; both level at the same rate
  o.push(`<path d="M${x0},190 C${x0 + 70},${290} ${xe - 80},${315} ${xe},${320} L600,320" fill="none" stroke="${C.rust}" stroke-width="5" stroke-linecap="round"/>`);
  o.push(`<path d="M${x0},${y0} C${x0 + 70},${y0 - 80} ${xe - 80},${y0 - 125} ${xe},${y0 - 130}" fill="none" stroke="${C.blue}" stroke-width="5" stroke-linecap="round"/>`);
  o.push(`<line x1="${xe}" y1="150" x2="${xe}" y2="${y0}" stroke="${C.muted}" stroke-width="2" stroke-dasharray="6 6"/>`);
  o.push(t(xe + 10, 170, 'Equilibrium reached', { size: 16, weight: 700, fill: C.muted }));
  o.push(t(xe + 10, 290, 'forward rate =', { size: 16, weight: 700 })); o.push(t(xe + 10, 310, 'reverse rate', { size: 16, weight: 700 }));
  o.push(t(x0 + 150, 168, 'Forward reaction:', { size: 16, weight: 700, fill: C.rust })); o.push(t(x0 + 150, 188, 'fastest at the start', { size: 16, weight: 700, fill: C.rust }));
  o.push(t(x0 + 150, y0 - 44, 'Reverse reaction:', { size: 16, weight: 700, fill: C.blue })); o.push(t(x0 + 150, y0 - 24, 'starts at zero', { size: 16, weight: 700, fill: C.blue }));
  card(o, 640, 110, 210, 410, 'At equilibrium', C.cream, C.olive);
  lines(o, 656, 172, ['Closed system: nothing escapes.', 'Both reactions continue: it is dynamic.', 'The concentrations are constant, not necessarily equal.', 'The position may lie left (mostly reactants) or right (mostly products).'], 180, { size: 15, lh: 1.35 });
  return finish(o, 540, 'Reaching dynamic equilibrium', ['Reversible reactions are shown with the symbol ⇌. At equilibrium the forward and reverse rates are equal and there is no overall change.']);
}
export const figures = [{
  name: '01-equilibrium-rates', after: '## 4.6.2.3 Equilibrium', svg: fig(),
  alt: 'Graph of rate of reaction against time. The forward reaction rate starts fastest and falls; the reverse reaction rate starts at zero and rises. At the time marked equilibrium reached they become equal and stay equal. A side panel says that at equilibrium the system is closed, both reactions continue so it is dynamic, the concentrations are constant but not necessarily equal, and the position may lie to the left with mostly reactants or to the right with mostly products.',
  caption: 'Dynamic equilibrium: the forward rate falls and the reverse rate rises until they are equal.' }];
