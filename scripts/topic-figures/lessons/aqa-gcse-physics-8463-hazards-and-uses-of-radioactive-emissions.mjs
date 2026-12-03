// AQA GCSE Physics 8463, Hazards and uses of radioactive emissions (4.4.3). Sources of background radiation and what changes the dose.
import { svg, panel, t, arrow } from '../style.mjs';
import { C, box } from '../aqa-gcse-physics-helpers.mjs';

export const slug = 'aqa-gcse-physics-8463-hazards-and-uses-of-radioactive-emissions';

function background() {
  const o = [];
  // centre
  o.push(box(330, 120, 240, 70, C.mustard, C.ink, 3));
  o.push(t(450, 163, 'Background radiation', { size: 21, weight: 700, anchor: 'middle' }));
  o.push(t(450, 210, 'around us all of the time', { size: 15, anchor: 'middle', fill: C.muted }));
  // natural / man-made
  o.push(panel(40, 250, 400, 160, '#ffffff'));
  o.push(t(60, 284, 'Natural sources', { size: 19, weight: 700, fill: C.tealDark }));
  o.push(t(60, 316, '•  Rocks, including radon gas', { size: 17 }));
  o.push(t(80, 342, 'released from some rocks', { size: 17 }));
  o.push(t(60, 372, '•  Cosmic rays from space', { size: 17 }));
  o.push(panel(460, 250, 400, 160, '#ffffff'));
  o.push(t(480, 284, 'Man-made sources', { size: 19, weight: 700, fill: C.rust }));
  o.push(t(480, 316, '•  Fallout from nuclear weapons', { size: 17 }));
  o.push(t(500, 342, 'testing', { size: 17 }));
  o.push(t(480, 372, '•  Fallout from nuclear accidents', { size: 17 }));
  o.push(arrow(380, 232, 300, 248, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(arrow(520, 232, 600, 248, { color: C.rust, marker: 'ahR', w: 3 }));
  o.push(panel(40, 430, 820, 160, '#ffffff'));
  o.push(t(60, 464, 'What changes the dose', { size: 19, weight: 700 }));
  o.push(t(60, 496, 'Location: granite areas release more radon; at high altitude there is less air to absorb cosmic rays.', { size: 16 }));
  o.push(t(60, 524, 'Occupation: airline crew (hours at altitude, more cosmic rays); radiographers and nuclear power workers', { size: 16 }));
  o.push(t(60, 548, '(near radioactive sources); miners (underground, surrounded by rock).', { size: 16 }));
  o.push(t(60, 576, 'Radiation dose: measure of the risk of harm; 1000 mSv = 1 Sv.', { size: 16, fill: C.muted }));
  return svg(900, 620, 'Sources of background radiation', o.join('\n'));
}

export const figures = [
  { name: '01-background-radiation', after: '## 4.4.3.1 Background radiation', svg: background(),
    alt: 'Background radiation comes from natural sources, rocks including radon gas and cosmic rays from space, and man-made sources, fallout from nuclear weapons testing and from nuclear accidents. Location changes the dose, for example granite areas release more radon and high altitude has less air to absorb cosmic rays. Occupation also changes it, for airline crew, radiographers, nuclear power workers and miners.',
    caption: 'Background radiation: natural and man-made sources, and the location and occupation factors that change the dose.' },
];
