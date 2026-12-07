// Penhallow Distribution: the workforce measures worked.
import { C, t, fin, table } from './_ocr-bus-afin-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-appraisal-and-workforce-performance';

function build() {
  const tb = table(50, 120, [{ w: 160, bold: true }, { w: 270 }, { w: 370 }], [
    ['Measure', 'Formula', 'Penhallow Distribution'],
    ['Absenteeism', 'Days lost ÷ total working days available × 100', '750 ÷ 12,500 × 100 = 6.0%; cost 750 × £95 = £71,250'],
    ['Lateness', 'Late arrivals ÷ total possible attendances × 100', '1,200 ÷ 12,500 × 100 = 9.6%'],
    ['Labour turnover', 'Leavers ÷ average number employed × 100', '9 ÷ 50 × 100 = 18%'],
    ['Productivity', 'Output ÷ number of employees', '150,000 ÷ 50 = 3,000 parcels each; last year 135,000 ÷ 48 = 2,812.5; change +6.7%'],
    ['Statutory holiday', '5.6 × days worked a week (part-timers pro rata)', 'Full-time: 5.6 × 5 = 28 days. Part-time 3 days: 5.6 × 3 = 16.8 days'],
  ], { size: 16 });
  const y = 120 + tb.h + 26;
  return fin('Workforce measures: Penhallow Distribution', [tb.svg, t(50, 108, '50 staff, each expected to work 250 days: 50 × 250 = 12,500 working days', { size: 17, weight: 700, fill: C.tealDark })], y, [
    'A measure shows what has happened, not why: investigate the cause.',
    'Use several measures together; one measure alone can mislead.',
    'Absence of 6.0% against a 4% target: 150 fewer days would save £13,500 (at £90 a day).',
  ].slice(0, 2));
}

export const figures = [
  { name: '01-measures', after: '### Worked example 1: calculating the measures', svg: build(),
    alt: 'Table of workforce measures worked for Penhallow Distribution, which has 50 staff each expected to work 250 days, giving 12,500 working days. Absenteeism: 750 divided by 12,500 times 100 is 6.0 percent, costing 71,250 pounds. Lateness: 1,200 divided by 12,500 times 100 is 9.6 percent. Labour turnover: 9 divided by 50 times 100 is 18 percent. Productivity: 150,000 divided by 50 is 3,000 parcels each, up 6.7 percent on last year. Statutory holiday: 5.6 times 5 is 28 days full-time, and 5.6 times 3 is 16.8 days for a part-timer working 3 days a week.',
    caption: 'Workforce performance measures: the formulae and Penhallow Distribution\'s results.' },
];
