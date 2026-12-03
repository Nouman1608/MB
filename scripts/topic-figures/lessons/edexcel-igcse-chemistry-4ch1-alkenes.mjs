// Figure for Edexcel IGCSE Chemistry 4CH1, Alkenes: the bromine water test.
import { C, t, arrow, panel, tube, box, svg } from './_edexcel-igcse-chem-helpers.mjs';
export const slug = 'edexcel-igcse-chemistry-4ch1-alkenes';
function fig() {
  const o = []; const OB = '#d98a35'; const ty = 150;
  const side = (x, name, after, afterFill, res, resCol) => {
    o.push(panel(x, 100, 390, 340, '#ffffff', C.panelEdge));
    o.push(t(x + 195, 138, name, { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
    o.push(tube(x + 40, ty + 20, 70, 180, OB, 50));
    o.push(t(x + 75, ty + 232, 'Bromine water', { size: 16, anchor: 'middle' }));
    o.push(t(x + 75, ty + 254, 'orange-brown', { size: 16, anchor: 'middle', fill: C.muted }));
    o.push(arrow(x + 135, ty + 110, x + 215, ty + 110));
    o.push(t(x + 175, ty + 94, 'shake', { size: 16, anchor: 'middle' }));
    o.push(tube(x + 235, ty + 20, 70, 180, afterFill, 50));
    o.push(t(x + 270, ty + 232, res, { size: 17, weight: 700, anchor: 'middle', fill: resCol }));
    o.push(t(x + 270, ty + 254, after, { size: 16, anchor: 'middle', fill: C.muted }));
  };
  side(50, 'Alkane', 'stays orange-brown', OB, 'No change', C.tealDark);
  side(460, 'Alkene', 'orange-brown to colourless', '#f9fbfb', 'Decolourised', C.rust);
  box(o, 50, 464, 800, 64, ['CH₂=CH₂ + Br₂ → CH₂Br-CH₂Br     (1,2-dibromoethane)', 'Bromine adds across the C=C, so the colour is lost.'], { fill: C.cream, edge: C.olive, head: false, size: 17 });
  return svg(900, 560, 'The bromine water test', o.join('\n'));
}
export const figures = [{
  name: '01-bromine-water-test', after: '## The bromine water test (4.28)', svg: fig(),
  alt: 'Two test tubes of orange-brown bromine water are shaken with a sample. With an alkane the tube stays orange-brown, so there is no change. With an alkene the tube goes from orange-brown to colourless, so the bromine water is decolourised. The equation shows ethene reacting with bromine: CH2=CH2 plus Br2 gives CH2Br-CH2Br, 1,2-dibromoethane. Bromine adds across the C=C, so the colour is lost.',
  caption: 'Only the alkene decolourises bromine water, because bromine adds across the double bond.' }];
