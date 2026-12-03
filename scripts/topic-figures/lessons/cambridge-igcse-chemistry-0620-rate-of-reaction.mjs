// Reading rate graphs: volume of gas against time (0620 6.2).
import { C, t, rect, panel, circ, wtext, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-rate-of-reaction';
function curve(x0, yb, H, tau, xEnd) {
  const pts = [];
  for (let x = 0; x <= xEnd; x += 8) pts.push(`${x0 + x},${(yb - H * (1 - Math.exp(-x / tau))).toFixed(1)}`);
  return `M${pts.join(' L')}`;
}
function fig() {
  const o = [];
  o.push(panel(40, 100, 820, 400));
  const x0 = 110, yb = 450, H = 250;
  o.push(`<line x1="${x0}" y1="${yb}" x2="${x0}" y2="130" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
  o.push(`<line x1="${x0}" y1="${yb}" x2="830" y2="${yb}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
  o.push(t(x0 + 16, 140, 'volume of gas (or mass lost)', { size: 16, weight: 700 }));
  o.push(t(826, yb + 32, 'time', { size: 16, weight: 700, anchor: 'end' }));
  o.push(`<path d="${curve(x0, yb, H, 45, 270)}" fill="none" stroke="${C.rust}" stroke-width="5" stroke-linecap="round"/>`);
  o.push(`<path d="${curve(x0, yb, H, 150, 700)}" fill="none" stroke="${C.blue}" stroke-width="5" stroke-linecap="round"/>`);
  o.push(circ(x0 + 270, yb - H * (1 - Math.exp(-270 / 45)), 7, C.rust, C.ink, 2));
  o.push(t(x0 + 270, yb - H * 0.998 - 22, 'finished', { size: 15, fill: C.rust, weight: 700, anchor: 'middle' }));
  o.push(t(x0 + 330, 158, 'steeper: faster', { size: 17, weight: 700, fill: C.rust }));
  o.push(t(x0 + 330, 178, '(e.g. powder, warmer, catalyst)', { size: 15, fill: C.rust }));
  o.push(t(x0 + 420, 290, 'less steep: slower', { size: 17, weight: 700, fill: C.blue }));
  o.push(t(x0 + 420, 312, '(e.g. lumps, cooler)', { size: 15, fill: C.blue }));
  o.push(t(x0 + 580, 340, 'same final volume:', { size: 15, anchor: 'middle', fill: C.muted }));
  o.push(t(x0 + 580, 360, 'same amount of limiting reactant', { size: 15, anchor: 'middle', fill: C.muted }));
  o.push(t(450, 524, 'Gradient = rate: steepest at the start, flat when the limiting reactant has run out.', { size: 17, weight: 700, anchor: 'middle' }));
  const rows = [['Steeper, same final level', 'faster, same amount of limiting reactant'], ['Less steep, same final level', 'slower, same amount of limiting reactant'], ['Lower final level', 'less limiting reactant used'], ['Higher final level', 'more limiting reactant used']];
  o.push(t(60, 566, 'New curve is…', { size: 16, weight: 700, fill: C.muted })); o.push(t(380, 566, 'It means…', { size: 16, weight: 700, fill: C.muted }));
  rows.forEach((r, i) => {
    const y = 580 + i * 44;
    o.push(rect(40, y, 820, 38, i % 2 ? '#ffffff' : C.tealLight, C.panelEdge, 2, 8));
    o.push(t(60, y + 26, r[0], { size: 16, weight: 700 })); o.push(t(380, y + 26, r[1], { size: 16 }));
  });
  return done(o, 780, 'Reading rate graphs');
}
export const figures = [{
  name: '01-rate-graph-curves', after: '## Interpreting rate data and graphs (Core)', svg: fig(),
  alt: 'A graph of volume of gas against time with two curves that finish at the same final volume. The steeper curve is faster, for example powder, warmer or with a catalyst. The less steep curve is slower, for example lumps or cooler. Both reach the same final volume because the amount of limiting reactant is the same. The gradient is the rate: steepest at the start and flat when the limiting reactant has run out. A table gives what a steeper, less steep, lower or higher final level means.',
  caption: 'Gradient is rate; a steeper curve with the same final level is faster, and the final level shows how much limiting reactant was used.' }];
