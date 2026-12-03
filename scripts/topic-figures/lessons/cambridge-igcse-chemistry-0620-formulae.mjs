// Balancing walk-through: aluminium burning in oxygen (0620 3.1).
import { C, t, rect, arrow, wtext, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-formulae';
function fig() {
  const o = [];
  o.push(t(450, 124, 'Aluminium burns in oxygen to form aluminium oxide', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const steps = [
    ['1', 'Al + O₂ → Al₂O₃', 'O: 2 on the left, 3 on the right', 'lowest common multiple is 6', C.rust, '#f3d9c8'],
    ['2', 'Al + 3O₂ → 2Al₂O₃', 'O: 6 = 6', 'Al: 1 on the left, 4 on the right', C.olive, C.cream],
    ['3', '4Al + 3O₂ → 2Al₂O₃', 'Al: 4 = 4', 'O: 6 = 6, so the equation is balanced', C.tealDark, C.tealLight],
  ];
  steps.forEach(([n, eq, a, b, edge, fill], i) => {
    const y = 150 + i * 130;
    o.push(rect(40, y, 820, 112, fill, edge, 3, 14));
    o.push(`<circle cx="80" cy="${y + 56}" r="22" fill="${C.mustard}" stroke="${C.ink}" stroke-width="3"/>`);
    o.push(t(80, y + 64, n, { size: 22, weight: 700, anchor: 'middle' }));
    o.push(t(130, y + 66, eq, { size: 28, weight: 700 }));
    o.push(t(560, y + 48, a, { size: 18, weight: 700 }));
    o.push(t(560, y + 80, b, { size: 17, fill: C.muted }));
    if (i < 2) o.push(arrow(450, y + 114, 450, y + 128, { color: C.ink, w: 3 }));
  });
  o.push(t(450, 566, 'Fix oxygen first with the lowest common multiple, then the metal. Change coefficients only, never subscripts.', { size: 16, anchor: 'middle', fill: C.muted }));
  return done(o, 596, 'Balancing an equation step by step');
}
export const figures = [{
  name: '01-balancing-aluminium-oxide', after: '## Word and symbol equations with state symbols', svg: fig(),
  alt: 'Three steps balancing aluminium burning in oxygen. Step 1: Al plus O2 gives Al2O3; oxygen is 2 on the left and 3 on the right, so use the lowest common multiple, 6. Step 2: Al plus 3O2 gives 2Al2O3; oxygen is 6 and 6, aluminium is 1 on the left and 4 on the right. Step 3: 4Al plus 3O2 gives 2Al2O3; aluminium 4 equals 4 and oxygen 6 equals 6, so it is balanced.',
  caption: 'Balancing 4Al + 3O₂ → 2Al₂O₃: fix oxygen with the lowest common multiple, then balance the metal.' }];
