// IB AA 1.6: LHS to RHS layout for the notes' identity (n + 4)^2 - n^2 = 8(n + 2).
import { C, S, ibfig, t, line, panel, ck, ok, sp1 } from './_ib-aa-s18.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-1-6';
for (let n = -7; n <= 9; n++) { ck((n + 4) ** 2 - n ** 2, 8 * (n + 2)); ck((n + 4) ** 2, n * n + 8 * n + 16); ck(n * n + 8 * n + 16 - n * n, 8 * n + 16); ck(8 * n + 16, 8 * (n + 2)); }
const q = (s) => `${s}${sp1('2')}`;
const rows = [
  ['LHS', `(n + 4)${sp1('2')} − n${sp1('2')}`, 'start from the left-hand side'],
  ['=', `n${sp1('2')} + 8n + 16 − n${sp1('2')}`, 'expand the bracket'],
  ['=', '8n + 16', 'collect like terms'],
  ['=', '8(n + 2)', 'factorise'],
  ['=', 'RHS', 'we have reached the RHS'],
];
const o = [panel(40, 118, 820, 354)];
o.push(t(80, 166, `Show that (n + 4)${sp1('2')} − n${sp1('2')} ≡ 8(n + 2)`, { size: 26, weight: 700, fill: C.tealDark }));
o.push(t(540, 204, 'Reason for each step', { size: 18, weight: 700, fill: C.muted }));
rows.forEach(([a, b, why], i) => {
  const y = 250 + i * 46;
  o.push(t(80, y, a, { size: 26, weight: 700, fill: C.rust }), t(170, y, b, { size: 26, weight: i === 4 ? 700 : 400 }), t(540, y, why, { size: 19, fill: C.muted }));
});
o.push(`<line x1="520" y1="214" x2="520" y2="440" stroke="${C.panelEdge}" stroke-width="2"/>`);
o.push(t(450, 424, '', {}));
o.push(t(80, 506, 'One valid step per line, joined by =. Never work on both sides at once.', { size: 20, weight: 700, fill: C.ink }));
export const figures = [ibfig('01-lhs-to-rhs', '## Laying out an LHS to RHS proof',
  S(540, 'An algebraic proof, LHS to RHS', o.join('\n')),
  'A proof laid out line by line: (n + 4)² − n² becomes n² + 8n + 16 − n², then 8n + 16, then 8(n + 2), which is the right-hand side. Each step has a reason beside it.',
  'Showing (n + 4)² − n² ≡ 8(n + 2): start from the left-hand side, one valid step per line, finish at the right-hand side.')];
