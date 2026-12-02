// Figure for AQA GCSE Chemistry 8462, Using materials: the three-tube experiment on the conditions for rusting.
import { C, t, tc, rect, circ, tube, card, lines, finish } from './_aqa-gcse-chem-8462-helpers.mjs';
export const slug = 'aqa-gcse-chemistry-8462-using-materials';
function nail(o, cx, y1, y2, rusty) {
  o.push(`<line x1="${cx}" y1="${y1}" x2="${cx}" y2="${y2}" stroke="#7d8590" stroke-width="7" stroke-linecap="round"/>`);
  o.push(rect(cx - 11, y1 - 6, 22, 8, '#7d8590', C.ink, 1.5, 2));
  if (rusty) { o.push(`<line x1="${cx}" y1="${y1 + 70}" x2="${cx}" y2="${y2}" stroke="${C.rust}" stroke-width="9" stroke-linecap="round"/>`); }
}
function fig() {
  const o = []; const y0 = 100, w = 255, h = 470, xs = [50, 322, 595];
  const heads = [['Tube 1', '#f3d9c8', C.rust], ['Tube 2', '#dfe9f6', C.blue], ['Tube 3', C.cream, C.olive]];
  heads.forEach(([hd, fill, edge], i) => card(o, xs[i], y0, w, h, hd, fill, edge));
  const ty = y0 + 88, th = 200, tw = 80;
  // tube 1: nail in water, open to air
  let cx = xs[0] + w / 2; o.push(tube(cx - tw / 2, ty, tw, th, '#bcd7ee', 80)); nail(o, cx, ty + 20, ty + 150, true);
  o.push(tc(cx, ty - 12, 'open to the air', { size: 15 }));
  // tube 2: boiled water with a layer of oil
  cx = xs[1] + w / 2; o.push(tube(cx - tw / 2, ty, tw, th, '#bcd7ee', 80)); o.push(rect(cx - tw / 2 + 2, ty + 80, tw - 4, 16, '#e4c76a', '#e4c76a', 1, 0));
  nail(o, cx, ty + 40, ty + 170, false); o.push(tc(cx, ty - 12, 'boiled water, oil layer', { size: 15 }));
  // tube 3: sealed, calcium chloride at the bottom, nail hanging from the bung
  cx = xs[2] + w / 2; o.push(tube(cx - tw / 2, ty, tw, th, null, 0));
  o.push(rect(cx - tw / 2 - 4, ty - 14, tw + 8, 20, C.rockDark, C.ink, 2.5, 4));
  nail(o, cx, ty + 12, ty + 110, false);
  for (let k = 0; k < 7; k++) o.push(circ(cx - 26 + k * 9, ty + th - 22 - (k % 2) * 8, 5, '#ffffff', C.muted, 1.5));
  o.push(tc(cx, ty - 28, 'sealed with a bung', { size: 15 }));
  const res = [['Air and water', 'Rusts'], ['Water but no air', 'No rust'], ['Air but no water', 'No rust']];
  res.forEach(([a, b], i) => { o.push(tc(xs[i] + w / 2, y0 + 372, a, { size: 17, weight: 700 })); o.push(tc(xs[i] + w / 2, y0 + 404, b, { size: 22, weight: 700, fill: heads[i][2] })); });
  o.push(tc(xs[2] + w / 2, ty + th + 24, 'calcium chloride', { size: 14, fill: C.muted }));
  return finish(o, y0 + h, 'What does iron need to rust?', ['Both air (oxygen) and water are needed. Calcium chloride absorbs moisture; oil stops air dissolving back into boiled water.']);
}
export const figures = [{
  name: '01-rusting-experiment', after: '### Experiment to show the conditions for rusting', svg: fig(),
  alt: 'Three test tubes, each with an iron nail. Tube 1: nail in water, open to the air, with air and water: the nail rusts. Tube 2: nail in boiled water with a layer of oil on top, so water but no air: no rust. Tube 3: nail in a sealed tube with calcium chloride, so air but no water: no rust. Both air (oxygen) and water are needed for rusting.',
  caption: 'Rusting needs both air and water: only the nail in tube 1 rusts.' }];
