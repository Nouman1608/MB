import { compose, callout, rect, t, arrow, C, esc } from '../edexcel-gcse-business-helpers.mjs';
export const slug = 'edexcel-gcse-business-1bs0-business-revenues-costs-and-profits';
export const needs = ['Garnet', '£4,500', '300 items', '£7,200', '120 items', '£2,880', '420'];

// Garnet Glassworks: price £24, variable cost £9, fixed costs £4,500, budget 420 items.
const chart = {
  render(x, w) {
    const X0 = x + 70, Y0 = 450, sx = 1.44, sy = 0.0317;
    const px = (u) => X0 + u * sx, py = (v) => Y0 - v * sy;
    const ln = (a, b, c, d, col, wd = 4, dashed = false) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col}" stroke-width="${wd}" stroke-linecap="round"${dashed ? ' stroke-dasharray="7 6"' : ''}/>`;
    let o = '';
    o += ln(X0, Y0, X0 + 730, Y0, C.ink, 3).replace('/>', ' marker-end="url(#ah)"/>');
    o += ln(X0, Y0, X0, 40, C.ink, 3).replace('/>', ' marker-end="url(#ah)"/>');
    o += t(X0 - 6, 22, 'Money (£)', { size: 18, weight: 700, anchor: 'start' });
    // fixed costs
    o += ln(X0, py(4500), px(500), py(4500), C.muted, 2.5, true);
    o += t(X0 + 14, py(4500) + 22, 'Fixed costs £4,500', { size: 16, fill: C.muted });
    // lines
    o += ln(px(0), py(0), px(500), py(12000), C.tealDark, 5);
    o += ln(px(0), py(4500), px(500), py(9000), C.rust, 5);
    o += t(px(500) + 4, py(12000) - 12, 'Revenue', { size: 18, weight: 700, anchor: 'end', fill: C.tealDark });
    o += t(px(500) + 4, py(9000) + 46, 'Total costs', { size: 18, weight: 700, anchor: 'end', fill: C.rust });
    // break even and budget verticals (stop at the axis)
    o += ln(px(300), py(7200), px(300), Y0, C.ink, 2, true);
    o += ln(px(420), py(10080), px(420), Y0, C.ink, 2, true);
    o += `<circle cx="${px(300)}" cy="${py(7200)}" r="9" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`;
    o += t(px(300) - 18, py(7200) - 34, 'Break even', { size: 17, weight: 700, anchor: 'end' });
    o += t(px(300) - 18, py(7200) - 12, '300 items, £7,200', { size: 17, anchor: 'end' });
    // axis ticks
    o += t(X0, Y0 + 26, '0', { size: 17, anchor: 'middle' });
    o += t(px(300), Y0 + 26, '300', { size: 17, anchor: 'middle', weight: 700 });
    o += t(px(420), Y0 + 26, '420', { size: 17, anchor: 'middle', weight: 700 });
    o += t(X0 + 190, Y0 + 26, 'Output (items per month)', { size: 18, weight: 700, anchor: 'middle' });
    // margin of safety
    const my = Y0 + 62;
    o += ln(px(300), my, px(420), my, C.olive, 3).replace('/>', ' marker-end="url(#ahO)" marker-start="url(#ahO)"/>');
    o += t((px(300) + px(420)) / 2, my + 30, 'Margin of safety: 120 items (£2,880)', { size: 17, weight: 700, anchor: 'middle', fill: C.olive });
    return { svg: o, h: my + 44 };
  },
};

export const figures = [{
  name: '01-break-even-diagram', after: '## Part 6: interpreting a break even diagram without drawing it',
  svg: compose('Break even: Garnet Glassworks', [
    callout(['Price £24, variable cost £9, fixed costs £4,500 a month, budget 420 items. Break even = 4,500 ÷ (24 − 9) = 300 items. Margin of safety = 420 − 300 = 120 items.']),
    chart,
  ]),
  alt: 'Break even diagram for Garnet Glassworks with output in items per month on the horizontal axis and money on the vertical axis. The revenue line starts at zero and rises more steeply than the total costs line, which starts at the fixed costs of £4,500. The lines cross at the break even point of 300 items and £7,200. The budget is 420 items, so the margin of safety is 120 items, worth £2,880.',
  caption: 'Garnet Glassworks breaks even at 300 items (£7,200); budgeting 420 items gives a margin of safety of 120 items.',
}];
