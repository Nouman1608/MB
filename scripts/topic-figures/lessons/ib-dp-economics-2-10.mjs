// Figures for IB DP Economics 2.10 Market failure: asymmetric information (HL only).
// Numbers are the lesson's own: Talvane health insurance (60 low risk at 500 / 700, 40 high risk at 2,000 / 2,300,
// premium 1,100 then 2,000, lost welfare 60 x 200 = 12,000) and rental e-scooters (30 / 120 tals, 400-tal excess: 32 and 18).
import { C, t, arrow, rect, line, dash, card, wrap, finish } from './_ibdp-economics-helpers.mjs';

export const slug = 'ib-dp-economics-2-10';

// ---------- 1. Timing: adverse selection vs moral hazard ----------
function timing() {
  const o = [];
  o.push(line(60, 250, 840, 250, C.ink, 4));
  o.push(arrow(780, 250, 845, 250, { color: C.ink }));
  o.push(rect(430, 215, 40, 70, C.mustard, C.ink, 3, 10));
  o.push(t(450, 312, 'The transaction', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(card(50, 110, 360, 90, { fill: C.cream, edge: C.olive, title: 'Before: adverse selection', body: 'Hidden characteristic: quality or risk type', chars: 50, size: 16, tsize: 20 }));
  o.push(card(490, 110, 360, 90, { fill: '#f3d9c8', edge: C.rust, title: 'After: moral hazard', body: 'Hidden action: effort or care', chars: 38, size: 16, tsize: 20 }));
  o.push(arrow(230, 202, 230, 244, { color: C.olive, marker: 'ahO', w: 3 }));
  o.push(arrow(670, 202, 670, 244, { color: C.rust, marker: 'ahR', w: 3 }));
  o.push(card(50, 340, 360, 110, { fill: '#ffffff', edge: C.olive, title: 'Insurance example', body: 'Buyers know their health better than the insurer does.', chars: 38, size: 16, tsize: 18 }));
  o.push(card(490, 340, 360, 110, { fill: '#ffffff', edge: C.rust, title: 'Insurance example', body: 'An insured person takes less care.', chars: 38, size: 16, tsize: 18 }));
  return finish('Asymmetric information: before or after the deal', o, 490, [
    'Asymmetric information: one party to a transaction knows more than the other.',
    'Adverse selection is about who enters the deal; moral hazard is about what they do after.',
    'Either way, prices stop reflecting true quality or risk, so resources are misallocated.',
  ]);
}

// ---------- 2. Adverse selection unravelling ----------
function unravel() {
  const o = [];
  const y0 = 440, sc = 0.13, Y = (v) => y0 - v * sc;
  o.push(line(80, y0, 680, y0, C.ink, 3));
  const groups = [['Low risk: 60 people', 500, 700, 130], ['High risk: 40 people', 2000, 2300, 400]];
  groups.forEach(([lab, cost, pay, x]) => {
    o.push(rect(x, Y(cost), 90, cost * sc, C.teal, C.tealDark, 3));
    o.push(t(x + 45, Y(cost) - 8, String(cost.toLocaleString('en-GB')), { size: 18, weight: 700, anchor: 'middle' }));
    o.push(rect(x + 100, Y(pay), 90, pay * sc, C.sand, C.olive, 3));
    o.push(t(x + 145, Y(pay) - 8, String(pay.toLocaleString('en-GB')), { size: 18, weight: 700, anchor: 'middle' }));
    o.push(t(x + 95, y0 + 28, lab, { size: 17, weight: 700, anchor: 'middle' }));
  });
  o.push(rect(100, 100, 22, 16, C.teal, C.tealDark, 2), t(130, 114, 'Expected medical cost (tals)', { size: 15 }));
  o.push(rect(380, 100, 22, 16, C.sand, C.olive, 2), t(410, 114, 'Most each would pay for cover (tals)', { size: 15 }));
  o.push(dash(80, Y(1100), 690, Y(1100), C.rust, 3));
  o.push(t(698, Y(1100) - 2, 'Premium for all:', { size: 15, weight: 700, fill: C.rust }), t(698, Y(1100) + 17, '1,100', { size: 17, weight: 700, fill: C.rust }));
  o.push(dash(80, Y(2000), 690, Y(2000), C.blue, 3));
  o.push(t(698, Y(2000) - 2, 'After low risks', { size: 15, weight: 700, fill: C.blue }), t(698, Y(2000) + 17, 'leave: 2,000', { size: 15, weight: 700, fill: C.blue }));
  return finish('Talvane health insurance: how the market unravels', o, 500, [
    'One premium at the average cost: (60 × 500 + 40 × 2,000) ÷ 100 = 1,100 tals.',
    'Low-risk people would pay at most 700, so they do not buy; the premium rises to 2,000.',
    'High-risk people still buy (2,000 is below 2,300); the 60 low-risk people are uninsured.',
    ['Lost welfare: 60 × (700 - 500) = 12,000 tals.', { fill: C.rust, weight: 700 }],
  ]);
}

// ---------- 3. Moral hazard and the excess ----------
function moral() {
  const o = [];
  const y0 = 400, sc = 1.7;
  const panelBars = (x, title, sub, bars) => {
    o.push(rect(x, 100, 400, 365, '#ffffff', C.panelEdge, 2.5, 14));
    o.push(t(x + 200, 132, title, { size: 18, weight: 700, anchor: 'middle' }));
    o.push(t(x + 200, 156, sub, { size: 14, anchor: 'middle', fill: C.muted }));
    o.push(line(x + 30, y0, x + 370, y0, C.ink, 3));
    bars.forEach(([lab, v, fill, edge], i) => {
      const bx = x + 70 + i * 150;
      o.push(rect(bx, y0 - v * sc, 100, v * sc, fill, edge, 3));
      o.push(t(bx + 50, y0 - v * sc - 10, String(v), { size: 22, weight: 700, anchor: 'middle' }));
      lab.forEach((l, j) => o.push(t(bx + 50, y0 + 24 + j * 20, l, { size: 15, weight: 700, anchor: 'middle' })));
    });
  };
  panelBars(40, 'Full cover, no excess', 'Firm’s expected repair cost per hire (tals)', [[['Careful', 'parking'], 30, C.teal, C.tealDark], [['Careless', 'parking'], 120, '#f3d9c8', C.rust]]);
  panelBars(460, 'With a 400-tal excess', 'Rider’s expected cost (tals)', [[['Careless', '0.08 × 400'], 32, '#f3d9c8', C.rust], [['Careful', '10 + 0.02 × 400'], 18, C.teal, C.tealDark]]);
  return finish('Rental e-scooters in Talvane: moral hazard and the excess', o, 495, [
    'Repairs cost 1,500 tals. Damage chance: 2% if careful, 8% if careless.',
    'Care costs the rider 10 tals. With no excess the rider saves it and parks carelessly.',
    'A 400-tal excess makes care cheaper for the rider (18 against 32).',
  ]);
}

// ---------- 4. Responses map ----------
function responses() {
  const o = [];
  o.push(card(50, 110, 395, 50, { fill: '#dfe9f6', edge: C.blue, title: 'Private responses', body: '', size: 15, tsize: 20 }));
  o.push(card(455, 110, 395, 50, { fill: C.tealLight, edge: C.tealDark, title: 'Government responses', body: '', size: 15, tsize: 20 }));
  const cs = [
    [50, 'Signalling', 'The informed party sends a costly signal: a professional certificate, a long guarantee.', '#dfe9f6', C.blue],
    [255, 'Screening', 'The uninformed party designs a test or choice: questionnaires, probation, a menu of contracts.', '#dfe9f6', C.blue],
    [455, 'Legislation and regulation', 'Licensing, mandatory disclosure, compulsory insurance.', C.tealLight, C.tealDark],
    [660, 'Provision of information', 'Hygiene ratings, school inspection reports, energy-efficiency labels.', C.tealLight, C.tealDark],
  ];
  cs.forEach(([x, title, body, fill, edge]) => o.push(card(x, 180, 190, 230, { fill, edge, title, body, chars: 20, size: 15, tsize: 17, lh: 22 })));
  return finish('Responses to asymmetric information', o, 440, [
    'Match the response to the problem.',
    'Hidden types (adverse selection): screening, signalling, disclosure, compulsory pooling.',
    'Hidden actions (moral hazard): contracts that share costs, such as an excess, plus monitoring.',
    'A signal works only if it is too expensive for low-quality types to copy.',
  ]);
}

export const figures = [
  { name: '01-before-or-after-the-deal', after: '## Why asymmetric information is a market failure', svg: timing(),
    alt: 'Timeline around a transaction. Before the transaction, adverse selection involves a hidden characteristic such as quality or risk type, for example insurance buyers who know their health better than the insurer. After the transaction, moral hazard involves a hidden action such as effort or care, for example an insured person who takes less care.',
    caption: 'Adverse selection happens before the deal and concerns hidden characteristics; moral hazard happens after it and concerns hidden actions.' },
  { name: '02-adverse-selection-unravelling', after: '## Adverse selection: how a market can unravel', svg: unravel(),
    alt: 'Bar chart for Talvane health insurance. Low-risk people have an expected cost of 500 tals and would pay at most 700. High-risk people have an expected cost of 2,000 tals and would pay at most 2,300. A single premium of 1,100 is above what low-risk people will pay, so they leave and the premium rises to 2,000.',
    caption: 'One premium for everyone drives out the low-risk group, and the premium then rises to 2,000 tals.' },
  { name: '03-moral-hazard-excess', after: '## Moral hazard: changed behaviour after the deal', svg: moral(),
    alt: 'Two bar charts for rental e-scooters in Talvane. With full cover and no excess, the firm’s expected repair cost is 30 tals if the rider parks carefully and 120 tals if carelessly. With a 400-tal excess, the rider’s expected cost is 32 tals if careless and 18 tals if careful, so the rider parks carefully.',
    caption: 'An excess makes the rider bear part of the cost of carelessness, which reduces moral hazard.' },
  { name: '04-responses-map', after: '## Responses', svg: responses(),
    alt: 'Four boxes under two headings. Private responses: signalling and screening. Government responses: legislation and regulation, covering licensing, mandatory disclosure and compulsory insurance, and provision of information, such as hygiene ratings and energy-efficiency labels.',
    caption: 'Private and government responses to asymmetric information, matched to the problem they solve.' },
];
