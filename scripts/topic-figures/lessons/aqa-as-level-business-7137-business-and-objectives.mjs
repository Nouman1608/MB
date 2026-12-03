// Figures for AQA AS Business 7137, 3.1.1 Business and objectives. Numbers are the lesson's own (Ottoline, SMART example).
import { C, svg, t, arrow } from '../style.mjs';
import { rect, note } from '../shapes.mjs';

export const slug = 'aqa-as-level-business-7137-business-and-objectives';
const W = 900;
const wrap = (o, x, y, txt, max, opts, lh = 20) => {
  let ln = '', yy = y;
  txt.split(' ').forEach((w) => {
    if ((ln + ' ' + w).trim().length > max) { o.push(t(x, yy, ln.trim(), opts)); ln = w; yy += lh; } else ln += ' ' + w;
  });
  o.push(t(x, yy, ln.trim(), opts));
  return yy;
};

// 1. Ottoline: two options against the influences
function ottoline() {
  const o = [];
  o.push(t(450, 100, 'Ottoline has £45,000 in savings', { size: 20, weight: 700, anchor: 'middle', fill: C.muted }));
  const cols = [
    ['Second shop', 'Cost £60,000', 'Extra profit £18,000 a year', C.tealLight, C.tealDark,
      ['Reward: £18,000 a year', 'Risk: depends on a new location attracting customers', 'Resources: £15,000 more than savings, so she must borrow', 'Opportunity cost: gives up the oven’s £7,000 a year']],
    ['Larger oven', 'Cost £20,000', 'Extra profit £7,000 a year', C.cream, C.olive,
      ['Reward: £7,000 a year', 'Risk: lower, builds on existing customers', 'Resources: can be paid from savings', 'Opportunity cost: gives up the chance of a larger return']],
  ];
  cols.forEach(([name, cost, gain, fill, edge, rows], i) => {
    const x = 50 + i * 410;
    o.push(rect(x, 120, 390, 100, fill, edge, 3.5, 16));
    o.push(t(x + 195, 156, name, { size: 24, weight: 700, anchor: 'middle', fill: edge }));
    o.push(t(x + 195, 184, cost, { size: 17, anchor: 'middle' }));
    o.push(t(x + 195, 208, gain, { size: 17, weight: 700, anchor: 'middle' }));
    rows.forEach((r, j) => {
      const y = 236 + j * 66;
      o.push(rect(x, y, 390, 56, '#ffffff', C.panelEdge, 2.5, 10));
      const [k, v] = r.split(': ');
      o.push(t(x + 14, y + 22, k, { size: 15, weight: 700, fill: edge }));
      o.push(t(x + 14, y + 44, v, { size: 15 }));
    });
  });
  const n = note(50, 510, 800, [
    'Objectives: she wants growth, which the second shop serves more fully.',
    'Market conditions: two new cafés nearby raise demand for wholesale bread.',
    ['The marks come from using the influences, not from the choice itself.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 510 + n.height + 40, 'Applying the influences: shop or oven?', o.join('\n'));
}

// 2. How the entrepreneur's role changes
function role() {
  const o = [];
  const steps = [
    ['Start-up', 'Does almost everything', 'making, selling, buying, accounts', C.cream, C.olive],
    ['Doing to managing', 'Recruits and delegates', 'staff take on tasks', C.tealLight, C.tealDark],
    ['Managing to leading', 'Sets direction', 'builds culture, makes strategic decisions', '#dfe9f6', C.blue],
    ['Possibly', 'Steps back', 'appoints professional managers or sells the business', '#f3d9c8', C.rust],
  ];
  steps.forEach(([a, b, c, fill, edge], i) => {
    const x = 40 + i * 215;
    o.push(rect(x, 130, 190, 200, fill, edge, 3.5, 16));
    o.push(t(x + 95, 168, a, { size: 17, weight: 700, anchor: 'middle', fill: edge }));
    wrap(o, x + 95, 212, b, 18, { size: 19, weight: 700, anchor: 'middle' }, 24);
    wrap(o, x + 95, 270, c, 22, { size: 15, anchor: 'middle', fill: C.muted }, 20);
    if (i < 3) o.push(arrow(x + 192, 230, x + 213, 230, { w: 3 }));
  });
  const n = note(50, 370, 800, [
    'As the business grows, the role moves from doing to managing to leading.',
    'The challenge is letting go.',
    ['An owner who approves every decision becomes a bottleneck that slows growth.', { fill: C.rust }],
  ]);
  o.push(n.svg);
  return svg(W, 370 + n.height + 40, 'The entrepreneur’s role as the business grows', o.join('\n'));
}

// 3. SMART worked example
function smart() {
  const o = [];
  o.push(rect(50, 110, 800, 56, '#f3d9c8', C.rust, 3, 12));
  o.push(t(450, 146, 'Vague: “We want to sell more”', { size: 22, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(arrow(450, 170, 450, 200, { w: 3 }));
  o.push(rect(50, 206, 800, 84, C.tealLight, C.tealDark, 3, 12));
  o.push(t(450, 238, '“The sales manager will increase online revenue from £40,000', { size: 19, weight: 700, anchor: 'middle' }));
  o.push(t(450, 268, 'to £50,000 a month by the end of next June.”', { size: 19, weight: 700, anchor: 'middle' }));
  const rows = [
    ['S', 'Specific', 'online revenue, not “sales” in general'],
    ['M', 'Measurable', 'a £10,000 (25%) rise'],
    ['A', 'Accountable', 'the sales manager'],
    ['R', 'Realistic', 'depends on the market; 25% in about a year may be achievable'],
    ['T', 'Time specific', 'by the end of next June'],
  ];
  rows.forEach(([l, n, d], i) => {
    const y = 312 + i * 52;
    o.push(rect(50, y, 800, 44, '#ffffff', C.panelEdge, 2.5, 10));
    o.push(`<circle cx="84" cy="${y + 22}" r="16" fill="${i === 2 ? C.mustard : C.teal}" stroke="${C.ink}" stroke-width="2.5"/>`);
    o.push(t(84, y + 29, l, { size: 19, weight: 700, anchor: 'middle' }));
    o.push(t(116, y + 29, n, { size: 18, weight: 700 }));
    o.push(t(270, y + 29, d, { size: 16 }));
  });
  const nn = note(50, 590, 800, [
    'In AQA’s specification the A in SMART is Accountable: someone is responsible.',
    ['Do not write “Achievable”.', { fill: C.rust }],
  ]);
  o.push(nn.svg);
  return svg(W, 590 + nn.height + 40, 'Turning a vague aim into a SMART objective', o.join('\n'));
}

export const figures = [
  { name: '01-applying-influences', after: '### Worked example: applying the influences', svg: ottoline(),
    alt: 'Two options for Ottoline, who has £45,000 in savings, compared on reward, risk, resources and opportunity cost. A second shop costs £60,000 and adds £18,000 a year but needs £15,000 of borrowing. A larger oven costs £20,000, adds £7,000 a year, is lower risk and can be paid from savings.',
    caption: 'Ottoline’s choice, judged against the influences on decisions.' },
  { name: '02-entrepreneur-role', after: '### How the role changes as the business grows', svg: role(),
    alt: 'Four stages: at start-up the entrepreneur does almost everything; then moves from doing to managing by recruiting and delegating; then from managing to leading by setting direction; possibly then steps back by appointing professional managers or selling.',
    caption: 'The entrepreneur’s role moves from doing to managing to leading.' },
  { name: '03-smart-objective', after: '### SMART, as the specification defines it', svg: smart(),
    alt: 'The vague aim “we want to sell more” becomes a SMART objective: the sales manager will increase online revenue from £40,000 to £50,000 a month by the end of next June. Checked as Specific, Measurable (a 25 percent rise), Accountable (the sales manager), Realistic and Time specific.',
    caption: 'A SMART objective: the A stands for Accountable.' },
];
