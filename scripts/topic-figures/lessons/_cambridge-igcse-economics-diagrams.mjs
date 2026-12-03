// Graph-style figures for Cambridge IGCSE Economics 0455 (demand, supply, equilibrium, elasticity, PPC, labour market).
import { C, svg, t, arrow, panel, rect, line, dot, W, smooth, wrap } from './_cambridge-igcse-economics-helpers.mjs';
import { U, ln, pt, arr, dsh, mini, para, box, finishFig, BLUE, ORANGE } from './_cambridge-igcse-economics-helpers.mjs';
import { axes } from '../shapes.mjs';

const R = C.rust, B = C.blue, TD = C.tealDark;

// Right-hand legend panel: items are [text, opts] or head strings starting with '#'.
function legend(x, y, w, items, chars) {
  const lh = 22;
  let yy = y + 34, s = '';
  const rows = [];
  for (const it of items) {
    const [txt, o = {}] = Array.isArray(it) ? it : [it];
    if (o.gap) yy += 10;
    for (const l of wrap(txt, chars)) { rows.push([l, yy, o]); yy += lh; }
  }
  const h = yy - y + 6;
  s += panel(x, y, w, h, '#ffffff', C.panelEdge);
  for (const [l, yy2, o] of rows) s += t(x + 16, yy2, l, { size: 16, weight: o.bold ? 700 : 400, fill: o.fill || C.ink });
  return { svg: s, h };
}

