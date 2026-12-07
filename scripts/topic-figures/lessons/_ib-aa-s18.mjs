// Helpers for the IB AA section 1.1-1.8 figures.
export * from './_ib-aa-helpers.mjs';
import { t } from './_ib-aa-helpers.mjs';
/** subscript / superscript that stay legible inside <text> */
export const sb = (s, size = 0.8) => `<tspan dy="0.28em" font-size="${size}em">${s}</tspan><tspan dy="-0.28em">&#8203;</tspan>`;
export const sp1 = (s, size = 0.8) => `<tspan dy="-0.45em" font-size="${size}em">${s}</tspan><tspan dy="0.45em">&#8203;</tspan>`;
/** x-axis title centred under the tick labels */
export const xTitle = (g, s) => t((g.box.x0 + g.box.x1) / 2, g.box.yb + 54, s, { size: 19, weight: 700, anchor: 'middle', italic: true });
