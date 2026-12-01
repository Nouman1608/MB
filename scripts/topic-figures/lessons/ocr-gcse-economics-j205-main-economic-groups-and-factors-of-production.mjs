// Figure for OCR GCSE Economics J205, Main economic groups and factors of production (1.2). The four factors, what each is and its reward; no numbers.
import { C, grid, t } from '../ocr-gcse-economics-helpers.mjs';

export const slug = 'ocr-gcse-economics-j205-main-economic-groups-and-factors-of-production';

function fig() {
  const g = grid('The four factors of production and their rewards', [
    { head: 'Factor', w: 170 },
    { head: 'What it is', w: 520, fill: C.tealLight, edge: C.tealDark },
    { head: 'Reward', w: 140, fill: C.cream, edge: C.olive },
  ], [
    ['Land', 'Natural resources: the ground, minerals, water, fish stocks and forests', 'Rent'],
    ['Labour', 'Human effort, physical and mental', 'Wages'],
    ['Capital', 'Made goods used to produce other goods and services, such as machines and buildings', 'Interest'],
    ['Enterprise', 'Organising the other factors and taking the risk', 'Profit'],
  ], { size: 18, rowPad: 18 });
  const y = g.bottom + 12;
  const extra = t(450, y + 22, 'Money or a bank loan is not a factor: it is finance used to buy factors.', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark });
  return g.svg(extra, 50);
}

export const figures = [{
  name: '01-four-factors',
  after: '## The four factors: classifying awkward cases',
  svg: fig(),
  alt: 'Table of the four factors of production: land (rent), labour (wages), capital (interest) and enterprise (profit), with a definition of each and a note that money is not a factor.',
  caption: 'Each factor of production earns its own reward.',
}];
