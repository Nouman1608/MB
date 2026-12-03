// Concept, flow and comparison figures for Cambridge IGCSE Economics 0455.
import { C, svg, t, arrow, panel, rect, line, dot, W, wrap, note } from './_cambridge-igcse-economics-helpers.mjs';
import { box, finishFig, BLUE, ORANGE, GREEN, mini } from './_cambridge-igcse-economics-helpers.mjs';

const R = C.rust, TD = C.tealDark, B = C.blue;
const cpl = (w, size) => Math.floor((w - 32) / (size * 0.53));

// Box with wrapped paragraphs: paras is an array of strings, each wrapped to the box width.
export function bx(x, y, w, h, head, paras, o = {}) {
  const size = o.size || 16;
  const lines = [];
  for (const p of paras) {
    const bullet = p.startsWith('• ');
    const ws = wrap(bullet ? p.slice(2) : p, cpl(w, size) - (bullet ? 2 : 0));
    ws.forEach((l, i) => lines.push(bullet ? (i === 0 ? '• ' + l : '   ' + l) : l));
  }
  return box(x, y, w, h, head, lines, { size, lh: Math.round(size * 1.3), ...o });
}
export function cbox(x, y, w, h, txt, { fill = C.tealLight, edge = TD, size = 20, bold = false } = {}) {
  const ls = wrap(txt, Math.floor((w - 24) / (size * 0.53)));
  const lh = Math.round(size * 1.25);
  const y0 = y + h / 2 - ((ls.length - 1) * lh) / 2 + size * 0.35;
  return rect(x, y, w, h, fill, edge, 3, 14) + ls.map((l, i) => t(x + w / 2, y0 + i * lh, l, { size, weight: bold ? 700 : 400, anchor: 'middle' })).join('');
}
const down = (x, y1, y2, o = {}) => arrow(x, y1, x, y2, { w: 3.5, ...o });
const right = (x1, x2, y, o = {}) => arrow(x1, y, x2, y, { w: 3.5, ...o });

// ---------- 1.1 The nature of the economic problem ----------
export function economicProblemFig() {
  const o = [];
  o.push(bx(60, 130, 330, 130, 'Finite resources', ['Land, labour, capital and enterprise; for households, income and time.', 'Limited at a point in time.'], { fill: BLUE, edge: B, size: 16 }));
  o.push(bx(510, 130, 330, 130, 'Unlimited wants', ['Everything people would like, including needs.', 'Never fully satisfied; new wants replace those met.'], { fill: ORANGE, edge: R, size: 16 }));
  o.push(arrow(225, 262, 400, 322, { w: 4 }), arrow(675, 262, 500, 322, { w: 4 }));
  o.push(bx(300, 322, 300, 122, 'Scarcity', ['The result of finite resources and unlimited wants.', 'Permanent and universal.'], { fill: C.cream, edge: C.olive, size: 16, anchor: 'middle' }));
  o.push(down(450, 446, 484));
  o.push(bx(250, 486, 400, 90, 'Choice', ['Not every want can be met, so something is given up.'], { fill: C.tealLight, edge: TD, size: 16, anchor: 'middle' }));
  return finishFig('The economic problem', o, 604, [
    'Scarcity versus shortage',
    'Scarcity is permanent and affects every person and country.',
    'A shortage is a market situation at the current price, usually temporary.',
  ]);
}

// ---------- 1.2 The factors of production ----------
export function factorsFig() {
  const o = [];
  const data = [
    ['Land', 'All natural resources', 'Rent', BLUE, B],
    ['Labour', 'Human physical and mental effort in production', 'Wages', GREEN, '#4f7a2f'],
    ['Capital', 'Man-made goods used to produce other goods and services', 'Interest', ORANGE, R],
    ['Enterprise', 'Organising the other factors and bearing the risk', 'Profit', C.cream, C.olive],
  ];
  data.forEach(([name, def, reward, fill, edge], i) => {
    const x = 49 + i * 204;
    o.push(bx(x, 130, 190, 150, name, [def], { fill, edge, size: 16, anchor: 'middle' }));
    o.push(down(x + 95, 282, 322));
    o.push(rect(x + 15, 324, 160, 64, '#ffffff', edge, 3, 14));
    o.push(t(x + 95, 346, 'Reward', { size: 14, fill: C.muted, anchor: 'middle' }), t(x + 95, 375, reward, { size: 24, weight: 700, fill: edge, anchor: 'middle' }));
  });
  return finishFig('The four factors of production and their rewards', o, 415, [
    'Memory aid: Land - Rent, Labour - Wages, Capital - Interest, Enterprise - Profit.',
    'Money is not capital: money buys capital; the machines it buys are the factor.',
  ]);
}

