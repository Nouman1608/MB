// IB AA 4.11 conditional probability and independence: notes' self-test 9-10 (class of 30, French and Spanish).
import { C, S, ibfig, t, line, rect, panel, halo, ck, near } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-4-11';
const nF = 12, nFS = 4, nNF = 18, nNFS = 6, N = 30;
ck(nF + nNF, N);
const pF = nF / N, pSF = nFS / nF, pSNF = nNFS / nNF;
ck(pSF, 1 / 3); ck(pSNF, 1 / 3);
const pS = (nFS + nNFS) / N; ck(pS, 1 / 3);
ck(pSF, pS); ck(pSNF, pS); // independent
const joint = [nFS, nF - nFS, nNFS, nNF - nNFS]; ck(joint.reduce((a, b) => a + b, 0), N);
// tree
let o = panel(20, 110, 520, 400, '#ffffff');
const rx = 60, ry = 310, mx = 250, ex = 440;
const mids = [[mx, 210, 'F'], [mx, 410, 'F′']];
const leaves = [[ex, 160, 'S', 'F, S'], [ex, 260, 'S′'], [ex, 360, 'S'], [ex, 460, 'S′']];
const br = (x1, y1, x2, y2) => line(x1, y1, x2, y2, C.ink, 3);
mids.forEach((m) => { o += br(rx, ry, m[0], m[1]); });
leaves.forEach((l, i) => { const m = mids[i < 2 ? 0 : 1]; o += br(m[0], m[1], l[0], l[1]); });
const dotc = (x, y, s) => `<circle cx="${x}" cy="${y}" r="20" fill="${C.cream}" stroke="${C.ink}" stroke-width="2.5"/>` + t(x, y + 6, s, { size: 18, weight: 700, anchor: 'middle' });
o += `<circle cx="${rx}" cy="${ry}" r="6" fill="${C.ink}"/>`;
mids.forEach((m) => { o += dotc(m[0], m[1], m[2]); });
leaves.forEach((l) => { o += dotc(l[0], l[1], l[2]); });
const lab = (x, y, s, col = C.ink) => halo(x, y, s, { size: 18, weight: 700, anchor: 'middle', fill: col });
o += lab(140, 240, '12/30', C.tealDark) + lab(140, 400, '18/30', C.tealDark);
o += lab(335, 175, '4/12', C.rust) + lab(335, 255, '8/12', C.rust);
o += lab(335, 375, '6/18', C.rust) + lab(335, 455, '12/18', C.rust);
const jt = [['4/30'], ['8/30'], ['6/30'], ['12/30']];
leaves.forEach((l, i) => { o += t(l[0] + 30, l[1] + 6, jt[i][0], { size: 18 }); });
o += t(470, 132, 'joint probability', { size: 15, anchor: 'middle', fill: C.muted });
// table
const tx = 570, ty = 170, cw = 80, rh = 52;
o += panel(550, 110, 330, 400, '#ffffff');
o += t(715, 140, 'Counts (class of 30)', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark });
const hdr = ['', 'S', 'S′', 'Total'];
const rows = [['F', 4, 8, 12], ['F′', 6, 12, 18], ['Total', 10, 20, 30]];
hdr.forEach((h, j) => { o += t(tx + 50 + j * 68, ty + 6, h, { size: 17, weight: 700, anchor: 'middle' }); });
rows.forEach((r, i) => { r.forEach((c, j) => {
  const cx = tx + 50 + j * 68, cy = ty + 52 + i * 56;
  if (j > 0) o += rect(cx - 30, cy - 28, 60, 44, i === 2 || j === 3 ? '#eef3f2' : '#ffffff', C.panelEdge, 2, 4);
  o += t(cx, cy, String(c), { size: 18, weight: j === 0 ? 700 : 400, anchor: 'middle' });
}); });
ck(rows[0][1] + rows[1][1], 10); ck(rows[0][2] + rows[1][2], 20);
o += t(715, 400, 'P(S | F) = 4/12 = 1/3', { size: 17, anchor: 'middle' });
o += t(715, 430, 'P(S | F′) = 6/18 = 1/3', { size: 17, anchor: 'middle' });
o += t(715, 462, 'P(S) = 10/30 = 1/3', { size: 17, anchor: 'middle' });
o += t(715, 494, 'All equal: independent', { size: 17, weight: 700, anchor: 'middle', fill: C.rust });
export const figures = [ibfig('01-independence-tree', '## Independence, formally',
  S(540, 'Independence: the same 1/3 on both branches', o),
  'A tree diagram and a table for a class of 30. Of 12 French students, 4 study Spanish (1/3); of 18 not studying French, 6 study Spanish (1/3). Both equal P(Spanish) = 10/30 = 1/3, so the events are independent.',
  'Class of 30: P(S | F) = 4/12 = 1/3 and P(S | F′) = 6/18 = 1/3, both equal to P(S) = 10/30, so the events are independent.')];
