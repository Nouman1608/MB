// Figure for Edexcel IGCSE Chemistry 4CH1, Group 1 alkali metals: the reactivity trend.
import { C, t, arrow, rect, wrap, finish } from './_edexcel-igcse-chem-helpers.mjs';
export const slug = 'edexcel-igcse-chemistry-4ch1-group-1-alkali-metals';
function fig() {
  const o = []; let y = 100; const h = 106;
  const rows = [
    ['Lithium, Li', '2,1', 'Fizzes steadily', 'Tarnishes slowly', C.tealLight, C.tealDark],
    ['Sodium, Na', '2,8,1', 'Fizzes rapidly, melts into a ball', 'Tarnishes quickly', C.cream, C.olive],
    ['Potassium, K', '2,8,8,1', 'Violent; lilac flame; may spark', 'Tarnishes almost at once', '#f3d9c8', C.rust],
  ];
  rows.forEach(([n, cfg, w, a, fill, edge]) => {
    o.push(rect(130, y, 720, h, fill, edge, 3, 12));
    o.push(t(150, y + 42, n, { size: 21, weight: 700, fill: edge }));
    o.push(t(150, y + 74, 'Electrons: ' + cfg, { size: 16, fill: C.muted }));
    o.push(t(350, y + 34, 'With water', { size: 15, weight: 700, fill: C.muted }));
    wrap(w, 17, 220).forEach((l, i) => o.push(t(350, y + 60 + i * 23, l, { size: 17 })));
    o.push(t(620, y + 34, 'In air', { size: 15, weight: 700, fill: C.muted }));
    wrap(a, 17, 200).forEach((l, i) => o.push(t(620, y + 60 + i * 23, l, { size: 17 })));
    y += h + 14;
  });
  o.push(arrow(70, 112, 70, y - 24, { color: C.rust, marker: 'ahR', w: 4 }));
  o.push(`<text transform="translate(52 ${Math.round((100 + y) / 2)}) rotate(-90)" text-anchor="middle" font-size="18" font-weight="700" fill="${C.rust}">reactivity increases</text>`);
  return finish(o, y - 14, 'Reactivity down Group 1', ['Down the group there are more shells and more shielding, so the outer electron is held less strongly and is lost more easily (Paper 2 only).']);
}
export const figures = [{
  name: '01-group-1-trend', after: '## Differences as evidence of the trend (2.2)', svg: fig(),
  alt: 'Three rows going down Group 1 with an arrow showing reactivity increases. Lithium, electrons 2,1: fizzes steadily with water and tarnishes slowly in air. Sodium, electrons 2,8,1: fizzes rapidly and melts into a ball with water, and tarnishes quickly in air. Potassium, electrons 2,8,8,1: violent with water with a lilac flame and possible sparks, and tarnishes almost at once in air. Down the group there are more shells and more shielding, so the outer electron is lost more easily.',
  caption: 'Reactivity of the alkali metals increases down the group.' }];
