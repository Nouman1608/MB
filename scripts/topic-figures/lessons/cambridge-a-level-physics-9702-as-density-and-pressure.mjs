import { C, svg, panel, t, rt, poly, ray, dash, dot, line, make, rect, tag } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-as-density-and-pressure');
export { slug, figures };
{
  let b = panel(30, 100, 840, 430);
  b += t(450, 138, 'Why upthrust exists: pressure is greater at the bottom face', { size: 19, weight: 700, anchor: 'middle' });
  b += rect(50, 175, 800, 335, '#dce9e7', C.panelEdge, 2);
  b += line(50, 175, 850, 175, C.blue, 4) + t(840, 165, 'liquid surface', { size: 15, weight: 700, anchor: 'end', fill: C.blue });
  b += rect(400, 255, 140, 130, C.sand, C.olive, 3.5);
  b += t(470, 316, 'cuboid', { size: 15, weight: 700, anchor: 'middle' }) + t(470, 338, 'face area A', { size: 15, weight: 700, anchor: 'middle' });
  b += ray(470, 202, 470, 250, C.rust, 4.5) + ray(470, 462, 470, 390, C.rust, 4.5);
  b += rt(486, 232, 'top: ρgh_{1}A, downwards', { size: 16, weight: 700, fill: C.rust });
  b += rt(486, 440, 'bottom: ρgh_{2}A, upwards', { size: 16, weight: 700, fill: C.rust });
  b += ray(340, 320, 396, 320, C.blue, 3) + ray(600, 320, 544, 320, C.blue, 3);
  b += t(616, 316, 'forces on the', { size: 15, fill: C.blue, weight: 700 }) + t(616, 336, 'sides cancel', { size: 15, fill: C.blue, weight: 700 });
  b += ray(350, 178, 350, 252, C.ink, 2.5) + ray(350, 252, 350, 178, C.ink, 2.5) + dash(350, 255, 398, 255, C.muted, 2);
  b += rt(338, 222, 'h_{1}', { size: 17, weight: 700, anchor: 'end' });
  b += ray(280, 178, 280, 382, C.ink, 2.5) + ray(280, 382, 280, 178, C.ink, 2.5) + dash(280, 385, 398, 385, C.muted, 2);
  b += rt(268, 290, 'h_{2}', { size: 17, weight: 700, anchor: 'end' });
  b += rt(450, 492, 'net upward force = ρg(h_{2} − h_{1})A = ρgV', { size: 17, weight: 700, anchor: 'middle' });
  add('01-upthrust-pressure-difference',
    svg(900, 560, 'Upthrust from a pressure difference', b),
    'A cuboid fully under a liquid surface. A downward force on its top face and a larger upward force on its bottom face are shown, with depths h1 and h2 measured from the surface. Horizontal forces on the sides are equal and opposite.',
    'The bottom face is deeper than the top face, so the upward force on it exceeds the downward force on the top; the sides cancel in pairs and the net upward force is ρg(h₂ − h₁)A = ρgV.',
    '## Upthrust from a pressure difference');
}
