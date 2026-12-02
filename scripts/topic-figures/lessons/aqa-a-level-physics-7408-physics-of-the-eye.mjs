import { C, svg, panel, t, tl, line, dash, dot, ray, box, make } from '../aqa-a-physics-helpers.mjs';
const { slug, figures, add } = make('aqa-a-level-physics-7408-physics-of-the-eye');
export { slug, figures };

// 01 myopia and its correction
{
  const xl = 400, xr = 640, fe = 152; // eye lens, retina, focal length of the eye lens
  const uu = 1 / (1 / fe - 1 / (xr - xl)), xv = xl - uu; // virtual object that the diverging lens must supply
  const lens = (x, cy, h, conv = true) => {
    let s = line(x, cy - h, x, cy + h, C.ink, 4);
    if (conv) s += `<polygon points="${x},${cy - h - 4} ${x - 8},${cy - h + 14} ${x + 8},${cy - h + 14}" fill="${C.ink}"/><polygon points="${x},${cy + h + 4} ${x - 8},${cy + h - 14} ${x + 8},${cy + h - 14}" fill="${C.ink}"/>`;
    else s += `<polygon points="${x},${cy - h + 4} ${x - 8},${cy - h - 14} ${x + 8},${cy - h - 14}" fill="${C.ink}"/><polygon points="${x},${cy + h - 4} ${x - 8},${cy + h + 14} ${x + 8},${cy + h + 14}" fill="${C.ink}"/>`;
    return s;
  };
  const retina = (cy) => `<path d="M${xr + 10},${cy - 70} Q${xr - 14},${cy} ${xr + 10},${cy + 70}" fill="none" stroke="${C.tealDark}" stroke-width="6"/>`;
  let s = panel(30, 110, 840, 430);
  // row 1: uncorrected myopia
  {
    const cy = 220;
    s += t(60, 150, 'Myopia without a lens', { size: 18, weight: 700 });
    s += dash(110, cy, 700, cy, C.panelEdge, 2) + lens(xl, cy, 60) + retina(cy);
    const fx = xl + fe; // focus falls in front of the retina
    for (const h of [40, 0, -40]) {
      s += line(110, cy - h, xl, cy - h, C.rust, 3);
      s += line(xl, cy - h, fx, cy, C.rust, 3);
      s += line(fx, cy, xr - 4, cy + h * ((xr - fx) / (fx - xl)), C.rust, 3);
    }
    s += dot(fx, cy, C.mustard, 8);
    s += t(fx, cy + 84, 'image in front of the retina', { size: 16, weight: 700, anchor: 'middle' });
    s += t(xr + 36, cy - 50, 'retina', { size: 16, weight: 700, fill: C.tealDark });
  }
  // row 2: corrected with a diverging lens
  {
    const cy = 425, xd = 250;
    s += t(60, 345, 'Corrected with a diverging lens (negative P)', { size: 18, weight: 700 });
    s += dash(110, cy, 700, cy, C.panelEdge, 2) + lens(xd, cy, 55, false) + lens(xl, cy, 70) + retina(cy);
    for (const h of [40, 0, -40]) {
      const h2 = h * (xl - xv) / (xd - xv);
      s += line(110, cy - h, xd, cy - h, C.rust, 3) + line(xd, cy - h, xl, cy - h2, C.rust, 3) + line(xl, cy - h2, xr - 3, cy, C.rust, 3);
    }
    s += dot(xr - 3, cy, C.mustard, 8);
    s += t(xr - 3, cy + 90, 'image on the retina', { size: 16, weight: 700, anchor: 'middle' });
  }
  s += box(30, 555, 840, 90, ['Myopia: far point closer than infinity, so the image forms in front of the retina.', 'A diverging lens (negative power) moves the image back: P = −1/(far point).'], { size: 17, weight: 600, lh: 30 });
  add('01-myopia-correction',
    svg(900, 670, 'Myopia and its correction', s),
    'Two ray diagrams of an eye modelled as one converging lens in front of a retina. Top: in myopia, parallel rays from a distant object are focused to a point in front of the retina and then spread out, so the image on the retina is blurred. Bottom: a diverging lens placed in front of the eye spreads the rays slightly, so the eye lens focuses them exactly on the retina.',
    'In myopia the image forms in front of the retina; a diverging lens of negative power moves it back onto the retina.',
    '## Defects of vision and correction');
}
