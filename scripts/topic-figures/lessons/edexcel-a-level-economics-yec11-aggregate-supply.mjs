// Pilot figures for Edexcel A Level Economics YEC11: aggregate supply.
// Shapes are illustrative; the lesson's worked numbers are not plotted.
import { C, svg, panel, t, path } from '../style.mjs';

export const slug = 'edexcel-a-level-economics-yec11-aggregate-supply';
const W = 900;

function axes(x0, y0, w, h, xl, yl) {
  return [
    `<line x1="${x0}" y1="${y0}" x2="${x0 + w}" y2="${y0}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`,
    `<line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 - h}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`,
    t(x0 + w - 4, y0 + 34, xl, { size: 18, weight: 700, anchor: 'end' }),
    t(x0 - 14, y0 - h - 10, yl, { size: 18, weight: 700, anchor: 'start' }),
  ].join('');
}
const dash = (x1, y1, x2, y2, col = C.ink) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="2" stroke-dasharray="6 6"/>`;
const dot = (x, y, fill = C.mustard) => `<circle cx="${x}" cy="${y}" r="9" fill="${fill}" stroke="${C.ink}" stroke-width="2.5"/>`;

// ---------- 1. Movement along SRAS vs shift of SRAS ----------
function sras() {
  const o = [];
  const x0 = 110, y0 = 600, w = 680, h = 470;
  o.push(axes(x0, y0, w, h, 'Real national output', 'General price level'));
  // SRAS1: (180,520) -> (640,170). SRAS2 (left): shifted +70 x left => (110..) use offset -90 in x
  o.push(path(`M${x0 + 70} ${y0 - 70} L${x0 + 530} ${y0 - 420}`, { stroke: C.blue, w: 4.5 }));
  o.push(path(`M${x0 + 20} ${y0 - 123} L${x0 + 410} ${y0 - 420}`, { stroke: C.rust, w: 4.5, extra: 'stroke-dasharray="10 7"' }));
  o.push(t(x0 + 540, y0 - 424, 'SRAS', { size: 20, weight: 700, fill: C.blue }));
  o.push(t(x0 + 395, y0 - 428, 'SRAS<tspan font-size="14" dy="5">1</tspan>', { size: 20, weight: 700, fill: C.rust }));
  // movement: two points on SRAS
  o.push(dot(x0 + 200, y0 - 168), dot(x0 + 360, y0 - 290));
  o.push(path(`M${x0 + 212} ${y0 - 182} L${x0 + 346} ${y0 - 276}`, { stroke: C.tealDark, w: 4, extra: 'marker-end="url(#ahT)"' }));
  o.push(t(x0 + 390, y0 - 262, 'Price level rises: move along', { size: 17, weight: 700, fill: C.tealDark }));
  // shift arrow
  o.push(`<line x1="${x0 + 307}" y1="${y0 - 250}" x2="${x0 + 200}" y2="${y0 - 250}" stroke="${C.rust}" stroke-width="4" marker-end="url(#ahR)"/>`);
  o.push(t(x0 + 400, y0 - 150, 'Costs rise: whole curve', { size: 17, weight: 700, fill: C.rust }));
  o.push(t(x0 + 400, y0 - 128, 'shifts left (SRAS to SRAS<tspan font-size="12" dy="4">1</tspan>)', { size: 17, weight: 700, fill: C.rust }));
  o.push(panel(60, 650, 780, 170, '#fff', C.panelEdge));
  o.push(t(80, 686, 'Which one moves the economy along the curve, and which shifts it?', { size: 19, weight: 700 }));
  o.push(t(80, 718, 'Change in the price level: movement along SRAS (costs unchanged).', { size: 17, fill: C.tealDark }));
  o.push(t(80, 746, 'Change in costs (energy, exchange rate, taxes on firms): SRAS shifts.', { size: 17, fill: C.rust }));
  o.push(t(80, 774, 'Left shift = costs up, less supplied at every price level.', { size: 17 }));
  o.push(t(80, 802, 'Right shift = costs down, more supplied at every price level.', { size: 17 }));
  o.push(t(W / 2, 850, 'Illustrative, shape only', { size: 16, fill: C.muted, anchor: 'middle', italic: true }));
  return svg(W, 870, 'Movement along SRAS or shift of SRAS', o.join('\n'));
}

// ---------- 2. Classical and Keynesian LRAS ----------
function lras() {
  const o = [];
  const pw = 400, h = 380, y0 = 520;
  // left panel: classical
  const a = 40, b = 480;
  o.push(axes(a + 20, y0, pw - 60, h, 'Real output', 'Price level'));
  o.push(path(`M${a + 230} ${y0} L${a + 230} ${y0 - h + 10}`, { stroke: C.blue, w: 5 }));
  o.push(t(a + 244, y0 - h + 30, 'LRAS', { size: 20, weight: 700, fill: C.blue }));
  o.push(t(a + 230, y0 + 34, 'Y<tspan font-size="13" dy="4">fe</tspan>', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(t(a + 230, 120, 'Classical', { size: 22, weight: 700, anchor: 'middle' }));
  o.push(t(a + 40, y0 - 160, 'Vertical at full', { size: 16, fill: C.muted }));
  o.push(t(a + 40, y0 - 138, 'employment output', { size: 16, fill: C.muted }));
  // right panel: Keynesian 3 sections
  o.push(axes(b + 20, y0, pw - 60, h, 'Real output', 'Price level'));
  const pts = [[b + 40, y0 - 70], [b + 150, y0 - 70], [b + 285, y0 - 250], [b + 285, y0 - h + 10]];
  o.push(path(`M${pts[0]} L${pts[1]} L${pts[2]} L${pts[3]}`.replace(/,/g, ' '), { stroke: C.blue, w: 5 }));
  o.push(t(b + 300, y0 - h + 30, 'LRAS', { size: 20, weight: 700, fill: C.blue }));
  o.push(t(b + 230, 120, 'Keynesian', { size: 22, weight: 700, anchor: 'middle' }));
  o.push(t(b + 60, y0 - 84, '1', { size: 20, weight: 700, fill: C.tealDark }));
  o.push(t(b + 190, y0 - 158, '2', { size: 20, weight: 700, fill: C.olive }));
  o.push(t(b + 305, y0 - 190, '3', { size: 20, weight: 700, fill: C.rust }));
  o.push(panel(40, 580, 820, 190, '#fff', C.panelEdge));
  o.push(t(60, 616, 'Classical: wages and prices adjust, so output returns to full employment.', { size: 17, weight: 700 }));
  o.push(t(60, 644, 'More AD raises only the price level in the long run.', { size: 17 }));
  o.push(t(60, 680, 'Keynesian: wages and prices are slow to fall, so spare capacity can persist.', { size: 17, weight: 700 }));
  o.push(t(60, 708, '1 Horizontal: spare capacity, output rises with no price rise.', { size: 17, fill: C.tealDark }));
  o.push(t(60, 734, '2 Upward sloping: bottlenecks push up costs and prices.', { size: 17, fill: C.olive }));
  o.push(t(60, 760, '3 Vertical: full capacity, extra AD only raises prices.', { size: 17, fill: C.rust }));
  o.push(t(W / 2, 800, 'Illustrative, shape only', { size: 16, fill: C.muted, anchor: 'middle', italic: true }));
  return svg(W, 820, 'Two shapes of long-run aggregate supply', o.join('\n'));
}

// ---------- 3. LRAS shift: six named factors ----------
function lrasFactors() {
  const o = [];
  const x0 = 110, y0 = 600, w = 680, h = 470;
  o.push(axes(x0, y0, w, h, 'Real national output', 'General price level'));
  o.push(path(`M${x0 + 300} ${y0} L${x0 + 300} ${y0 - 440}`, { stroke: C.blue, w: 5 }));
  o.push(path(`M${x0 + 440} ${y0} L${x0 + 440} ${y0 - 440}`, { stroke: C.tealDark, w: 5, extra: 'stroke-dasharray="10 7"' }));
  o.push(`<line x1="${x0 + 310}" y1="${y0 - 330}" x2="${x0 + 428}" y2="${y0 - 330}" stroke="${C.tealDark}" stroke-width="4" marker-end="url(#ahT)"/>`);
  o.push(t(x0 + 300, y0 - 448, 'LRAS', { size: 20, weight: 700, fill: C.blue, anchor: 'middle' }));
  o.push(t(x0 + 440, y0 - 448, 'LRAS₁', { size: 20, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(t(x0 + 300, y0 + 32, 'Y', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(t(x0 + 440, y0 + 32, 'Y₁', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(t(x0 + 372, y0 - 296, 'Capacity rises', { size: 17, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  const f = [['Technology', C.blue], ['Productivity', C.blue], ['Education and skills', C.blue], ['Regulation and tax', C.blue], ['Demography and migration', C.blue], ['Competition policy', C.blue]];
  o.push(panel(60, 650, 780, 190, '#fff', C.panelEdge));
  o.push(t(80, 684, 'Six named factors that shift LRAS (to the right when they improve capacity):', { size: 18, weight: 700 }));
  f.forEach(([s], i) => {
    const cx = 80 + (i % 2) * 380, cy = 722 + Math.floor(i / 2) * 40;
    o.push(`<circle cx="${cx + 8}" cy="${cy - 6}" r="8" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2"/>`);
    o.push(t(cx + 28, cy, s, { size: 18 }));
  });
  o.push(t(W / 2, 870, 'Illustrative, shape only', { size: 16, fill: C.muted, anchor: 'middle', italic: true }));
  return svg(W, 890, 'What shifts long-run aggregate supply', o.join('\n'));
}

export const figures = [
  { name: '01-sras-move-or-shift', after: '### Movement or shift?', svg: sras(),
    alt: 'Short-run aggregate supply diagram with the general price level on the vertical axis and real national output on the horizontal axis. A rise in the price level is shown as a movement up along the SRAS curve. A rise in costs is shown as a shift of the whole curve to the left.',
    caption: 'A price-level change moves along SRAS; a cost change shifts it.' },
  { name: '02-lras-classical-keynesian', after: '### Why the shape matters', svg: lras(),
    alt: 'Two long-run aggregate supply diagrams side by side. The classical LRAS is a vertical line at full-employment output. The Keynesian LRAS has three sections: horizontal at low output, upward sloping in the middle, and vertical at full capacity.',
    caption: 'Classical LRAS is vertical; Keynesian LRAS has three sections.' },
  { name: '03-lras-shift-factors', after: '### Factors that shift both curves', svg: lrasFactors(),
    alt: 'Long-run aggregate supply diagram showing a vertical LRAS curve shifting to the right to LRAS1, meaning higher capacity. A panel lists the six named factors: technology, productivity, education and skills, regulation and tax, demography and migration, and competition policy.',
    caption: 'Six named factors can shift LRAS to the right.' },
];
