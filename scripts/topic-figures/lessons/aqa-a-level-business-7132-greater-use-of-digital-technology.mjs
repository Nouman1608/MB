// Figures for AQA A-level Business 7132, 3.9.3 Greater use of digital technology (four forms compared).
import { C, table, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'aqa-a-level-business-7132-greater-use-of-digital-technology';

function forms() {
  const cols = [{ w: 150, bold: true }, { w: 325 }, { w: 325 }];
  const tb = table(50, 100, cols, [
    ['Form', 'Main value', 'Main limits'],
    ['Automation', 'Lower unit cost; consistent quality; 24-hour working; safer', 'High cost; redundancies; breakdown or attack stops output; inflexible'],
    ['E-commerce', 'Wider market; lower overheads; customer data', 'Price comparison; delivery and returns costs; security duties; digital exclusion'],
    ['Big data', 'Understand customers; target marketing; forecast demand', 'Cost; data quality; privacy law; security'],
    ['Data mining', 'Finds patterns: churn, fraud, product links', 'Needs skills; correlation is not cause; misuse of personal data'],
  ], { size: 16 });
  const y = 100 + tb.h + 30;
  return fin('Four forms of digital technology', [tb.svg], y, [
    'Big data is the data; data mining is the analysis.',
    'Technology is not automatically beneficial: weigh cost, risk and people.',
  ]);
}

export const figures = [
  { name: '01-digital-forms', after: '## What is digital technology?', svg: forms(),
    alt: 'Table comparing four forms of digital technology. Automation: lower unit cost but high cost and redundancies. E-commerce: wider market but price comparison and returns costs. Big data: understand customers but data quality and privacy law. Data mining: finds patterns but needs skills and correlation is not cause.',
    caption: 'Four forms of digital technology: main value and main limits.' },
];
