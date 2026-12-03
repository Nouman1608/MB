import { compose, callout, t, C } from '../edexcel-gcse-business-helpers.mjs';
export const slug = 'edexcel-gcse-business-1bs0-managing-stock-and-working-with-suppliers';
export const needs = ['bar gate', 'Reorder level', 'Lead time', 'buffer', 'Buffer stock', '1,300'];

// Bar gate graph: usage 300 units a week, lead time 3 weeks, buffer 400, maximum 2,500, reorder level 1,300.
const chart = {
  render(x) {
    const X0 = x + 80, Y0 = 380, sx = 40, sy = 0.13;
    const px = (wk) => X0 + wk * sx, py = (v) => Y0 - v * sy;
    const ln = (a, b, c, d, col, wd = 3, dashed = false) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col}" stroke-width="${wd}" stroke-linecap="round"${dashed ? ' stroke-dasharray="7 6"' : ''}/>`;
    let o = '';
    o += ln(X0, Y0, X0 + 600, Y0, C.ink, 3).replace('/>', ' marker-end="url(#ah)"/>');
    o += ln(X0, Y0, X0, 36, C.ink, 3).replace('/>', ' marker-end="url(#ah)"/>');
    o += t(X0 - 6, 18, 'Stock (units)', { size: 18, weight: 700 });
    o += t(X0 + 600, Y0 + 30, 'Time', { size: 18, weight: 700, anchor: 'end' });
    // guide levels (stop before the right-hand labels)
    const gx = px(14) + 6;
    [[2500, 'Maximum 2,500'], [1300, 'Reorder level 1,300'], [400, 'Buffer stock 400']].forEach(([v, s]) => {
      o += ln(X0, py(v), gx, py(v), C.muted, 2, true);
      o += t(gx + 10, py(v) + 6, s, { size: 17, weight: 700 });
    });
    // sawtooth
    const pts = [[0, 2500], [7, 400], [7, 2500], [14, 400], [14, 2500]];
    o += `<polyline points="${pts.map(([w, v]) => `${px(w)},${py(v)}`).join(' ')}" fill="none" stroke="${C.tealDark}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`;
    // lead time: reorder point (week 4) to delivery (week 7)
    o += `<circle cx="${px(4)}" cy="${py(1300)}" r="8" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`;
    o += ln(px(4), py(1300) + 10, px(4), Y0, C.ink, 2, true);
    o += ln(px(7), py(400) + 8, px(7), Y0, C.ink, 2, true);
    const ay = Y0 + 34;
    o += ln(px(4), ay, px(7), ay, C.olive, 3).replace('/>', ' marker-end="url(#ahO)" marker-start="url(#ahO)"/>');
    o += t((px(4) + px(7)) / 2, ay + 28, 'Lead time: 3 weeks', { size: 17, weight: 700, anchor: 'middle', fill: C.olive });
    o += t(px(7) - 10, py(1950), 'Delivery', { size: 17, weight: 700, anchor: 'end' });
    o += t(px(7) - 10, py(1950) + 22, '+2,100', { size: 17, anchor: 'end' });
    return { svg: o, h: ay + 40 };
  },
};

export const figures = [{
  name: '01-bar-gate-graph', after: '## Bar gate stock graphs',
  svg: compose('A bar gate stock graph', [
    callout(['Usage 300 units a week, lead time 3 weeks, buffer 400 units. Reorder level = (300 × 3) + 400 = 1,300 units. With a maximum of 2,500, a delivery arriving at the buffer would be 2,500 − 400 = 2,100 units.']),
    chart,
  ]),
  alt: 'Bar gate stock graph. Stock falls steadily from a maximum of 2,500 units. An order is placed when stock reaches the reorder level of 1,300 units. During the lead time of 3 weeks stock keeps falling to the buffer stock of 400 units, when the delivery of 2,100 units lifts stock back to 2,500. The pattern then repeats.',
  caption: 'Stock falls at 300 units a week; at the reorder level of 1,300 an order is placed, and 3 weeks later a delivery of 2,100 refills it.',
}];
