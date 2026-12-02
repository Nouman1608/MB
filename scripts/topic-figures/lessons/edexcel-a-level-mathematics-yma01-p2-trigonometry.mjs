// Figure for Edexcel IAL Maths YMA01 P2, Trigonometry: the notes' signs by quadrant (degrees).
import { C, W, fig, t, arrow, line, rect } from './_edexcel-a-maths-helpers.mjs';
export const slug = 'edexcel-a-level-mathematics-yma01-p2-trigonometry';

function quadrants() {
  const cx = 450, cy = 400, w = 300, h = 250;
  const o = [];
  const q = [
    // x, y, fill, name, range, positive
    [cx, cy - h, C.tealLight, 'First quadrant', '0° to 90°', 'sin, cos, tan'],
    [cx - w, cy - h, C.cream, 'Second quadrant', '90° to 180°', 'sin only'],
    [cx - w, cy, C.tealLight, 'Third quadrant', '180° to 270°', 'tan only'],
    [cx, cy, C.cream, 'Fourth quadrant', '270° to 360°', 'cos only'],
  ];
  q.forEach(([x, y, fill, name, range, pos]) => {
    o.push(rect(x, y, w, h, fill, C.panelEdge, 2.5, 0));
    const mx = x + w / 2;
    o.push(t(mx, y + 72, name, { size: 22, weight: 700, anchor: 'middle' }));
    o.push(t(mx, y + 108, range, { size: 20, anchor: 'middle', fill: C.muted }));
    o.push(t(mx, y + 168, 'positive:', { size: 18, anchor: 'middle', fill: C.muted }));
    o.push(t(mx, y + 204, pos, { size: 26, weight: 700, anchor: 'middle', fill: C.tealDark }));
  });
  o.push(arrow(cx - w - 30, cy, cx + w + 50, cy, { w: 3.5 }));
  o.push(arrow(cx, cy + h + 30, cx, cy - h - 36, { w: 3.5 }));
  o.push(t(cx + w + 12, cy + 34, '0° / 360°', { size: 18, weight: 700 }));
  o.push(t(cx - w - 10, cy - 12, '180°', { size: 18, weight: 700, anchor: 'end' }));
  o.push(t(cx + 12, cy - h - 26, '90°', { size: 18, weight: 700 }));
  o.push(t(cx + 12, cy + h + 26, '270°', { size: 18, weight: 700 }));
  return fig(cy + h + 70, 'Signs of sin, cos and tan by quadrant', o.join('\n'), 'Angles measured anticlockwise from the positive x-axis, in degrees');
}

export const figures = [
  { name: '01-signs-by-quadrant', after: '## Solving equations in an interval: the method', svg: quadrants(),
    alt: 'Four quadrants with angle ranges and the trigonometric ratios that are positive in each: first quadrant 0° to 90°, sin, cos and tan; second quadrant 90° to 180°, sin only; third quadrant 180° to 270°, tan only; fourth quadrant 270° to 360°, cos only.',
    caption: 'Signs by quadrant, in degrees: all three ratios are positive in the first quadrant, sin only in the second, tan only in the third and cos only in the fourth.' },
];