// ---------- 2.2 Markets and resource allocation ----------
export function marketsFlowFig() {
  const o = [];
  o.push(bx(60, 290, 200, 130, 'Households', ['Buy goods and services', 'Supply labour, land and capital'], { fill: BLUE, edge: B, size: 16, anchor: 'middle' }));
  o.push(bx(640, 290, 200, 130, 'Firms', ['Sell goods and services', 'Buy or hire labour, land and capital'], { fill: ORANGE, edge: R, size: 16, anchor: 'middle' }));
  o.push(bx(290, 125, 320, 110, 'Product markets', ['Households buy goods and services from firms'], { fill: C.tealLight, edge: TD, size: 16, anchor: 'middle' }));
  o.push(bx(290, 475, 320, 125, 'Factor markets', ['Firms buy or hire labour, land and capital from households, paying wages, rent and interest'], { fill: C.tealLight, edge: TD, size: 16, anchor: 'middle' }));
  // loop: Firms -> product markets -> households -> factor markets -> firms
  o.push(arrow(740, 288, 612, 200, { w: 4 }), arrow(288, 200, 160, 288, { w: 4 }));
  o.push(arrow(160, 422, 288, 530, { w: 4 }), arrow(612, 530, 740, 422, { w: 4 }));
  o.push(t(715, 220, 'goods and', { size: 15, anchor: 'middle' }), t(715, 238, 'services', { size: 15, anchor: 'middle' }));
  o.push(t(185, 220, 'goods and', { size: 15, anchor: 'middle' }), t(185, 238, 'services', { size: 15, anchor: 'middle' }));
  o.push(t(185, 506, 'labour, land', { size: 15, anchor: 'middle' }), t(185, 524, 'and capital', { size: 15, anchor: 'middle' }));
  o.push(t(715, 506, 'labour, land', { size: 15, anchor: 'middle' }), t(715, 524, 'and capital', { size: 15, anchor: 'middle' }));
  return svg(W, 640, 'Markets bring buyers and sellers together', o.join('\n'), 'Product markets and factor markets');
}

// ---------- 2.9 Market economic system ----------
export function marketSystemFig() {
  const o = [];
  const def = 'Resources are allocated through the price mechanism, owned mainly by the private sector, with little government intervention.';
  o.push(rect(50, 115, 800, 80, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 140, 'Market economic system', { size: 19, weight: 700, fill: TD }));
  wrap(def, 88).forEach((l, i) => o.push(t(70, 163 + i * 22, l, { size: 16 })));
  const f = [
    ['Private ownership', 'Households and firms own resources and businesses'],
    ['Price mechanism', 'Demand and supply set prices, which signal where resources should go'],
    ['Profit motive', 'Firms produce what they expect to be profitable'],
    ['Consumer choice', 'Households decide what to buy with their incomes'],
    ['Competition', 'Many firms compete for customers, pushing down costs and prices'],
    ['Limited role for government', 'Protects property, enforces contracts, keeps law and order, defends the country'],
  ];
  f.forEach(([h, d], i) => {
    const x = 50 + (i % 3) * 275, y = 210 + Math.floor(i / 3) * 128;
    o.push(bx(x, y, 250, 112, h, [d], { fill: C.tealLight, edge: TD, size: 15, hsize: 16 }));
  });
  o.push(t(450, 490, 'How it answers the three questions', { size: 19, weight: 700, anchor: 'middle' }));
  const q = [['What?', 'Goods that earn a profit because buyers pay for them'], ['How?', 'The lowest-cost method at current factor prices'], ['For whom?', 'Those with the income to pay']];
  q.forEach(([h, d], i) => o.push(bx(50 + i * 275, 505, 250, 100, h, [d], { fill: ORANGE, edge: R, size: 15, hsize: 18 })));
  return svg(W, 640, 'The market economic system', o.join('\n'));
}

