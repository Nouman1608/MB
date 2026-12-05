// Lost update against record lock timelines (revision notes 4.10.5). Balance £500, A withdraws £100, B deposits £50.
import assert from 'node:assert/strict';
import { C, svg, t, ctext, W, tbl } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-client-server-databases';
export const keys = ['500', '400', '550', '450'];

// check the arithmetic in the notes
assert.equal(500 - 100 + 50, 450);
const lost = [['Step', 'A', 'B', 'Stored'], ['1', 'reads 500', '', '500'], ['2', '', 'reads 500', '500'], ['3', 'writes 400', '', '400'], ['4', '', 'writes 550', '550']];
const lock = [['Step', 'A', 'B', 'Stored'], ['1', 'locks and reads 500', 'requests lock: waits', '500'], ['2', 'writes 400, releases', '', '400'], ['3', '', 'locks, reads 400', '400'], ['4', '', 'writes 450, releases', '450']];
const cols = [70, 280, 280, 140];
const x = 50;
let b = '';
b += t(x, 118, 'Without control: client A and client B overlap', { size: 21, weight: 700, fill: C.rust });
const a = tbl(x, 134, cols, lost, { size: 19, bold: (r, c) => r === 4 && c === 3 });
b += a.svg;
const y2 = 134 + a.height + 20;
b += ctext(W / 2, y2 + 20, "A's change is overwritten: stored 550, but the correct result is 450", { size: 19, weight: 700, fill: C.rust });
b += t(x, y2 + 74, 'With a record lock', { size: 21, weight: 700, fill: C.tealDark });
const l = tbl(x, y2 + 90, cols, lock, { size: 19, bold: (r, c) => r === 4 && c === 3 });
b += l.svg;
const H = y2 + 90 + l.height + 60;
b += ctext(W / 2, y2 + 90 + l.height + 34, 'B waits until the lock is released, so the stored result is the correct 450', { size: 19, weight: 700, fill: C.tealDark });
export const figures = [{
  name: '01-lost-update-and-record-lock',
  after: '## The problem: lost updates',
  svg: svg(W, Math.round(H), 'Lost update and the record lock fix', b),
  alt: 'Two timelines for a bank balance of 500 where client A withdraws 100 and client B deposits 50. Without control, A reads 500, B reads 500, A writes 400, B writes 550, so the stored value is 550 and A is overwritten; the correct result is 450. With a record lock, A locks and reads 500 while B waits, A writes 400 and releases, B locks and reads 400, B writes 450 and releases, giving the correct 450.',
  caption: 'Without control the overlapping updates store 550; with a record lock the stored result is the correct 450.',
}];
