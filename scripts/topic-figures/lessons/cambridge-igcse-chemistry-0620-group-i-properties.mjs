// Group I melting points and reaction with water (0620 8.2).
import { C, t, rect, panel, arrow, wtext, key, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-group-i-properties';
function fig() {
  const o = [];
  o.push(panel(40, 100, 430, 520));
  o.push(t(255, 136, 'Melting point down the group', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const x0 = 100, y0 = 500, sc = 1.6;
  o.push(`<line x1="${x0}" y1="${y0}" x2="${x0}" y2="190" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
  o.push(`<line x1="${x0}" y1="${y0}" x2="440" y2="${y0}" stroke="${C.ink}" stroke-width="3"/>`);
  [0, 100, 200].forEach((v) => { const y = y0 - v * sc; o.push(`<line x1="${x0 - 6}" y1="${y}" x2="${x0}" y2="${y}" stroke="${C.ink}" stroke-width="2.5"/>`); o.push(t(x0 - 12, y + 5, String(v), { size: 15, anchor: 'end' })); });
  o.push(t(x0 + 6, 166, 'melting point / °C', { size: 15, weight: 700 }));
  const data = [['Li', 181, C.teal], ['Na', 98, C.teal], ['K', 63, C.teal], ['Rb', 39, C.cream], ['Cs', 28, C.cream]];
  data.forEach(([n, v, f], i) => {
    const x = x0 + 22 + i * 64, h = v * sc;
    o.push(rect(x, y0 - h, 44, h, f, C.ink, 2.5, 2));
    o.push(t(x + 22, y0 - h - 8, String(v), { size: 16, weight: 700, anchor: 'middle' }));
    o.push(t(x + 22, y0 + 24, n, { size: 18, weight: 700, anchor: 'middle' }));
  });
  key(o, 70, 560, C.cream, 'Rb and Cs: values from the prediction table', { size: 15 });
  // right panel
  o.push(panel(490, 100, 370, 520));
  o.push(t(675, 136, 'Reaction with cold water', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const rows = [['Li', 'floats, fizzes steadily, slowly disappears'], ['Na', 'floats, melts into a ball, darts about, fizzes rapidly'], ['K', 'floats, melts, fizzes violently; hydrogen burns with a lilac flame']];
  rows.forEach(([n, d], i) => {
    const y = 160 + i * 98;
    o.push(rect(510, y, 310, 88, C.tealLight, C.panelEdge, 2, 10));
    o.push(t(526, y + 52, n, { size: 28, weight: 700, fill: C.tealDark }));
    wtext(o, 580, y + 34, d, 230, { size: 16 });
  });
  o.push(`<text transform="rotate(-90 852 300)" x="852" y="300" font-size="15" font-weight="700" text-anchor="middle" fill="${C.rust}">reactivity increases</text>`);
  o.push(arrow(835, 160, 835, 440, { color: C.rust, marker: 'ahR', w: 3 }));
  o.push(t(675, 478, '2Na + 2H₂O → 2NaOH + H₂', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(t(675, 510, 'metal + water → metal hydroxide + hydrogen', { size: 16, anchor: 'middle', fill: C.muted }));
  wtext(o, 675, 538, 'Down the group the melting point decreases and the reactivity increases (arrow).', 330, { size: 16, anchor: 'middle', weight: 700 });
  return done(o, 650, 'Group I: lithium, sodium and potassium');
}
export const figures = [{
  name: '01-group-i-melting-points-and-water', after: '## The three trends', svg: fig(),
  alt: 'A bar chart of Group I melting points: lithium 181 degrees Celsius, sodium 98, potassium 63, with rubidium 39 and caesium 28 from the prediction table, decreasing down the group. Beside it, reactions with cold water: lithium floats, fizzes steadily and slowly disappears; sodium floats, melts into a ball, darts about and fizzes rapidly; potassium floats, melts and fizzes violently with a lilac flame. Reactivity increases down the group. 2Na plus 2H2O gives 2NaOH plus H2.',
  caption: 'Down Group I the melting point decreases and the reaction with water becomes more vigorous.' }];
