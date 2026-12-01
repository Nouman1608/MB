// Cambridge A Level Economics 9708, 5.2 Fiscal policy: an AD shift right on three sections of the AS/LRAS curve.
import { C, svg, axes, poly, line, dot, cap, t, panel, dash } from '../cambridge-a-economics-helpers.mjs';

export const slug = 'cambridge-a-level-economics-9708-fiscal-policy-as';

const XV = 140; // x offset of the vertical section
// AS height (up from the axis) at x offset x, for x <= XV
const asUp = (x) => (x <= 70 ? 40 + ((x - 10) * 8) / 60 : 48 + 102 * (((x - 70) / 70) ** 1.6));
const SLOPE = 0.9;

function panelAdAs(px, title, xp, outcome) {
  const py = 150, x0 = px + 34, y0 = py + 250, h = 225, w = 235;
  const o = [];
  o.push(cap(px + 130, py - 24, title, C.tealDark, 17, 'middle'));
  o.push(axes(x0, y0, w, h, 'Real output', 'Price level'));
  // AS
  const pts = [];
  for (let x = 10; x <= XV; x += 5) pts.push([x0 + x, y0 - asUp(x)]);
  pts.push([x0 + XV, y0 - 208]);
  o.push(poly(pts, C.blue, 4.5));
  
  // AD0 through the chosen point
  const yp = xp >= XV ? 160 : asUp(xp);
  const c0 = yp + SLOPE * xp;
  const shift = 34;
  const c1 = c0 + SLOPE * shift;
  const clipLine = (c, col, label) => {
    const xTop = (c - 205) / SLOPE;
    const xa = Math.max(14, xTop);
    const xb = Math.min(w - 14, (c - 18) / SLOPE);
    o.push(poly([[x0 + xa, y0 - (c - SLOPE * xa)], [x0 + xb, y0 - (c - SLOPE * xb)]], col, 4.5));
  };
  clipLine(c0, C.tealDark, 'AD0');
  clipLine(c1, C.rust, 'AD1');
  // equilibria
  const sol = (c) => {
    let x = 10;
    while (x < XV && asUp(x) < c - SLOPE * x) x += 0.5;
    if (x >= XV) return [XV, c - SLOPE * XV];
    return [x, asUp(x)];
  };
  const [ex0, ey0] = sol(c0), [ex1, ey1] = sol(c1);
  o.push(dot(x0 + ex0, y0 - ey0, C.mustard, 7));
  o.push(dot(x0 + ex1, y0 - ey1, C.mustard, 7));
  o.push(dash(x0 + ex1, y0 - ey1, x0 + ex1, y0, C.muted, 1.5));
  o.push(dash(x0 + ex0, y0 - ey0, x0 + ex0, y0, C.muted, 1.5));
  o.push(dash(x0, y0 - ey1, x0 + ex1, y0 - ey1, C.muted, 1.5));
  o.push(dash(x0, y0 - ey0, x0 + ex0, y0 - ey0, C.muted, 1.5));
  outcome.forEach((s, i) => o.push(t(px + 130, y0 + 66 + i * 21, s, { size: 15, weight: i === 0 ? 700 : 400, anchor: 'middle', fill: i === 0 ? C.ink : C.muted })));
  return o.join('');
}

function fiscal() {
  const o = [];
  o.push(panelAdAs(10, 'Spare capacity (highly elastic)', 40, ['Output up, price level little changed', 'Employment up']));
  o.push(panelAdAs(300, 'Upward sloping section', 105, ['Output, price level, employment', 'all rise']));
  o.push(panelAdAs(590, 'Vertical (full capacity)', 140, ['Output and employment unchanged', 'Price level rises']));
  o.push(panel(30, 500, 840, 112, '#fff', C.panelEdge));
  o.push(cap(450, 530, 'Expansionary fiscal policy (more spending, lower taxes) shifts AD right.', C.ink, 17, 'middle'));
  o.push(t(450, 556, 'Where the economy sits on the curve decides how the effect splits between output and prices.', { size: 16, anchor: 'middle', fill: C.tealDark }));
  o.push(line(120, 590, 160, 590, C.blue, 5)); o.push(t(168, 596, 'AS', { size: 16, weight: 700, fill: C.blue }));
  o.push(line(250, 590, 290, 590, C.tealDark, 5)); o.push(t(298, 596, 'AD0 (before)', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(line(470, 590, 510, 590, C.rust, 5)); o.push(t(518, 596, 'AD1 (after expansionary policy)', { size: 16, weight: 700, fill: C.rust }));
  return svg(900, 636, 'Expansionary fiscal policy at different points on AS', o.join('\n'));
}

export const figures = [
  { name: '01-ad-shift-three-sections', after: '## AD/AS analysis on the three sections of LRAS', svg: fiscal(),
    alt: 'Three AD and AS diagrams. With spare capacity, a rightward AD shift raises output and employment with little change in the price level. On the upward-sloping section, output, price level and employment all rise. On the vertical section at full capacity, output and employment are unchanged and only the price level rises.',
    caption: 'The same rightward AD shift has different effects on output and prices depending on the section of AS.' },
];
