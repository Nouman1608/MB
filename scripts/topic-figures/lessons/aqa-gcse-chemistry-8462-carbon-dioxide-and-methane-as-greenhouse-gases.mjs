// Figure for AQA GCSE Chemistry 8462, Carbon dioxide and methane as greenhouse gases: the greenhouse effect.
import { C, t, tc, rect, circ, arrow, lines, finish } from './_aqa-gcse-chem-8462-helpers.mjs';
export const slug = 'aqa-gcse-chemistry-8462-carbon-dioxide-and-methane-as-greenhouse-gases';
const badge = (cx, cy, n) => circ(cx, cy, 15, C.mustard, C.ink, 2.5) + tc(cx, cy + 6, String(n), { size: 17, weight: 700 });
function fig() {
  const o = [];
  // atmosphere band and Earth's surface
  o.push(rect(50, 250, 490, 80, '#dfe9f6', C.blue, 3, 10)); o.push(tc(430, 296, 'Greenhouse gases', { size: 19, weight: 700, fill: C.blue }));
  o.push(rect(50, 470, 490, 50, '#cfe0bf', C.tealDark, 3, 10)); o.push(tc(300, 503, 'Earth’s surface', { size: 19, weight: 700, fill: C.tealDark }));
  // Sun
  o.push(circ(95, 150, 36, C.mustard, C.ink, 3)); o.push(tc(95, 156, 'Sun', { size: 17, weight: 700 }));
  // 1 short wavelength in
  o.push(arrow(110, 190, 160, 466, { color: C.olive, marker: 'ahO', w: 5 })); o.push(badge(76, 228, 1));
  // 2 surface absorbs
  o.push(badge(76, 495, 2));
  // 3 long wavelength infrared up to the gases
  o.push(arrow(250, 466, 250, 336, { color: C.rust, marker: 'ahR', w: 5 })); o.push(badge(222, 400, 3));
  // 4 absorbed by greenhouse gases
  o.push(badge(76, 290, 4));
  // 5 re-radiated in all directions
  o.push(arrow(340, 336, 340, 466, { color: C.rust, marker: 'ahR', w: 5 })); o.push(badge(370, 400, 5));
  o.push(arrow(320, 246, 275, 160, { color: C.rust, marker: 'ahR', w: 5 }));
  o.push(arrow(400, 246, 430, 160, { color: C.rust, marker: 'ahR', w: 5 }));
  o.push(arrow(470, 246, 520, 190, { color: C.rust, marker: 'ahR', w: 5 }));
  // key
  o.push(arrow(250, 104, 300, 104, { color: C.olive, marker: 'ahO', w: 5 })); o.push(t(312, 110, 'short wavelength', { size: 15 }));
  o.push(arrow(250, 132, 300, 132, { color: C.rust, marker: 'ahR', w: 5 })); o.push(t(312, 138, 'long wavelength infrared', { size: 15 }));
  // steps
  const steps = ['Short wavelength radiation from the Sun passes through the atmosphere.', 'The Earth’s surface absorbs it and warms.', 'The surface emits long wavelength infrared radiation.', 'Greenhouse gases absorb some of it.', 'They re-radiate it in all directions, some back to the surface, so the Earth is warmer.'];
  let y = 124;
  steps.forEach((s, i) => { o.push(badge(590, y - 5, i + 1)); y = lines(o, 620, y, [s], 232, { size: 16, lh: 1.35 }) + 22; });
  return finish(o, 540, 'The greenhouse effect', ['Greenhouse gases: water vapour, carbon dioxide and methane. They absorb and re-radiate infrared; they do not reflect sunlight.']);
}
export const figures = [{
  name: '01-greenhouse-effect', after: '### The greenhouse effect: step by step', svg: fig(),
  alt: 'Diagram of the greenhouse effect with five numbered steps. 1: short wavelength radiation from the Sun passes through the atmosphere to the Earth’s surface. 2: the surface absorbs it and warms. 3: the surface emits long wavelength infrared radiation upwards. 4: the layer of greenhouse gases absorbs some of it. 5: the gases re-radiate it in all directions, some back down to the surface, so the Earth is warmer. The greenhouse gases are water vapour, carbon dioxide and methane.',
  caption: 'Short wavelength radiation in, long wavelength infrared out, and greenhouse gases send some of it back.' }];
