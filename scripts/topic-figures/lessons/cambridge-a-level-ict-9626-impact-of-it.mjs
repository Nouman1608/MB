import { svg } from '../style.mjs';
import { C, W, card, arrow } from './_cambridge-a-ict-helpers.mjs';

export const slug = 'cambridge-a-level-ict-9626-impact-of-it';

const rows = [
  ['Technology', 'Electronic records', C.tealLight, C.tealDark],
  ['Change', 'Any doctor can see the whole history', C.panel, C.tealDark],
  ['Benefit', 'Treatment is quicker and safer for patients', C.tealLight, C.tealDark],
  ['Cost', 'Records held centrally are a target for hackers, so patient privacy is at risk', '#f3dccd', C.rust],
  ['Judgement', 'The benefits are worth having if access is controlled and logged', C.cream, C.olive],
];
let b = '';
const H = 66, G = 28;
rows.forEach(([lab, txt, fill, edge], i) => {
  const y = 120 + i * (H + G);
  b += card(20, y, 190, '', lab, { h: H, align: 'center', size: 20, fill: edge === C.rust ? '#f3dccd' : fill, edge }).svg;
  b += card(230, y, 650, '', txt, { h: H, size: 19, fill: C.panel, edge, align: 'left' }).svg;
  if (i < rows.length - 1) b += arrow(115, y + H, 115, y + H + G - 2, { w: 3 });
});

export const figures = [{
  name: '01-technology-change-benefit-cost',
  after: '## How to analyse an impact',
  svg: svg(W, 120 + 5 * H + 4 * G + 30, 'Technology, change, benefit, cost', b, 'Model chain for healthcare, ending in a judgement'),
  alt: 'A five-step chain for a discuss answer, using healthcare. Technology: electronic records. Change: any doctor can see the whole history. Benefit: treatment is quicker and safer for patients. Cost: records held centrally are a target for hackers, so patient privacy is at risk. Judgement: the benefits are worth having if access is controlled and logged.',
  caption: 'A model discuss chain for healthcare: technology, change, benefit, cost, then a judgement.',
}];
