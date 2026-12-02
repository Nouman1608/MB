// Figure for Edexcel IAL Maths YMA01 M2, Collisions: the notes' direct impact method (before and after sketch, two equations).
import { C, W, fig, t, arrow, line, rect, sub } from './_edexcel-a-maths-helpers.mjs';
export const slug = 'edexcel-a-level-mathematics-yma01-m2-collisions';

function direct() {
  const o = [];
  const ball = (x, y, r, lab, m) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.cream}" stroke="${C.ink}" stroke-width="3"/>` + `<text x="${x}" y="${y + 7}" font-size="20" font-weight="700" fill="${C.ink}" text-anchor="middle">${m}${sub(lab)}</text>`;
  const row = (y, head, a, b, la, lb) => {
    o.push(rect(30, y, 840, 170, '#ffffff', C.panelEdge, 2.5, 14));
    o.push(t(60, y + 36, head, { size: 21, weight: 700 }));
    o.push(line(60, y + 140, 840, y + 140, C.rockDark, 3));
    o.push(ball(300, y + 100, 36, '1', 'm'), ball(560, y + 100, 36, '2', 'm'));
    o.push(a, b);
    o.push(la, lb);
  };
  const vlab = (x, y, s, sb, col) => `<text x="${x}" y="${y}" font-size="22" font-weight="700" fill="${col}" text-anchor="middle">${s}${sub(sb)}</text>`;
  row(110, 'Before', arrow(344, 100 + 110, 424, 100 + 110, { w: 4, color: C.rust, marker: 'ahR' }) , arrow(604, 210, 684, 210, { w: 4, color: C.rust, marker: 'ahR' }), vlab(384, 188, 'u', '1', C.rust), vlab(644, 188, 'u', '2', C.rust));
  row(300, 'After', arrow(344, 400, 424, 400, { w: 4, color: C.tealDark, marker: 'ahT' }), arrow(604, 400, 684, 400, { w: 4, color: C.tealDark, marker: 'ahT' }), vlab(384, 378, 'v', '1', C.tealDark), vlab(644, 378, 'v', '2', C.tealDark));
  o.push(arrow(60, 500, 160, 500, { w: 4 }));
  o.push(t(176, 507, 'positive direction; particle 2 is in front', { size: 18 }));
  o.push(t(60, 556, 'Momentum:', { size: 20, weight: 700 }));
  o.push(`<text x="190" y="556" font-size="22" fill="${C.ink}">m${sub('1')}u${sub('1')} + m${sub('2')}u${sub('2')} = m${sub('1')}v${sub('1')} + m${sub('2')}v${sub('2')}</text>`);
  o.push(t(60, 604, 'Restitution:', { size: 20, weight: 700 }));
  o.push(`<text x="190" y="604" font-size="22" fill="${C.ink}">v${sub('2')} − v${sub('1')} = e(u${sub('1')} − u${sub('2')})</text>`);
  o.push(t(60, 652, 'Label unknown final velocities in the positive direction, then solve with 0 ≤ e ≤ 1.', { size: 19, weight: 700, fill: C.tealDark }));
  return fig(690, 'Direct impact: the standard method', o.join('\n'));
}

export const figures = [
  { name: '01-direct-impact-method', after: '## The standard method', svg: direct(),
    alt: 'A before and after sketch of two particles of masses m1 and m2 on a line with initial velocities u1 and u2 and final velocities v1 and v2, with the momentum equation m1u1 + m2u2 = m1v1 + m2v2 and the restitution equation v2 − v1 = e(u1 − u2), with 0 ≤ e ≤ 1.',
    caption: 'The direct impact method: sketch before and after with a positive direction, then solve the momentum and restitution equations together.' },
];
