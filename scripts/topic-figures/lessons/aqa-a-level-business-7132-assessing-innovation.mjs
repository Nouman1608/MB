// Figures for AQA A-level Business 7132, 3.9.2 Assessing innovation (four ways of becoming an innovative organisation).
import { C, table, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'aqa-a-level-business-7132-assessing-innovation';

function methods() {
  const cols = [{ w: 160, bold: true }, { w: 320 }, { w: 320 }];
  const tb = table(50, 100, cols, [
    ['Method', 'Value', 'Limits'],
    ['Research and development', 'Patentable, unique products; long-term capability', 'Expensive; uncertain; years of delay'],
    ['Kaizen', 'Low cost; staff ideas; quality; motivation', 'Small steps only; needs commitment; can plateau'],
    ['Intrapreneurship', 'Uses staff creativity; keeps talent; faster', 'Needs a risk-tolerant culture; hard to manage alongside normal work'],
    ['Benchmarking', 'Realistic targets; learns from the best', 'Copies, does not lead; data may be unavailable; may not fit'],
  ], { size: 16 });
  const y = 100 + tb.h + 30;
  return fin('Four ways to become innovative', [tb.svg], y, [
    'Kaizen is continuous improvement by all employees, in many small steps.',
    'Intrapreneurs act like entrepreneurs inside a larger firm.',
    'Weigh value against limits for the firm in the case.',
  ]);
}

export const figures = [
  { name: '01-innovation-methods', after: '## Ways of becoming an innovative organisation', svg: methods(),
    alt: 'Table comparing four ways of becoming an innovative organisation. Research and development: patentable, unique products, but expensive and uncertain. Kaizen: low cost and staff ideas, but small steps only. Intrapreneurship: uses staff creativity, but needs a risk-tolerant culture. Benchmarking: realistic targets, but copies rather than leads.',
    caption: 'Four ways of becoming an innovative organisation: value and limits.' },
];
