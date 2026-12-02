// Period 3 across the Periodic Table: configuration, group, usual ion (0620 8.1).
import { C, t, rect, arrow, key, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-arrangement-of-elements';
function fig() {
  const o = [];
  const els = [
    ['Na', '2,8,1', 'I', '1+', 'm'], ['Mg', '2,8,2', 'II', '2+', 'm'], ['Al', '2,8,3', 'III', '3+', 'm'], ['Si', '2,8,4', 'IV', 'none', 's'],
    ['P', '2,8,5', 'V', '3−', 'n'], ['S', '2,8,6', 'VI', '2−', 'n'], ['Cl', '2,8,7', 'VII', '1−', 'n'], ['Ar', '2,8,8', 'VIII', 'none', 'g'],
  ];
  const fill = { m: C.tealLight, s: C.cream, n: '#f3d9c8', g: '#e4e4e4' };
  const edge = { m: C.tealDark, s: C.olive, n: C.rust, g: C.muted };
  const x0 = 190, cw = 83, y0 = 150;
  o.push(t(450, 128, 'Period 3: three occupied shells (2,8,…)', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const labels = ['Element', 'Configuration', 'Group', 'Usual ion'];
  labels.forEach((l, i) => o.push(t(50, y0 + 36 + i * 66, l, { size: 17, weight: 700, fill: C.tealDark })));
  els.forEach(([s, cfg, g, ion, k], i) => {
    const x = x0 + i * cw;
    o.push(rect(x + 3, y0, cw - 6, 4 * 66 - 8, fill[k], edge[k], 2.5, 10));
    o.push(t(x + cw / 2, y0 + 46, s, { size: 30, weight: 700, anchor: 'middle', fill: edge[k] }));
    o.push(t(x + cw / 2, y0 + 112, cfg, { size: 18, anchor: 'middle' }));
    o.push(t(x + cw / 2, y0 + 178, g, { size: 20, weight: 700, anchor: 'middle' }));
    o.push(t(x + cw / 2, y0 + 244, ion, { size: 20, anchor: 'middle' }));
  });
  o.push(arrow(x0 + 20, 450, x0 + 8 * cw - 20, 450, { color: C.tealDark, marker: 'ahT' }));
  o.push(t(x0 + 4 * cw, 438, 'metal → non-metal, left to right', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(x0 + 4 * cw, 482, 'Oxides change from basic to acidic across the period.', { size: 16, anchor: 'middle', fill: C.muted }));
  key(o, 190, 526, C.tealLight, 'metals', { edge: C.tealDark });
  key(o, 310, 526, C.cream, 'silicon', { edge: C.olive });
  key(o, 430, 526, '#f3d9c8', 'non-metals', { edge: C.rust });
  key(o, 580, 526, '#e4e4e4', 'noble gas', { edge: C.muted });
  return done(o, 560, 'Reading Period 3 of the Periodic Table');
}
export const figures = [{
  name: '01-period-3-groups-and-ions', after: '## Metallic to non-metallic across a period', svg: fig(),
  alt: 'Period 3 elements with electronic configuration, group and usual ion: Na 2,8,1 Group I 1+; Mg 2,8,2 Group II 2+; Al 2,8,3 Group III 3+; Si 2,8,4 Group IV no usual ion; P 2,8,5 Group V 3-; S 2,8,6 Group VI 2-; Cl 2,8,7 Group VII 1-; Ar 2,8,8 Group VIII no usual ion. An arrow shows metal to non-metal from left to right.',
  caption: 'Period 3: the last number of the configuration is the group, and the ion charge follows from the group.' }];
