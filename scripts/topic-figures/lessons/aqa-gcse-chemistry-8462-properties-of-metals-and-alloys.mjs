// Figure for AQA GCSE Chemistry 8462, Properties of metals and alloys: layers in a pure metal and in an alloy.
import { C, t, tc, circ, arrow, card, lines, finish } from './_aqa-gcse-chem-8462-helpers.mjs';
export const slug = 'aqa-gcse-chemistry-8462-properties-of-metals-and-alloys';
function fig() {
  const o = []; const y0 = 100, w = 390, h = 440, sp = 62, gy = y0 + 125;
  card(o, 50, y0, w, h, 'Pure metal', C.tealLight, C.tealDark);
  card(o, 460, y0, w, h, 'Alloy', '#f3d9c8', C.rust);
  const gx = (x) => x + 50;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) o.push(circ(gx(50) + c * sp, gy + r * 60, 20, C.tealLight, C.tealDark, 3));
  // alloy: one larger atom of a different size distorts the layers
  for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) {
    let dx = 0, dy = 0, rad = 20, fill = C.tealLight, edge = C.tealDark;
    if (r === 1 && c === 2) { rad = 27; fill = '#f3d9c8'; edge = C.rust; }
    else if (r === 1 && c === 1) dx = -6;
    else if (r === 1 && c === 3) dx = 6;
    else if (r === 0 && c === 2) dy = -8;
    else if (r === 2 && c === 2) dy = 8;
    o.push(circ(gx(460) + c * sp + dx, gy + r * 60 + dy, rad, fill, edge, 3));
  }
  o.push(arrow(gx(50) - 18, y0 + 64, gx(50) + 150, y0 + 64, { color: C.olive, marker: 'ahO', w: 4 }));
  o.push(t(gx(50) + 164, y0 + 70, 'slide', { size: 16, weight: 700, fill: C.olive }));
  o.push(t(gx(460) - 18, y0 + 70, 'layers cannot slide easily', { size: 16, weight: 700, fill: C.rust }));
  lines(o, 70, y0 + 300, ['• Atoms are all the same size', '• Regular layers', '• Layers slide easily', '• Soft: can be bent and shaped'], w - 40, { size: 17, lh: 1.5 });
  lines(o, 480, y0 + 300, ['• Atoms of different sizes', '• Distorted layers', '• Layers slide with difficulty', '• Harder'], w - 40, { size: 17, lh: 1.5 });
  return finish(o, y0 + h, 'Why alloys are harder than pure metals', ['Different-sized atoms distort the layers, so the layers cannot slide over each other easily.', 'Alloys are mixtures, not compounds. Brass: copper and zinc. Bronze: copper and tin. Steel: iron and a small amount of carbon.']);
}
export const figures = [{
  name: '01-pure-metal-alloy-layers', after: '## Why alloys are harder: distortion of the layers', svg: fig(),
  alt: 'Two panels of atoms in layers. Pure metal: all atoms the same size in regular layers, so the layers slide easily and the metal is soft and can be bent and shaped. Alloy: one larger atom of a different size distorts the layers, so the layers cannot slide easily and the alloy is harder. Alloys are mixtures, not compounds; examples are brass from copper and zinc, bronze from copper and tin, and steel from iron and a small amount of carbon.',
  caption: 'Pure metal layers slide easily; in an alloy, different-sized atoms distort the layers, so it is harder.' }];