// ---------- 2.10 Market failure ----------
export function marketFailureFig() {
  const o = [];
  const row = (y, a, b, c, fa, ea) => {
    o.push(bx(50, y, 240, 84, a[0], [a[1]], { fill: fa, edge: ea, size: 15 }));
    o.push(t(310, y + 52, '+', { size: 34, weight: 700, anchor: 'middle' }));
    o.push(bx(330, y, 240, 84, b[0], [b[1]], { fill: fa, edge: ea, size: 15 }));
    o.push(t(590, y + 52, '=', { size: 34, weight: 700, anchor: 'middle' }));
    o.push(bx(610, y, 240, 84, c[0], [c[1]], { fill: '#ffffff', edge: ea, size: 15 }));
  };
  row(120, ['Private cost', 'Borne by the decision maker'], ['External cost', 'Imposed on third parties, who are not paid'], ['Social cost', 'Private cost + external cost'], ORANGE, R);
  row(226, ['Private benefit', 'Gained by the decision maker'], ['External benefit', 'Gained by third parties who do not pay'], ['Social benefit', 'Private benefit + external benefit'], GREEN, '#4f7a2f');
  o.push(t(450, 352, 'The direction of misallocation', { size: 20, weight: 700, anchor: 'middle' }));
  const d = [
    ['Over-consumed', 'Demerit goods and goods with external costs: too many resources used'],
    ['Under-consumed', 'Merit goods and goods with external benefits: too few resources used'],
    ['Not provided', 'Public goods: non-payers cannot be excluded, so people free ride'],
    ['Monopoly abuse', 'A single seller restricts output and charges a high price'],
  ];
  d.forEach(([h, tx], i) => o.push(bx(50 + (i % 2) * 410, 372 + Math.floor(i / 2) * 118, 390, 104, h, [tx], { fill: C.tealLight, edge: TD, size: 15, hsize: 18 })));
  return svg(W, 618, 'Market failure: private and social costs and benefits', o.join('\n'));
}

// ---------- 3.8 Market structure ----------
export function marketStructureFig() {
  const o = [];
  const steps = ['High profits', 'New firms enter', 'Supply rises and firms compete', 'Price falls', 'Profit per firm falls'];
  o.push(t(230, 128, 'How entry competes profits away', { size: 19, weight: 700, anchor: 'middle', fill: TD }));
  steps.forEach((s, i) => {
    const y = 148 + i * 84;
    o.push(rect(60, y, 340, 58, i === 0 ? ORANGE : C.tealLight, i === 0 ? R : TD, 3, 14), t(230, y + 36, s, { size: 18, weight: 700, anchor: 'middle' }));
    if (i < 4) o.push(down(230, y + 60, y + 82));
  });
  o.push(panel(440, 128, 410, 400, '#ffffff', C.panelEdge));
  o.push(t(645, 162, 'A high number of firms: four effects', { size: 19, weight: 700, anchor: 'middle', fill: TD }));
  const eff = [['Price', 'Lower: buyers switch to cheaper rivals'], ['Quality', 'Higher or maintained: firms compete for customers'], ['Choice', 'Wider: many varieties and suppliers'], ['Profit', 'Lower: price competition; high profits attract new firms']];
  eff.forEach(([h, d], i) => {
    const y = 182 + i * 86;
    o.push(rect(458, y, 374, 78, i % 2 ? '#ffffff' : C.tealLight, C.panelEdge, 2, 10));
    o.push(t(472, y + 27, h, { size: 18, weight: 700, fill: TD }));
    wrap(d, 40).forEach((l, k) => o.push(t(472, y + 49 + k * 18, l, { size: 15 })));
  });
  return svg(W, 600, 'A high number of firms: competitive markets', o.join('\n'), 'Entry works only if new firms can enter easily');
}

// ---------- 2.1 Micro and macro ----------
export function microMacroFig() {
  const o = [];
  o.push(bx(50, 125, 385, 270, 'Microeconomics', [
    '• The study of individual decision makers (households, workers, firms) and individual markets',
    '• One market, product, firm or group of workers',
    '• Example: a household choosing what to buy',
  ], { fill: BLUE, edge: B, size: 17, hsize: 22, lh: 24 }));
  o.push(bx(465, 125, 385, 270, 'Macroeconomics', [
    '• The study of the economy as a whole: total output, the general price level, total unemployment and trade with the rest of the world',
    '• A total or average for the whole economy',
    '• Example: all households’ total spending',
  ], { fill: ORANGE, edge: R, size: 17, hsize: 22, lh: 24 }));
  return finishFig('Microeconomics and macroeconomics', o, 425, [
    'The difference is scale, not subject: the same agents appear in both.',
    'Classify a statement: one market or agent? Micro. The whole economy? Macro.',
  ]);
}

