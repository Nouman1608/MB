// Figure for AQA A-level Chemistry 7405, Functional group test tube reactions: positive results at a glance.
import { C, t, tc, rect, arrow, circ, path, finish, tube, wrap } from './_aqa-chem-c02-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-functional-group-test-tube-reactions';
const ORANGE = '#e9a23b', CLEAR = '#eef5f7', GREEN = '#5c9a5a', BLUE = '#4a7fc1', RED = '#b5402a';
function cell(o, x, y, w, h, title, cond, neg, before, after, pos) {
  o.push(rect(x, y, w, h, '#ffffff', C.panelEdge, 2.5, 14));
  wrap(title, 17, w - 28).forEach((s, i) => o.push(t(x + 14, y + 30 + i * 22, s, { size: 17, weight: 700, fill: C.tealDark })));
  o.push(t(x + 14, y + 80, cond, { size: 14, fill: C.muted }));
  const ty = y + 98, tw = 44, th = 110;
  before(o, x + 40, ty, tw, th);
  o.push(arrow(x + 100, ty + 66, x + 138, ty + 66, { w: 3.5 }));
  after(o, x + w - 40 - tw - 10, ty, tw, th);
  wrap(pos, 15, w - 28).forEach((s, i) => o.push(t(x + 14, y + 236 + i * 19, s, { size: 15, weight: 700 })));
  o.push(t(x + 14, y + h - 14, neg, { size: 14, fill: C.muted }));
}
const plain = (f) => (o, x, y, w, h) => tube(o, x, y, w, h, f, 40);
function fig() {
  const o = [];
  const W = 250, H = 300, xs = [50, 325, 600], ys = [110, 430];
  cell(o, xs[0], ys[0], W, H, 'Alkene: bromine water', 'shake, room temperature', 'Negative: stays orange', plain(ORANGE), plain(CLEAR), 'Orange to colourless');
  cell(o, xs[1], ys[0], W, H, 'Alcohol: acidified K₂Cr₂O₇', 'warm', 'Negative: tertiary stays orange', plain(ORANGE), plain(GREEN), 'Orange to green (primary or secondary)');
  cell(o, xs[2], ys[0], W, H, 'Aldehyde: Fehling’s solution', 'warm in a water bath', 'Negative: ketone stays blue', plain(BLUE), (o2, x, y, w, h) => { tube(o2, x, y, w, h, BLUE, 40); tube(o2, x, y, w, h, RED, 88); }, 'Blue to red precipitate');
  cell(o, xs[0], ys[1], W, H, 'Aldehyde: Tollens’ reagent', 'warm in a water bath', 'Negative: ketone, no change', plain(CLEAR), (o2, x, y, w, h) => {
    const yb = y + h - w / 2;
    o2.push(`<path d="M${x + 2},${y + 30} L${x + 2},${yb} A${w / 2 - 2},${w / 2 - 2} 0 0 0 ${x + w - 2},${yb} L${x + w - 2},${y + 30}" fill="none" stroke="#a9b4bd" stroke-width="8"/>`);
    tube(o2, x, y, w, h, null, 40);
  }, 'Silver mirror');
  cell(o, xs[1], ys[1], W, H, 'Carboxylic acid: Na₂CO₃ or NaHCO₃(aq)', 'room temperature', 'Negative: alcohol, aldehyde, no fizz', plain(CLEAR), (o2, x, y, w, h) => {
    tube(o2, x, y, w, h, CLEAR, 40);
    [[x + 12, y + 90], [x + 28, y + 70], [x + 18, y + 55], [x + 30, y + 98], [x + 22, y + 20], [x + 14, y + 10]].forEach(([a, b], i) => o2.push(circ(a, b, 4 + (i % 3), 'none', C.blue, 2)));
  }, 'Effervescence; CO₂ turns limewater milky');
  // halogenoalkane panel
  const x = xs[2], y = ys[1];
  o.push(rect(x, y, W, H, '#ffffff', C.panelEdge, 2.5, 14));
  wrap('Halogenoalkane: NaOH(aq), then HNO₃, then AgNO₃(aq)', 17, W - 28).forEach((s, i) => o.push(t(x + 14, y + 30 + i * 22, s, { size: 17, weight: 700, fill: C.tealDark })));
  o.push(t(x + 14, y + 100, 'warm, then acidify', { size: 14, fill: C.muted }));
  [['Cl⁻', 'white', '#ffffff'], ['Br⁻', 'cream', '#f2e7b8'], ['I⁻', 'yellow', '#e8d23a']].forEach(([ion, name, col], i) => {
    const tx = x + 38 + i * 70;
    tube(o, tx, y + 118, 36, 95, CLEAR, 30); tube(o, tx, y + 118, 36, 95, col, 70);
    o.push(tc(tx + 18, y + 236, ion, { size: 16, weight: 700 })); o.push(tc(tx + 18, y + 256, name, { size: 14 }));
  });
  o.push(t(x + 14, y + H - 14, 'Negative: no precipitate', { size: 14, fill: C.muted }));
  return finish(o, ys[1] + H, 'Test-tube tests for functional groups', ['Use a separate small sample for each test and acidify with nitric acid before adding silver nitrate. Positive results: bromine water decolourised, dichromate orange to green, silver mirror, red precipitate, effervescence, coloured silver halide.']);
}
export const figures = [{
  name: '01-test-tube-results', after: '## The tests at a glance', svg: fig(),
  alt: 'Six panels showing positive test-tube results. Alkene with bromine water: orange to colourless. Alcohol with acidified potassium dichromate: orange to green. Aldehyde with Fehling solution: blue to red precipitate. Aldehyde with Tollens reagent: silver mirror. Carboxylic acid with carbonate: effervescence. Halogenoalkane then silver nitrate: chloride white, bromide cream, iodide yellow precipitate.',
  caption: 'Positive results for the alkene, alcohol, aldehyde, carboxylic acid and halogenoalkane tests.' }];
