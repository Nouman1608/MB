// Figures for Edexcel International GCSE Economics (4EC1) 1.2.5, The labour market.
// Numbers are the lesson's own: delivery drivers in City H (wage 9 to 13; demanded 2 600 to 1 800; supplied 1 400 to 3 000),
// demand up by 400 at every wage, union wage of 13.
import { C, t, arrow, rect, line, dash, dot, para, midpara, card, finish, fmt, PAL } from '../edexcel-igcse-economics-helpers.mjs';
import { axes } from '../shapes.mjs';

export const slug = 'edexcel-igcse-economics-4ec1-the-labour-market';

// ---------- 1. Derived demand ----------
function derived() {
  const o = [];
  const steps = [
    ['A housing boom', 'raises demand for new homes', PAL.gold],
    ['Building firms', 'need to produce more', PAL.blue],
    ['They hire more', 'bricklayers and electricians', PAL.teal],
    ['Demand for construction labour', 'shifts right', PAL.rust],
  ];
  o.push(t(450, 108, 'Labour is wanted for what it produces, not for itself', { size: 18, weight: 700, anchor: 'middle', fill: C.muted }));
  steps.forEach(([h, d, pal], i) => {
    const x = 50 + i * 205;
    o.push(rect(x, 130, 185, 170, pal[0], pal[1], 3.5, 14));
    o.push(midpara(x + 92, 184, h, 160, { size: 19, weight: 700, fill: pal[1] }).svg);
    o.push(para(x + 92, 238, d, 160, { size: 16 }).svg);
    if (i < 3) o.push(arrow(x + 187, 215, x + 203, 215, { w: 3 }));
  });
  return finish('Derived demand for labour', o.join(''), 330, [
    'A derived demand comes from the demand for the final product.',
    'If the boom ends, the chain runs the other way and demand for construction labour falls.',
    ['Machines that do the job more cheaply shift demand left; more productive workers shift it right.', { fill: C.tealDark }],
  ]);
}

// ---------- 2. Supply of labour: eight factors ----------
function supply() {
  const o = [];
  const rows = [
    ['Population size', 'Population grows', 'Increases', 1],
    ['Migration', 'Workers emigrate to higher-wage countries', 'Decreases at home', 0],
    ['Age distribution', 'A larger share of people over retirement age', 'Decreases', 0],
    ['Retirement age', 'Raised from 62 to 65', 'Increases', 1],
    ['School-leaving age', 'Raised from 16 to 18', 'Decreases in the short run', 0],
    ['Female participation', 'Better childcare lets more women work', 'Increases', 1],
    ['Skills and qualifications', 'More people qualify as accountants', 'Increases for accountancy jobs', 1],
    ['Ability to move location or type of work', 'Cheaper housing near jobs; retraining schemes', 'Increases where workers are needed', 1],
  ];
  o.push(t(50, 112, 'Factor', { size: 15, weight: 700, fill: C.muted }));
  o.push(t(300, 112, 'Example of change', { size: 15, weight: 700, fill: C.muted }));
  o.push(t(660, 112, 'Effect on supply', { size: 15, weight: 700, fill: C.muted }));
  rows.forEach(([f, e, eff, up], i) => {
    const y = 124 + i * 62;
    o.push(rect(50, y, 230, 54, '#ffffff', C.panelEdge, 2.5, 10));
    o.push(midpara(165, y + 27, f, 210, { size: 15, weight: 700 }).svg);
    o.push(rect(290, y, 350, 54, '#ffffff', C.panelEdge, 2.5, 10));
    o.push(midpara(465, y + 27, e, 330, { size: 15 }).svg);
    const pal = up ? PAL.teal : PAL.rust;
    o.push(rect(650, y, 200, 54, pal[0], pal[1], 3, 10));
    o.push(midpara(750, y + 27, eff, 180, { size: 15, weight: 700, fill: pal[1] }).svg);
  });
  return finish('Eight factors that change the supply of labour', o.join(''), 632, [
    'The last factor is mobility: geographical (move to jobs) and occupational (change type of work).',
    'Poor mobility leaves vacancies unfilled in one place while unemployment persists elsewhere.',
  ]);
}

// ---------- shared labour market diagram ----------
const x0 = 100, y0 = 500;
const X = (q) => x0 + q * 0.2, Y = (w) => y0 - (w - 8) * 60;
function base(o) {
  o.push(axes(x0, y0, 640, 380, 'Quantity of labour (employment)', 'Wage per hour'));
  [9, 10, 11, 12, 13].forEach((w) => { o.push(line(x0 - 6, Y(w), x0, Y(w), C.ink, 2)); o.push(t(x0 - 12, Y(w) + 5, String(w), { size: 15, anchor: 'end' })); });
}

