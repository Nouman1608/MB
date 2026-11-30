// Figures for Edexcel International GCSE Economics (4EC1) 1.2.1, Production.
// Numbers are the lesson's own: Islanders Ltd; chocolate bar; employment shares for Country D and Country E.
import { C, t, arrow, rect, line, para, midpara, card, finish, PAL } from '../edexcel-igcse-economics-helpers.mjs';

export const slug = 'edexcel-igcse-economics-4ec1-production';

// ---------- 1. Classifying the resources of a fishing business ----------
function fishing() {
  const o = [];
  const cards = [
    ['Land', 'The fish stocks in the surrounding sea', 'A natural resource', PAL.teal],
    ['Labour', 'The crew of six who sail and fish', 'Human effort', PAL.gold],
    ['Capital', 'Two boats, nets and a freezer unit', 'Man-made goods used in production', PAL.blue],
    ['Enterprise', 'The owner, who borrowed money to buy the boats and decides where to fish', 'Organises the factors and takes the risk', PAL.rust],
  ];
  o.push(t(450, 108, 'Islanders Ltd catches and freezes fish on a small island', { size: 18, weight: 700, anchor: 'middle', fill: C.muted }));
  cards.forEach(([n, res, why, pal], i) => {
    const x = 50 + (i % 2) * 410, y = 126 + Math.floor(i / 2) * 200;
    o.push(rect(x, y, 390, 180, pal[0], pal[1], 3.5, 14));
    o.push(t(x + 22, y + 42, n, { size: 26, weight: 700, fill: pal[1] }));
    o.push(para(x + 22, y + 78, res, 345, { size: 17, weight: 700, anchor: 'start' }).svg);
    o.push(t(x + 22, y + 150, `Because: ${why.toLowerCase()}`, { size: 15, anchor: 'start', fill: C.muted }));
  });
  o.push(rect(50, 536, 800, 70, '#ffffff', C.rust, 3, 14));
  o.push(t(70, 566, 'A 40 000 bank loan: not itself a factor in this classification.', { size: 17, weight: 700, fill: C.rust }));
  o.push(t(70, 590, 'Money is used to buy capital.', { size: 16 }));
  return finish('Classifying the factors of production', o.join(''), 632, [
    'Money is not capital in this sense.',
    'A salaried manager supplies labour; the person who bears the risk supplies enterprise.',
    ['No factor produces on its own: they work together.', { fill: C.tealDark }],
  ]);
}

// ---------- 2. One product through three sectors ----------
function chocolate() {
  const o = [];
  const steps = [
    ['Primary', 'Farmers grow and harvest cocoa beans', 'Extracting crude oil', PAL.teal],
    ['Secondary', 'A factory roasts the beans, mixes the chocolate and moulds the bars', 'Refining it into petrol', PAL.gold],
    ['Tertiary', 'A lorry firm transports the bars, a supermarket sells them and a bank provides the payment system', 'Selling petrol at a filling station', PAL.blue],
  ];
  o.push(t(450, 108, 'A bar of chocolate passes through all three sectors', { size: 18, weight: 700, anchor: 'middle', fill: C.muted }));
  steps.forEach(([n, a, oil, pal], i) => {
    const x = 50 + i * 275;
    o.push(rect(x, 126, 250, 190, pal[0], pal[1], 3.5, 14));
    o.push(t(x + 125, 166, `${i + 1}. ${n}`, { size: 24, weight: 700, anchor: 'middle', fill: pal[1] }));
    o.push(para(x + 125, 204, a, 220, { size: 16 }).svg);
    if (i < 2) o.push(arrow(x + 252, 220, x + 273, 220, { w: 3 }));
    o.push(rect(x, 362, 250, 76, '#ffffff', pal[1], 2.5, 12));
    o.push(t(x + 125, 390, `Oil: ${n.toLowerCase()}`, { size: 14, weight: 700, anchor: 'middle', fill: pal[1] }));
    o.push(midpara(x + 125, 416, oil, 220, { size: 15 }).svg);
  });
  o.push(t(450, 346, 'The same rule applied to oil', { size: 16, weight: 700, anchor: 'middle', fill: C.muted }));
  return finish('Classify by the activity, not the product', o.join(''), 462, [
    'Construction is secondary because it turns materials into a building.',
    'Transport is tertiary because it is a service.',
    ['Classify by the activity carried out, not by what is sold.', { fill: C.tealDark }],
  ]);
}

