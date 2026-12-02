// Figures for AQA A-level Business 7132, 3.4.3 Improving quality (kettles: from control to assurance, 20,000 kettles a month).
import { C, table, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'aqa-a-level-business-7132-improving-quality';

function kettles() {
  const cols = [{ w: 380, bold: true }, { w: 210, align: 'end' }, { w: 210, align: 'end' }];
  const tot = (s) => ({ s, bold: true, fill: '#dce9e7' });
  const tb = table(50, 100, cols, [
    ['Monthly cost (20,000 kettles)', 'Quality control', 'Quality assurance'],
    ['Prevention', '–', '£10,000'],
    ['Inspection', '£8,000', '£3,000'],
    ['Rework at £6 each', '900 × £6 = £5,400', '270 × £6 = £1,620'],
    ['Faulty kettles reaching customers at £40 each', '100 × £40 = £4,000', '30 × £40 = £1,200'],
    [tot('Total'), tot('£17,400'), tot('£15,820')],
  ], { size: 16, zebra: false });
  const y = 100 + tb.h + 30;
  return fin('Control against assurance: monthly cost', [tb.svg], y, [
    'Defect rate: 5% (1,000 kettles) under control; 1.5% (300 kettles) under assurance.',
    'Saving £1,580 a month, but only if the defect rate really falls.',
    'External failure (faults found by customers) is usually the most damaging.',
  ]);
}

export const figures = [
  { name: '01-control-vs-assurance-cost', after: '### Worked example: from control to assurance', svg: kettles(),
    alt: 'Table comparing monthly quality costs for 20,000 kettles. Quality control: inspection £8,000, rework £5,400, faulty kettles reaching customers £4,000, total £17,400. Quality assurance: prevention £10,000, inspection £3,000, rework £1,620, faulty kettles reaching customers £1,200, total £15,820.',
    caption: 'Quality control compared with quality assurance: monthly cost for 20,000 kettles.' },
];
