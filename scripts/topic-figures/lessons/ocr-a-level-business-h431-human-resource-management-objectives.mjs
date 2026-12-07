// Figure for OCR A Level Business H431: HRM objectives (Larkfield Care worked measures).
import { C, svg, t, row, eq } from './_ocr-bus-12-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-human-resource-management-objectives';

eq(22 / 80 * 100, 27.5, 'turnover'); eq(0.15 * 80, 12, 'target leavers'); eq(10 * 3200, 32000, 'saving'); eq(32000 - 18000, 14000, 'net');
eq(1440 / (80 * 240) * 100, 7.5, 'absence'); eq(0.05 * 80 * 240, 960, 'target days'); eq(1440 - 960, 480, 'fewer'); eq(480 * 110, 52800, 'abs saving');
eq(2400000 / 4800000 * 100, 50, 'labour cost ratio');

function fig() {
  const r = row(25, 105, [270, 270, 270], [
    { title: 'Labour turnover', anchor: 'start', size: 15, body: [
      'Leavers ÷ average staff × 100', '22 ÷ 80 × 100 = 27.5%',
      'Target 15% = 12 leavers (10 fewer)',
      '10 × £3,200 = £32,000 saved',
      'Less £18,000 programme = £14,000 net'] },
    { title: 'Absence rate', anchor: 'start', size: 15, tone: 'cream', body: [
      'Days lost ÷ working days × 100', '1,440 ÷ (80 × 240) × 100 = 7.5%',
      'Target 5% = 960 days (480 fewer)',
      '480 × £110 = £52,800 saved'] },
    { title: 'Labour cost ratio', anchor: 'start', size: 15, tone: 'rust', body: [
      'Wage bill ÷ revenue × 100', '£2.4m ÷ £4.8m × 100 = 50%',
      'Target: keep wages at 50% of revenue or below'] },
  ], 20);
  const H = 105 + r.h + 80;
  return svg(900, H, 'Three HR measures worked through', r.svg + t(450, 105 + r.h + 42, 'Larkfield Care (invented): 80 staff, each expected to work 240 days a year.', { size: 16, anchor: 'middle', fill: C.muted }));
}

export const figures = [
  { name: '01-hr-measures', after: '## Worked example 2: absence and labour cost', svg: fig(),
    alt: 'Three worked HR measures for Larkfield Care, which has 80 staff. Labour turnover: 22 leavers divided by 80 times 100 is 27.5 percent; a 15 percent target means 12 leavers, 10 fewer, saving 32,000 pounds, or 14,000 pounds net of an 18,000 pound programme. Absence rate: 1,440 days divided by 80 times 240 working days is 7.5 percent; a 5 percent target is 960 days, 480 fewer, saving 52,800 pounds. Labour cost ratio: 2,400,000 pounds of wages over 4,800,000 pounds of revenue is 50 percent.',
    caption: 'Larkfield Care: labour turnover, absence rate and labour cost ratio, with a target for each.' },
];
