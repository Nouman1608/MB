// Figure for AQA A-level Chemistry 7405, Relative atomic mass and relative molecular mass: relative formula mass of Ca(NO3)2 (worked example from the notes).
import { C, t, tc, rect, finish } from './_aqa-chem-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-relative-atomic-mass-and-relative-molecular-mass';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 360, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 146, 'Relative formula mass of Ca(NO₃)₂', { size: 20, weight: 700, fill: C.tealDark }));
  o.push(tc(450, 190, 'Ca(NO₃)₂ = Ca + 2 × (N + 3 × O)', { size: 22, weight: 700 }));
  o.push(tc(450, 218, 'The 2 outside the bracket multiplies every atom inside it', { size: 16, fill: C.muted }));
  // working rows
  const rows = [['Ca', '1 × 40.1', '40.1', '#b5d3cf'], ['N', '2 × 14.0', '28.0', '#d4b02e'], ['O', '6 × 16.0', '96.0', '#e6bcd0']];
  rows.forEach(([el, w, v, f], i) => {
    const y = 250 + i * 46;
    o.push(rect(100, y, 34, 34, f, C.ink, 2.5, 6)); o.push(tc(117, y + 25, el, { size: 18, weight: 700 }));
    o.push(t(160, y + 26, w, { size: 20 })); o.push(t(300, y + 26, '=', { size: 20 })); o.push(t(340, y + 26, v, { size: 20, weight: 700 }));
  });
  o.push(`<line x1="100" y1="392" x2="420" y2="392" stroke="${C.ink}" stroke-width="2.5"/>`);
  o.push(t(100, 424, 'Relative formula mass = 164.1', { size: 22, weight: 700, fill: C.tealDark }));
  // stacked bar, proportional (total 164.1 -> 380 px)
  const k = 340 / 164.1; let x = 480;
  [[40.1, '#b5d3cf', 'Ca'], [28.0, '#d4b02e', 'N'], [96.0, '#e6bcd0', 'O']].forEach(([v, f, el]) => {
    o.push(rect(x, 262, v * k, 130, f, C.ink, 2.5, 0)); o.push(tc(x + v * k / 2, 322, el, { size: 20, weight: 700 })); o.push(tc(x + v * k / 2, 350, String(v.toFixed(1)), { size: 17 })); x += v * k;
  });
  o.push(tc(650, 420, 'bar widths in proportion to the masses', { size: 15, fill: C.muted }));
  o.push(tc(650, 250, '164.1', { size: 18, weight: 700 }));
  return finish(o, 470, 'Adding up a formula mass', ['Use Aᵣ from the Periodic Table to one decimal place: multiply each atom count by its Aᵣ and add. A ratio of masses has no units; for an ionic compound the name is relative formula mass.']);
}
export const figures = [{ name: '01-formula-mass-working', after: '### Worked example 1: a bracket', svg: fig(),
  alt: 'Working for the relative formula mass of calcium nitrate, Ca(NO3)2: one Ca at 40.1, two N at 14.0 each making 28.0, and six O at 16.0 each making 96.0. These add to 164.1. A proportional bar shows the three contributions.',
  caption: 'Relative formula mass of Ca(NO₃)₂ = 40.1 + 28.0 + 96.0 = 164.1.' }];
