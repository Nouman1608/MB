// Edexcel IGCSE Mathematics A (4MA1) 5.2: the notes' mini example, (2,1) (4,1) (2,2) -> (-2,-1) (-4,-1) (-2,-2), a half turn about (0,0).
import { assert, C, svg, t, line, poly, dot, arrow, panel, W, fig } from './_edexcel-igcse-maths-4ma1-helpers.mjs';
export const slug = 'edexcel-igcse-mathematics-4ma1-transformation-geometry';

const obj = [[2, 1], [4, 1], [2, 2]];
const img = obj.map(([x, y]) => [-x, -y]);
assert.deepEqual(img, [[-2, -1], [-4, -1], [-2, -2]]);
// the centre of a half turn is the midpoint of any point and its image
obj.forEach((p, i) => assert.deepEqual([(p[0] + img[i][0]) / 2, (p[1] + img[i][1]) / 2], [0, 0]));
const u = 56, cx = 330, cy = 330;
const X = (x) => cx + x * u, Y = (y) => cy - y * u;
const o = [];
o.push(panel(20, 110, 600, 460, '#ffffff'));
for (let x = -4; x <= 4; x++) o.push(line(X(x), Y(-3), X(x), Y(3), '#e3eae9', 1.5));
for (let y = -3; y <= 3; y++) o.push(line(X(-4.6), Y(y), X(4.6), Y(y), '#e3eae9', 1.5));
o.push(arrow(X(-4.8), Y(0), X(4.9), Y(0), { color: C.ink, w: 2.5 }), arrow(X(0), Y(-3.4), X(0), Y(3.4), { color: C.ink, w: 2.5 }));
o.push(t(X(4.9), Y(0) + 22, 'x', { size: 16, weight: 700, anchor: 'end' }), t(X(0) + 10, Y(3.4) + 14, 'y', { size: 16, weight: 700 }));
for (const x of [-4, -2, 2, 4]) o.push(t(X(x), Y(0) + 20, String(x).replace('-', '−'), { size: 13, anchor: 'middle', fill: C.muted }));
// dashed lines through the origin
obj.forEach((p, i) => o.push(`<line x1="${X(p[0])}" y1="${Y(p[1])}" x2="${X(img[i][0])}" y2="${Y(img[i][1])}" stroke="#9aa6a4" stroke-width="2" stroke-dasharray="6 6"/>`));
o.push(poly(obj.map(([x, y]) => [X(x), Y(y)]), C.tealLight, C.tealDark, 4));
o.push(poly(img.map(([x, y]) => [X(x), Y(y)]), '#f6e2d6', C.rust, 4));
o.push(dot(X(0), Y(0), C.mustard, 9));
const lab = (x, y, s, col, anchor = 'start', dx = 0, dy = 0) => `<text x="${X(x) + dx}" y="${Y(y) + dy}" font-size="15" font-weight="700" fill="${col}" text-anchor="${anchor}" stroke="#ffffff" stroke-width="5" paint-order="stroke">${s}</text>`;
o.push(lab(4, 1, '(4, 1)', C.tealDark, 'start', 12, 6), lab(2, 1, '(2, 1)', C.tealDark, 'end', -10, 22), lab(2, 2, '(2, 2)', C.tealDark, 'start', 10, -8));
o.push(lab(-4, -1, '(−4, −1)', C.rust, 'end', -12, -6), lab(-2, -1, '(−2, −1)', C.rust, 'start', 12, 20), lab(-2, -2, '(−2, −2)', C.rust, 'start', 12, 8));
o.push(lab(0, 0, 'centre', C.olive, 'start', 16, 30));
o.push(`<rect x="640" y="150" width="240" height="330" rx="14" fill="#ffffff" stroke="${C.panelEdge}" stroke-width="2.5"/>`);
o.push(t(656, 186, 'Describe fully', { size: 19, weight: 700, fill: C.tealDark }));
['Same size: not an', 'enlargement.', 'Same vertex order: not', 'a reflection.', 'Sides reverse direction:', 'a half turn.'].forEach((s, i) => o.push(t(656, 222 + i * 26, s, { size: 16 })));
o.push(t(656, 402, '(x, y) → (−x, −y)', { size: 18, weight: 700 }));
o.push(t(656, 440, 'Rotation of 180°', { size: 19, weight: 700, fill: C.rust }));
o.push(t(656, 466, 'about (0, 0)', { size: 19, weight: 700, fill: C.rust }));
export const figures = [fig('01-half-turn-about-origin', '## Rotations',
  svg(W, 600, 'Describe the transformation fully', o.join('\n')),
  'A triangle with vertices (2, 1), (4, 1) and (2, 2) and its image with vertices (−2, −1), (−4, −1) and (−2, −2). Dashed lines from each vertex to its image pass through the origin, showing a rotation of 180 degrees about (0, 0).',
  'The triangle (2, 1), (4, 1), (2, 2) maps to (−2, −1), (−4, −1), (−2, −2): same size, same vertex order, so a rotation of 180° about (0, 0).')];
