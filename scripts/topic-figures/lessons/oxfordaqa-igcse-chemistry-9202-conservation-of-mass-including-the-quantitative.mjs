// Figure for OxfordAQA IGCSE Chemistry 9202, Conservation of mass: when does the measured mass change?
import { C, t, tc, rect, line, arrow, lines, card, finish } from './_oaqa-igcse-chem-9202-helpers.mjs';
export const slug = 'oxfordaqa-igcse-chemistry-9202-conservation-of-mass-including-the-quantitative';
function fig() {
  const o = []; const cw = 253, gap = 20, y0 = 100, h = 380;
  const cards = [
    ['Stays the same', C.cream, C.olive, ['Two solutions form a precipitate in a beaker', 'Any reaction in a sealed container: nothing crosses the boundary']],
    ['Falls', '#f3d9c8', C.rust, ['A carbonate reacts with acid in an open flask', 'A gaseous product escapes into the air']],
    ['Rises', '#dfe9f6', C.blue, ['A metal is heated in air', 'A gas from the air joins the product, forming an oxide']],
  ];
  cards.forEach(([head, fill, edge, ls], i) => {
    const x = 50 + i * (cw + gap), cx = x + cw / 2;
    card(o, x, y0, cw, h, head, fill, edge);
    if (i === 0) { o.push(line(cx - 30, y0 + 90, cx + 30, y0 + 90, edge, 7)); o.push(line(cx - 30, y0 + 112, cx + 30, y0 + 112, edge, 7)); }
    if (i === 1) o.push(arrow(cx, y0 + 62, cx, y0 + 134, { color: edge, w: 8, marker: 'ahR' }));
    if (i === 2) o.push(arrow(cx, y0 + 134, cx, y0 + 62, { color: edge, w: 8, marker: 'ah' }));
    lines(o, x + 18, y0 + 188, ls.map((s) => '• ' + s), cw - 36, { size: 16, lh: 1.4 });
  });
  return finish(o, y0 + h, 'When does the measured mass change?', ['Atoms are rearranged, never created or destroyed. When the measured mass does change, a gas has crossed the boundary, and the change in mass equals the mass of gas that left or joined.']);
}
export const figures = [{
  name: '01-measured-mass-changes', after: '## Conservation of mass (3.6.1 c)', svg: fig(),
  alt: 'Three cards show how measured mass behaves. Stays the same, drawn as an equals sign: two solutions forming a precipitate in a beaker, or any reaction in a sealed container, because nothing crosses the boundary. Falls, drawn as a down arrow: a carbonate reacting with acid in an open flask, because a gaseous product escapes into the air. Rises, drawn as an up arrow: a metal heated in air, because a gas from the air joins the product to form an oxide. Atoms are never created or destroyed, and the change in mass equals the mass of gas that left or joined.',
  caption: 'Measured mass changes only when a gas escapes or joins in.' }];
