// Compiler vs interpreter on a syntax error in statement 4 of 5 (notes: "Compiler against interpreter").
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, cell, ctext } from '../_oxa-cs-helpers.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-programming-languages-translation-software';

const total = 5, bad = 4;
const compilerRuns = 0;                  // all errors reported before running
const interpRuns = bad - 1;              // statements 1..3 run, stops at 4
assert.equal(interpRuns, 3);

let b = '';
b += ctext(450, 124, 'A program of five statements has a syntax error in statement 4', { size: 20, weight: 700 });
const row = (y, name, sub, runsN, outcome) => {
  let s = t(40, y + 24, name, { size: 21, weight: 700 }) + t(40, y + 48, sub, { size: 16, fill: C.muted });
  for (let i = 1; i <= total; i++) {
    const ran = i <= runsN, isBad = i === bad;
    s += cell(250 + (i - 1) * 74, y, 66, 56, String(i), { size: 22, weight: 700, fill: isBad ? '#f3d2c0' : ran ? C.tealLight : '#ffffff', edge: isBad ? C.rust : C.tealDark, sw: 3 });
  }
  s += t(250, y + 94, outcome, { size: 18, weight: 700, fill: C.tealDark });
  return s;
};
b += row(170, 'Compiler', 'translates first', compilerRuns, 'Reports the error before running: executes 0 statements');
b += row(310, 'Interpreter', 'one statement at a time', interpRuns, 'Executes statements 1 to 3, stops at statement 4: executes 3');
b += cell(40, 440, 26, 22, '', { fill: C.tealLight, edge: C.tealDark, sw: 2 }) + t(74, 458, 'statement executed', { size: 16 });
b += cell(250, 440, 26, 22, '', { fill: '#f3d2c0', edge: C.rust, sw: 2 }) + t(284, 458, 'statement with the syntax error', { size: 16 });
b += cell(560, 440, 26, 22, '', { fill: '#ffffff', edge: C.tealDark, sw: 2 }) + t(594, 458, 'not executed', { size: 16 });

export const figures = [{
  name: '01-compiler-vs-interpreter-error',
  after: '## 3.6.3.2 Types of program translator',
  svg: svg(W, 490, 'Compiler or interpreter: a syntax error in statement 4', b),
  alt: 'A program of five statements with a syntax error in statement 4. The compiler reports the error before running, so it executes 0 statements. The interpreter executes statements 1 to 3 and stops at statement 4, so it executes 3.',
  caption: 'A syntax error in statement 4 of 5: a compiler reports it before running (0 statements executed); an interpreter runs statements 1 to 3 first.',
}];
