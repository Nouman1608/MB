// Figure for Cambridge O Level Chemistry 5070, Air quality and climate: how greenhouse gases cause global warming.
import { C, t, tc, rect, arrow, circ, path, bdg, lines, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-air-quality-and-climate';
function fig() {
  const o = [];
  o.push(rect(50, 100, 380, 470, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 134, 'Space', { size: 16, weight: 700, fill: C.muted }));
  o.push(circ(330, 170, 30, C.mustard, C.ink, 3)); o.push(t(372, 176, 'Sun', { size: 16, weight: 700 }));
  // greenhouse-gas layer
  o.push(rect(70, 300, 340, 74, C.tealLight, C.tealDark, 2.5, 8));
  o.push(t(80, 326, 'CO₂ and CH₄', { size: 15, weight: 700, fill: C.tealDark }));
  o.push(t(80, 348, 'absorb, re-emit', { size: 15 }));
  // surface
  o.push(rect(70, 480, 340, 60, '#cfe0b8', C.grass, 2.5, 8));
  o.push(t(80, 516, "Earth's surface", { size: 16, weight: 700 }));
  // 1 incoming
  o.push(arrow(325, 205, 290, 474, { color: C.olive, marker: 'ahO', w: 4 }));
  bdg(o, 322, 240, 1);
  // 2 surface absorbs
  bdg(o, 385, 510, 2);
  // 3 emits upward
  o.push(arrow(150, 474, 150, 380, { color: C.rust, marker: 'ahR', w: 4 }));
  bdg(o, 120, 430, 3);
  // 4 re-emitted: some back down, some up
  o.push(arrow(215, 380, 215, 474, { color: C.rust, marker: 'ahR', w: 3 }));
  bdg(o, 245, 430, 4);
  // 5 only a little escapes
  o.push(arrow(150, 294, 150, 236, { color: C.muted, marker: 'ah', w: 2, dash: '6 5' }));
  bdg(o, 120, 262, 5);
  o.push(rect(450, 100, 400, 470, C.tealLight, C.tealDark, 3, 14));
  o.push(t(468, 134, 'Global warming in five steps', { size: 19, weight: 700, fill: C.tealDark }));
  const steps = ["Sun's energy reaches Earth; some is reflected.", 'The surface absorbs energy and warms.', 'The surface emits thermal energy.', 'CO₂ and CH₄ absorb this energy and re-emit it in all directions, some back to Earth.', 'Less thermal energy is lost to space; average temperature rises.'];
  let y = 176;
  steps.forEach((s, i) => { bdg(o, 478, y - 5, i + 1); y = lines(o, 504, y, [s], 320, { size: 16 }) + 18; });
  return finish(o, 570, 'How CO₂ and CH₄ cause global warming', ['Greenhouse gases absorb and emit thermal energy and reduce its loss to space. They do not "trap sunlight" and they do not damage the ozone layer.']);
}
export const figures = [{
  name: '01-global-warming-five-steps', after: '## How greenhouse gases cause global warming', notesAfter: '## Global warming in five steps',
  check: ['absorb', 'space'], svg: fig(),
  alt: 'Diagram of global warming in five numbered steps. Step 1: an arrow carries the Sun’s energy from space down to the Earth’s surface, and some is reflected. Step 2: the surface absorbs energy and warms. Step 3: an arrow shows the surface emitting thermal energy upward to a layer of CO₂ and CH₄. Step 4: the layer absorbs this energy and re-emits it in all directions, with some arrows back down to Earth. Step 5: a thin dashed arrow shows that less thermal energy is lost to space, so the average temperature rises.',
  caption: 'CO₂ and CH₄ absorb and re-emit thermal energy, so less of it is lost to space.' }];
