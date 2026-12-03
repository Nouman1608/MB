// Figure for Cambridge IGCSE Commerce 0715, Consumer protection (6.3): buyer actions in order.
import { C, tableRows, finish } from './_cambridge-igcse-commerce-helpers.mjs';
export const slug = 'cambridge-igcse-commerce-0715-consumer-protection';
function steps() {
  const o = [];
  const y = tableRows(o, ['Step', 'Buyer action', 'Purpose'], [90, 440, 270], [
    ['1', 'Keep receipts, photographs, messages', 'Proof'],
    ['2', 'Contact the seller; state what is wanted', 'Chance to put it right'],
    ['3', 'Complain in writing, with a deadline', 'Record and pressure'],
    ['4', 'Contact a consumer organisation or agency', 'Advice and support'],
    ['5', 'Ask the bank or card company for a refund', 'Recover payment'],
    ['6', 'Mediation or ombudsman', 'Neutral settlement'],
    ['7', 'Legal action (small claims)', 'Last resort'],
    ['8', 'Honest review', 'Warn others'],
  ], { x0: 50 });
  return finish(o, y, 'What buyers can do about a complaint, in order', ['Work through the steps in this order, from proof to legal action.', ['Legal action such as small claims is a last resort, so it comes after the earlier steps.', { fill: C.tealDark }]]);
}
export const figures = [
  { name: '01-buyer-actions', after: '## What actions can buyers take to resolve a complaint?', svg: steps(),
    alt: 'Table of eight buyer actions in order with their purpose: keep receipts, photographs and messages as proof; contact the seller; complain in writing with a deadline; contact a consumer organisation or agency; ask the bank or card company for a refund; mediation or ombudsman; legal action such as small claims as a last resort; an honest review to warn others.',
    caption: 'Buyers move from keeping proof to legal action, which is the last resort.' },
];
