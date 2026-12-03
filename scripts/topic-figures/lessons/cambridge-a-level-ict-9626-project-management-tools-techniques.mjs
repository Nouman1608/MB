import { svg } from '../style.mjs';
import { C, W, T, tc, arrow } from './_cambridge-a-ict-helpers.mjs';

export const slug = 'cambridge-a-level-ict-9626-project-management-tools-techniques';

const NW = 170, NH = 128;
function node(x, y, name, dur, es, ef, ls, lf, fl, crit) {
  const edge = crit ? C.rust : C.tealDark;
  let s = `<rect x="${x}" y="${y}" width="${NW}" height="${NH}" rx="10" fill="${C.panel}" stroke="${edge}" stroke-width="${crit ? 4 : 2.5}"/>`;
  s += `<line x1="${x}" y1="${y + 34}" x2="${x + NW}" y2="${y + 34}" stroke="${C.panelEdge}" stroke-width="2"/><line x1="${x}" y1="${y + NH - 34}" x2="${x + NW}" y2="${y + NH - 34}" stroke="${C.panelEdge}" stroke-width="2"/>`;
  s += `<line x1="${x + NW / 2}" y1="${y}" x2="${x + NW / 2}" y2="${y + 34}" stroke="${C.panelEdge}" stroke-width="2"/><line x1="${x + NW / 2}" y1="${y + NH - 34}" x2="${x + NW / 2}" y2="${y + NH}" stroke="${C.panelEdge}" stroke-width="2"/>`;
  s += T(x + NW / 4, y + 24, `ES ${es}`, { size: 16, anchor: 'middle' }) + T(x + 3 * NW / 4, y + 24, `EF ${ef}`, { size: 16, anchor: 'middle' });
  s += T(x + NW / 4, y + NH - 10, `LS ${ls}`, { size: 16, anchor: 'middle' }) + T(x + 3 * NW / 4, y + NH - 10, `LF ${lf}`, { size: 16, anchor: 'middle' });
  s += T(x + NW / 2, y + 62, `${name} (${dur} days)`, { size: 18, weight: 700, anchor: 'middle' });
  s += T(x + NW / 2, y + 84, `float ${fl}`, { size: 16, anchor: 'middle', fill: crit ? C.rust : C.muted });
  return s;
}
let b = tc(450, 112, ['Top row: ES (earliest start), EF (earliest finish). Bottom row: LS (latest start), LF (latest finish).'], { size: 16, fill: C.muted });
const yQ = 140, yR = 380, yP = 260;
b += node(20, yP, 'P', 2, 0, 2, 0, 2, 0, true);
b += node(330, yQ, 'Q', 5, 2, 7, 2, 7, 0, true);
b += node(330, yR, 'R', 3, 2, 5, 4, 7, 2, false);
b += node(640, yP, 'S', 4, 7, 11, 7, 11, 0, true);
b += arrow(192, yP + 50, 328, yQ + 64, { color: C.rust, marker: 'ahR', w: 3.5 });
b += arrow(192, yP + 78, 328, yR + 64, { w: 3 });
b += arrow(502, yQ + 64, 638, yP + 50, { color: C.rust, marker: 'ahR', w: 3.5 });
b += arrow(502, yR + 64, 638, yP + 78, { w: 3 });
b += tc(450, 546, [['Critical path (float 0, outlined in red): P, Q, S = 2 + 5 + 4 = 11 days', { weight: 700, fill: C.rust }], ['R has float 2 (LS 4 − ES 2), so it can slip 2 days without delaying the project.', { fill: C.ink }]], { size: 17 }, 26);

export const figures = [{
  name: '01-pert-mini-example',
  after: '## PERT charts and the critical path method',
  svg: svg(W, 600, 'A PERT network with float', b),
  alt: 'A network of four tasks. P (2 days) is followed by Q (5 days) and R (3 days) in parallel, and both lead to S (4 days). Forward pass: P earliest start 0 finish 2; Q 2 to 7; R 2 to 5; S 7 to 11. Backward pass: S latest start 7; Q latest start 2; R latest start 4; P latest start 0. Float is 0 for P, Q and S, which form the critical path of 11 days, and 2 for R.',
  caption: 'P, Q, S is the critical path (2 + 5 + 4 = 11 days, float 0). R has float 2, so it can slip 2 days without delaying the project.',
}];
