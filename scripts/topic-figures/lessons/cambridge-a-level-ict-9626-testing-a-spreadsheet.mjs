import { svg } from '../style.mjs';
import { C, W, T, tc, table } from './_cambridge-a-ict-helpers.mjs';

export const slug = 'cambridge-a-level-ict-9626-testing-a-spreadsheet';

const X0 = 110, Y0 = 330, PW = 720, PH = 190;
const x = (h) => X0 + (h / 60) * PW;
const y = (p) => Y0 - (p / 900) * PH;
let b = '';
[0, 300, 600, 900].forEach((p) => {
  b += `<line x1="${X0}" y1="${y(p)}" x2="${X0 + PW}" y2="${y(p)}" stroke="${C.panelEdge}" stroke-width="1.5"/>`;
  b += T(X0 - 12, y(p) + 6, `£${p}`, { size: 15, anchor: 'end', fill: C.muted });
});
[0, 20, 40, 60].forEach((h) => { b += T(x(h), Y0 + 26, String(h), { size: 15, anchor: 'middle', fill: C.muted }); });
b += `<line x1="${X0}" y1="${Y0}" x2="${X0 + PW}" y2="${Y0}" stroke="${C.ink}" stroke-width="3"/><line x1="${X0}" y1="${Y0}" x2="${X0}" y2="${y(900)}" stroke="${C.ink}" stroke-width="3"/>`;
b += T(X0 + PW / 2, Y0 + 52, 'Hours worked', { size: 16, weight: 700, anchor: 'middle' });
b += T(X0, y(900) - 10, 'Pay', { size: 16, weight: 700, anchor: 'middle' });
b += `<polyline points="${x(0)},${y(0)} ${x(40)},${y(480)} ${x(60)},${y(840)}" fill="none" stroke="${C.tealDark}" stroke-width="4" stroke-linejoin="round"/>`;
const pts = [[20, 240, 'above-left'], [40, 480, 'above-left'], [41, 498, 'below-right'], [60, 840, 'above']];
pts.forEach(([h, p, pos]) => {
  b += `<circle cx="${x(h)}" cy="${y(p)}" r="6" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2"/>`;
  const lab = `${h} h: £${p}`;
  if (pos === 'above-left') b += T(x(h) - 10, y(p) - 12, lab, { size: 15, weight: 700, anchor: 'end' });
  if (pos === 'below-right') b += T(x(h) + 12, y(p) + 24, lab, { size: 15, weight: 700 });
  if (pos === 'above') b += T(x(h) + 8, y(p) - 14, lab, { size: 15, weight: 700, anchor: 'end' });
});
b += T(x(3), y(520), '£12 an hour up to 40 hours', { size: 16, fill: C.tealDark, weight: 700 });
b += T(x(30), y(150), 'Overtime hours earn £12 × 1.5 = £18 each', { size: 16, fill: C.rust, weight: 700 });
const rows = [['20', '20 × 12', '240'], ['40', '40 × 12', '480'], ['41', '480 + 1 × 12 × 1.5', '498'], ['60', '480 + 20 × 18', '840']];
const t = table(20, 400, [150, 450, 260], ['Hours', 'Working', 'Pay (£)'], rows, { size: 17, firstBold: false });
b += t.svg;
b += tc(450, 400 + t.h + 36, ['A result of 492 for 41 hours is 6 less than expected: the overtime multiplier of 1.5 was left out.'], { size: 16, fill: C.muted });

export const figures = [{
  name: '01-pay-expected-results',
  after: '## Worked example 1: a pay spreadsheet',
  svg: svg(W, Math.ceil(400 + t.h + 64), 'Expected results for a pay formula', b, '£12 an hour, time-and-a-half after 40 hours'),
  alt: 'A line graph of expected pay against hours worked at 12 pounds an hour with time-and-a-half after 40 hours. The line rises at 12 pounds an hour to 480 pounds at 40 hours, then more steeply at 18 pounds an hour to 840 pounds at 60 hours. A table gives 20 hours as 240 pounds, 40 hours as 480, 41 hours as 498 and 60 hours as 840. A result of 492 for 41 hours would mean the overtime multiplier was left out.',
  caption: 'Expected pay at £12 an hour with time-and-a-half after 40 hours: 20 hours £240, 40 hours £480, 41 hours £498, 60 hours £840.',
}];
