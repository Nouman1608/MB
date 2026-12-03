// Test data for "a whole number from 1 to 20" (revision notes, "Test data").
import assert from 'node:assert/strict';
import { C, svg, t, panel } from '../style.mjs';
import { W, cell, ln, ctext } from '../_cambridge-a-cs-helpers.mjs';

export const slug = 'cambridge-a-level-computer-science-9618-program-testing-and-maintenance';

const accepted = (n) => Number.isInteger(n) && n >= 1 && n <= 20;
[7, 15, 1, 20].forEach((n) => assert.ok(accepted(n)));
[0, 21, -4, 35].forEach((n) => assert.ok(!accepted(n)));

const x0 = 70, step = 760 / 21, y = 300, R = 16;
const X = (n) => x0 + n * step;
const dot = (n) => {
  const ok = accepted(n);
  return `<circle cx="${X(n)}" cy="${y}" r="${R}" fill="${ok ? C.teal : '#f6d9cc'}" stroke="${ok ? C.tealDark : C.rust}" stroke-width="3"/>` +
    t(X(n), y + 6, String(n), { size: 16, weight: 700, anchor: 'middle' });
};
const tick = (n, label, color, len = 30, anchor = 'middle', dx = 0) =>
  ln(X(n), y + R + 4, X(n), y + R + len, color, 3) + t(X(n) + dx, y + R + len + 22, label, { size: 17, weight: 700, fill: color, anchor });
const pair = (a, b, label) => {
  const xa = X(a) - R, xb = X(b) + R, yb = y - 44;
  return `<path d="M${xa} ${yb + 14} V${yb} H${xb} V${yb + 14}" fill="none" stroke="${C.rust}" stroke-width="3"/>` +
    t((xa + xb) / 2, yb - 12, label, { size: 16, weight: 700, fill: C.rust, anchor: 'middle' });
};
let body = '';
body += ln(x0 - 30, y, x0 + 21 * step + 30, y, C.ink, 3);
body += `<path d="M${X(1) - R} 218 V206 H${X(20) + R} V218" fill="none" stroke="${C.tealDark}" stroke-width="3"/>`;
body += t((X(1) + X(20)) / 2, 192, 'accepted: a whole number from 1 to 20', { size: 19, weight: 700, fill: C.tealDark, anchor: 'middle' });
body += pair(0, 1, 'boundary pair') + pair(20, 21, 'boundary pair');
[0, 1, 7, 15, 20, 21].forEach((n) => { body += dot(n); });
body += tick(1, 'extreme', C.olive, 30, 'start', -6) + tick(20, 'extreme', C.olive, 30, 'end', 6);
body += tick(7, 'normal', C.tealDark) + tick(15, 'normal', C.tealDark);
body += tick(0, 'rejected', C.rust, 64) + tick(21, 'rejected', C.rust, 64);
// abnormal
body += panel(60, 440, 780, 80, '#ffffff', C.panelEdge);
body += t(84, 487, 'abnormal (rejected):', { size: 19, weight: 700, fill: C.rust });
['−4', '35', '"six"'].forEach((v, i) => { body += cell(330 + i * 150, 454, 120, 52, v, { size: 22, weight: 700, fill: '#f6d9cc', edge: C.rust, dash: '7 5' }); });
body += ctext(W / 2, 560, 'Teal circles are accepted, pink circles are rejected.', { size: 17, fill: C.muted });
body += ctext(W / 2, 590, 'Boundary data: 0 and 1, and 20 and 21 (just outside and just inside each limit).', { size: 17, fill: C.muted });

export const figures = [{
  name: '01-test-data-1-to-20',
  after: '## Choosing test data',
  svg: svg(W, 624, 'Test data for a whole number from 1 to 20', body),
  alt: 'A number line for an input that accepts a whole number from 1 to 20. Normal data 7 and 15 and extreme data 1 and 20 are accepted. The boundary pairs are 0 and 1, and 20 and 21; 0 and 21 are rejected while 1 and 20 are accepted. Abnormal data minus 4, 35 and the word six is rejected.',
  caption: 'Normal, extreme, boundary and abnormal test data for a whole number from 1 to 20.',
}];
