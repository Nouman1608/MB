import { C, svg, panel, t, tl, line, dash, poly, box, baseAxes, make } from '../aqa-a-physics-helpers.mjs';
const { slug, figures, add } = make('aqa-a-level-physics-7408-thermal-physics');
export { slug, figures };

// 01 heating curve at constant power
{
  const ox = 110, oy = 450;
  let s = panel(30, 110, 840, 420);
  s += baseAxes(ox, oy, 700, 300, 'energy supplied (constant power: time)', 'temperature');
  const P = [[ox + 30, oy - 20], [ox + 150, oy - 100], [ox + 280, oy - 100], [ox + 480, oy - 200], [ox + 560, oy - 200], [ox + 680, oy - 280]];
  s += poly(P, C.rust, 5);
  // phase labels (clear of the line)
  s += t(ox + 70, oy - 100, 'solid', { size: 17, weight: 700, anchor: 'middle' });
  s += t(ox + 440, oy - 125, 'liquid', { size: 17, weight: 700, anchor: 'middle' });
  s += t(ox + 630, oy - 200, 'gas', { size: 17, weight: 700, anchor: 'middle' });
  // slopes and plateaus
  s += tl(ox + 112, oy - 28, ['slope: Q = mcΔθ'], { size: 16, weight: 700, fill: C.tealDark }, 20);
  s += tl(ox + 175, oy - 82, ['plateau: Q = ml'], { size: 16, weight: 700, fill: C.tealDark }, 20).replace(/x="\d+"/, `x="${ox + 175}"`);
  s += t(ox + 480, oy - 166, 'plateau: Q = ml', { size: 16, weight: 700, fill: C.tealDark });
  s += box(30, 545, 840, 80, ['Slopes: energy raises the temperature (Q = mcΔθ); a shallower slope means a larger c.', 'Plateaus: change of state, potential energy changes, kinetic energy does not, so T is constant.'], { size: 16, weight: 600, lh: 28 });
  add('01-heating-curve',
    svg(900, 650, 'A heating curve at constant power', s),
    'Graph of temperature against energy supplied at constant power. The line rises in three sloping sections for solid, liquid and gas, separated by two flat plateaus where the state changes. On the slopes Q = mcΔθ and on the plateaus Q = ml. A shallower slope means a larger specific heat capacity.',
    'On a heating curve at constant power the slopes obey Q = mcΔθ and the plateaus, where the state changes and the temperature is constant, obey Q = ml.',
    '## Reading a heating curve');
}