// ---------- 3. Equilibrium and a rise in demand ----------
function diagram() {
  const o = [];
  base(o);
  o.push(line(X(2700), Y(8.5), X(1700), Y(13.5), C.blue, 4));
  o.push(t(X(1700) - 6, Y(13.5) - 10, 'D', { size: 20, weight: 700, fill: C.blue, anchor: 'end' }));
  o.push(line(X(1200), Y(8.5), X(3200), Y(13.5), C.tealDark, 4));
  o.push(t(X(3200) + 6, Y(13.5) + 4, 'S', { size: 20, weight: 700, fill: C.tealDark }));
  o.push(`<line x1="${X(3100)}" y1="${Y(8.5)}" x2="${X(2100)}" y2="${Y(13.5)}" stroke="${C.rust}" stroke-width="4" stroke-dasharray="9 7"/>`);
  o.push(t(X(3100) + 6, Y(8.5) + 4, 'D1', { size: 20, weight: 700, fill: C.rust }));
  o.push(dash(x0, Y(11), X(2200), Y(11)));
  o.push(dash(X(2200), Y(11), X(2200), y0));
  o.push(dot(X(2200), Y(11), C.mustard));
  o.push(t(X(2200), y0 + 22, '2 200', { size: 14, anchor: 'middle' }));
  o.push(dot(X(2600), Y(11), '#ffffff', 7));
  o.push(dash(X(2600), Y(11), X(2600), y0, C.rust));
  o.push(t(X(2600), y0 + 22, '2 600', { size: 14, anchor: 'middle', fill: C.rust }));
  o.push(t(X(2600) + 14, Y(11) - 12, 'at wage 11 D1 gives a', { size: 14, weight: 700, fill: C.rust }));
  o.push(t(X(2600) + 14, Y(11) + 6, 'shortage of 400', { size: 14, weight: 700, fill: C.rust }));
  o.push(t(x0 + 24, Y(13.3), 'Demand rises (D to D1):', { size: 15, weight: 700, fill: C.rust }));
  o.push(t(x0 + 24, Y(13.3) + 20, 'wage rises, employment rises', { size: 15, weight: 700, fill: C.rust }));
  return finish('The labour market for delivery drivers, City H', o.join(''), 570, [
    'Study guide example. Equilibrium: wage 11, employment 2 200 drivers.',
    'Online shopping raises derived demand by 400 drivers at every wage: D shifts right to D1.',
    'D right: wage up, employment up.  D left: down, down.  S right: wage down, employment up.',
    ['S left: wage up, employment down. A change in the wage alone is a movement along the curves.', { fill: C.tealDark }],
  ]);
}

// ---------- 4. Union wage of 13 ----------
function union() {
  const o = [];
  base(o);
  o.push(line(X(2700), Y(8.5), X(1700), Y(13.5), C.blue, 4));
  o.push(t(X(1700) - 6, Y(13.5) - 10, 'D', { size: 20, weight: 700, fill: C.blue, anchor: 'end' }));
  o.push(line(X(1200), Y(8.5), X(3200), Y(13.5), C.tealDark, 4));
  o.push(t(X(3200) + 6, Y(13.5) + 4, 'S', { size: 20, weight: 700, fill: C.tealDark }));
  o.push(dot(X(2200), Y(11), C.mustard));
  o.push(dash(X(2200), Y(11), X(2200), y0));
  o.push(t(X(2200), y0 + 22, '2 200', { size: 14, anchor: 'middle' }));
  o.push(line(x0, Y(13), X(3000) + 20, Y(13), C.olive, 3.5));
  o.push(t(X(3000) + 28, Y(13) + 5, 'union wage 13', { size: 15, weight: 700, fill: C.olive }));
  o.push(dot(X(1800), Y(13), '#ffffff', 7));
  o.push(dot(X(3000), Y(13), '#ffffff', 7));
  o.push(dash(X(1800), Y(13), X(1800), y0, C.olive));
  o.push(dash(X(3000), Y(13), X(3000), y0, C.olive));
  o.push(t(X(1800), y0 + 22, '1 800', { size: 14, anchor: 'middle', fill: C.olive }));
  o.push(t(X(3000), y0 + 22, '3 000', { size: 14, anchor: 'middle', fill: C.olive }));
  o.push(t(X(1800) - 10, Y(13) + 26, 'firms demand 1 800', { size: 14, weight: 700, fill: C.olive, anchor: 'end' }));
  o.push(t(X(3000) - 10, Y(13) - 14, '3 000 would like to work', { size: 14, weight: 700, fill: C.olive, anchor: 'end' }));
  return finish('A union wage above equilibrium', o.join(''), 570, [
    'Study guide example. At a wage of 13 firms demand 1 800 drivers, not 2 200.',
    'Those who stay employed gain 2 an hour, but 400 fewer drivers are employed.',
    ['It depends where the wage is set and whether productivity rises with pay.', { fill: C.tealDark }],
  ]);
}

export const figures = [
  { name: '01-derived-demand', after: '### Derived demand', svg: derived(),
    alt: 'A four step chain of derived demand. A housing boom raises demand for new homes, building firms need to produce more, they hire more bricklayers and electricians, so demand for construction labour shifts right.',
    caption: 'Demand for labour is derived from demand for the final product.' },
  { name: '02-supply-factors', after: '## Supply of labour (point b)', svg: supply(),
    alt: 'Eight factors affecting the supply of labour with an example and effect for each. Population growth increases supply. Emigration decreases supply at home. A larger share of people over retirement age decreases it. Raising the retirement age increases it. Raising the school-leaving age decreases it in the short run. Better childcare raises female participation and increases supply. More people qualifying as accountants increases supply for accountancy jobs. Cheaper housing and retraining increase supply where workers are needed.',
    caption: 'Each factor shifts the supply of labour in a clear direction.' },
  { name: '03-city-h-diagram', after: '## Labour market diagrams (point e)', svg: diagram(),
    alt: 'Labour market diagram for delivery drivers in City H with wage per hour on the vertical axis and quantity of labour on the horizontal axis. Demand D and supply S meet at a wage of 11 and employment of 2 200. Demand shifts right to D1 because of online shopping, creating a shortage of 400 at a wage of 11, so the wage and employment rise.',
    caption: 'A rise in demand pushes both the wage and employment up.' },
  { name: '04-union-wage', after: '### Using the City H schedule', svg: union(),
    alt: 'Labour market diagram for delivery drivers in City H. Equilibrium is at a wage of 11 and employment of 2 200. A union wage of 13 means firms demand only 1 800 drivers while 3 000 would like to work.',
    caption: 'A union wage above equilibrium raises pay but cuts employment.' },
];
