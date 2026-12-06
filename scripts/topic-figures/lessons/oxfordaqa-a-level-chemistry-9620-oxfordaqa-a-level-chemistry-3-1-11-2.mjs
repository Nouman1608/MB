// Figure for OxfordAQA A-level Chemistry 9620 3.1.11.2 Determination of rate equation: rate-concentration graphs for orders 0, 1 and 2 (notes' table).
import { C, t, tc, rect, finish, arrow, path } from './_oxa-chem-g2-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-1-11-2';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 420, '#ffffff', C.panelEdge, 2.5, 14));
  const panels = [
    { px: 80, title: 'Order 0', sub: ['horizontal line'], col: C.ink, f: (u) => 0.55 },
    { px: 340, title: 'Order 1', sub: ['straight line through', 'the origin'], col: C.tealDark, f: (u) => u },
    { px: 600, title: 'Order 2', sub: ['curve through the origin,', 'steepening'], col: C.rust, f: (u) => u * u },
  ];
  panels.forEach((p) => {
    const x0 = p.px + 20, y0 = 440, W = 180, H = 230;
    o.push(tc(p.px + 110, 164, p.title, { size: 22, weight: 700, fill: p.col }));
    o.push(arrow(x0, y0, x0 + W + 14, y0, { w: 3 })); o.push(arrow(x0, y0, x0, y0 - H - 10, { w: 3 }));
    o.push(tc(x0 + W / 2, y0 + 34, '[X]', { size: 17, weight: 700 }));
    o.push(`<text x="${x0 - 14}" y="${y0 - H / 2}" font-size="17" font-weight="700" fill="${C.ink}" text-anchor="middle" transform="rotate(-90 ${x0 - 14} ${y0 - H / 2})">Rate</text>`);
    let d = ''; for (let u = 0; u <= 1.0001; u += 0.02) d += `${u === 0 ? 'M' : ' L'}${(x0 + u * W).toFixed(1)},${(y0 - p.f(u) * H * 0.92).toFixed(1)}`;
    o.push(path(d, { stroke: p.col, w: 5 }));
    p.sub.forEach((l, i) => o.push(tc(p.px + 110, 500 + i * 22, l, { size: 15 })));
  });
  return finish(o, 550, 'Order from a rate–concentration graph', ['Order 0: rate is unchanged when [X] changes. Order 1: rate is proportional to [X]. Order 2: rate is proportional to [X]², so the curve becomes a straight line when plotted against [X]².']);
}
export const figures = [{ name: '01-order-graphs', after: '## Skill 3: order from rate–concentration data or graphs', svg: fig(),
  alt: 'Three rate against concentration graphs. Order 0 is a horizontal line. Order 1 is a straight line through the origin. Order 2 is a curve through the origin that gets steeper.',
  caption: 'Rate against [X]: horizontal line = order 0, straight line through the origin = order 1, steepening curve through the origin = order 2.' }];