// ---------- 3. Employment shares in two economies ----------
function shares() {
  const o = [];
  const x0 = 210, w = 600;
  const rows = [
    ['Country D (developing)', 'Year 1', [55, 20, 25]], ['', 'Year 20', [40, 28, 32]],
    ['Country E (developed)', 'Year 1', [4, 26, 70]], ['', 'Year 20', [2, 18, 80]],
  ];
  const cols = [['Primary', '#cfe0b0', '#6f9a52'], ['Secondary', C.cream, C.olive], ['Tertiary', C.tealLight, C.tealDark]];
  o.push(t(450, 108, 'Share of employment by sector (%)', { size: 18, weight: 700, anchor: 'middle', fill: C.muted }));
  cols.forEach(([n, f, e], j) => {
    o.push(rect(250 + j * 170, 124, 22, 18, f, e, 2.5, 3));
    o.push(t(280 + j * 170, 140, n, { size: 16, weight: 700 }));
  });
  rows.forEach(([name, yr, parts], i) => {
    const y = 192 + i * 80 + (i >= 2 ? 44 : 0);
    if (name) o.push(t(50, y - 24, name, { size: 17, weight: 700, fill: C.ink }));
    o.push(t(50, y + 38, yr, { size: 16, fill: C.muted }));
    let x = x0;
    parts.forEach((p, j) => {
      const ww = (w * p) / 100;
      o.push(rect(x, y, ww, 56, cols[j][1], cols[j][2], 2.5, 3));
      if (ww > 40) o.push(t(x + ww / 2, y + 36, `${p}%`, { size: 19, weight: 700, anchor: 'middle' }));
      else o.push(t(x + ww / 2, y - 6, `${p}%`, { size: 14, weight: 700, anchor: 'middle', fill: cols[j][2] }));
      x += ww;
    });
  });
  return finish('Structural change in two economies', o.join(''), 580, [
    'Study guide example. Country D: primary share down 15 percentage points.',
    'Country D secondary up 8 points. Country E: secondary down 8, tertiary up 10.',
    ['A share can fall while the number of workers rises: shares or numbers?', { fill: C.tealDark }],
  ]);
}

export const figures = [
  { name: '01-fishing-factors', after: '### Worked classification: a fishing business', svg: fishing(),
    alt: 'Four factors of production classified for a fishing business. Land: the fish stocks in the sea, a natural resource. Labour: the crew of six, human effort. Capital: two boats, nets and a freezer unit, man-made goods used in production. Enterprise: the owner who borrowed money and decides where to fish, who organises the factors and takes the risk. A 40 000 bank loan is not itself a factor; money is used to buy capital.',
    caption: 'Money is not capital; the risk-taker supplies enterprise.' },
  { name: '02-chocolate-sectors', after: '### Following one product through the sectors', svg: chocolate(),
    alt: 'A bar of chocolate passes through three sectors: primary, where farmers grow cocoa beans; secondary, where a factory roasts the beans and moulds the bars; tertiary, where a lorry firm, supermarket and bank provide transport, sale and payment. Crude oil follows the same rule: extraction is primary, refining into petrol is secondary and selling it at a filling station is tertiary.',
    caption: 'Classify by the activity carried out, not by the product.' },
  { name: '03-employment-shares', after: '### Worked example: comparing two economies', svg: shares(),
    alt: 'Stacked bars of employment shares. Country D, developing: year 1 is 55 percent primary, 20 percent secondary and 25 percent tertiary; year 20 is 40, 28 and 32. Country E, developed: year 1 is 4, 26 and 70; year 20 is 2, 18 and 80.',
    caption: 'Developing economies industrialise; developed economies shift towards services.' },
];
