// Figures for AQA AS Economics 7135, 3.2.2 How the macroeconomy works.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

const W = 900;
const tx = (x, y, s, col = C.ink, size = 16, anchor = 'start', weight = 700) => t(x, y, s, { size, weight, fill: col, anchor });
const poly = (pts, col, w = 4, da = '') => path('M' + pts.map((p) => p.join(',')).join(' L'), { stroke: col, w, extra: da ? `stroke-dasharray="${da}"` : '' });
const finish = (title, y, o, ls, sub) => {
  const n = note(50, y, 800, ls);
  o.push(n.svg);
  return svg(W, Math.ceil(y + n.height + 40), title, o.join('\n'), sub);
};
export const slug = 'aqa-as-level-economics-7135-how-the-macroeconomy-works';
const TEAL = { fill: C.tealDark };
const box = (x, y, w, h, lines, fill, edge = C.panelEdge, size = 16) => {
  const lh = size + 5, y0 = y + h / 2 - ((lines.length - 1) * lh) / 2 + size / 3;
  return rect(x, y, w, h, fill, edge, 2.5, 12) + lines.map((s, i) => tx(x + w / 2, y0 + i * lh, s, C.ink, size, 'middle', i === 0 ? 700 : 400)).join('');
};

// ---------- 1. Circular flow ----------
function flow() {
  const o = [];
  o.push(box(50, 130, 210, 110, ['Households'], C.tealLight, C.teal, 22));
  o.push(box(640, 130, 210, 110, ['Firms'], C.cream, C.mustard, 22));
  o.push(arrow(640, 160, 262, 160, { color: C.tealDark, marker: 'ahT', w: 3.5 }));
  o.push(tx(450, 148, 'Incomes for factor services', C.tealDark, 16, 'middle'));
  o.push(arrow(262, 215, 640, 215, { color: C.olive, marker: 'ahO', w: 3.5 }));
  o.push(tx(450, 240, 'Spending on firms’ output', C.olive, 16, 'middle'));
  o.push(box(50, 330, 210, 120, ['Withdrawals (leakages)', 'saving (S)', 'taxation (T)', 'imports (M)'], '#f3d9c8', C.rust, 16));
  o.push(arrow(155, 242, 155, 326, { color: C.rust, marker: 'ahR', w: 3.5 }));
  o.push(box(640, 330, 210, 120, ['Injections', 'investment (I)', 'government spending (G)', 'exports (X)'], C.sand, C.olive, 16));
  o.push(arrow(745, 326, 745, 244, { color: C.olive, marker: 'ahO', w: 3.5 }));
  o.push(rect(300, 310, 300, 150, '#ffffff', C.panelEdge, 2, 12));
  ['Injections > withdrawals:', 'national income rises.', 'Withdrawals > injections:', 'national income falls.', 'Equilibrium: they are equal.'].forEach((l, i) => o.push(tx(450, 340 + i * 27, l, i === 4 ? C.tealDark : C.ink, 16, 'middle', i === 4 ? 700 : 400)));
  return finish('The circular flow of income', 490, o, [
    'National income = national output = national expenditure.',
    'Full employment income need not equal equilibrium income: the flow can settle with many',
    ['workers unemployed.', TEAL],
  ]);
}

// ---------- 2. AD/AS shocks ----------
function mini(ox, kind, title, sub) {
  const oy = 435, a = (x, y) => [ox + x, 150 + y];
  const o = [];
  o.push(tx(ox + 190, 108, title, C.ink, 19, 'middle'));
  o.push(tx(ox + 190, 130, sub, C.muted, 15, 'middle', 400));
  o.push(axes(ox, oy, 370, 280, 'Real output', 'Price level'));
  const AD = (sh) => { const x1 = Math.min(sh + 300, 360); return [a(sh, 40), a(x1, 40 + 0.8 * (x1 - sh))]; };
  const SR = (sh) => { const x0 = Math.max(sh, 0), x1 = Math.min(sh + 300, 360); return [a(x0, 260 - 0.8 * (x0 - sh)), a(x1, 260 - 0.8 * (x1 - sh))]; };
  const mx = (d, s) => 137.5 + 0.5 * (d + s), my = (d, s) => 40 + 0.8 * (mx(d, s) - d);
  const d1 = kind === 'demand' ? 45 : 105, s1 = kind === 'demand' ? 0 : -60;
  o.push(line(...a(190, 0), ...a(190, 280), C.muted, 3));
  o.push(tx(ox + 190, 150 - 4, 'LRAS', C.muted, 15, 'middle'));
  o.push(poly(AD(105), C.blue, 3.5)); o.push(poly(SR(0), C.rust, 3.5));
  if (kind === 'demand') o.push(poly(AD(45), C.tealDark, 3.5)); else o.push(poly(SR(-60), C.olive, 3.5));
  const e0 = a(mx(105, 0), my(105, 0)), e1 = a(mx(d1, s1), my(d1, s1));
  o.push(dash(ox, e0[1], e0[0], e0[1], C.muted, 1.5)); o.push(dash(e0[0], e0[1], e0[0], oy, C.muted, 1.5));
  o.push(dash(ox, e1[1], e1[0], e1[1], C.ink, 1.5)); o.push(dash(e1[0], e1[1], e1[0], oy, C.ink, 1.5));
  o.push(dot(e0[0], e0[1], C.cream, 8)); o.push(dot(e1[0], e1[1], C.mustard, 9));
  o.push(tx(ox + 112, 150 + 30, 'AD0', C.blue, 16));
  o.push(tx(ox + 310, 150 + 26, 'SRAS0', C.rust, 16));
  if (kind === 'demand') o.push(tx(ox + 34, 150 + 30, 'AD1', C.tealDark, 16));
  else o.push(tx(ox + 246, 150 + 14, 'SRAS1', C.olive, 16, 'start'));
  return o.join('\n');
}
function shocks() {
  const o = [];
  o.push(mini(40, 'demand', 'Negative demand-side shock', 'e.g. a recession in export markets'));
  o.push(mini(490, 'supply', 'Negative supply-side shock', 'e.g. world energy prices jump'));
  return finish('Two shocks on the AD/AS diagram', 495, o, [
    'AD left: real output falls below normal capacity, so cyclical unemployment rises.',
    'The price level falls, or rises more slowly.',
    ['SRAS left: the price level rises and output falls together.', TEAL],
  ]);
}

