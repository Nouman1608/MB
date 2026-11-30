// Figures for IB MYP Mathematics, Criterion B (investigating patterns).
// All numbers are the lesson's own: squares on an n x n grid S = 1, 5, 14, 30, 55 with differences 4, 9, 16, 25 /
// 5, 7, 9 / 2, 2; paper folding L = 2^n (1, 2, 4, 8, 16); S(n) = n/(n + 1) = 1/2, 2/3, 3/4, 4/5.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { line, rect, note } from '../shapes.mjs';

export const slug = 'ib-myp-mathematics-assessment-criteria-b-investigating-patterns';
const W = 900;
const box = (x, y, w, h, fill = '#ffffff', edge = C.panelEdge) => panel(x, y, w, h, fill, edge);

// ---------- 1. Squares on a grid ----------
function grid() {
  const o = [];
  const gx = 80, gy = 130, c = 72;
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) o.push(rect(gx + i * c, gy + j * c, c, c, C.tealLight, C.tealDark, 2));
  o.push(rect(gx, gy, 3 * c, 3 * c, 'none', C.rust, 6));
  o.push(rect(gx + c, gy + c, 2 * c, 2 * c, 'none', C.olive, 6));
  o.push(t(gx + 1.5 * c, gy + 3 * c + 34, 'one 2 × 2 square', { size: 15, fill: C.olive, weight: 700, anchor: 'middle' }));
  o.push(t(gx + 1.5 * c, gy - 14, '3 × 3 grid', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(gx, 430 - 14, 'Counting by size:', { size: 17, weight: 700 }));
  o.push(t(gx, 430 + 12, 'nine 1 × 1, four 2 × 2, one 3 × 3', { size: 16 }));
  o.push(t(gx, 430 + 38, '9 + 4 + 1 = 14', { size: 18, weight: 700, fill: C.tealDark }));
  // table of differences
  const tx = 400, ty = 130, lw = 150, cw = 58, rh = 38;
  const rows = [
    ['n', ['1', '2', '3', '4', '5']],
    ['Squares S', ['1', '5', '14', '30', '55']],
    ['1st differences', ['', '4', '9', '16', '25']],
    ['2nd differences', ['', '', '5', '7', '9']],
    ['3rd differences', ['', '', '', '2', '2']],
  ];
  rows.forEach(([lab, vals], r) => {
    const y = ty + r * rh;
    o.push(rect(tx, y, lw, rh, r === 0 ? C.teal : C.tealLight, C.panelEdge, 2));
    o.push(t(tx + 10, y + 25, lab, { size: 15, weight: 700 }));
    vals.forEach((v, k) => {
      const hot = r === 4 && v;
      o.push(rect(tx + lw + k * cw, y, cw, rh, r === 0 ? C.teal : hot ? C.cream : '#ffffff', hot ? C.olive : C.panelEdge, hot ? 3 : 2));
      if (v) o.push(t(tx + lw + k * cw + cw / 2, y + 25, v, { size: 18, weight: r < 2 || hot ? 700 : 400, anchor: 'middle' }));
    });
  });
  o.push(t(tx, ty + 5 * rh + 30, 'First differences are the square numbers.', { size: 16 }));
  o.push(t(tx, ty + 5 * rh + 56, 'Third differences are constant, so the rule is cubic.', { size: 16, weight: 700, fill: C.olive }));
  o.push(box(tx, ty + 5 * rh + 78, 440, 52, '#ffffff', C.tealDark));
  o.push(t(tx + 220, ty + 5 * rh + 112, 'S = n(n + 1)(2n + 1) / 6', { size: 21, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  const n = note(60, 520, 780, [
    'Work systematically: count by size, tabulate, then take differences.',
    ['Verify with n = 6: 36 + 25 + 16 + 9 + 4 + 1 = 91, and the rule gives 91.', { fill: C.tealDark }],
    'A k × k square has (n − k + 1)² positions, which explains the sum of squares.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(520 + n.height + 40), 'Investigation 1: squares on a grid', o.join('\n'));
}

// ---------- 2. Folding paper ----------
function folding() {
  const o = [];
  const base = 400, u = 14, bw = 60;
  const vals = [1, 2, 4, 8, 16];
  o.push(line(60, base, 610, base, C.ink, 3));
  vals.forEach((v, i) => {
    const x = 90 + i * 110;
    o.push(rect(x, base - v * u, bw, v * u, i === 4 ? C.mustard : C.teal, C.ink, 2.5));
    o.push(t(x + bw / 2, base - v * u - 10, String(v), { size: 20, weight: 700, anchor: 'middle' }));
    o.push(t(x + bw / 2, base + 28, 'n = ' + i, { size: 16, weight: 700, anchor: 'middle', fill: C.muted }));
    if (i < 4) {
      o.push(arrow(x + bw + 6, base - 20, x + 110 - 6, base - 20, { color: C.rust, marker: 'ahR', w: 3 }));
      o.push(t(x + bw + 25, base - 30, '× 2', { size: 16, weight: 700, fill: C.rust, anchor: 'middle' }));
    }
  });
  o.push(t(60, 140, 'Layers L after n folds', { size: 17, weight: 700 }));
  o.push(box(640, 150, 220, 200));
  o.push(t(656, 184, 'Differences 1, 2, 4, 8', { size: 16, weight: 700 }));
  o.push(t(656, 208, 'are not constant,', { size: 16 }));
  o.push(t(656, 232, 'but the ratio is', { size: 16 }));
  o.push(t(656, 256, 'always 2.', { size: 16 }));
  o.push(t(656, 306, 'L = 2ⁿ', { size: 26, weight: 700, fill: C.tealDark }));
  o.push(t(656, 334, 'for n = 0, 1, 2, …', { size: 15, fill: C.muted }));
  const n = note(60, 470, 780, [
    'Take ratios when results grow by multiplying: a constant ratio means exponential.',
    ['Justify: each fold puts every layer on top of a copy of itself, so layers double.', { fill: C.tealDark }],
    'Extend: 0.1 mm paper gives 0.1 × 2ⁿ mm, so 12.8 mm after 7 folds.',
    'Limit: real paper becomes too thick and small to fold after a few folds.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(470 + n.height + 40), 'Investigation 2: folding paper', o.join('\n'));
}

// ---------- 3. Telescoping proof ----------
function telescoping() {
  const o = [];
  // small table
  const tx = 150, ty = 100, lw = 110, cw = 90, rh = 34;
  [['n', ['1', '2', '3', '4']], ['S(n)', ['1/2', '2/3', '3/4', '4/5']]].forEach(([lab, vals], r) => {
    o.push(rect(tx, ty + r * rh, lw, rh, C.teal, C.panelEdge, 2));
    o.push(t(tx + lw / 2, ty + r * rh + 24, lab, { size: 17, weight: 700, anchor: 'middle' }));
    vals.forEach((v, k) => {
      o.push(rect(tx + lw + k * cw, ty + r * rh, cw, rh, '#ffffff', C.panelEdge, 2));
      o.push(t(tx + lw + k * cw + cw / 2, ty + r * rh + 24, v, { size: 18, weight: r ? 700 : 400, anchor: 'middle' }));
    });
  });
  o.push(t(tx + lw + 4 * cw + 24, ty + 44, 'Conjecture: S(n) = n/(n + 1)', { size: 17, weight: 700, fill: C.olive }));
  // terms
  const terms = [['1', '−1/2'], ['1/2', '−1/3'], ['1/3', '−1/4'], ['1/n', '−1/(n + 1)']];
  const xs = [30, 215, 400, 660], y = 250, h = 54;
  const cwid = [70, 70, 70, 95];
  terms.forEach(([p, m], i) => {
    const w = cwid[i] * 2;
    o.push(rect(xs[i], y, w / 2, h, C.tealLight, C.tealDark, 2.5));
    o.push(rect(xs[i] + w / 2, y, w / 2, h, '#f3dccb', C.rust, 2.5));
    o.push(t(xs[i] + w / 4, y + 34, p, { size: 18, weight: 700, anchor: 'middle' }));
    o.push(t(xs[i] + (3 * w) / 4, y + 34, m, { size: 17, weight: 700, anchor: 'middle', fill: C.rust }));
    if (i < 3) o.push(t(xs[i] + w + 8, y + 34, '+', { size: 22, weight: 700 }));
  });
  o.push(t(612, y + 36, '…   +', { size: 20, weight: 700, anchor: 'middle' }));
  // cancel arcs
  const arc = (x1, x2) => path(`M${x1},${y + h + 4} Q${(x1 + x2) / 2},${y + h + 56} ${x2},${y + h + 4}`, { stroke: C.olive, w: 3 });
  o.push(arc(xs[0] + 105, xs[1] + 35));
  o.push(arc(xs[1] + 105, xs[2] + 35));
  o.push(t((xs[0] + xs[1]) / 2 + 70, y + h + 62, 'cancel', { size: 15, weight: 700, fill: C.olive, anchor: 'middle' }));
  o.push(t((xs[1] + xs[2]) / 2 + 70, y + h + 62, 'cancel', { size: 15, weight: 700, fill: C.olive, anchor: 'middle' }));
  o.push(t(450, y - 18, 'Each term splits: 1/(k(k + 1)) = 1/k − 1/(k + 1)', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(box(180, 400, 540, 70, '#ffffff', C.tealDark));
  o.push(t(450, 444, 'S(n) = 1 − 1/(n + 1) = n/(n + 1)', { size: 24, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  const n = note(60, 500, 780, [
    'Every middle term cancels with the next one, for every n.',
    ['That is a proof: it holds for all n, not just the cases tried.', { fill: C.tealDark }],
    'Verify with n = 5: 4/5 + 1/30 = 25/30 = 5/6, as the rule predicts.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(500 + n.height + 40), 'Investigation 3: proving a rational pattern', o.join('\n'));
}

// ---------- 4. Verify, justify, prove ----------
function ladder() {
  const o = [];
  const base = 420, w = 250;
  const cards = [
    { x: 60, top: 200, head: 'Verify', fill: C.tealLight, body: ['Test the rule on a case', 'you did not use to', 'find it'], shows: ['The rule works for', 'that case'] },
    { x: 325, top: 170, head: 'Justify', fill: C.cream, body: ['Explain why the structure', 'of the situation', 'produces the rule'], shows: ['The rule is not a', 'coincidence'] },
    { x: 590, top: 140, head: 'Prove', fill: '#f3dccb', body: ['Give an algebraic or', 'logical argument', 'for every n'], shows: ['The rule always holds'] },
  ];
  cards.forEach((c) => {
    o.push(box(c.x, c.top, w, base - c.top, c.fill, C.panelEdge));
    o.push(t(c.x + 20, c.top + 36, c.head, { size: 24, weight: 700, fill: C.tealDark }));
    c.body.forEach((s, k) => o.push(t(c.x + 20, c.top + 68 + k * 24, s, { size: 16 })));
    const sy = c.top + 68 + c.body.length * 24 + 16;
    o.push(t(c.x + 20, sy, 'What it shows', { size: 14, weight: 700, fill: C.muted }));
    c.shows.forEach((s, k) => o.push(t(c.x + 20, sy + 22 + k * 22, s, { size: 16, weight: 700 })));
  });
  o.push(arrow(70, 124, 830, 124, { color: C.rust, marker: 'ahR', w: 3.5 }));
  o.push(t(450, 108, 'stronger evidence', { size: 16, weight: 700, fill: C.rust, anchor: 'middle' }));
  const n = note(60, 450, 780, [
    'Testing a case you used to build the rule is not verification.',
    ['Choose a larger case and work it out independently before comparing.', { fill: C.tealDark }],
    'Three more examples are not a proof: a proof needs an argument for every n.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(450 + n.height + 40), 'Verify, justify, prove', o.join('\n'));
}

export const figures = [
  { name: '01-squares-on-a-grid', after: '## Investigation 1: squares on a grid (a cubic pattern)', svg: grid(),
    alt: 'A 3 by 3 grid with the whole grid and one 2 by 2 square outlined, counting nine 1 by 1, four 2 by 2 and one 3 by 3 square for a total of 14. A table of differences for n from 1 to 5 gives S as 1, 5, 14, 30, 55 with constant third differences of 2, so S equals n times n plus 1 times 2n plus 1, over 6.',
    caption: 'Counting by size and taking differences: constant third differences mean a cubic rule.' },
  { name: '02-folding-paper', after: '## Investigation 2: folding paper (an exponential pattern)', svg: folding(),
    alt: 'Bar chart of paper layers after 0 to 4 folds: 1, 2, 4, 8 and 16, with each bar twice the one before. The ratio is always 2, so L equals 2 to the power n.',
    caption: 'Layers double with every fold, so L = 2ⁿ.' },
  { name: '03-telescoping-proof', after: '## Investigation 3: a sum of fractions (a rational pattern)', svg: telescoping(),
    alt: 'The sum of 1 over k times k plus 1 written as differences, 1 minus a half, plus a half minus a third and so on. Neighbouring terms cancel, leaving 1 minus 1 over n plus 1, which equals n over n plus 1.',
    caption: 'Each middle term cancels, so S(n) = n/(n + 1) for every n.' },
  { name: '04-verify-justify-prove', after: '## Strand iii: verify, justify, prove', svg: ladder(),
    alt: 'Three steps of increasing strength. Verify tests the rule on a new case. Justify explains why the structure produces the rule. Prove gives an argument that works for every n.',
    caption: 'Verify, justify and prove give increasingly strong evidence for a rule.' },
];
