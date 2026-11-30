// Figures for IB DP Maths AI 1.1: operations with numbers in the form a x 10^k.
// All numbers are the lesson's own examples.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { line, rect, note } from '../shapes.mjs';

export const slug = 'ib-dp-mathematics-applications-and-interpretation-1-1';
const W = 900;

// A row of digit boxes; returns svg and x of boundary i.
function digitRow(x0, y, chars) {
  const bw = 54, o = [];
  chars.forEach((c, i) => {
    o.push(rect(x0 + i * bw, y, bw, 56, C.panel, C.panelEdge, 2.5, 6));
    o.push(t(x0 + i * bw + bw / 2, y + 38, c, { size: 28, weight: 700, anchor: 'middle' }));
  });
  return { svg: o.join(''), bx: (i) => x0 + i * bw };
}
const pt = (x, y, col) => `<circle cx="${x}" cy="${y}" r="8" fill="${col}" stroke="${C.ink}" stroke-width="2"/>`;
const hop = (x1, x2, y, col, mk) =>
  path(`M ${x1} ${y} Q ${(x1 + x2) / 2} ${y - 56} ${x2} ${y}`, { stroke: col, w: 3.5, extra: `marker-end="url(#${mk})"` });

// ---------- 1. Moving the decimal point ----------
function convert() {
  const o = [];
  o.push(t(450, 100, 'Count the places the decimal point moves: that count is |k|', { size: 17, weight: 700, anchor: 'middle', fill: C.muted }));
  // row 1: large number
  let y = 220;
  let r = digitRow(110, y, ['3', '8', '4', '0', '0', '0', '0']);
  o.push(r.svg, pt(r.bx(7), y + 28, C.mustard), pt(r.bx(1), y + 28, C.rust));
  o.push(hop(r.bx(7) - 8, r.bx(1) + 8, y - 8, C.rust, 'ahR'));
  o.push(t(r.bx(4), y - 60, '6 places left: k = 6', { size: 17, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t(520, y + 38, '3 840 000 = 3.84 × 10⁶', { size: 24, weight: 700 }));
  // row 2: small number
  y = 390;
  r = digitRow(110, y, ['0', '0', '0', '0', '4', '0', '5']);
  o.push(r.svg, pt(r.bx(1), y + 28, C.mustard), pt(r.bx(5), y + 28, C.tealDark));
  o.push(hop(r.bx(1) + 8, r.bx(5) - 8, y - 8, C.tealDark, 'ahT'));
  o.push(t(r.bx(3), y - 60, '4 places right: k = −4', { size: 17, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(t(520, y + 38, '0.000 405 = 4.05 × 10⁻⁴', { size: 24, weight: 700 }));
  o.push(t(110, 488, 'Gold dot: where the point starts. Coloured dot: after the first non-zero digit.', { size: 15, fill: C.muted, italic: true }));
  // row 3: tidy
  y = 530;
  o.push(rect(110, y, 190, 56, C.cream, C.olive, 2.5, 8), t(205, y + 37, '47.3 × 10⁵', { size: 24, weight: 700, anchor: 'middle' }));
  o.push(arrow(310, y + 28, 440, y + 28, { color: C.ink, w: 3.5 }));
  o.push(t(375, y + 14, 'a ÷ 10, k + 1', { size: 15, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(rect(450, y, 190, 56, C.tealLight, C.tealDark, 2.5, 8), t(545, y + 37, '4.73 × 10⁶', { size: 24, weight: 700, anchor: 'middle' }));
  o.push(t(670, y + 22, 'Check: smaller a means', { size: 15, fill: C.muted }));
  o.push(t(670, y + 42, 'larger k, and the reverse.', { size: 15, fill: C.muted }));
  const n = note(60, 630, 780, [
    'Form a × 10ᵏ: 1 ≤ a &lt; 10, so exactly one non-zero digit sits before the decimal point.',
    'Large numbers: point moves left, k positive. Small numbers: point moves right, k negative.',
    ['0.82 × 10⁻³ = 8.2 × 10⁻¹ × 10⁻³ = 8.2 × 10⁻⁴ (not 8.2 × 10⁻²).', { fill: C.tealDark }],
    'Calculator display such as 5.2E8 is not acceptable: write 5.2 × 10⁸.',
  ]);
  o.push(n.svg);
  return svg(W, 630 + n.height + 40, 'Writing numbers in the form a × 10ᵏ', o.join('\n'));
}

// ---------- 2. Adding versus multiplying ----------
function operations() {
  const o = [];
  const colW = 380;
  // left: add
  o.push(panel(40, 120, colW, 330, C.panel));
  o.push(t(40 + colW / 2, 158, 'Add or subtract: match the powers', { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(64, 204, '4.82 × 10⁸ + 9.6 × 10⁷', { size: 21, weight: 700 }));
  o.push(arrow(230, 216, 230, 246, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(t(246, 238, 'rewrite 9.6 × 10⁷ with 10⁸', { size: 15, fill: C.muted }));
  o.push(rect(64, 254, 332, 46, C.tealLight, C.tealDark, 2.5, 8), t(230, 285, '4.82 × 10⁸ + 0.96 × 10⁸', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(arrow(230, 304, 230, 334, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(t(246, 326, 'add the a-values only', { size: 15, fill: C.muted }));
  o.push(rect(64, 342, 332, 46, C.cream, C.olive, 2.5, 8), t(230, 373, '5.78 × 10⁸', { size: 22, weight: 700, anchor: 'middle' }));
  o.push(t(64, 420, 'Adding a-values and powers separately gives', { size: 15, fill: C.rust, weight: 700 }));
  o.push(t(64, 440, '14.42 × 10¹⁵: the most common serious error.', { size: 15, fill: C.rust, weight: 700 }));
  // right: multiply
  const rx = 480;
  o.push(panel(rx, 120, colW, 330, C.panel));
  o.push(t(rx + colW / 2, 158, 'Multiply or divide: split the parts', { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(rx + 24, 204, '(6 × 10⁴) × (7 × 10⁻⁹)', { size: 21, weight: 700 }));
  o.push(arrow(rx + 190, 216, rx + 190, 246, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(t(rx + 206, 238, 'split a and 10ᵏ', { size: 15, fill: C.muted }));
  o.push(rect(rx + 24, 254, 332, 46, C.tealLight, C.tealDark, 2.5, 8), t(rx + 190, 285, '42 × 10⁻⁵', { size: 22, weight: 700, anchor: 'middle' }));
  o.push(arrow(rx + 190, 304, rx + 190, 334, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(t(rx + 206, 326, 'a = 42 is too big: tidy', { size: 15, fill: C.muted }));
  o.push(rect(rx + 24, 342, 332, 46, C.cream, C.olive, 2.5, 8), t(rx + 190, 373, '4.2 × 10⁻⁴', { size: 22, weight: 700, anchor: 'middle' }));
  o.push(t(rx + 24, 420, '(2.4 × 10³) ÷ (8 × 10⁻²) = 0.3 × 10⁵', { size: 15, fill: C.muted }));
  o.push(t(rx + 24, 440, '= 3 × 10⁴', { size: 15, fill: C.muted }));
  const n = note(60, 490, 780, [
    'Powers and roots: apply the power to both parts. (3 × 10⁴)² = 9 × 10⁸.',
    'For a square root make the power of 10 even first: √(1.6 × 10⁹) = √(16 × 10⁸) = 4 × 10⁴.',
    ['Only add or subtract once both numbers have the same power of 10.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 490 + n.height + 40, 'Calculating by hand with a × 10ᵏ', o.join('\n'));
}

// ---------- 3. Three worked examples as flows ----------
function flows() {
  const o = [];
  const box = (x, y, w, lines, fill, edge) => {
    o.push(rect(x, y, w, 96, fill, edge, 2.5, 10));
    lines.forEach((s, i) => o.push(t(x + w / 2, y + 36 + i * 26, s, { size: 18, weight: i === 0 ? 700 : 400, anchor: 'middle' })));
  };
  const row = (y, title, a, b, c) => {
    o.push(t(60, y - 12, title, { size: 17, weight: 700, fill: C.tealDark }));
    box(60, y, 270, a, C.panel, C.panelEdge);
    o.push(arrow(336, y + 48, 388, y + 48, { color: C.ink, w: 3.5 }));
    box(394, y, 220, b, C.tealLight, C.tealDark);
    o.push(arrow(620, y + 48, 662, y + 48, { color: C.ink, w: 3.5 }));
    box(668, y, 172, c, C.cream, C.olive);
  };
  row(150, 'Example 1: light from the Sun to the Earth',
    ['1.50 × 10¹¹ m', '÷ 3.00 × 10⁸ m s⁻¹'], ['0.5 × 10³', '= 5 × 10² s'], ['500 s', '8 min 20 s']);
  row(300, 'Example 2: debt per person (figures invented in the lesson)',
    ['2.84 × 10¹² ÷ 6.71 × 10⁷', 'then ÷ 9.1 × 10³'], ['42 324.888…', 'unrounded value'], ['4.23 × 10⁴', '4.65 times larger']);
  row(450, 'Example 3: cells along 1.2 cm',
    ['1.2 cm = 1.2 × 10⁻² m', '÷ 7.5 × 10⁻⁶ m'], ['0.16 × 10⁴', '= 1.6 × 10³'], ['1600', 'cells']);
  const n = note(60, 580, 780, [
    'Match units before dividing: 1.2 left in cm gives an answer 100 times too large.',
    '"How many times larger" asks for a ratio (division), not a difference.',
    ['Use the unrounded 42 324.888… in part (b); round once, at the end, to 3 s.f.', { fill: C.tealDark }],
    'In context, state the unit and answer the question asked.',
  ]);
  o.push(n.svg);
  return svg(W, 580 + n.height + 40, 'Worked examples: from data to answer', o.join('\n'));
}

// ---------- 4. GDC brackets ----------
function gdc() {
  const o = [];
  const colW = 380;
  o.push(panel(40, 120, colW, 270, C.panel, C.rust));
  o.push(t(40 + colW / 2, 158, 'Typed without brackets', { size: 20, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(64, 206, '6 × 10^5 ÷ 3 × 10^2', { size: 22, weight: 700 }));
  o.push(t(64, 244, 'is read as', { size: 16, fill: C.muted }));
  o.push(t(64, 278, '(6 × 10⁵ ÷ 3) × 10²', { size: 22, weight: 700 }));
  o.push(rect(64, 306, 332, 54, '#f6e4dc', C.rust, 2.5, 8), t(230, 342, '= 2 × 10⁷  (wrong)', { size: 22, weight: 700, anchor: 'middle', fill: C.rust }));
  const rx = 480;
  o.push(panel(rx, 120, colW, 270, C.panel, C.tealDark));
  o.push(t(rx + colW / 2, 158, 'Bracket each number', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(rx + 24, 206, '(6 × 10^5) ÷ (3 × 10^2)', { size: 22, weight: 700 }));
  o.push(t(rx + 24, 244, 'or use the exponent key (EE or ×10ˣ)', { size: 16, fill: C.muted }));
  o.push(t(rx + 24, 278, 'so 6 × 10⁵ is one number', { size: 16, fill: C.muted }));
  o.push(rect(rx + 24, 306, 332, 54, C.tealLight, C.tealDark, 2.5, 8), t(rx + 190, 342, '= 2 × 10³  (intended)', { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(line(450, 130, 450, 380, C.panelEdge, 2));
  const n = note(60, 430, 780, [
    'Do a quick magnitude check by hand on the powers of 10 before trusting the screen.',
    'Scientific mode shows every result in exponent form, but the display still needs rewriting.',
    ['Copying a display such as 4.23E4 loses the mark: write 4.23 × 10⁴.', { fill: C.tealDark }],
    'Show the expression you entered: it earns method credit even if mis-keyed.',
  ]);
  o.push(n.svg);
  return svg(W, 430 + n.height + 40, 'Using the GDC: brackets matter', o.join('\n'));
}

export const figures = [
  { name: '01-moving-the-point', after: '## Converting into the form', svg: convert(),
    alt: 'Digit boxes show 3 840 000 with the decimal point moving six places left to give 3.84 times 10 to the 6, and 0.000 405 with the point moving four places right to give 4.05 times 10 to the minus 4. A third row tidies 47.3 times 10 to the 5 into 4.73 times 10 to the 6 by dividing a by 10 and adding 1 to k.',
    caption: 'Count how far the decimal point moves: left for large numbers, right for small ones.' },
  { name: '02-add-versus-multiply', after: '## Calculating by hand', svg: operations(),
    alt: 'Two panels. Adding: 4.82 times 10 to the 8 plus 9.6 times 10 to the 7 is rewritten with matching powers as 4.82 plus 0.96, giving 5.78 times 10 to the 8. Multiplying: 6 times 10 to the 4 times 7 times 10 to the minus 9 gives 42 times 10 to the minus 5, tidied to 4.2 times 10 to the minus 4.',
    caption: 'Match the powers to add; split a and the power of ten to multiply.' },
  { name: '03-worked-examples', after: '## Worked example 3: very small lengths', svg: flows(),
    alt: 'Three flow rows for the lesson worked examples: light from the Sun taking 500 seconds, or 8 minutes 20 seconds; debt per person of 4.23 times 10 to the 4 dollars and 4.65 times larger than a second country; and 1600 cells fitting along 1.2 centimetres after converting units.',
    caption: 'Each example moves from the data through a division to a stated answer.' },
  { name: '04-gdc-brackets', after: '## Using the GDC', svg: gdc(),
    alt: 'Comparison of keying 6 times 10 to the 5 divided by 3 times 10 squared without brackets, which the calculator reads as 2 times 10 to the 7, with bracketing each number or using the exponent key, which gives the intended 2 times 10 cubed.',
    caption: 'Without brackets, a typed division is evaluated in the wrong order.' },
];
