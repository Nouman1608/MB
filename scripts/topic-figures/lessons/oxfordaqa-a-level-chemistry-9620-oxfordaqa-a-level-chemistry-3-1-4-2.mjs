// OxfordAQA A-level Chemistry 9620 3.1.4.2 Calorimetry: temperature-time graph with extrapolation (Required practical 2).
import { C, t, tc, rect, line, dash, ax, path, finish } from './_oxa-chem-g1-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-1-4-2';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 410, '#ffffff', C.panelEdge, 2.5, 14));
  ax(o, 130, 450, 690, 290, 'Time', 'Temperature');
  const xm = 300, yS = 380, yE = 242;
  o.push(dash(xm, 215, xm, 450, C.muted, 2)); o.push(tc(xm, 205, 'second reagent added (time of mixing)', { size: 15, weight: 700 }));
  o.push(dash(132, yE, xm, yE, C.rust, 2.5)); o.push(dash(132, yS, xm, yS, C.rust, 2.5));
  o.push(path(`M132,${yS} L${xm},${yS} C310,330 330,285 370,255 L780,330`, { stroke: C.ink, w: 5 }));
  o.push(`<line x1="370" y1="255" x2="${xm}" y2="${yE}" stroke="${C.rust}" stroke-width="3.5" stroke-dasharray="8 6"/>`);
  o.push(`<line x1="205" y1="${yE + 4}" x2="205" y2="${yS - 4}" stroke="${C.rust}" stroke-width="4" marker-start="url(#ahR)" marker-end="url(#ahR)"/>`);
  o.push(t(218, 318, 'ΔT', { size: 20, weight: 700, fill: C.rust }));
  o.push(t(140, yS + 26, 'temperatures', { size: 15, fill: C.muted })); o.push(t(140, yS + 46, 'before mixing', { size: 15, fill: C.muted }));
  o.push(t(140, yE - 10, 'extrapolated value', { size: 15, weight: 700, fill: C.rust }));
  o.push(t(420, 380, 'Cooling line extended back to the time of mixing', { size: 15, weight: 700 }));
  o.push(t(420, 402, '(dashed), so heat loss is allowed for', { size: 15 }));
  o.push(t(70, 142, 'Required practical 2: temperature against time', { size: 18, weight: 700, fill: C.tealDark }));
  return finish(o, 520, 'Finding ΔT by extrapolation', ['ΔT = extrapolated value − starting value. Then q = mcΔT, and a temperature rise gives a negative ΔH.']);
}
export const figures = [{ name: '01-extrapolated-delta-t', after: '## Required practical 2: reactions in solution', svg: fig(),
  alt: 'Graph of temperature against time. The temperature is steady before the second reagent is added at a marked time of mixing, then rises quickly to a maximum and cools slowly. The cooling line is extended back as a dashed line to the time of mixing, and ΔT is the vertical distance between this extrapolated value and the starting temperature.',
  caption: 'Extrapolating the cooling line back to the time of mixing gives ΔT = extrapolated value − starting value.' }];
