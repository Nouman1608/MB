// Figures for OCR A Level Economics H460, The role of markets: the invented e-bike market.
// Demand Qd = 1,000 - 0.5P (P = 2,000 - 2Q); supply Qs = 0.75P - 250 (P = (Q + 250) / 0.75). P in cu, Q in thousand.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

const W = 900;
const tx = (x, y, s, col = C.ink, size = 16, anchor = 'start', weight = 700) => t(x, y, s, { size, weight, fill: col, anchor });
const poly = (pts, col, w = 4, da = '') => path('M' + pts.map((p) => p.join(',')).join(' L'), { stroke: col, w, extra: da ? `stroke-dasharray="${da}"` : '' });
const tri = (pts, fill, edge = 'none', sw = 2) => `<polygon points="${pts.map((p) => p.join(',')).join(' ')}" fill="${fill}" stroke="${edge}" stroke-width="${sw}" stroke-linejoin="round"/>`;
const finish = (title, y, o, ls, sub) => {
  const n = note(50, y, 800, ls);
  o.push(n.svg);
  return svg(W, Math.ceil(y + n.height + 40), title, o.join('\n'), sub);
};

export const slug = 'ocr-a-level-economics-h460-the-role-of-markets';
const TEAL = { fill: C.tealDark };

// Chart frame: Q 0..800 on x, P 0..2,000 on y.
const X = (q) => 110 + q * 0.8, Y = (p) => 440 - p * 0.17;
const D0 = (q) => 2000 - 2 * q, D1 = (q) => 2200 - 2 * q;
const S0 = (q) => (q + 250) / 0.75, S1 = (q) => (q + 100) / 0.75;
const seg = (f, a, b) => [[X(a), Y(f(a))], [X(b), Y(f(b))]];
function frame(o, yTicks, xTicks) {
  o.push(axes(110, 440, 700, 335, 'Quantity (thousand e-bikes a year)', 'Price (cu)'));
  yTicks.forEach(([p, lab]) => o.push(tx(102, Y(p) + 5, lab, C.muted, 14, 'end', 400)));
  xTicks.forEach((q) => o.push(tx(X(q), 462, String(q), C.muted, 14, 'middle', 400)));
}

// ---------- 1. Equilibrium and surplus ----------
function surplus() {
  const o = [];
  o.push(tri([[X(0), Y(2000)], [X(0), Y(1000)], [X(500), Y(1000)]], C.tealLight));
  o.push(tri([[X(0), Y(1000)], [X(0), Y(S0(0))], [X(500), Y(1000)]], C.cream));
  frame(o, [[1000, '1,000'], [2000, '2,000']], [500]);
  o.push(tx(102, Y(S0(0)) + 20, '333.3', C.muted, 14, 'end', 400));
  o.push(dash(X(0), Y(1000), X(500), Y(1000), C.ink, 2));
  o.push(dash(X(500), Y(1000), X(500), 440, C.ink, 2));
  o.push(poly(seg(D0, 0, 800), C.blue));
  o.push(poly(seg(S0, 0, 800), C.rust));
  o.push(dot(X(500), Y(1000), C.mustard, 9));
  o.push(tx(X(500) - 10, Y(1000) + 30, 'E', C.ink, 19, 'end'));
  o.push(tx(X(800) + 6, Y(D0(800)) + 5, 'D', C.blue, 20));
  o.push(tx(X(800) + 6, Y(S0(800)) + 5, 'S', C.rust, 20));
  o.push(tx(124, 200, 'Consumer surplus', C.tealDark, 16));
  o.push(tx(124, 220, '250 million cu', C.tealDark, 16));
  o.push(tx(124, 314, 'Producer surplus', C.olive, 16));
  o.push(tx(124, 334, '166.7 million cu', C.olive, 16));
  return finish('E-bike market: equilibrium and surplus', 500, o, [
    'Qd = 1,000 − 0.5P and Qs = 0.75P − 250 give P = 1,000 cu, Q = 500 thousand.',
    'Consumer surplus = ½ × 500 × (2,000 − 1,000) = 250 million cu.',
    ['Producer surplus = ½ × 500 × (1,000 − 333.3) = 166.7 million cu.', TEAL],
  ]);
}