// ---------- 4.4 Monetary policy ----------
export function monetaryFig() {
  const o = [];
  o.push(rect(50, 115, 800, 80, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 140, 'Monetary policy', { size: 19, weight: 700, fill: TD }));
  wrap('Changes in interest rates, the money supply and the exchange rate to achieve macroeconomic aims; usually run by the central bank.', 88).forEach((l, i) => o.push(t(70, 163 + i * 22, l, { size: 16 })));
  const X = [50, 300, 575], Wd = [240, 255, 275];
  o.push(rect(X[0], 215, Wd[0], 52, '#ffffff', C.panelEdge, 2.5, 10), rect(X[1], 215, Wd[1], 52, BLUE, B, 2.5, 10), rect(X[2], 215, Wd[2], 52, ORANGE, R, 2.5, 10));
  o.push(t(X[0] + 120, 248, 'Tool', { size: 19, weight: 700, anchor: 'middle' }), t(X[1] + Wd[1] / 2, 248, 'Expansionary', { size: 19, weight: 700, anchor: 'middle', fill: B }), t(X[2] + Wd[2] / 2, 248, 'Contractionary', { size: 19, weight: 700, anchor: 'middle', fill: R }));
  const rows = [['Interest rates', 'Lower', 'Higher'], ['Money supply', 'More', 'Less'], ['Exchange rate', 'Lower', 'Higher']];
  rows.forEach(([a, b, c], i) => {
    const y = 279 + i * 72;
    o.push(rect(X[0], y, Wd[0], 60, C.tealLight, TD, 2.5, 10), t(X[0] + 120, y + 38, a, { size: 18, weight: 700, anchor: 'middle' }));
    o.push(rect(X[1], y, Wd[1], 60, '#ffffff', B, 2.5, 10), t(X[1] + Wd[1] / 2, y + 38, b, { size: 20, anchor: 'middle' }));
    o.push(rect(X[2], y, Wd[2], 60, '#ffffff', R, 2.5, 10), t(X[2] + Wd[2] / 2, y + 38, c, { size: 20, anchor: 'middle' }));
  });
  return finishFig('Monetary policy: three tools', o, 508, [
    'Effects on the macroeconomic aims',
    ['Expansionary: more spending and investment, so firms produce more.', { fill: B }],
    ['Contractionary: higher interest rates and less money mean lower spending.', { fill: R }],
  ]);
}

// ---------- 3.1 Money and banking ----------
export function moneyFig() {
  const o = [];
  o.push(rect(50, 115, 800, 80, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 140, 'Money', { size: 19, weight: 700, fill: TD }));
  wrap('Anything generally accepted as a means of payment for goods and services and for settling debts.', 88).forEach((l, i) => o.push(t(70, 163 + i * 22, l, { size: 16 })));
  const f = [
    [['Medium of', 'exchange'], ['Accepted in payment', 'Depends on acceptability, portability and divisibility'], BLUE, B],
    [['Unit of', 'account'], ['A common measure to compare prices', 'Depends on uniformity and divisibility'], GREEN, '#4f7a2f'],
    [['Store of', 'value'], ['Keeps purchasing power for the future', 'Depends on durability and limited supply'], ORANGE, R],
    [['Standard of', 'deferred payment'], ['The unit for debts repaid later', 'Depends on limited supply'], C.cream, C.olive],
  ];
  f.forEach(([h, d, fill, edge], i) => {
    o.push(bx(50 + i * 204, 215, 190, 230, h, d, { fill, edge, size: 16, hsize: 18, anchor: 'middle' }));
  });
  return finishFig('The four functions of money', o, 470, [
    'Functions are what money does; characteristics are what money is like.',
    'Each function depends on particular characteristics.',
  ]);
}

