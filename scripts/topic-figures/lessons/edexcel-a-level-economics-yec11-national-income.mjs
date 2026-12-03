// Pilot figures for Edexcel A Level Economics YEC11: national income.
// Numbers are the lesson's own: worked example 2 (J = 450, W = 0.3Y, Y = 1500, then J = 480, Y = 1600)
// and worked example 3 (injection 100, MPW 0.5, multiplier 2, total rise 200).
import { C, svg, panel, t, arrow } from '../style.mjs';

export const slug = 'edexcel-a-level-economics-yec11-national-income';
const W = 900;

const box = (x, y, w, h, label, fill = C.tealLight) =>
  panel(x, y, w, h, fill, C.panelEdge) + t(x + w / 2, y + h / 2 + 7, label, { size: 21, weight: 700, anchor: 'middle' });

// ---------- 1. Circular flow with injections and withdrawals ----------
function flow() {
  const o = [];
  o.push(box(90, 130, 230, 90, 'Households', C.tealLight));
  o.push(box(580, 130, 230, 90, 'Firms', C.cream));
  o.push(arrow(330, 160, 570, 160, { color: C.tealDark, marker: 'ahT' }));
  o.push(t(450, 148, 'Spending on output', { size: 17, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(arrow(570, 200, 330, 200, { color: C.olive, marker: 'ahO' }));
  o.push(t(450, 226, 'Factor incomes', { size: 17, weight: 700, fill: C.olive, anchor: 'middle' }));
  // withdrawals (out, down from households)
  o.push(box(90, 330, 230, 70, 'Withdrawals W'));
  o.push(arrow(205, 224, 205, 322, { color: C.rust, marker: 'ahR' }));
  o.push(t(222, 285, 'Leakage', { size: 16, weight: 700, fill: C.rust }));
  o.push(t(205, 428, 'Saving S, taxation T, imports M', { size: 17, anchor: 'middle' }));
  // injections (in, up to firms)
  o.push(box(580, 330, 230, 70, 'Injections J'));
  o.push(arrow(695, 322, 695, 228, { color: C.tealDark, marker: 'ahT' }));
  o.push(t(712, 285, 'Added', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(t(695, 428, 'Investment I, government G, exports X', { size: 17, anchor: 'middle' }));
  o.push(arrow(330, 365, 570, 365, { color: C.muted, dash: '8 6' }));
  o.push(t(450, 352, 'Via banks, government, abroad', { size: 15, fill: C.muted, anchor: 'middle' }));
  o.push(panel(60, 470, 780, 150, '#fff', C.panelEdge));
  o.push(t(80, 506, 'Pairs: S with I, T with G, M with X. Different people decide each side.', { size: 18, weight: 700 }));
  o.push(t(80, 538, 'J &gt; W (net injection): output and income rise until W has risen to equal J.', { size: 17, fill: C.tealDark }));
  o.push(t(80, 566, 'J &lt; W (net withdrawal): output and income fall until W has fallen to equal J.', { size: 17, fill: C.rust }));
  o.push(t(80, 594, 'Output = income = expenditure, so the flow can be measured at any point.', { size: 17 }));
  return svg(W, 650, 'The circular flow with injections and withdrawals', o.join('\n'));
}

// ---------- 2. Equilibrium where W = J (worked example 2, to scale) ----------
function equilibrium() {
  const o = [];
  const x0 = 130, y0 = 560, sx = 0.26, sy = 0.66; // Y 0..2000 -> 520 px; 0..600 -> 396 px
  const X = (y) => x0 + y * sx, Y = (v) => y0 - v * sy;
  o.push(`<line x1="${x0}" y1="${y0}" x2="${x0 + 560}" y2="${y0}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
  o.push(`<line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 - 440}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
  o.push(t(x0 + 556, y0 + 64, 'National income Y', { size: 18, weight: 700, anchor: 'end' }));
  o.push(t(x0 - 12, y0 - 452, 'Injections, withdrawals', { size: 18, weight: 700 }));
  for (const v of [450, 480]) o.push(t(x0 - 12, Y(v) + 6, String(v), { size: 16, anchor: 'end' }));
  o.push(t(X(1500) - 6, y0 + 30, '1500', { size: 16, anchor: 'end' }), t(X(1600) + 6, y0 + 30, '1600', { size: 16, anchor: 'start' }));
  o.push(`<line x1="${X(0)}" y1="${Y(0)}" x2="${X(1900)}" y2="${Y(570)}" stroke="${C.rust}" stroke-width="4.5"/>`);
  o.push(`<line x1="${X(0)}" y1="${Y(450)}" x2="${X(1900)}" y2="${Y(450)}" stroke="${C.blue}" stroke-width="4.5"/>`);
  o.push(`<line x1="${X(0)}" y1="${Y(480)}" x2="${X(1900)}" y2="${Y(480)}" stroke="${C.tealDark}" stroke-width="4" stroke-dasharray="10 7"/>`);
  o.push(t(X(1905), Y(570) + 6, 'W = 0.3Y', { size: 18, weight: 700, fill: C.rust }));
  o.push(t(X(1000), Y(450) + 24, 'J = 450', { size: 18, weight: 700, fill: C.blue }));
  o.push(t(X(250), Y(480) - 10, 'J&#8321; = 480', { size: 18, weight: 700, fill: C.tealDark }));
  for (const [y, v] of [[1500, 450], [1600, 480]]) {
    o.push(`<line x1="${X(y)}" y1="${Y(v)}" x2="${X(y)}" y2="${y0}" stroke="${C.ink}" stroke-width="2" stroke-dasharray="6 6"/>`);
    o.push(`<circle cx="${X(y)}" cy="${Y(v)}" r="9" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`);
  }
  o.push(panel(60, 640, 780, 130, '#fff', C.panelEdge));
  o.push(t(80, 676, 'Equilibrium is where W = J. Here I + G + X = 450, so 0.3Y = 450 and Y = 1500.', { size: 17, weight: 700 }));
  o.push(t(80, 706, 'Government spending rises by 30: J = 480, 0.3Y = 480, Y = 1600.', { size: 17 }));
  o.push(t(80, 736, 'Income rises by 100 for an injection of 30: a multiplier of 1 ÷ 0.3 = 3.33.', { size: 17, fill: C.tealDark }));
  return svg(W, 800, 'Equilibrium income: W = J', o.join('\n'));
}

// ---------- 3. Multiplier rounds (worked example 3, to scale) ----------
function multiplier() {
  const o = [];
  const rounds = [[100, 'Round 1'], [50, 'Round 2'], [25, 'Round 3']];
  const x0 = 120, base = 440, sc = 2.6;
  o.push(`<line x1="${x0}" y1="${base}" x2="${x0 + 640}" y2="${base}" stroke="${C.ink}" stroke-width="3"/>`);
  rounds.forEach(([v, lab], i) => {
    const bx = x0 + 40 + i * 200, bh = v * sc;
    const leak = v * 0.5, spent = v * 0.5;
    o.push(`<rect x="${bx}" y="${base - spent * sc}" width="110" height="${spent * sc}" fill="${C.teal}" stroke="${C.tealDark}" stroke-width="2.5"/>`);
    o.push(`<rect x="${bx}" y="${base - bh}" width="110" height="${leak * sc}" fill="${C.sand}" stroke="${C.olive}" stroke-width="2.5"/>`);
    o.push(t(bx + 55, base - bh - 10, String(v), { size: 20, weight: 700, anchor: 'middle' }));
    o.push(t(bx + 55, base + 30, lab, { size: 17, weight: 700, anchor: 'middle' }));
    o.push(t(bx + 55, base - (spent * sc) / 2 + 6, String(spent), { size: 17, anchor: 'middle', fill: C.tealDark, weight: 700 }));
    o.push(t(bx + 55, base - spent * sc - (leak * sc) / 2 + 6, String(leak), { size: 17, anchor: 'middle', fill: C.olive, weight: 700 }));
  });
  o.push(t(x0 + 720, base - 20, '…', { size: 36, weight: 700, anchor: 'middle' }));
  o.push(`<rect x="130" y="96" width="26" height="18" fill="${C.teal}" stroke="${C.tealDark}" stroke-width="2"/>`);
  o.push(t(166, 111, 'Spent on domestic output (next round)', { size: 17 }));
  o.push(`<rect x="480" y="96" width="26" height="18" fill="${C.sand}" stroke="${C.olive}" stroke-width="2"/>`);
  o.push(t(516, 111, 'Withdrawn (saved, taxed, imports)', { size: 17 }));
  o.push(panel(60, 510, 780, 130, '#fff', C.panelEdge));
  o.push(t(80, 546, 'Injection 100, MPW = 0.1 + 0.25 + 0.15 = 0.5, multiplier = 1 ÷ 0.5 = 2.', { size: 17, weight: 700 }));
  o.push(t(80, 576, 'Half of each round leaks out, so each round is half the size of the last.', { size: 17 }));
  o.push(t(80, 606, 'Total income rises by 200; total withdrawals of 100 equal the injection.', { size: 17, fill: C.tealDark }));
  return svg(W, 660, 'How the multiplier builds up round by round', o.join('\n'));
}

export const figures = [
  { name: '01-circular-flow-j-w', after: '### Income and wealth', svg: flow(),
    alt: 'Circular flow diagram. Households and firms exchange spending on output and factor incomes. Withdrawals (saving, taxation, imports) leak out from households. Injections (investment, government spending, exports) enter at firms. A net injection raises income; a net withdrawal lowers it.',
    caption: 'Withdrawals leave the flow and injections enter it; income adjusts until they match.' },
  { name: '02-equilibrium-w-equals-j', after: '### Equilibrium income when withdrawals are a fixed share of income', svg: equilibrium(),
    alt: 'Graph with national income on the horizontal axis. A rising line W = 0.3Y crosses a flat line J = 450 at Y = 1500. After injections rise to 480 the new equilibrium is Y = 1600, a rise of 100 for an injection of 30.',
    caption: 'Equilibrium where W = J: an injection of 30 raises income by 100.' },
  { name: '03-multiplier-rounds', after: '### Where the leakages go', svg: multiplier(),
    alt: 'Bar chart of three multiplier rounds. Round 1 is 100, split 50 spent on domestic output and 50 withdrawn. Round 2 is 50 and round 3 is 25, each half of the last. Total income rises by 200, twice the injection.',
    caption: 'Each round is half the size of the last, so a 100 injection raises income by 200.' },
];