// ---------- 2. Rise in income ----------
function income() {
  const o = [];
  frame(o, [[1000, '1,000'], [1080, '1,080']], [500, 560]);
  o.push(dash(X(0), Y(1000), X(500), Y(1000), C.ink, 1.5));
  o.push(dash(X(0), Y(1080), X(560), Y(1080), C.ink, 1.5));
  o.push(dash(X(500), Y(1000), X(500), 440, C.ink, 1.5));
  o.push(dash(X(560), Y(1080), X(560), 440, C.ink, 1.5));
  o.push(poly(seg(D0, 0, 800), C.blue));
  o.push(poly(seg(D1, 100, 800), C.tealDark));
  o.push(poly(seg(S0, 0, 800), C.rust));
  o.push(dot(X(500), Y(1000), C.mustard, 9));
  o.push(dot(X(560), Y(1080), C.mustard, 9));
  o.push(tx(X(500) - 14, Y(1000) + 28, 'E0', C.ink, 17, 'end'));
  o.push(tx(X(560) + 14, Y(1080) - 14, 'E1', C.ink, 17));
  o.push(tx(X(800) + 6, Y(D0(800)) + 20, 'D0', C.blue, 19));
  o.push(tx(X(800) + 6, Y(D1(800)) + 5, 'D1', C.tealDark, 19));
  o.push(tx(X(800) + 6, Y(S0(800)) + 5, 'S', C.rust, 20));
  o.push(arrow(X(250) + 6, Y(1500), X(350) - 8, Y(1500), { color: C.ink, w: 3 }));
  return finish('E-bike market: a rise in income', 500, o, [
    'Income +10%: demand rises by 100 thousand at every price, Qd = 1,100 − 0.5P.',
    'At the old price demand rises from 500 to 600 (+20%), so YED = 20 ÷ 10 = +2.0.',
    ['New equilibrium: P = 1,080 cu, Q = 560 thousand, an extension of supply.', TEAL],
  ]);
}

// ---------- 3. Positive consumption externality ----------
function externality() {
  const o = [];
  frame(o, [[1000, '1,000'], [1080, '1,080']], [500, 560]);
  o.push(tri([[X(500), Y(1000)], [X(500), Y(1200)], [X(560), Y(1080)]], '#f3d9c8', C.rust, 2.5));
  o.push(dash(X(0), Y(1080), X(560), Y(1080), C.ink, 1.5));
  o.push(dash(X(560), Y(1080), X(560), 440, C.ink, 1.5));
  o.push(dash(X(500), Y(1000), X(500), 440, C.ink, 1.5));
  o.push(poly(seg(D0, 0, 800), C.blue));
  o.push(poly(seg(D1, 100, 800), C.tealDark));
  o.push(poly(seg(S0, 0, 800), C.rust));
  o.push(dot(X(500), Y(1000), C.mustard, 9));
  o.push(dot(X(560), Y(1080), C.mustard, 9));
  o.push(tx(X(800) + 6, Y(D0(800)) + 20, 'MPB', C.blue, 19));
  o.push(tx(X(800) + 6, Y(D1(800)) + 5, 'MSB', C.tealDark, 19));
  o.push(tx(X(800) + 6, Y(S0(800)) + 5, 'S = MSC', C.rust, 19));
  o.push(tx(X(500) - 12, Y(1000) + 28, 'Market', C.ink, 16, 'end'));
  o.push(tx(X(560) + 12, Y(1080) + 120, 'Social optimum', C.ink, 16));
  o.push(arrow(505, 188, 520, 242, { color: C.rust, marker: 'ahR', w: 2.5 }));
  o.push(tx(440, 178, 'Welfare loss', C.rust, 16));
  return finish('E-bike market: a positive consumption externality', 500, o, [
    'Marginal external benefit of 200 cu per e-bike: MSB = MPB + 200.',
    'The market produces 500 thousand; the social optimum is 560 thousand at 1,080 cu.',
    ['Welfare loss = ½ × 60 × 200 = 6 million cu (under-consumption).', TEAL],
  ]);
}

