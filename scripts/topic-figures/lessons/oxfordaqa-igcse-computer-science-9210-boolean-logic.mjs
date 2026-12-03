import { C, svg, T, code, lbox, ctext, table, plainline, path, box } from '../oxfordaqa-igcse-cs-helpers.mjs';

export const slug = 'oxfordaqa-igcse-computer-science-9210-boolean-logic';
export const figures = [];

// 01 The three gates: symbol, expression and truth table (all computed)
{
  const AND = (a, b) => a & b, OR = (a, b) => a | b, NOT = (a) => 1 - a;
  const gateCol = (x, w, name, expr, sym, rows, cols, rule) => {
    let s = box(x, 112, w, 490, { fill: '#ffffff' });
    s += T(x + w / 2, 152, name, { size: 24, weight: 700, anchor: 'middle' });
    s += T(x + w / 2, 184, expr, { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark });
    s += sym;
    const tw = cols.reduce((a, c) => a + c.w, 0);
    s += table(x + (w - tw) / 2, 330, cols, rows, { rowH: 38, headH: 42, size: 19, hsize: 18 }).s;
    s += ctext(x + w / 2, 560, rule, { size: 16, tfill: C.muted });
    return s;
  };
  const sw = 3.2, E = C.ink;
  const stroke = (d, fill) => path(d, { fill, stroke: E, w: sw });
  // symbols, each drawn inside a 250-wide column starting at cx0
  const notSym = (x0) => { const x = x0 + 70, y = 218; return plainline(x0 + 30, y + 40, x, y + 40, E, sw) + stroke(`M${x},${y} L${x + 70},${y + 40} L${x},${y + 80} Z`, C.tealLight) + `<circle cx="${x + 78}" cy="${y + 40}" r="8" fill="#ffffff" stroke="${E}" stroke-width="${sw}"/>` + plainline(x + 86, y + 40, x + 130, y + 40, E, sw) + T(x0 + 18, y + 46, 'A', { size: 18, weight: 700, anchor: 'end' }) + T(x + 144, y + 46, 'Ā', { size: 18, weight: 700 }); };
  const andSym = (x0) => { const x = x0 + 60, y = 218; return plainline(x0 + 30, y + 22, x, y + 22, E, sw) + plainline(x0 + 30, y + 58, x, y + 58, E, sw) + stroke(`M${x},${y} H${x + 40} A40,40 0 0 1 ${x + 40},${y + 80} H${x} Z`, C.tealLight) + plainline(x + 80, y + 40, x + 124, y + 40, E, sw) + T(x0 + 18, y + 28, 'A', { size: 18, weight: 700, anchor: 'end' }) + T(x0 + 18, y + 64, 'B', { size: 18, weight: 700, anchor: 'end' }) + T(x + 138, y + 46, 'Q', { size: 18, weight: 700 }); };
  const orSym = (x0) => { const x = x0 + 60, y = 218; return plainline(x0 + 30, y + 22, x + 12, y + 22, E, sw) + plainline(x0 + 30, y + 58, x + 12, y + 58, E, sw) + stroke(`M${x},${y} Q${x + 50},${y} ${x + 82},${y + 40} Q${x + 50},${y + 80} ${x},${y + 80} Q${x + 24},${y + 40} ${x},${y} Z`, C.tealLight) + plainline(x + 82, y + 40, x + 124, y + 40, E, sw) + T(x0 + 18, y + 28, 'A', { size: 18, weight: 700, anchor: 'end' }) + T(x0 + 18, y + 64, 'B', { size: 18, weight: 700, anchor: 'end' }) + T(x + 138, y + 46, 'Q', { size: 18, weight: 700 }); };
  const col = 266, gap = 21, x0 = 30;
  let b = '';
  b += gateCol(x0, col, 'NOT', 'Ā', notSym(x0), [0, 1].map((a) => [String(a), String(NOT(a))]), [{ w: 80, head: 'A' }, { w: 80, head: 'Ā' }], ['One input.', 'Reverses it.']);
  const two = [[0, 0], [0, 1], [1, 0], [1, 1]];
  b += gateCol(x0 + col + gap, col, 'AND', 'A · B', andSym(x0 + col + gap), two.map(([a, c]) => [String(a), String(c), [String(AND(a, c)), { weight: 700, fill: AND(a, c) ? C.cream : undefined }]]), [{ w: 70, head: 'A' }, { w: 70, head: 'B' }, { w: 90, head: 'A · B' }], ['Output is 1 only when', 'all inputs are 1.']);
  b += gateCol(x0 + 2 * (col + gap), col, 'OR', 'A + B', orSym(x0 + 2 * (col + gap)), two.map(([a, c]) => [String(a), String(c), [String(OR(a, c)), { weight: 700, fill: OR(a, c) ? C.cream : undefined }]]), [{ w: 70, head: 'A' }, { w: 70, head: 'B' }, { w: 90, head: 'A + B' }], ['Output is 1 when at least', 'one input is 1 (1, 1 gives 1).']);
  figures.push({
    name: '01-not-and-or-gates',
    svg: svg(900, 632, 'The three gates: NOT, AND, OR', b),
    alt: 'Three columns show the NOT, AND and OR gate symbols with their expressions and truth tables. NOT, written with a bar over A, turns 0 into 1 and 1 into 0. AND, written A dot B, gives 1 only for inputs 1 and 1. OR, written A plus B, gives 0 only for inputs 0 and 0, so 1 and 1 gives 1.',
    caption: 'NOT reverses its input, AND needs every input to be 1, and OR needs at least one input to be 1.',
    after: '## The three gates',
  });
}
