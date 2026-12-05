// Convex combination 0.5[0, 0] + 0.5[6, 4] = [3, 2] and the angle between [1, 1, 0] and [0, 1, 1] (revision notes 4.2.8). Values are recomputed.
import assert from 'node:assert/strict';
import { C, svg, t, panel, ctext, W } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-vectors';
export const keys = ['[3, 2]', '60'];

const u = [0, 0], v = [6, 4];
const mid = u.map((x, i) => 0.5 * x + 0.5 * v[i]);
assert.deepEqual(mid, [3, 2]);
const a = [1, 1, 0], c = [0, 1, 1];
const dot = a.reduce((s, x, i) => s + x * c[i], 0), mag = (p) => Math.sqrt(p.reduce((s, x) => s + x * x, 0));
assert.equal(dot, 1); assert.ok(Math.abs(mag(a) - Math.SQRT2) < 1e-12);
const ang = (Math.acos(dot / (mag(a) * mag(c))) * 180) / Math.PI; assert.ok(Math.abs(ang - 60) < 1e-9);

const ox = 90, oy = 400, k = 55;
const P = ([x, y]) => [ox + x * k, oy - y * k];
let b = panel(30, 108, 440, 410);
b += t(56, 144, 'A convex combination: a point on the segment', { size: 18, weight: 700 });
b += `<line x1="${ox}" y1="${oy}" x2="${ox + 6.5 * k}" y2="${oy}" stroke="${C.ink}" stroke-width="2.5" marker-end="url(#ah)"/><line x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy - 4.5 * k}" stroke="${C.ink}" stroke-width="2.5" marker-end="url(#ah)"/>`;
const [ux, uy] = P(u), [vx, vy] = P(v), [mx, my] = P(mid);
b += `<line x1="${ux}" y1="${uy}" x2="${vx}" y2="${vy}" stroke="${C.tealDark}" stroke-width="4"/>`;
const dot_ = (x, y, f) => `<circle cx="${x}" cy="${y}" r="8" fill="${f}" stroke="${C.ink}" stroke-width="2.5"/>`;
b += dot_(ux, uy, '#ffffff') + dot_(vx, vy, '#ffffff') + dot_(mx, my, C.mustard);
b += t(ux - 20, uy + 34, 'u = [0, 0]', { size: 16, weight: 700 });
b += t(vx - 14, vy - 16, 'v = [6, 4]', { size: 16, weight: 700, anchor: 'end' });
b += t(mx + 16, my + 34, '[3, 2] = 0.5u + 0.5v', { size: 16, weight: 700, fill: C.olive });
b += ctext(250, 460, 'α ≥ 0, β ≥ 0 and α + β = 1', { size: 17, fill: C.muted });
b += ctext(250, 486, 'give a point on the segment from u to v', { size: 17, fill: C.muted });
b += panel(490, 108, 380, 410);
b += t(516, 144, 'The angle between two vectors', { size: 18, weight: 700 });
const lines = ['u = [1, 1, 0], v = [0, 1, 1]', 'u · v = 1', '|u| = |v| = √2', 'cos θ = 1 ÷ 2 = 0.5', 'θ = 60°'];
lines.forEach((l, i) => { b += t(520, 200 + i * 56, l, { size: 21, weight: i === 4 ? 700 : 400, fill: i === 4 ? C.rust : C.ink }); });
b += ctext(680, 480, 'cos θ = (u · v) ÷ (|u| × |v|)', { size: 16, fill: C.muted });
export const figures = [{
  name: '01-convex-and-angle',
  after: '## Convex combinations',
  svg: svg(W, 545, 'Two worked checks with vectors', b),
  alt: 'Left: the convex combination 0.5 times [0, 0] plus 0.5 times [6, 4] is [3, 2], a point on the segment from u = [0, 0] to v = [6, 4]. It needs alpha and beta both at least 0 and adding to 1. Right: the angle between u = [1, 1, 0] and v = [0, 1, 1]: the dot product is 1, both magnitudes are the square root of 2, cos theta is 1 divided by 2, 0.5, so theta is 60 degrees.',
  caption: 'A convex combination of [0, 0] and [6, 4], and the angle between [1, 1, 0] and [0, 1, 1].',
}];
