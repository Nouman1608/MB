// Figure for OxfordAQA IGCSE Chemistry 9202, Solids, liquids and gases: names of the changes of state.
import { C, t, tc, rect, line, arrow, circ, finish } from './_oaqa-igcse-chem-9202-helpers.mjs';
export const slug = 'oxfordaqa-igcse-chemistry-9202-solids-liquids-and-gases';
function fig() {
  const o = []; const w = 170, y = 200, h = 230, xs = [40, 360, 680];
  const names = ['Solid', 'Liquid', 'Gas'], cols = [[C.tealLight, C.tealDark], ['#dfe9f6', C.blue], [C.cream, C.olive]];
  const txt = [['Regular arrangement,', 'touching', 'Vibrate in place'], ['Random arrangement,', 'touching', 'Slide past each other'], ['Random, far apart', 'Fast, in all directions']];
  xs.forEach((x, i) => {
    o.push(rect(x, y, w, h, cols[i][0], cols[i][1], 3, 14));
    o.push(tc(x + w / 2, y + 32, names[i], { size: 21, weight: 700, fill: cols[i][1] }));
    const cx = x + w / 2, cy = y + 100;
    if (i === 0) for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) o.push(circ(cx - 45 + c * 30, cy - 45 + r * 30, 11, '#ffffff', C.ink, 2));
    if (i === 1) [[-48, -40], [-20, -44], [10, -42], [38, -36], [-40, -14], [-12, -16], [20, -10], [48, -8], [-44, 14], [-16, 12], [14, 18], [42, 20], [-30, 40], [0, 44], [30, 44]].forEach(([dx, dy]) => o.push(circ(cx + dx, cy + dy, 11, '#ffffff', C.ink, 2)));
    if (i === 2) [[-55, -40], [20, -50], [52, -10], [-30, 0], [10, 20], [-58, 40], [40, 48]].forEach(([dx, dy]) => o.push(circ(cx + dx, cy + dy, 10, '#ffffff', C.ink, 2)));
    txt[i].forEach((s, j) => o.push(tc(cx, y + 176 + j * 20, s, { size: 14 })));
  });
  const lab = (x, yy, s, col) => tc(x, yy, s, { size: 16, weight: 700, fill: col });
  // solid <-> liquid
  o.push(arrow(216, 265, 354, 265, { color: C.rust, marker: 'ahR' })); o.push(lab(285, 250, 'melting', C.rust));
  o.push(arrow(354, 340, 216, 340, { color: C.blue, marker: 'ah' })); o.push(lab(285, 366, 'freezing', C.blue));
  // liquid <-> gas
  o.push(arrow(536, 265, 674, 265, { color: C.rust, marker: 'ahR' })); o.push(lab(605, 232, 'boiling /', C.rust)); o.push(lab(605, 250, 'evaporating', C.rust));
  o.push(arrow(674, 340, 536, 340, { color: C.blue, marker: 'ah' })); o.push(lab(605, 366, 'condensing', C.blue));
  // sublimation
  o.push(line(125, y - 2, 125, 150, C.rust, 3.5)); o.push(line(125, 150, 765, 150, C.rust, 3.5)); o.push(arrow(765, 150, 765, y - 6, { color: C.rust, marker: 'ahR' }));
  o.push(lab(445, 140, 'sublimation (solid to gas)', C.rust));
  o.push(rect(50, 452, 800, 44, '#ffffff', C.panelEdge, 2, 10));
  o.push(line(70, 474, 110, 474, C.rust, 4)); o.push(t(120, 480, 'Energy taken in', { size: 16 }));
  o.push(line(300, 474, 340, 474, C.blue, 4)); o.push(t(350, 480, 'Energy given out (freezing, condensing)', { size: 16 }));
  return finish(o, 496, 'Changes of state', ['Evaporation happens at the surface below the boiling point; boiling happens throughout the liquid at the boiling point.']);
}
export const figures = [{
  name: '01-changes-of-state', after: '## Naming the inter-conversions', svg: fig(),
  alt: 'Three boxes show the states of matter. Solid: regular arrangement, particles touching and vibrating in place. Liquid: random arrangement, particles touching and sliding past each other. Gas: random arrangement, particles far apart and moving fast in all directions. Arrows between them name the changes: solid to liquid is melting and liquid to solid is freezing; liquid to gas is boiling or evaporating and gas to liquid is condensing; solid directly to gas is sublimation. Melting, boiling, evaporating and sublimation take in energy; freezing and condensing give out energy.',
  caption: 'Melting, boiling, evaporating and sublimation take in energy; freezing and condensing give it out.' }];