// ---------- 3.2 Households ----------
export function householdsFig() {
  const o = [];
  o.push(rect(50, 115, 800, 64, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(450, 156, 'Disposable income = spending + saving', { size: 24, weight: 700, anchor: 'middle', fill: TD }));
  o.push(t(450, 218, 'A higher rate of interest affects three groups of households', { size: 20, weight: 700, anchor: 'middle' }));
  const g = [
    ['New borrowers', 'Loans cost more', 'Fewer loans taken; fewer purchases on credit', BLUE, B],
    ['Variable-rate borrowers', 'Repayments on current debts rise', 'Less income left to spend', ORANGE, R],
    ['Savers', 'Saving earns more', 'More saving; but savers living on interest have more income to spend', GREEN, '#4f7a2f'],
  ];
  g.forEach(([h, a, b2, fill, edge], i) => {
    const x = 50 + i * 275;
    o.push(bx(x, 240, 250, 56, h, [], { fill, edge, size: 16, hsize: 18, anchor: 'middle' }));
    o.push(down(x + 125, 298, 326));
    o.push(bx(x, 328, 250, 86, 'Effect', [a], { fill: '#ffffff', edge, size: 16, hsize: 15 }));
    o.push(down(x + 125, 416, 442));
    o.push(bx(x, 444, 250, 140, 'Likely result', [b2], { fill: '#ffffff', edge, size: 16, hsize: 15 }));
  });
  return svg(W, 610, 'Households and the rate of interest', o.join('\n'));
}

// ---------- 3.6 Firms: production and productivity ----------
export function productionFig() {
  const o = [];
  const cx = [(170 + 340) / 2, (350 + 520) / 2];
  o.push(t(255, 148, 'Productivity rises', { size: 17, weight: 700, anchor: 'middle', fill: TD }), t(435, 148, 'Productivity falls', { size: 17, weight: 700, anchor: 'middle', fill: R }));
  o.push(t(158, 235, 'Production', { size: 17, weight: 700, anchor: 'end' }), t(158, 257, 'rises', { size: 17, weight: 700, anchor: 'end', fill: TD }));
  o.push(t(158, 365, 'Production', { size: 17, weight: 700, anchor: 'end' }), t(158, 387, 'falls', { size: 17, weight: 700, anchor: 'end', fill: R }));
  const cell = (x, y, s, fill, edge) => bx(x, y, 170, 112, '', [s], { fill, edge, size: 16, anchor: 'middle' });
  o.push(cell(170, 170, 'Better technology or training', GREEN, '#4f7a2f'), cell(350, 170, 'More workers hired, each producing less', ORANGE, R));
  o.push(cell(170, 300, 'Machines replace some workers', BLUE, B), cell(350, 300, 'Lower demand; idle workers kept on', C.cream, C.olive));
  o.push(bx(550, 150, 300, 262, 'Key definitions', [
    'Production: total output of goods and services in a period.',
    'Productivity: output per unit of input in a period.',
    'Labour productivity = output / number of workers (or hours worked)',
    'Capital productivity = output / number of machines',
  ], { fill: '#ffffff', edge: C.panelEdge, hfill: TD, size: 16, hsize: 19 }));
  return finishFig('Production and productivity are different', o, 445, [
    'More production does not always mean higher productivity.',
    'Productivity matters to firms: lower cost per unit, lower prices or higher profit.',
  ]);
}

// ---------- 3.4 Trade unions ----------
export function unionsFig() {
  const o = [];
  o.push(rect(170, 118, 560, 60, C.cream, C.olive, 3, 14), t(450, 155, 'Trade union: protects and promotes members’ interests', { size: 18, weight: 700, anchor: 'middle' }));
  const roles = [
    ['Collective bargaining', ['Negotiating with employers for all members on:', '• wages (pay rises, overtime rates)', '• working hours (week, shifts, holidays)', '• working conditions (safety, equipment, training)'], BLUE, B],
    ['Protecting employment', ['• Resisting or negotiating over redundancies', '• Seeking retraining', '• Representing members in disputes', '• Campaigning for safety'], GREEN, '#4f7a2f'],
    [['Influencing', 'government policy'], ['Lobbying and campaigning for:', '• a higher minimum wage', '• health and safety laws', '• better public services', '• policies to cut unemployment'], ORANGE, R],
  ];
  roles.forEach(([h, ls, fill, edge], i) => {
    const x = 50 + i * 275;
    o.push(arrow(450, 180, x + 125, 232, { w: 3.5 }));
    o.push(bx(x, 234, 250, 250, h, ls, { fill, edge, size: 15, hsize: 18 }));
  });
  return svg(W, 515, 'What trade unions do', o.join('\n'));
}

// ---------- 5.1 Living standards ----------
export function livingFig() {
  const o = [];
  o.push(t(240, 135, 'Real GDP per head: three steps', { size: 19, weight: 700, anchor: 'middle', fill: TD }));
  const s = [['1  Nominal GDP', 'Output at current prices'], ['2  Real GDP', 'Nominal GDP / price index x 100'], ['3  Real GDP per head', 'Real GDP / population']];
  s.forEach(([h, d], i) => {
    const y = 155 + i * 112;
    o.push(bx(40, y, 400, 84, h, [d], { fill: C.tealLight, edge: TD, size: 16, hsize: 19 }));
    if (i < 2) o.push(down(240, y + 86, y + 110));
  });
  o.push(t(665, 135, 'The Human Development Index (0 to 1)', { size: 19, weight: 700, anchor: 'middle', fill: R }));
  const h3 = [['Health', 'Life expectancy at birth'], ['Education', 'Mean years of schooling of adults and expected years of schooling for children'], ['Income', 'Gross national income per head, adjusted for price differences']];
  h3.forEach(([h, d], i) => o.push(bx(470, 155 + i * 112, 390, 100, h, [d], { fill: ORANGE, edge: R, size: 16, hsize: 19 })));
  return finishFig('Two indicators of living standards', o, 500, [
    'An indicator is a measurable figure used as evidence about living standards.',
    'It is never the whole picture: both are averages.',
  ]);
}

// ---------- 5.2 Poverty ----------
export function povertyFig() {
  const o = [];
  const ox = 110, oy = 430, aw = 540;
  o.push(arrow(ox, oy, ox + aw + 10, oy, { w: 3 }), arrow(ox, oy, ox, oy - 300, { w: 3 }));
  o.push(t(ox + aw + 10, oy + 30, 'Households, ranked by income', { size: 16, weight: 700, anchor: 'end' }), t(ox - 10, oy - 312, 'Income', { size: 16, weight: 700 }));
  const hs = [45, 80, 125, 175, 230, 290];
  const absLine = 60, med = 150, relLine = 90;
  hs.forEach((h, i) => {
    const x = ox + 20 + i * 88;
    const belowAbs = h < absLine, belowRel = h < relLine;
    o.push(rect(x, oy - h, 70, h, belowAbs ? '#e9c3a8' : belowRel ? '#b9cce6' : C.tealLight, belowAbs ? R : belowRel ? B : TD, 2.5, 4));
  });
  const hl = (y, col, w, dash) => '<line x1="' + ox + '" y1="' + (oy - y) + '" x2="' + (ox + aw) + '" y2="' + (oy - y) + '" stroke="' + col + '" stroke-width="' + w + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  o.push(hl(absLine, R, 3.5), hl(med, C.muted, 2.5, '8 6'), hl(relLine, B, 3.5, '3 5'));
  o.push(t(ox + aw + 14, oy - med + 5, 'Median income', { size: 16, fill: C.muted }));
  o.push(t(ox + aw + 14, oy - relLine + 5, 'Relative line', { size: 16, weight: 700, fill: B }));
  o.push(t(ox + aw + 14, oy - absLine + 5, 'Absolute line', { size: 16, weight: 700, fill: R }));
  o.push(rect(ox + aw + 14, oy - 290, 18, 14, '#e9c3a8', R, 2, 3), t(ox + aw + 38, oy - 278, 'Below both lines', { size: 14 }), rect(ox + aw + 14, oy - 268, 18, 14, '#b9cce6', B, 2, 3), t(ox + aw + 38, oy - 256, 'Below relative line only', { size: 14 }));
  o.push(t(450, 122, 'Schematic only: six households ranked by income, not to scale', { size: 16, italic: true, anchor: 'middle', fill: C.muted }));
  o.push(bx(50, 485, 385, 190, 'Absolute poverty', [
    'Income too low to buy the basic necessities of life: food, clean water, shelter, clothing.',
    'The line is fixed in real terms.',
  ], { fill: ORANGE, edge: R, size: 16, hsize: 19 }));
  o.push(bx(465, 485, 385, 190, 'Relative poverty', [
    'Income well below that of most others in the same society.',
    'Often measured as income below a percentage (such as 50% or 60%) of median income.',
    'The line rises when median income rises.',
  ], { fill: BLUE, edge: B, size: 16, hsize: 19 }));
  return finishFig('Absolute and relative poverty', o, 695, [
    'Growth can cut absolute poverty while relative poverty stays the same or rises.',
  ]);
}

// ---------- 5.3 Population pyramids ----------
function pyramid(cx, y0, widths, fill, edge) {
  // widths: bottom to top
  let s = '';
  const bh = 34;
  widths.forEach((w, i) => {
    const y = y0 - (i + 1) * bh;
    s += rect(cx - w / 2, y, w / 2 - 2, bh - 3, fill, edge, 2, 3) + rect(cx + 2, y, w / 2 - 2, bh - 3, fill, edge, 2, 3);
  });
  return s;
}
export function pyramidFig() {
  const o = [];
  o.push(t(240, 140, 'Wide base narrowing quickly', { size: 19, weight: 700, anchor: 'middle', fill: R }));
  o.push(pyramid(240, 400, [250, 215, 180, 140, 100, 60], ORANGE, R));
  o.push(t(240, 436, 'Young, fast-growing population', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(240, 460, 'High birth rate and high death rate', { size: 16, anchor: 'middle' }));
  o.push(t(660, 140, 'Narrow base, wide middle and top', { size: 19, weight: 700, anchor: 'middle', fill: B }));
  o.push(pyramid(660, 400, [90, 120, 160, 180, 170, 150], BLUE, B));
  o.push(t(660, 436, 'Ageing population', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(660, 460, 'Low birth rate and long life expectancy', { size: 16, anchor: 'middle' }));
  o.push(t(40, 235, 'older', { size: 14, fill: C.muted }), t(40, 390, 'younger', { size: 14, fill: C.muted }));
  o.push(t(240 - 8, 188, 'Male', { size: 14, fill: C.muted, anchor: 'end' }), t(240 + 8, 188, 'Female', { size: 14, fill: C.muted }));
  o.push(t(660 - 8, 188, 'Male', { size: 14, fill: C.muted, anchor: 'end' }), t(660 + 8, 188, 'Female', { size: 14, fill: C.muted }));
  return finishFig('Reading a population pyramid', o, 495, [
    'Base narrower than the band above: the birth rate has recently fallen.',
    'A bulge: a period of high births, or immigration of people of that age.',
    'A notch: a period of low births, emigration, or deaths from war or disease.',
  ], 'Males on one side, females on the other');
}

// ---------- 2.? Development ----------
export function developmentFig() {
  const o = [];
  o.push(t(450, 138, 'The cycle that keeps low-income countries poor', { size: 20, weight: 700, anchor: 'middle', fill: R }));
  const P = [[80, 160], [570, 160], [570, 290], [80, 290]];
  const names = ['Low income', 'Low saving', 'Low investment', 'Low productivity'];
  P.forEach(([x, y], i) => o.push(cbox(x, y, 250, 80, names[i], { fill: i === 0 ? ORANGE : C.tealLight, edge: i === 0 ? R : TD, size: 20 })));
  o.push(right(332, 568, 200, { color: R, marker: 'ahR' }), down(695, 242, 288, { color: R, marker: 'ahR' }), right(568, 332, 330, { color: R, marker: 'ahR' }), down(205, 288, 242, { color: R, marker: 'ahR' }));
  o.push(t(450, 412, 'A second chain', { size: 19, weight: 700, anchor: 'middle', fill: TD }));
  const ch = ['Low income', 'Little tax revenue', 'Few schools and clinics', 'Poor skills and health', 'Low productivity'];
  ch.forEach((s, i) => {
    const x = 50 + i * 164;
    o.push(cbox(x, 430, 140, 90, s, { size: 16 }));
    if (i < 4) o.push(right(x + 142, x + 162, 475));
  });
  return svg(W, 550, 'Why development differs: two chains', o.join('\n'));
}

// ---------- 6.1 International specialisation ----------
export function specialisationFig() {
  const o = [];
  o.push(rect(50, 115, 800, 80, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 140, 'Specialisation at national level', { size: 19, weight: 700, fill: TD }));
  wrap('A country concentrates its resources on a limited range of goods and services, exports some and imports much of the rest.', 88).forEach((l, i) => o.push(t(70, 163 + i * 22, l, { size: 16 })));
  o.push(bx(50, 205, 390, 112, '1. Superior resource allocation', ['Using a country’s land, labour, capital and enterprise where they produce most.'], { fill: BLUE, edge: B, size: 16, hsize: 18 }));
  o.push(bx(460, 205, 390, 112, '2. Cheaper production methods', ['Better technology, economies of scale, skills built up over time, cheaper inputs.'], { fill: ORANGE, edge: R, size: 16, hsize: 18 }));
  o.push(t(450, 352, 'Abundant resource and typical specialism', { size: 19, weight: 700, anchor: 'middle' }));
  const rows = [
    ['Fertile land and suitable climate', 'Crops such as fruit and coffee'],
    ['Mineral deposits', 'Mining and metal exports'],
    ['Skilled, educated labour', 'Software, medicines, financial services'],
    ['Large lower-wage labour force', 'Clothing, assembly work'],
    ['Natural and historic attractions', 'Tourism'],
  ];
  rows.forEach(([a, b], i) => {
    const y = 370 + i * 54;
    o.push(rect(50, y, 380, 44, C.tealLight, TD, 2.5, 10), t(70, y + 29, a, { size: 17 }));
    o.push(right(436, 468, y + 22));
    o.push(rect(472, y, 378, 44, '#ffffff', TD, 2.5, 10), t(492, y + 29, b, { size: 17, weight: 700 }));
  });
  return finishFig('Why countries specialise', o, 650, [
    'A country may have either basis or both.',
    'Endowments change: education creates skilled labour; mines run out.',
  ]);
}

// ---------- 4.2 Macroeconomic aims ----------
export function aimsFig() {
  const o = [];
  o.push(t(60, 138, 'Aim', { size: 18, weight: 700, fill: C.muted }), t(380, 138, 'Usual measure', { size: 18, weight: 700, fill: C.muted }));
  const rows = [
    ['Economic growth', 'Percentage change in real GDP', BLUE, B],
    ['Full employment / low unemployment', 'Unemployment rate = unemployed / labour force x 100', GREEN, '#4f7a2f'],
    ['Stable prices / low inflation', 'Percentage change in a price index', ORANGE, R],
    ['Balance of payments stability', 'Current account balance, often as a percentage of GDP', C.cream, C.olive],
    ['Redistribution of income', 'Gap between high and low incomes; numbers in poverty', C.tealLight, TD],
  ];
  rows.forEach(([a, m, fill, edge], i) => {
    const y = 150 + i * 82;
    o.push(rect(50, y, 300, 70, fill, edge, 3, 12));
    wrap(a, 26).forEach((l, k, arr) => o.push(t(66, y + (arr.length > 1 ? 30 : 41) + k * 22, l, { size: 17, weight: 700 })));
    o.push(right(354, 372, y + 35));
    o.push(rect(376, y, 474, 70, '#ffffff', edge, 3, 12));
    wrap(m, 56).forEach((l, k, arr) => o.push(t(392, y + (arr.length > 1 ? 30 : 41) + k * 22, l, { size: 17 })));
  });
  return finishFig('The five macroeconomic aims and their measures', o, 575, [
    'Labour force = employed + unemployed.',
    'A target is usually a number or a range, and differs between countries and over time.',
  ]);
}

// ---------- 4.1 Role of government ----------
export function govLevelsFig() {
  const o = [];
  const lv = [
    ['Local level', ['• Waste collection', '• Local roads', '• Parks', '• Planning permission', '• Licensing'], BLUE, B],
    ['National level', ['• Defence', '• Courts', '• National economic policy', '• Welfare benefits', '• Funding for health and education'], GREEN, '#4f7a2f'],
    ['International level', ['• Trade agreements', '• Aid', '• Pollution and fishing agreements', '• Disease control'], ORANGE, R],
  ];
  lv.forEach(([h, ls, fill, edge], i) => o.push(bx(50 + i * 275, 125, 250, 235, h, ['Typical roles', ...ls], { fill, edge, size: 16, hsize: 19 })));
  o.push(t(450, 392, 'Choosing the level: three questions', { size: 20, weight: 700, anchor: 'middle' }));
  const q = ['How far does the problem spread?', 'Who has the powers and funds?', 'Who knows most about the problem?'];
  q.forEach((s, i) => {
    o.push(rect(50 + i * 275, 410, 250, 76, '#ffffff', TD, 3, 14), t(66 + i * 275, 455, String(i + 1), { size: 26, weight: 700, fill: TD }));
    wrap(s, 22).forEach((l, k) => o.push(t(96 + i * 275, 440 + k * 22, l, { size: 16 })));
  });
  return svg(W, 515, 'Local, national and international government', o.join('\n'));
}

// ---------- 1.3 Opportunity cost ----------
export function opportunityFig() {
  const o = [];
  o.push(t(230, 138, 'Options ranked by benefit', { size: 19, weight: 700, anchor: 'middle', fill: TD }));
  o.push(bx(50, 155, 360, 92, '1st: the option chosen', ['The benefit gained'], { fill: GREEN, edge: '#4f7a2f', size: 16, hsize: 18 }));
  o.push(bx(50, 267, 360, 92, '2nd: the next best option', ['This is the opportunity cost: the benefit forgone'], { fill: ORANGE, edge: R, size: 16, hsize: 18 }));
  o.push(bx(50, 379, 360, 92, 'Other options', ['Not counted: only the next best option matters'], { fill: '#ffffff', edge: C.panelEdge, hfill: C.muted, size: 16, hsize: 18 }));
  o.push(down(230, 249, 265), down(230, 361, 377));
  o.push(bx(450, 155, 400, 316, 'Opportunity cost', [
    'The next best alternative forgone when a choice is made.',
    'It exists because of scarcity: limited resources and unlimited wants force choices.',
    'Choose the first option only if its benefit is greater than the benefit of the next best option.',
    'Say what is given up, with its unit: goods, earnings, interest or public projects. It is not the money price.',
  ], { fill: C.tealLight, edge: TD, size: 16, hsize: 19, lh: 22 }));
  return finishFig('Opportunity cost: the next best alternative', o, 500, [
    'Free goods (not scarce, such as air) have zero opportunity cost.',
    'Economic goods (scarce) always have one.',
  ]);
}