// ---------- 3. Multiplier ----------
function multiplier() {
  const o = [];
  const base = 385, k = 2.6;
  o.push(`<line x1="50" y1="${base}" x2="480" y2="${base}" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(rect(90, base - 40 * k, 120, 40 * k, C.mustard, C.ink, 2.5, 0));
  o.push(rect(330, base - 100 * k, 120, 100 * k, C.tealDark, C.ink, 2.5, 0));
  o.push(tx(150, base - 40 * k - 12, '40 bn', C.ink, 20, 'middle'));
  o.push(tx(390, base - 100 * k - 12, '100 bn', C.ink, 20, 'middle'));
  o.push(tx(150, base + 26, 'Extra government', C.ink, 15, 'middle')); o.push(tx(150, base + 45, 'spending on rail', C.ink, 15, 'middle'));
  o.push(tx(390, base + 26, 'Rise in national', C.ink, 15, 'middle')); o.push(tx(390, base + 45, 'income', C.ink, 15, 'middle'));
  o.push(arrow(222, base - 60, 318, base - 60, { color: C.rust, marker: 'ahR', w: 3.5 }));
  o.push(tx(270, base - 76, '× 2.5', C.rust, 20, 'middle'));
  o.push(rect(510, 140, 340, 100, '#ffffff', C.panelEdge, 2, 12));
  o.push(tx(530, 168, 'Working backwards (multiplier 2.5)', C.ink, 16));
  o.push(tx(530, 198, 'Income to rise by 150 bn:', C.ink, 15, 'start', 400));
  o.push(tx(530, 220, '150 ÷ 2.5 = 60 bn injection', C.tealDark, 17));
  o.push(rect(510, 260, 340, 100, '#ffffff', C.panelEdge, 2, 12));
  o.push(tx(530, 288, 'Same multiplier, exports fall 12 bn:', C.ink, 16));
  o.push(tx(530, 318, 'Change in income:', C.ink, 15, 'start', 400));
  o.push(tx(530, 340, '12 × 2.5 = 30 bn fall', C.rust, 17));
  return finish('The multiplier at AS: Country S', 455, o, [
    'Multiplier = change in national income ÷ initial change in injections = 100 ÷ 40 = 2.5.',
    'Each round of spending is smaller because some income is withdrawn (saving, taxes, imports).',
    ['AS: take the injection and the income change from the data; no MPC-based formula.', TEAL],
  ]);
}

export const figures = [
  { name: '01-circular-flow', after: '## 3.2.2.1 The circular flow of income', svg: flow(),
    alt: 'Circular flow diagram. Households and firms are joined by two arrows: incomes for factor services flowing from firms to households, and spending on firms output flowing from households to firms. Withdrawals of saving, taxation and imports leave the flow from households. Injections of investment, government spending and exports enter the flow at firms. Injections above withdrawals raise national income, withdrawals above injections lower it, and equilibrium is where they are equal.',
    caption: 'The circular flow, with withdrawals leaving and injections entering.' },
  { name: '02-adas-shocks', after: '## 3.2.2.2 AD/AS analysis', svg: shocks(),
    alt: 'Two aggregate demand and supply diagrams with a vertical LRAS line. In the first, aggregate demand shifts left, so real output falls below normal capacity and the price level falls. In the second, short-run aggregate supply shifts left, so the price level rises and real output falls.',
    caption: 'A negative demand-side shock and a negative supply-side shock.' },
  { name: '03-multiplier', after: '### Worked example', svg: multiplier(),
    alt: 'A government spends an extra 40 billion on rail building and national income rises by 100 billion, a multiplier of 2.5. Working backwards with the same multiplier, a 150 billion rise in income needs an initial injection of 60 billion, and a 12 billion fall in exports reduces national income by 30 billion.',
    caption: 'A 40 bn injection raises national income by 100 bn: a multiplier of 2.5.' },
];
