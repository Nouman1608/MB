// Figures for OxfordAQA International GCSE Economics 9214, Resource Allocation (3.1.2).
// Numbers are the lesson's own: electric bicycle 800 -> 920 (+15%); sector shares 30/35/35 -> 10/30/60;
// villages: no specialisation 50 fish + 40 baskets, specialisation 80 fish + 60 baskets.
import { C, svg, panel, t, arrow } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-igcse-economics-9214-resource-allocation';
const W = 900;

// ---------- 1. Price allocates resources: signal, incentive, rationing ----------
function price() {
  const o = [];
  o.push(rect(250, 100, 400, 70, C.cream, C.olive, 3.5, 16));
  o.push(t(450, 128, 'Electric bicycle price rises', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(450, 155, '800 → 920   (+15%)', { size: 22, weight: 700, anchor: 'middle', fill: C.olive }));
  const cards = [
    ['Signal', 'Buyers want more', 'A rising price tells producers demand has grown.', C.tealLight, C.tealDark],
    ['Incentive', 'Producers move resources', 'Higher profit: a scooter factory switches machinery and workers to e-bikes; engineers’ wages rise.', '#dfe9f6', C.blue],
    ['Rationing', 'Limited supply is shared', 'Buyers who value it least drop out and buy an ordinary bicycle instead.', '#f3d9c8', C.rust],
  ];
  cards.forEach(([name, sub, txt, fill, edge], i) => {
    const x = 50 + i * 275;
    o.push(arrow(450 - 90 + i * 90, 172, x + 125, 214, { color: edge, marker: i === 0 ? 'ahT' : i === 1 ? 'ah' : 'ahR', w: 3 }));
    o.push(rect(x, 220, 250, 190, fill, edge, 3.5, 16));
    o.push(t(x + 125, 262, name, { size: 24, weight: 700, anchor: 'middle', fill: edge }));
    o.push(t(x + 125, 290, sub, { size: 15, weight: 700, anchor: 'middle' }));
    const words = txt.split(' '); let ln = '', y = 330;
    words.forEach((w) => { if ((ln + ' ' + w).length > 28) { o.push(t(x + 125, y, ln.trim(), { size: 15, anchor: 'middle' })); ln = w; y += 22; } else ln += ' ' + w; });
    o.push(t(x + 125, y, ln.trim(), { size: 15, anchor: 'middle' }));
  });
  const n = note(50, 440, 800, [
    'Percentage rise = (920 − 800) ÷ 800 × 100 = 15%.',
    'No plan ordered the change: millions of buyer and seller decisions moved resources.',
    ['Evaluate: it takes time, and it leaves out people who cannot afford the higher price.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 440 + n.height + 40, 'How price allocates scarce resources', o.join('\n'));
}

// ---------- 2. Product market and factor market ----------
function markets() {
  const o = [];
  o.push(rect(50, 110, 200, 300, C.tealLight, C.tealDark, 3.5, 16));
  o.push(t(150, 252, 'Households', { size: 24, weight: 700, anchor: 'middle' }));
  o.push(t(150, 280, 'own the factors', { size: 15, anchor: 'middle', fill: C.muted }));
  o.push(rect(650, 110, 200, 300, C.cream, C.olive, 3.5, 16));
  o.push(t(750, 252, 'Firms', { size: 24, weight: 700, anchor: 'middle' }));
  o.push(t(750, 280, 'make goods, services', { size: 15, anchor: 'middle', fill: C.muted }));
  o.push(t(450, 138, 'PRODUCT MARKET', { size: 17, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(arrow(645, 176, 255, 176, { color: C.olive, marker: 'ahO', w: 3 }));
  o.push(t(450, 166, 'goods and services', { size: 15, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(arrow(255, 222, 645, 222, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(t(450, 212, 'spending: the price of the product', { size: 15, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(450, 310, 'FACTOR MARKET', { size: 17, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(arrow(255, 342, 645, 342, { color: C.blue, w: 3 }));
  o.push(t(450, 332, 'land, labour, capital, enterprise', { size: 15, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(arrow(645, 388, 255, 388, { color: C.rust, marker: 'ahR', w: 3 }));
  o.push(t(450, 378, 'rent, wages, interest, profit', { size: 15, weight: 700, anchor: 'middle', fill: C.rust }));
  const n = note(50, 440, 800, [
    'Oakline Furniture rents, hires and borrows: all factor markets.',
    'It sells chairs to households: the product market. Income from one is spent in the other.',
    ['That is why the two kinds of market are linked.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 440 + n.height + 40, 'One firm, two kinds of market', o.join('\n'));
}

// ---------- 3. Sector shares, Year 1 and Year 25 ----------
function sectors() {
  const o = [];
  const x0 = 200, w = 600;
  const bars = [['Year 1', 'output 200 billion', [30, 35, 35]], ['Year 25', 'output 500 billion', [10, 30, 60]]];
  const cols = [['Primary', '#cfe0b0', '#6f9a52'], ['Secondary', C.cream, C.olive], ['Tertiary', C.tealLight, C.tealDark]];
  bars.forEach(([name, sub, parts], i) => {
    const y = 150 + i * 120;
    o.push(t(60, y + 30, name, { size: 22, weight: 700 }));
    o.push(t(60, y + 54, sub, { size: 14, fill: C.muted }));
    let x = x0;
    parts.forEach((p, j) => {
      const ww = (w * p) / 100;
      o.push(rect(x, y, ww, 80, cols[j][1], cols[j][2], 3, 4));
      if (ww > 50) o.push(t(x + ww / 2, y + 48, `${p}%`, { size: 22, weight: 700, anchor: 'middle', fill: C.ink }));
      x += ww;
    });
  });
  cols.forEach(([n, f, e], j) => {
    o.push(rect(200 + j * 190, 110, 22, 18, f, e, 2.5, 3));
    o.push(t(230 + j * 190, 126, n, { size: 16, weight: 700 }));
  });
  const n = note(50, 400, 800, [
    'Country R: secondary output rose from 70 to 150 (+114%), yet its share fell 35% to 30%.',
    'Primary output fell from 60 to 50 (−16.7%) and its share fell from 30% to 10%.',
    ['The tertiary sector grew faster still: always check whether a question asks about size or share.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 400 + n.height + 40, 'Shares of output by sector: Year 1 and Year 25', o.join('\n'));
}

// ---------- 4. Specialisation raises total output ----------
function specialisation() {
  const o = [];
  const x0 = 120, base = 420, sc = 3;
  o.push(line(x0 - 20, base, 820, base, C.ink, 3));
  const groups = [['No specialisation', 50, 40, 160], ['Specialisation', 80, 60, 480]];
  groups.forEach(([name, fish, bask, gx]) => {
    o.push(rect(gx, base - fish * sc, 90, fish * sc, C.tealLight, C.tealDark, 3, 4));
    o.push(t(gx + 45, base - fish * sc - 10, String(fish), { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark }));
    o.push(t(gx + 45, base + 24, 'fish', { size: 16, weight: 700, anchor: 'middle' }));
    o.push(rect(gx + 110, base - bask * sc, 90, bask * sc, C.cream, C.olive, 3, 4));
    o.push(t(gx + 155, base - bask * sc - 10, String(bask), { size: 22, weight: 700, anchor: 'middle', fill: C.olive }));
    o.push(t(gx + 155, base + 24, 'baskets', { size: 16, weight: 700, anchor: 'middle' }));
    o.push(t(gx + 100, base + 56, name, { size: 19, weight: 700, anchor: 'middle' }));
  });
  o.push(arrow(420, 330, 470, 330, { color: C.ink, w: 3 }));
  o.push(t(450, 108, 'Total output of two villages, 10 workers each', { size: 19, weight: 700, anchor: 'middle' }));
  const n = note(50, 520, 800, [
    'Coast: 8 fish or 2 baskets per worker.   Hill: 2 fish or 6 baskets per worker.',
    'Coast fishes (10 × 8 = 80) and Hill weaves (10 × 6 = 60): output of both goods rises.',
    ['But Coast has no baskets and Hill no fish, so they must exchange: specialisation leads to exchange.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 520 + n.height + 40, 'Specialisation raises total output', o.join('\n'));
}

export const figures = [
  { name: '01-price-allocates', after: '### Worked example 1: resources move between uses', svg: price(),
    alt: 'The price of an electric bicycle rises from 800 to 920, a 15 percent rise. Price acts as a signal that buyers want more, an incentive for producers to move resources into making it, and a way of rationing limited supply to those most willing and able to pay.',
    caption: 'Price signals, gives an incentive, and rations.' },
  { name: '02-product-and-factor-markets', after: '### Factor markets and product markets', svg: markets(),
    alt: 'Households and firms linked by two markets. In the product market firms supply goods and services and households pay the price of the product. In the factor market households supply land, labour, capital and enterprise and firms pay rent, wages, interest and profit.',
    caption: 'Income earned in factor markets is spent in product markets.' },
  { name: '03-sector-shares', after: '### Worked example 3: reading sector data by output', svg: sectors(),
    alt: 'Two stacked bars of output by sector. In year 1, output of 200 billion is 30 percent primary, 35 percent secondary and 35 percent tertiary. In year 25, output of 500 billion is 10 percent primary, 30 percent secondary and 60 percent tertiary.',
    caption: 'The tertiary share grows: check whether a question asks about size or share.' },
  { name: '04-specialisation-output', after: '### Worked example 4: how specialisation leads to exchange', svg: specialisation(),
    alt: 'Bar chart of total output of two villages. Without specialisation they make 50 fish and 40 baskets; with specialisation, Coast fishing and Hill weaving, they make 80 fish and 60 baskets. Because each village then lacks the other good, they must exchange.',
    caption: 'Specialisation raises output of both goods and leads to exchange.' },
];