// ---------- 4. Subsidy ----------
function subsidy() {
  const o = [];
  o.push(rect(X(0), Y(1080), X(560) - X(0), Y(880) - Y(1080), '#f3d9c8', C.rust, 2, 0));
  frame(o, [[880, '880'], [1080, '1,080']], [560]);
  o.push(dash(X(560), Y(1080), X(560), 440, C.ink, 1.5));
  o.push(poly(seg(D0, 0, 800), C.blue));
  o.push(poly(seg(S0, 0, 800), C.rust));
  o.push(poly(seg(S1, 0, 800), C.tealDark));
  o.push(dot(X(560), Y(880), C.mustard, 9));
  o.push(dot(X(560), Y(1080), C.rust, 6));
  o.push(tx(X(800) + 6, Y(D0(800)) + 5, 'D', C.blue, 20));
  o.push(tx(X(800) + 6, Y(S0(800)) + 5, 'S', C.rust, 20));
  o.push(tx(X(800) + 6, Y(S1(800)) + 5, 'S + subsidy', C.tealDark, 18));
  o.push(tx(120, Y(880) + 36, 'Consumers pay 880', C.ink, 16));
  o.push(tx(120, Y(1080) - 10, 'Producers receive 1,080', C.ink, 16));
  o.push(tx(120, Y(1080) + 24, 'Subsidy cost: 200 × 560 = 112 million cu', C.rust, 14));
  return finish('E-bike market: a 200 cu subsidy', 500, o, [
    'Subsidy 200 cu: Qs = 0.75P − 100, so P = 880 cu and Q = 560 thousand.',
    'Consumers gain 120 cu a bike (60%), producers 80 cu (40%).',
    ['Risk: 200 cu is an estimate; the cost is 112 million cu a year.', TEAL],
  ]);
}

export const figures = [
  { name: '01-equilibrium-and-surplus', after: '### Step 2: surplus (2.4)', svg: surplus(),
    alt: 'Supply and demand diagram for the e-bike market with price in currency units and quantity in thousands. Demand and supply meet at a price of 1,000 and a quantity of 500. Consumer surplus is the triangle above the price and below demand, 250 million cu. Producer surplus is the triangle below the price and above supply, 166.7 million cu.',
    caption: 'Consumer and producer surplus at the e-bike equilibrium.' },
  { name: '02-rise-in-income', after: '### Step 4: a rise in income', svg: income(),
    alt: 'Supply and demand diagram where a rise in income shifts e-bike demand right from D0 to D1. The equilibrium moves from a price of 1,000 and quantity of 500 thousand to a price of 1,080 and quantity of 560 thousand, an extension along the supply curve.',
    caption: 'A rise in income shifts demand right and extends supply.' },
  { name: '03-positive-externality', after: '### Step 7: an externality (2.8)', svg: externality(),
    alt: 'Diagram of a positive consumption externality in the e-bike market. Marginal social benefit lies 200 cu above marginal private benefit. The market produces 500 thousand e-bikes, but the social optimum is 560 thousand at 1,080 cu. The small triangle between them is the welfare loss of 6 million cu.',
    caption: 'Buyers ignore the external benefit, so too few e-bikes are bought.' },
  { name: '04-subsidy-and-cost', after: '### Step 8: intervention and government failure (2.11)', svg: subsidy(),
    alt: 'Diagram of a 200 cu subsidy to e-bike producers shifting supply down. The new equilibrium is a price of 880 cu paid by consumers and 560 thousand e-bikes, the social optimum. Producers receive 1,080 cu. The shaded rectangle shows the cost to government of 112 million cu a year.',
    caption: 'A 200 cu subsidy reaches the social optimum at a cost of 112 million cu a year.' },
];
