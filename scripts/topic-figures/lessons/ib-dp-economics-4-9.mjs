// Figures for IB DP Economics 4.9 Barriers to economic growth and/or economic development.
// Numbers are the lesson's own (Quorvia): household income 1,200, spending 1,150, saving 50, pump 400 raising
// income by 250, loan at 20% (80 a year, gain 170); exports 6.0 billion with coffee 65% (3.9), a 40% coffee price fall
// (2.34), new exports 4.44, debt service 1.8 billion (30% then about 40.5%).
import { C, t, arrow, rect, line, dash, card, wrap, finish } from './_ibdp-economics-helpers.mjs';

export const slug = 'ib-dp-economics-4-9';

// ---------- 1. Poverty cycle ----------
function cycle() {
  const o = [];
  const bx = (x, y, title, fill, edge) => card(x, y, 280, 100, { fill, edge, title, body: '', chars: 26, tsize: 19 });
  o.push(bx(60, 120, 'Low income', '#f3d9c8', C.rust));
  o.push(bx(560, 120, 'Low saving and low tax revenue', C.cream, C.olive));
  o.push(bx(560, 320, 'Low investment in physical and human capital', C.tealLight, C.tealDark));
  o.push(bx(60, 320, 'Low productivity', '#dfe9f6', C.blue));
  o.push(arrow(344, 170, 556, 170, { color: C.ink, w: 4 }));
  o.push(arrow(700, 224, 700, 316, { color: C.ink, w: 4 }));
  o.push(arrow(556, 370, 344, 370, { color: C.ink, w: 4 }));
  o.push(arrow(200, 316, 200, 224, { color: C.ink, w: 4 }));
  o.push(t(450, 262, 'Poverty trap', { size: 24, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(450, 292, 'or poverty cycle', { size: 18, anchor: 'middle', fill: C.muted }));
  return finish('The poverty trap: a self-reinforcing cycle', o, 460, [
    'Low income leads to low saving and low tax revenue.',
    'That leads to low investment in physical and human capital, then low productivity,',
    'and back to low income: the barriers in 4.9 reinforce one another.',
  ]);
}

// ---------- 2. Household poverty trap in numbers ----------
function household() {
  const o = [];
  const sc = 0.6, x0 = 90;
  o.push(t(x0, 108, 'A Quorvia farming family: income 1,200 quors a year', { size: 17, weight: 700 }));
  o.push(rect(x0, 120, 1150 * sc, 44, C.sand, C.olive, 3));
  o.push(t(x0 + 1150 * sc / 2, 149, 'Food, rent and school costs: 1,150', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(rect(x0 + 1150 * sc, 120, 50 * sc, 44, C.teal, C.tealDark, 3));
  o.push(t(x0 + 1150 * sc + 25 * sc, 188, 'Saving 50', { size: 16, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(450, 232, 'Irrigation pump: costs 400 quors, raises income by 250 a year', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(card(50, 250, 395, 140, { fill: '#f3d9c8', edge: C.rust, title: 'Saving 50 a year', body: ['Needs 8 years to afford the pump.', 'One poor harvest wipes out the savings.'], chars: 44, size: 16, tsize: 19, lh: 24 }));
  o.push(card(455, 250, 395, 140, { fill: '#dfe9f6', edge: C.blue, title: 'Bank loan at 20% interest', body: ['Interest 400 × 0.20 = 80 a year.', 'Gain 250 - 80 = 170 a year: repaid within three years.'], chars: 48, size: 16, tsize: 19, lh: 24 }));
  o.push(arrow(650, 392, 650, 422, { color: C.rust, marker: 'ahR', w: 3.5 }));
  o.push(card(455, 426, 395, 72, { fill: '#ffffff', edge: C.rust, title: 'The bank refuses', body: 'No registered land title, so no collateral.', chars: 48, size: 16, tsize: 18 }));
  return finish('How barriers combine: one household in Quorvia', o, 530, [
    'Several barriers together: low income, weak banking, missing property rights.',
    'Remove the property rights barrier and the loan becomes possible.',
    'Barriers reinforce one another: this is the reasoning examiners want.',
  ]);
}

// ---------- 3. Coffee price shock and debt service ----------
function shock() {
  const o = [];
  const sc = 90, x0 = 70;
  o.push(t(x0, 105, 'Quorvia: exports and debt service (billions of quors)', { size: 17, weight: 700 }));
  const row = (y, label, coffee, other, ratio, edge) => {
    o.push(t(x0, y - 8, label, { size: 16, weight: 700 }));
    o.push(rect(x0, y, coffee * sc, 54, '#f3d9c8', C.rust, 3));
    o.push(t(x0 + coffee * sc / 2, y + 34, `Coffee ${coffee}`, { size: 18, weight: 700, anchor: 'middle', fill: C.rust }));
    o.push(rect(x0 + coffee * sc, y, other * sc, 54, C.tealLight, C.tealDark, 3));
    o.push(t(x0 + coffee * sc + other * sc / 2, y + 34, `Other ${other}`, { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark }));
    o.push(t(x0 + (coffee + other) * sc + 14, y + 25, `Exports ${(coffee + other).toFixed(2).replace(/0$/, '')}`, { size: 16, weight: 700 }));
    o.push(t(x0 + (coffee + other) * sc + 14, y + 47, `Debt service ratio ${ratio}`, { size: 16, weight: 700, fill: edge }));
  };
  row(155, 'Now', 3.9, 2.1, '30%', C.olive);
  row(265, 'Coffee price falls 40%', 2.34, 2.1, 'about 40.5%', C.rust);
  o.push(card(70, 350, 780, 82, { fill: C.cream, edge: C.olive, title: 'Debt service stays at 1.8 billion', body: 'Export earnings fall by 26%: less foreign currency left for machinery and medicines.', chars: 100, size: 15, tsize: 18 }));
  return finish('Coffee dependence and debt: a price shock', o, 460, [
    'Coffee exports: 0.65 × 6.0 = 3.9. After a 40% fall: 3.9 × 0.6 = 2.34.',
    'New total exports: 6.0 - 3.9 + 2.34 = 4.44, a fall of 26%.',
    'Debt service ratio: 1.8 ÷ 6.0 = 30% before; 1.8 ÷ 4.44 ≈ 40.5% after.',
  ]);
}

// ---------- 4. Significance criteria ----------
function criteria() {
  const o = [];
  const rows = [
    ['Scale', 'How much output or how many people does it affect?', 'Gender inequality affects half the working-age population'],
    ['Root or symptom', 'Does it cause other barriers?', 'Weak property rights and tax structures feed the poverty trap, informality and debt'],
    ['Reversibility', 'Can policy change it, or is it fixed?', 'Geography is fixed; institutions can be reformed, though slowly'],
    ['Vulnerability', 'Does it expose the economy to shocks?', 'Coffee dependence combined with debt makes a price fall far more damaging'],
    ['Time horizon', 'Does it matter now or over decades?', 'Debt service is pressing now; human capital matters over a generation'],
  ];
  o.push(t(70, 112, 'Criterion', { size: 15, weight: 700, fill: C.muted }), t(300, 112, 'Question to ask', { size: 15, weight: 700, fill: C.muted }), t(590, 112, 'Quorvia example', { size: 15, weight: 700, fill: C.muted }));
  rows.forEach(([c, q, e], i) => {
    const y = 124 + i * 96;
    const edge = [C.tealDark, C.olive, C.blue, C.rust, C.tealDark][i];
    o.push(rect(50, y, 200, 84, edge, edge, 2.5, 12));
    o.push(t(150, y + 50, c, { size: 19, weight: 700, anchor: 'middle', fill: '#ffffff' }));
    o.push(rect(258, y, 270, 84, '#ffffff', C.panelEdge, 2.5, 12));
    wrap(q, 30).forEach((l, j) => o.push(t(272, y + 34 + j * 22, l, { size: 15 })));
    o.push(rect(536, y, 314, 84, '#ffffff', C.panelEdge, 2.5, 12));
    wrap(e, 36).forEach((l, j) => o.push(t(550, y + 30 + j * 21, l, { size: 15 })));
  });
  return finish('Judging the significance of barriers', o, 620, [
    'Use explicit criteria; separate the root barrier from the most urgent one.',
    'Quorvia: weak institutions are the root; coffee dependence with debt is the urgent risk.',
  ]);
}

export const figures = [
  { name: '01-poverty-trap-cycle', after: '## The barriers in 4.9', svg: cycle(),
    alt: 'A cycle of four boxes. Low income leads to low saving and low tax revenue, which leads to low investment in physical and human capital, then to low productivity, and back to low income.',
    caption: 'The poverty trap: low income, low saving and tax revenue, low investment, low productivity.' },
  { name: '02-household-poverty-trap-numbers', after: '## A household poverty trap in numbers', svg: household(),
    alt: 'A Quorvia farming family earns 1,200 quors, spends 1,150 and saves 50. An irrigation pump costing 400 raises income by 250 a year. Saving 50 a year takes 8 years. A 20% loan costs 80 a year, leaving a gain of 170, but the bank refuses because the family has no registered land title to offer as collateral.',
    caption: 'Low income, a weak banking system and missing property rights together trap the household.' },
  { name: '03-coffee-price-shock-debt-service', after: '## A country profile: Quorvia', svg: shock(),
    alt: 'Two bars of Quorvia’s exports. Now: coffee 3.9 billion and other exports 2.1 billion, a total of 6.0, with a debt service ratio of 30%. After a 40% coffee price fall: coffee 2.34 and other 2.1, a total of 4.44, with a debt service ratio of about 40.5%.',
    caption: 'A 40% fall in the coffee price pushes the debt service ratio from 30% to about 40.5%.' },
  { name: '04-significance-criteria', after: '## Judging significance', svg: criteria(),
    alt: 'Table of five criteria for judging the significance of barriers: scale, root or symptom, reversibility, vulnerability and time horizon, each with a question to ask and a Quorvia example.',
    caption: 'Five criteria for judging how significant a barrier is, with Quorvia examples.' },
];
