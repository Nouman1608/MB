import { C, svg } from '../style.mjs';
import { tx, rect, pill, para } from './_o-level-commerce-rg-helpers.mjs';

export const slug = 'oxfordaqa-a-level-business-9625-9725-marketing-data-9725';
export const figures = [];

{
  let b = '';
  b += rect(30, 110, 410, 290, { fill: C.panel, edge: C.tealDark });
  b += tx(235, 146, 'Primary research', { size: 23, weight: 700, anchor: 'middle', fill: C.tealDark });
  b += tx(235, 170, 'new data collected first-hand', { size: 16, anchor: 'middle', fill: C.muted });
  ['Surveys / questionnaires', 'Interviews', 'Focus groups', 'Observations'].forEach((s, i) =>
    (b += pill(60, 190 + i * 52, 350, 42, s, { fill: C.tealLight, edge: C.tealDark, size: 18 })));
  b += rect(460, 110, 410, 290, { fill: C.panel, edge: C.olive });
  b += tx(665, 146, 'Secondary research', { size: 23, weight: 700, anchor: 'middle', fill: C.olive });
  b += tx(665, 170, 'data that already exists', { size: 16, anchor: 'middle', fill: C.muted });
  ['Websites / social media', 'Academic journals', 'Government publications', 'Media articles'].forEach((s, i) =>
    (b += pill(490, 190 + i * 52, 350, 42, s, { fill: C.cream, edge: C.olive, size: 18 })));
  const bottom = [
    ['Data types', 'Qualitative: opinions and reasons. Quantitative: numbers.'],
    ['Samples named', 'Random, stratified and quota.'],
    ['Choice depends on', 'Cost, time required and reliability of findings.'],
  ];
  bottom.forEach(([h, s], i) => {
    const x = 30 + i * 285;
    b += rect(x, 420, 270, 130, { fill: C.mustard, edge: C.ink });
    b += tx(x + 135, 452, h, { size: 19, weight: 700, anchor: 'middle' });
    b += para(x + 16, 480, s, 240, { size: 16 });
  });
  figures.push({
    name: '01-research-methods',
    svg: svg(900, 580, 'Marketing research: the named methods', b),
    alt: 'Two panels and a row of three boxes. Primary research, new data collected first-hand: surveys or questionnaires, interviews, focus groups, observations. Secondary research, data that already exists: websites and social media, academic journals, government publications, media articles. The boxes below name the data types (qualitative and quantitative), the samples (random, stratified and quota) and what the choice depends on (cost, time required and reliability).',
    caption: 'The primary and secondary research methods named in the specification, with data types, samples and the influences on choice.',
    after: '## What the specification asks for',
  });
}
