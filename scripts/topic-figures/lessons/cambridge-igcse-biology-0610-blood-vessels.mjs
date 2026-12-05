// Cambridge IGCSE Biology 0610 9.3: artery, vein and capillary in cross-section (lesson and notes agree).
import { C, svg, t, box, lab, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'blood-vessels';
export const facts = ['one cell thick', 'valves', 'thick', 'thin', 'wide', 'narrow'];

function body() {
  let s = '';
  const px = [30, 345, 660], pw = 270, py = 120, ph = 390;
  px.forEach((x) => { s += box(x, py, pw, ph, '#fff'); });
  const cy = 235, wall = '#e3b7b0';
  const cA = px[0] + pw / 2, cV = px[1] + pw / 2, cK = px[2] + pw / 2;
  // artery: round, thick wall, narrow lumen
  s += `<circle cx="${cA}" cy="${cy}" r="52" fill="${wall}" stroke="${C.ink}" stroke-width="2.5"/><circle cx="${cA}" cy="${cy}" r="18" fill="#fff" stroke="${C.ink}" stroke-width="2"/>`;
  s += lab(cA - 28, cy - 28, cA - 62, cy - 62, 'wall', { side: 'l', size: 17 }) + lab(cA + 6, cy + 6, cA + 56, cy + 52, 'lumen', { side: 'r', size: 17 });
  // vein: flattened, thin wall, wide lumen
  s += `<ellipse cx="${cV}" cy="${cy}" rx="64" ry="44" fill="${wall}" stroke="${C.ink}" stroke-width="2.5"/><ellipse cx="${cV}" cy="${cy}" rx="55" ry="35" fill="#fff" stroke="${C.ink}" stroke-width="2"/>`;
  s += lab(cV - 60, cy - 16, cV - 78, cy - 66, 'wall', { side: 'l', size: 17 }) + lab(cV + 10, cy + 8, cV + 58, cy + 62, 'lumen', { side: 'r', size: 17 });
  // capillary: tiny, wall one cell thick
  s += `<circle cx="${cK}" cy="${cy}" r="16" fill="${wall}" stroke="${C.ink}" stroke-width="2.5"/><circle cx="${cK}" cy="${cy}" r="9" fill="#fff" stroke="${C.ink}" stroke-width="2"/>`;
  s += lab(cK + 13, cy - 5, cK + 50, cy - 50, 'wall', { side: 'r', size: 17 }) + lab(cK + 2, cy + 3, cK + 50, cy + 50, 'lumen', { side: 'r', size: 17 });
  const rows = [
    ['Artery', ['Wall: thick', 'Lumen: narrow', 'Valves: no']],
    ['Vein', ['Wall: thin', 'Lumen: wide', 'Valves: yes']],
    ['Capillary', ['Wall: one cell thick', 'Lumen: very narrow', 'Valves: no']],
  ];
  const cx = [cA, cV, cK];
  rows.forEach(([name, lines], i) => {
    s += t(cx[i], 342, name, { size: 24, weight: 700, anchor: 'middle', fill: C.tealDark });
    lines.forEach((l, k) => { s += t(cx[i], 384 + k * 32, l, { size: 20, anchor: 'middle' }); });
  });
  s += t(480, 545, 'Cross-sections drawn for comparison; not to scale', { size: 17, anchor: 'middle', fill: C.muted });
  return s;
}
export const figures = [{
  name: '01-three-vessels', after: '## 9.3.1 Describing the three vessels',
  svg: svg(960, 580, 'Artery, vein and capillary', body()),
  alt: 'Three cross-sections of blood vessels, not to scale. An artery is round with a thick wall, a narrow lumen and no valves. A vein is flattened with a thin wall, a wide lumen and valves. A capillary is tiny, with a wall one cell thick, a very narrow lumen and no valves.',
  caption: 'Artery: thick wall, narrow lumen. Vein: thin wall, wide lumen, valves. Capillary: wall one cell thick.',
}];
