// Figures for AQA A-level Business 7132, 3.10.1 Managing change (Kotter and Schlesinger's six ways to overcome resistance).
import { C, table, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'aqa-a-level-business-7132-managing-change';

function six() {
  const cols = [{ w: 280, bold: true }, { w: 290 }, { w: 230 }];
  const tb = table(50, 100, cols, [
    ['Approach', 'Best when', 'Drawback'],
    ['Education and communication', 'Lack of information', 'Slow'],
    ['Participation and involvement', 'Others have power or information', 'Slow; may dilute the change'],
    ['Facilitation and support', 'Fear of adjustment', 'Costly; may fail'],
    ['Negotiation and agreement', 'Losers have power', 'Expensive; others may ask for deals'],
    ['Manipulation and co-optation', 'Other methods too costly', 'Mistrust if discovered'],
    ['Explicit and implicit coercion', 'Speed essential; managers have power', 'Resentment; harms trust'],
  ], { size: 16 });
  const y = 100 + tb.h + 30;
  return fin('Six ways to overcome resistance to change', [tb.svg], y, [
    'Kotter and Schlesinger’s four reasons for resistance: parochial self-interest,',
    'misunderstanding, low tolerance for change, different assessments of the situation.',
    'Often start soft (communicate, involve) and use harder methods last.',
  ]);
}

export const figures = [
  { name: '01-six-ways-to-overcome-resistance', after: '## How to overcome barriers: Kotter and Schlesinger\'s six ways', svg: six(),
    alt: 'Table of Kotter and Schlesinger’s six ways to overcome resistance to change, with when each is best and its drawback: education and communication, participation and involvement, facilitation and support, negotiation and agreement, manipulation and co-optation, and explicit and implicit coercion.',
    caption: 'Kotter and Schlesinger’s six ways to overcome resistance to change.' },
];
