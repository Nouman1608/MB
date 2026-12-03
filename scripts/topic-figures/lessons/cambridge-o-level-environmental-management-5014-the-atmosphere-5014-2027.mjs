import { C, svg, t, arrow } from '../style.mjs';
import { wrap } from '../cambridge-o-level-env-mgmt-helpers.mjs';

export const slug = 'cambridge-o-level-environmental-management-5014-the-atmosphere-5014-2027';

const badge = (cx, cy, n) => `<circle cx="${cx}" cy="${cy}" r="15" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>` + t(cx, cy + 6, n, { size: 17, weight: 700, anchor: 'middle' });
const steps = [
  'Solar radiation passes through the atmosphere.',
  'Some is absorbed by land and oceans, heating the Earth.',
  'Some is reflected back into space (clouds, ice, snow).',
  'Some is absorbed and re-emitted back to the surface by greenhouse gases and clouds.',
  'The Earth is kept warm enough to support life.',
];
let legend = '';
let ly = 150;
steps.forEach((s, i) => {
  legend += badge(560, ly - 5, i + 1);
  wrap(s, 17, 290).forEach((ln, j) => { legend += t(586, ly + j * 22, ln, { size: 17 }); });
  ly += wrap(s, 17, 290).length * 22 + 26;
});

const body =
  // space, atmosphere and surface
  `<rect x="40" y="100" width="480" height="110" rx="10" fill="#e9eef5" stroke="${C.panelEdge}" stroke-width="2"/>` + t(500, 125, 'Space', { size: 16, weight: 600, fill: C.muted, anchor: 'end' }) +
  `<rect x="40" y="220" width="480" height="120" rx="10" fill="#dde8f5" stroke="${C.blue}" stroke-width="2.5"/>` + t(150, 330, 'Atmosphere: greenhouse gases and clouds', { size: 16, weight: 600, fill: C.blue }) +
  `<rect x="40" y="450" width="480" height="60" rx="10" fill="#e3efd9" stroke="#4d7a36" stroke-width="2.5"/>` + t(280, 487, 'Land and oceans (Earth\'s surface)', { size: 17, weight: 600, anchor: 'middle', fill: '#355a22' }) +
  // sun
  `<circle cx="100" cy="150" r="30" fill="${C.mustard}" stroke="${C.olive}" stroke-width="3"/>` + t(100, 156, 'Sun', { size: 16, weight: 700, anchor: 'middle' }) +
  // cloud
  `<ellipse cx="300" cy="262" rx="58" ry="22" fill="#ffffff" stroke="${C.panelEdge}" stroke-width="2.5"/>` + t(300, 268, 'cloud', { size: 14, anchor: 'middle', fill: C.muted }) +
  // ray 1 and 2: through the atmosphere to the surface
  arrow(100, 184, 100, 446) + badge(130, 205, 1) + badge(130, 415, 2) +
  // ray 3: reflected by cloud back to space
  arrow(140, 160, 262, 244) + arrow(336, 244, 430, 136) + badge(452, 190, 3) +
  // ray 4: re-emitted to the surface
  arrow(400, 342, 400, 446) + badge(430, 395, 4) +
  t(280, 535, '5. The Earth is kept warm enough to support life', { size: 16, weight: 700, anchor: 'middle', fill: C.tealDark }) +
  legend;

export const figures = [{
  name: '01-natural-greenhouse-effect',
  after: '## The natural greenhouse effect',
  alt: 'Diagram of the natural greenhouse effect: solar radiation from the Sun passes through the atmosphere (1) and is absorbed by land and oceans (2); some is reflected by clouds back into space (3); some is absorbed and re-emitted back to the surface by greenhouse gases and clouds (4); the Earth is kept warm enough to support life (5).',
  caption: 'The five steps of the natural greenhouse effect. Key verbs: passes through, absorbed, reflected, re-emitted.',
  svg: svg(900, 570, 'The natural greenhouse effect', body),
}];
