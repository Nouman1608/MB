// Figure for OxfordAQA IGCSE Chemistry 9202, Nanoparticles: surface area to volume ratio for cubes of side 1, 10 and 100 nm.
import { C, t, tc, rect, lines, card, finish } from './_oaqa-igcse-chem-9202-helpers.mjs';
export const slug = 'oxfordaqa-igcse-chemistry-9202-nanoparticles';
function cube(o, x, y, s, fill, edge) {
  const d = Math.round(s * 0.35);
  o.push(`<polygon points="${x},${y} ${x + d},${y - d} ${x + s + d},${y - d} ${x + s},${y}" fill="${edge}" fill-opacity="0.35" stroke="${edge}" stroke-width="2.5" stroke-linejoin="round"/>`);
  o.push(`<polygon points="${x + s},${y} ${x + s + d},${y - d} ${x + s + d},${y + s - d} ${x + s},${y + s}" fill="${edge}" fill-opacity="0.55" stroke="${edge}" stroke-width="2.5" stroke-linejoin="round"/>`);
  o.push(rect(x, y, s, s, fill, edge, 2.5, 0));
}
function fig() {
  const o = []; const cw = 253, gap = 20, y0 = 100, h = 360;
  const data = [['1 nm', 36, '6 nm²', '1 nm³', '6'], ['10 nm', 64, '600 nm²', '1000 nm³', '0.6'], ['100 nm', 96, '60 000 nm²', '1 000 000 nm³', '0.06']];
  data.forEach(([side, s, sa, v, r], i) => {
    const x = 50 + i * (cw + gap);
    card(o, x, y0, cw, h, 'Side ' + side, [C.tealLight, C.cream, '#dfe9f6'][i], [C.tealDark, C.olive, C.blue][i]);
    cube(o, x + 50, y0 + 150 - s + 20 + 36, s, '#ffffff', [C.tealDark, C.olive, C.blue][i]);
    const ty = y0 + 215;
    o.push(t(x + 20, ty + 30, 'Surface area: ' + sa, { size: 16 }));
    o.push(t(x + 20, ty + 58, 'Volume: ' + v, { size: 16 }));
    o.push(t(x + 20, ty + 92, 'SA : V = ' + r + ' per nm', { size: 19, weight: 700, fill: [C.tealDark, C.olive, C.blue][i] }));
  });
  return finish(o, y0 + h, 'Smaller particles, larger surface area to volume ratio', ['For a cube of side L: SA = 6L², V = L³, so SA : V = 6 ÷ L. Side ÷ 10 means SA : V × 10. Cubes are not drawn to scale.']);
}
export const figures = [{
  name: '01-sa-to-v-cubes', after: '## Skill 2: surface area to volume ratio', svg: fig(),
  alt: 'Three cubes of side 1 nm, 10 nm and 100 nm, not drawn to scale. The 1 nm cube has surface area 6 nm², volume 1 nm³ and surface area to volume ratio 6 per nm. The 10 nm cube has surface area 600 nm², volume 1000 nm³ and ratio 0.6 per nm. The 100 nm cube has surface area 60 000 nm², volume 1 000 000 nm³ and ratio 0.06 per nm. For a cube of side L, SA = 6L², V = L³ and SA : V = 6 ÷ L, so dividing the side by 10 multiplies the ratio by 10.',
  caption: 'Dividing the side by 10 multiplies the surface area to volume ratio by 10.' }];