// ---------- Demand ----------
export function demandFig() {
  const ox = 110, oy = 450, aw = 450, ah = 290, u = U(ox, oy, aw, ah);
  const o = [axes(ox, oy, aw, ah, 'Quantity demanded', 'Price')];
  const dl = (dx, col) => ln(u, 0.22 + dx, 0.88, 0.72 + dx, 0.14, col, 5);
  o.push(dl(0, C.ink), dl(0.17, R), dl(-0.17, B));
  o.push(t(u.X(0.72) + 4, u.Y(0.14) + 26, 'D1', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(t(u.X(0.89) + 4, u.Y(0.14) + 26, 'D2', { size: 20, weight: 700, fill: R, anchor: 'middle' }));
  o.push(t(u.X(0.55) + 4, u.Y(0.14) + 26, 'D3', { size: 20, weight: 700, fill: B, anchor: 'middle' }));
  o.push(arr(u, 0.4457, 0.62, 0.6214, 0.36, { color: TD, marker: 'ahT' }));
  o.push(pt(u, 0.3957, 0.62), pt(u, 0.5714, 0.36));
  o.push(t(u.X(0.3957) - 18, u.Y(0.62) + 6, 'A', { size: 20, weight: 700, anchor: 'end' }), t(u.X(0.5714) - 18, u.Y(0.36) + 6, 'B', { size: 20, weight: 700, anchor: 'end' }));
  o.push(arr(u, 0.29, 0.8, 0.43, 0.8, { color: R, marker: 'ahR' }), arr(u, 0.26, 0.8, 0.12, 0.8, { color: B, marker: 'ah' }));
  const lg = legend(590, 150, 280, [
    ['Movement along D1', { bold: true, fill: TD }],
    'Own price falls: extension in demand (A to B, down the curve)',
    'Own price rises: contraction in demand (B to A, up the curve)',
    ['Shift of the curve', { bold: true, fill: R, gap: true }],
    'D1 to D2: increase in demand (right)',
    'D1 to D3: decrease in demand (left)',
    'Caused by a condition of demand, not the own price',
  ], 33);
  o.push(lg.svg);
  return finishFig('Demand: movement along the curve or a shift', o, 510, [
    'The movement or shift test',
    ['Did the product’s own price change? Movement: extension or contraction.', { fill: TD }],
    ['Did anything else change? Shift: increase (right) or decrease (left).', { fill: R }],
  ]);
}

// ---------- Supply ----------
export function supplyFig() {
  const ox = 110, oy = 450, aw = 450, ah = 290, u = U(ox, oy, aw, ah);
  const o = [axes(ox, oy, aw, ah, 'Quantity supplied', 'Price')];
  const sl = (dx, col) => ln(u, 0.18 + dx, 0.14, 0.68 + dx, 0.88, col, 5);
  o.push(sl(0, C.ink), sl(0.17, R), sl(-0.17, B));
  o.push(t(u.X(0.68), u.Y(0.88) - 12, 'S1', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(t(u.X(0.85), u.Y(0.88) - 12, 'S2', { size: 20, weight: 700, fill: R, anchor: 'middle' }));
  o.push(t(u.X(0.51), u.Y(0.88) - 12, 'S3', { size: 20, weight: 700, fill: B, anchor: 'middle' }));
  o.push(arr(u, 0.292, 0.38, 0.468, 0.64, { color: TD, marker: 'ahT' }));
  o.push(pt(u, 0.342, 0.38), pt(u, 0.518, 0.64));
  o.push(t(u.X(0.518) + 16, u.Y(0.64) + 8, 'B', { size: 20, weight: 700 }), t(u.X(0.342) + 16, u.Y(0.38) + 8, 'A', { size: 20, weight: 700 }));
  o.push(arr(u, 0.235, 0.2, 0.38, 0.2, { color: R, marker: 'ahR' }), arr(u, 0.205, 0.2, 0.065, 0.2, { color: B, marker: 'ah' }));
  const lg = legend(590, 150, 280, [
    ['Movement along S1', { bold: true, fill: TD }],
    'Own price rises: extension in supply (A to B, up the curve)',
    'Own price falls: contraction in supply (B to A, down the curve)',
    ['Shift of the curve', { bold: true, fill: R, gap: true }],
    'S1 to S2: increase in supply (right)',
    'S1 to S3: decrease in supply (left)',
    'A new indirect tax moves the curve left; a subsidy moves it right',
  ], 33);
  o.push(lg.svg);
  return finishFig('Supply: movement along the curve or a shift', o, 510, [
    'The movement or shift test',
    ['Did the product’s own price change? Movement: extension (up) or contraction (down).', { fill: TD }],
    ['Costs, technology, tax, subsidy, weather or number of firms changed? Shift.', { fill: R }],
  ]);
}

// ---------- Price determination (equilibrium and disequilibrium) ----------
export function equilibriumFig() {
  const ox = 110, oy = 450, aw = 450, ah = 290, u = U(ox, oy, aw, ah);
  const o = [axes(ox, oy, aw, ah, 'Quantity', 'Price')];
  o.push(ln(u, 0.12, 0.88, 0.88, 0.12, B, 5), ln(u, 0.12, 0.12, 0.88, 0.88, R, 5));
  o.push(t(u.X(0.12) - 6, u.Y(0.88) - 12, 'D', { size: 22, weight: 700, fill: B, anchor: 'middle' }));
  o.push(t(u.X(0.88) + 14, u.Y(0.88) - 8, 'S', { size: 22, weight: 700, fill: R, anchor: 'middle' }));
  o.push(dsh(u, 0, 0.5, 0.5, 0.5), dsh(u, 0.5, 0, 0.5, 0.28), dsh(u, 0.5, 0.43, 0.5, 0.47));
  o.push(t(ox - 10, u.Y(0.5) + 6, 'Pe', { size: 18, weight: 700, anchor: 'end' }), t(u.X(0.5), oy + 28, 'Qe', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(pt(u, 0.5, 0.5, C.mustard, 10), t(u.X(0.5) - 7, u.Y(0.5) - 20, 'E', { size: 20, weight: 700 }));
  // Shortage at P1 (below Pe)
  o.push(dsh(u, 0, 0.3, 0.3, 0.3), t(ox - 10, u.Y(0.3) + 6, 'P1', { size: 18, weight: 700, anchor: 'end' }));
  o.push(ln(u, 0.3, 0.3, 0.7, 0.3, TD, 7), pt(u, 0.3, 0.3, '#fff', 7), pt(u, 0.7, 0.3, '#fff', 7));
  o.push(t(u.X(0.5), u.Y(0.3) - 14, 'Shortage', { size: 18, weight: 700, fill: TD, anchor: 'middle' }));
  o.push(t(u.X(0.3) + 4, u.Y(0.3) + 26, 'Qs', { size: 17, weight: 700, anchor: 'start' }), t(u.X(0.7) - 4, u.Y(0.3) + 26, 'Qd', { size: 17, weight: 700, anchor: 'end' }));
  // Surplus at P2 (above Pe)
  o.push(dsh(u, 0, 0.7, 0.3, 0.7), t(ox - 10, u.Y(0.7) + 6, 'P2', { size: 18, weight: 700, anchor: 'end' }));
  o.push(ln(u, 0.3, 0.7, 0.7, 0.7, R, 7), pt(u, 0.3, 0.7, '#fff', 7), pt(u, 0.7, 0.7, '#fff', 7));
  o.push(t(u.X(0.5), u.Y(0.7) - 12, 'Surplus', { size: 18, weight: 700, fill: R, anchor: 'middle' }));
  o.push(t(u.X(0.3) + 14, u.Y(0.7) - 12, 'Qd', { size: 17, weight: 700 }), t(u.X(0.7) - 14, u.Y(0.7) - 12, 'Qs', { size: 17, weight: 700, anchor: 'end' }));
  const lg = legend(590, 150, 280, [
    ['Price below Pe (P1)', { bold: true, fill: TD }],
    'Shortage (excess demand) = quantity demanded minus quantity supplied',
    'Quantity traded = quantity supplied',
    ['Price above Pe (P2)', { bold: true, fill: R, gap: true }],
    'Surplus (excess supply) = quantity supplied minus quantity demanded',
    'Quantity traded = quantity demanded',
  ], 33);
  o.push(lg.svg);
  return finishFig('Equilibrium and disequilibrium', o, 520, [
    'At E, quantity demanded equals quantity supplied: no pressure for price to change.',
    ['Shortage: price rises, Qd contracts, Qs extends, until the gap closes.', { fill: TD }],
    ['Surplus: price falls, Qd extends, Qs contracts, until the gap closes.', { fill: R }],
    'The quantity traded is always the smaller of the two quantities.',
  ]);
}

// ---------- Price changes: four single shifts ----------
function clipped(u, kind, c, col, w = 5) {
  // D: x = c - y ; S: x = c + y ; x in [0.04, 1.36], y in [0.08, 0.92]
  let lo, hi;
  if (kind === 'D') { lo = Math.max(0.08, c - 1.36); hi = Math.min(0.92, c - 0.04); } else { lo = Math.max(0.08, 0.04 - c); hi = Math.min(0.92, 1.36 - c); }
  const xf = (y) => (kind === 'D' ? c - y : c + y);
  return { svg: ln(u, xf(lo), lo, xf(hi), hi, col, w), lo, hi, xf };
}
function shiftPanel(px, py, title, kind, cNew, result, ya) {
  const o = [panel(px, py, 400, 320, '#ffffff', C.panelEdge)];
  o.push(t(px + 200, py + 32, title, { size: 19, weight: 700, anchor: 'middle' }));
  const ox = px + 55, oy = py + 245, aw = 300, ah = 170, u = U(ox, oy, aw, ah, 1.4);
  o.push(mini(ox, oy, aw, ah));
  const base = kind === 'D' ? { D: 1.0, S: 0 } : { D: 1.0, S: 0 };
  const dOld = clipped(u, 'D', base.D, kind === 'D' ? C.muted : B, kind === 'D' ? 4 : 5);
  const sOld = clipped(u, 'S', base.S, kind === 'S' ? C.muted : R, kind === 'S' ? 4 : 5);
  const dNew = kind === 'D' ? clipped(u, 'D', cNew, R, 5.5) : null;
  const sNew = kind === 'S' ? clipped(u, 'S', cNew, B, 5.5) : null;
  o.push(dOld.svg, sOld.svg, dNew ? dNew.svg : '', sNew ? sNew.svg : '');
  const lab = (x, y, s, col) => t(u.X(x) + 8, u.Y(y) + 5, s, { size: 17, weight: 700, fill: col });
  const labD = kind === 'D' ? 'D1' : 'D', labS = kind === 'S' ? 'S1' : 'S';
  o.push(lab(dOld.xf(dOld.lo), dOld.lo, labD, kind === 'D' ? C.muted : B));
  o.push(lab(sOld.xf(sOld.hi), sOld.hi, labS, kind === 'S' ? C.muted : R));
  if (dNew) o.push(lab(dNew.xf(dNew.lo), dNew.lo, 'D2', R));
  if (sNew) o.push(lab(sNew.xf(sNew.hi), sNew.hi, 'S2', B));
  // equilibria
  const e1 = [0.5, 0.5];
  const cD = kind === 'D' ? cNew : 1.0, cS = kind === 'S' ? cNew : 0;
  const e2 = [(cD + cS) / 2, (cD - cS) / 2];
  o.push(dsh(u, 0, e1[1], e1[0], e1[1]), dsh(u, 0, e2[1], e2[0], e2[1]));
  o.push(pt(u, e1[0], e1[1], '#fff', 7), pt(u, e2[0], e2[1], C.mustard, 8));
  const lp = (e, other, txt) => t(u.X(e[0]), u.Y(e[1]) + (e[1] > other[1] ? -18 : 34), txt, { size: 15, weight: 700, anchor: 'middle' });
  o.push(lp(e1, e2, 'E1'), lp(e2, e1, 'E2'));
  // shift arrow
  const old = kind === 'D' ? 1.0 - ya : ya, nw = kind === 'D' ? cNew - ya : cNew + ya;
  const dir = nw > old ? 1 : -1;
  o.push(arr(u, old + 0.03 * dir, ya, nw - 0.03 * dir, ya, { color: kind === 'D' ? R : B, marker: kind === 'D' ? 'ahR' : 'ah', w: 3.5 }));
  o.push(t(px + 200, py + 302, result, { size: 18, weight: 700, fill: TD, anchor: 'middle' }));
  return o.join('');
}
export function priceChangesFig() {
  const o = [];
  o.push(shiftPanel(40, 115, 'Demand shifts right', 'D', 1.3, 'Price rises, sales rise', 0.8));
  o.push(shiftPanel(460, 115, 'Demand shifts left', 'D', 0.7, 'Price falls, sales fall', 0.62));
  o.push(shiftPanel(40, 455, 'Supply shifts right', 'S', 0.3, 'Price falls, sales rise', 0.22));
  o.push(shiftPanel(460, 455, 'Supply shifts left', 'S', -0.3, 'Price rises, sales fall', 0.4));
  return svg(W, 800, 'Price changes: the four single shifts', o.join('\n'));
}

// ---------- Elasticity panels (PED and PES) ----------
function elasticPanel(px, py, name, sub, desc, drawFn) {
  const o = [panel(px, py, 270, 300, '#ffffff', C.panelEdge)];
  o.push(t(px + 135, py + 30, name, { size: 19, weight: 700, anchor: 'middle' }));
  o.push(t(px + 135, py + 54, sub, { size: 17, fill: C.muted, anchor: 'middle' }));
  const ox = px + 50, oy = py + 232, aw = 190, ah = 135, u = U(ox, oy, aw, ah);
  o.push(mini(ox, oy, aw, ah));
  o.push(drawFn(u));
  o.push(t(px + 135, py + 286, desc, { size: 16, italic: true, anchor: 'middle' }));
  return o.join('');
}
function formulaPanel(px, py, head, lines) {
  let s = panel(px, py, 270, 300, C.tealLight, C.tealDark);
  s += t(px + 135, py + 34, head, { size: 19, weight: 700, fill: TD, anchor: 'middle' });
  let yy = py + 72;
  for (const [txt, bold] of lines) for (const l of wrap(txt, 27)) { s += t(px + 20, yy, l, { size: 17, weight: bold ? 700 : 400 }); yy += 24; }
  return s;
}
const hyper = (u) => smooth([0.22, 0.3, 0.4, 0.55, 0.7, 0.9].map((x) => [u.X(x), u.Y(0.2 / x)]), C.ink, 5);
export function pedFig() {
  const o = [];
  const c = C.ink;
  o.push(elasticPanel(40, 115, 'Perfectly inelastic', 'PED = 0', 'vertical line', (u) => ln(u, 0.5, 0.08, 0.5, 0.95, c)));
  o.push(elasticPanel(315, 115, 'Inelastic', 'PED between 0 and 1', 'steep curve', (u) => ln(u, 0.3, 0.95, 0.62, 0.1, c)));
  o.push(elasticPanel(590, 115, 'Unitary', 'PED = 1', 'curve bending towards the origin', (u) => hyper(u)));
  o.push(elasticPanel(40, 435, 'Elastic', 'PED greater than 1', 'shallow curve', (u) => ln(u, 0.08, 0.72, 0.92, 0.28, c)));
  o.push(elasticPanel(315, 435, 'Perfectly elastic', 'PED infinite', 'horizontal line', (u) => ln(u, 0.05, 0.5, 0.95, 0.5, c)));
  o.push(formulaPanel(590, 435, 'Calculating PED', [
    ['PED = % change in quantity demanded / % change in price', true],
    ['% change = (new - old) / old x 100', false],
    ['PED is negative, so judge it by its size.', false],
  ]));
  return svg(W, 760, 'Price elasticity of demand: the five types', o.join('\n'), 'Price (P) on the vertical axis, quantity demanded (Q) on the horizontal axis');
}
export function pesFig() {
  const o = [];
  const c = C.ink;
  o.push(elasticPanel(40, 115, 'Perfectly inelastic', 'PES = 0', 'vertical line', (u) => ln(u, 0.5, 0.05, 0.5, 0.95, c)));
  o.push(elasticPanel(315, 115, 'Inelastic', 'PES between 0 and 1', 'line meets the quantity axis', (u) => ln(u, 0.2, 0, 0.85, 0.9, c)));
  o.push(elasticPanel(590, 115, 'Unitary', 'PES = 1', 'line through the origin', (u) => ln(u, 0, 0, 0.9, 0.9, c)));
  o.push(elasticPanel(40, 435, 'Elastic', 'PES greater than 1', 'line meets the price axis', (u) => ln(u, 0, 0.25, 0.8, 0.9, c)));
  o.push(elasticPanel(315, 435, 'Perfectly elastic', 'PES infinite', 'horizontal line', (u) => ln(u, 0.05, 0.5, 0.95, 0.5, c)));
  o.push(formulaPanel(590, 435, 'Calculating PES', [
    ['PES = % change in quantity supplied / % change in price', true],
    ['% change = (new - old) / old x 100', false],
    ['PES is positive: price and quantity supplied move together.', false],
  ]));
  return svg(W, 760, 'Price elasticity of supply: the five types', o.join('\n'), 'Price (P) on the vertical axis, quantity supplied (Q) on the horizontal axis');
}

// ---------- PPC ----------
const ppcArc = (ox, oy, rx, ry, col, w = 6, dashed = false) =>
  `<path d="M${ox},${oy - ry} A${rx},${ry} 0 0 1 ${ox + rx},${oy}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${dashed ? ' stroke-dasharray="10 8"' : ''}/>`;
export function ppcPointsFig() {
  const ox = 110, oy = 450, aw = 430, ah = 290, rx = 0.95 * aw, ry = 0.95 * ah;
  const o = [axes(ox, oy, aw, ah, 'Good X', 'Good Y')];
  o.push(ppcArc(ox, oy, rx, ry, C.ink));
  const P = (a, b) => [Math.round((ox + rx * a) * 10) / 10, Math.round((oy - ry * b) * 10) / 10];
  const [ax, ay] = P(0.7071, 0.7071), [bx, by] = P(0.5, 0.4), [cx, cy] = P(0.85, 0.75);
  o.push(dot(ax, ay, C.mustard, 10), dot(bx, by, C.tealDark, 10), dot(cx, cy, R, 10));
  o.push(t(ax - 18, ay + 30, 'A', { size: 22, weight: 700, anchor: 'end' }), t(bx + 16, by + 8, 'B', { size: 22, weight: 700 }), t(cx + 16, cy - 10, 'C', { size: 22, weight: 700 }));
  o.push(t(ox + rx * 0.3 + 6, oy - ry * 0.954 - 14, 'PPC', { size: 22, weight: 700, anchor: 'middle' }));
  const lg = legend(580, 150, 290, [
    ['A: on the curve', { bold: true, fill: C.olive }],
    'Resources fully and efficiently used; no more of one good without less of the other',
    ['B: under the curve', { bold: true, fill: TD, gap: true }],
    'Unemployed or inefficiently used resources; more of one good is possible without less of the other',
    ['C: beyond the curve', { bold: true, fill: R, gap: true }],
    'Unattainable now, not until capacity grows',
  ], 34);
  o.push(lg.svg);
  return finishFig('Production possibility curve: where is the point?', o, 515, [
    'A PPC shows the maximum combinations of two goods an economy can produce',
    'with all resources fully and efficiently used, and given technology.',
  ]);
}
export function ppcShiftFig() {
  const ox = 110, oy = 450, aw = 430, ah = 290;
  const o = [axes(ox, oy, aw, ah, 'Output of good X', 'Output of good Y')];
  const r1 = [0.58 * aw, 0.58 * ah], r2 = [0.95 * aw, 0.95 * ah];
  o.push(ppcArc(ox, oy, r1[0], r1[1], C.muted, 5), ppcArc(ox, oy, r2[0], r2[1], C.tealDark, 6, true));
  const a = Math.SQRT1_2;
  const p1 = [ox + r1[0] * a, oy - r1[1] * a], p2 = [ox + r2[0] * a, oy - r2[1] * a];
  o.push(arrow(p1[0] + 8, p1[1] - 8, p2[0] - 10, p2[1] + 10, { color: TD, marker: 'ahT', w: 4.5 }));
  o.push(t(ox + r1[0] * 0.5, oy - r1[1] * 0.866 - 14, 'PPC1', { size: 21, weight: 700, fill: C.muted, anchor: 'middle' }));
  o.push(t(ox + r2[0] * 0.6 + 8, oy - r2[1] * 0.8 - 18, 'PPC2', { size: 21, weight: 700, fill: TD, anchor: 'middle' }));
  const lg = box(570, 150, 300, 300, 'Six supply-side measures', [
    'Education and training', 'Labour market reforms', 'Lower direct taxes', 'Deregulation', 'Incentives to work and invest', 'Privatisation',
  ].map((x) => '• ' + x).concat(['', 'Success shifts the PPC outwards.']), { fill: '#ffffff', edge: C.panelEdge, hfill: TD, size: 16, lh: 28, hsize: 19 });
  o.push(lg);
  return finishFig('Supply-side policy: shifting the PPC outwards', o, 510, [
    'Supply-side policy works on productive capacity (quantity, quality, efficiency of factors).',
    'Demand-side policy (fiscal, monetary) works on total spending.',
  ]);
}

// ---------- Labour market ----------
export function labourMarketFig() {
  const ox = 110, oy = 450, aw = 450, ah = 290, u = U(ox, oy, aw, ah, 1.3);
  const o = [axes(ox, oy, aw, ah, 'Quantity of labour', 'Wage rate')];
  o.push(ln(u, 0.12, 0.88, 0.88, 0.12, B, 5), ln(u, 0.37, 0.88, 1.13, 0.12, R, 5), ln(u, 0.12, 0.12, 0.88, 0.88, C.ink, 5));
  o.push(t(u.X(0.12) - 6, u.Y(0.88) - 12, 'D', { size: 21, weight: 700, fill: B, anchor: 'middle' }));
  o.push(t(u.X(1.13) + 10, u.Y(0.12) + 28, 'D1', { size: 21, weight: 700, fill: R, anchor: 'middle' }));
  o.push(t(u.X(0.88) + 14, u.Y(0.88) - 8, 'S', { size: 21, weight: 700, anchor: 'middle' }));
  o.push(arr(u, 0.27, 0.8, 0.37, 0.8, { color: R, marker: 'ahR' }));
  o.push(dsh(u, 0, 0.5, 0.5, 0.5), dsh(u, 0.5, 0, 0.5, 0.5), dsh(u, 0, 0.625, 0.625, 0.625), dsh(u, 0.625, 0, 0.625, 0.625));
  o.push(t(ox - 10, u.Y(0.5) + 18, 'W', { size: 18, weight: 700, anchor: 'end' }), t(ox - 10, u.Y(0.625) - 2, 'W1', { size: 18, weight: 700, anchor: 'end' }));
  o.push(t(u.X(0.5) - 4, oy + 24, 'Q', { size: 18, weight: 700, anchor: 'end' }), t(u.X(0.625) + 4, oy + 24, 'Q1', { size: 18, weight: 700 }));
  o.push(pt(u, 0.5, 0.5, '#fff', 8), pt(u, 0.625, 0.625, C.mustard, 9));
  const lg = legend(590, 150, 280, [
    ['Demand for labour rises', { bold: true, fill: R }],
    'D shifts right to D1',
    'The wage rises from W to W1',
    'Employment rises from Q to Q1',
    ['Demand for labour is a derived demand: it comes from demand for the product.', { gap: true }],
  ], 33);
  o.push(lg.svg);
  return finishFig('The labour market: a rise in demand for labour', o, 510, [
    'Labour-market diagram checklist',
    'Vertical axis: wage rate. Horizontal axis: quantity of labour.',
    'D slopes down, S slopes up; mark equilibrium W and Q where they cross.',
    'Draw the new curve (D1 or S1), mark W1 and Q1, and add arrows for the direction of change.',
  ]);
}
