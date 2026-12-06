// OxfordAQA A-level Chemistry 9620 3.1.1.2 Mass number and isotopes: the five stages of a TOF mass spectrometer.
import { C, t, tc, rect, finish, steps } from './_oxa-chem-g1-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-1-1-2';
function fig() {
  const o = [];
  steps(o, 50, 120, 128, 150, 40, [
    { head: '1 Ionisation', lines: ['gaseous sample', 'becomes positive', 'ions: X(g) + e⁻', '→ X⁺(g) + 2e⁻'] },
    { head: '2 Acceleration', lines: ['an electric field', 'gives all ions', 'the same kinetic', 'energy'] },
    { head: '3 Ion drift', lines: ['no field;', 'constant speed', 'lighter ions', 'arrive first'] },
    { head: '4 Detection', lines: ['each ion gains', 'an electron;', 'the current shows', 'how many ions'] },
    { head: '5 Analysis', lines: ['flight times', 'give m/z;', 'currents give', 'abundances'] },
  ], { hs: 16, ls: 14.5 });
  o.push(rect(50, 300, 800, 120, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 336, 'Why the lighter ions arrive first', { size: 20, weight: 700, fill: C.tealDark }));
  o.push(t(70, 372, 'KE = ½mv²: every ion has the same kinetic energy,', { size: 17 }));
  o.push(t(70, 398, 'so the lighter ions have the higher speed and reach the detector first.', { size: 17 }));
  return finish(o, 420, 'Time of flight (TOF) mass spectrometer', ['Only positive ions are accelerated to the detector. The spectrum shows m/z (the relative mass for a 1+ ion) against abundance.']);
}
export const figures = [{ name: '01-tof-five-stages', after: '## The time of flight mass spectrometer', svg: fig(),
  alt: 'Five boxes joined by arrows: 1 ionisation, the gaseous sample becomes positive ions, X(g) plus e- giving X+(g) plus 2e-; 2 acceleration, an electric field gives all ions the same kinetic energy; 3 ion drift, no field, constant speed, lighter ions arrive first; 4 detection, each ion gains an electron and the current shows how many ions; 5 analysis, flight times give m/z and currents give abundances. A note explains that KE equals half m v squared, so with equal kinetic energy lighter ions are faster.',
  caption: 'The five stages of a time of flight mass spectrometer: ionisation, acceleration, ion drift, detection, analysis.' }];
