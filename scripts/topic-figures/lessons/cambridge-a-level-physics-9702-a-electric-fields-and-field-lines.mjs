import { C, svg, panel, t, rt, poly, ray, line, dot, make, chg, traceLine, headOn, clipBox, path } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-electric-fields-and-field-lines');
export { slug, figures };
{
  const W = 400, H = 270;
  const pn = (px, py, title) => panel(px, py, W, H) + t(px + W / 2, py + 30, title, { size: 19, weight: 700, anchor: 'middle' });
  const rad = (cx, cy, out) => {
    let s = '';
    for (let k = 0; k < 12; k++) {
      const a = (k * Math.PI) / 6, c = Math.cos(a), sn = Math.sin(a);
      const [r1, r2] = [30, 92];
      s += out ? ray(cx + c * r1, cy + sn * r1, cx + c * r2, cy + sn * r2, C.ink, 3) : ray(cx + c * r2, cy + sn * r2, cx + c * r1, cy + sn * r1, C.ink, 3);
    }
    return s;
  };
  const lines = (cx, cy, charges, fromIdx, angs, sgn = 1) => {
    const box = [cx - 190, cy - 100, cx + 190, cy + 100];
    let s = '';
    for (const i of fromIdx) {
      const c = charges[i];
      for (const a of angs) {
        const pts = traceLine(charges.map((q) => ({ x: q.x, y: q.y, q: q.q })), c.x + 16 * Math.cos(a), c.y + 16 * Math.sin(a), sgn, box, 3);
        if (pts.length < 8) continue;
        s += poly(pts, C.ink, 2.5) + (pts.length > 24 ? headOn(pts, Math.min(26, Math.floor(pts.length * 0.5)), C.ink, 14) : '');
      }
    }
    return clipBox(cx - 190, cy - 100, 380, 200, s, 'cl' + Math.round(cx * 7 + cy));
  };
  let b = '';
  // panel 1: isolated +
  b += pn(40, 110, 'Isolated + charge') + rad(240, 270, true) + chg(240, 270, 1);
  b += pn(460, 110, 'Isolated − charge') + rad(660, 270, false) + chg(660, 270, -1);
  // panel 3: + and −
  const pm = [{ x: 150, y: 600, q: 1 }, { x: 330, y: 600, q: -1 }];
  const A = [-1.2, -0.8, -0.4, 0.4, 0.8, 1.2, Math.PI - 0.4 + 0.0, Math.PI + 0.4, Math.PI - 0.9, Math.PI + 0.9, 0, Math.PI];
  const angs = [-2.6, -2.1, -1.57, -1.0, -0.4, 0, 0.4, 1.0, 1.57, 2.1, 2.6, Math.PI];
  b += pn(40, 410, 'Equal + and −');
  b += lines(240, 570, [{ x: 170, y: 570, q: 1 }, { x: 310, y: 570, q: -1 }], [0], angs) + chg(170, 570, 1) + chg(310, 570, -1);
  b += pn(460, 410, 'Equal + and +') + t(660, 685 + 0, '', {});
  const pp = [{ x: 550, y: 570, q: 1 }, { x: 770, y: 570, q: 1 }];
  const angs2 = [-2.9, -2.4, -1.9, -1.45, -1.0, -0.5, 0.5, 1.0, 1.45, 1.9, 2.4, 2.9, -0.2, 0.2, Math.PI - 0.2, Math.PI + 0.2];
  // for the + + pair draw lines from each charge, skipping seeds that head into the middle
  const seedsL = angs2.filter((a) => Math.cos(a) < 0.95 && !(Math.abs(Math.cos(a)) > 0.97));
  b += lines(660, 570, pp, [0, 1], seedsL.filter((a) => true));
  b += chg(550, 570, 1) + chg(770, 570, 1);
  b += `<circle cx="660" cy="570" r="6" fill="#fff" stroke="${C.rust}" stroke-width="3"/>` + t(660, 598, 'neutral', { size: 14, weight: 700, anchor: 'middle', fill: C.rust }) + t(660, 614, 'point', { size: 14, weight: 700, anchor: 'middle', fill: C.rust });
  b += t(450, 720, 'Lines start on +, end on − (or at infinity), never cross; closer lines mean a stronger field.', { size: 17, fill: C.muted, anchor: 'middle' });
  add('01-field-patterns',
    svg(900, 750, 'Electric field line patterns', b),
    'Four field-line patterns. An isolated positive charge has radial lines pointing outward. An isolated negative charge has radial lines pointing inward. Equal positive and negative charges have curved lines running from the positive to the negative charge, densest between them. Two equal positive charges have lines that bend away from each other with a neutral point midway between them.',
    'Field lines show the direction of the force on a positive charge: out from + charges, in towards − charges, never crossing, with a neutral point midway between two equal like charges.',
    '### Patterns you should be able to draw');
}
