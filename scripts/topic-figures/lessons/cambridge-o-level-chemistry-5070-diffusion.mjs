// Figure for Cambridge O Level Chemistry 5070, Diffusion: the ammonia and hydrogen chloride tube.
import { C, t, tc, rect, arrow, lines, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-diffusion';
function fig() {
  const o = [];
  o.push(rect(50, 100, 800, 390, '#ffffff', C.panelEdge, 2.5, 14));
  const ty = 300, th = 70, x1 = 150, x2 = 750;
  // tube with stoppers and cotton wool
  o.push(rect(x1, ty, x2 - x1, th, '#f4f9fb', C.ink, 4, 8));
  o.push(rect(x1 + 6, ty + 6, 56, th - 12, '#dfe9f6', C.blue, 2.5, 6));
  o.push(rect(x2 - 62, ty + 6, 56, th - 12, '#f3d9c8', C.rust, 2.5, 6));
  o.push(rect(x1 - 26, ty + 6, 26, th - 12, '#c9a27a', C.ink, 2.5, 3));
  o.push(rect(x2, ty + 6, 26, th - 12, '#c9a27a', C.ink, 2.5, 3));
  // white ring nearer the HCl end
  const rx = 520;
  o.push(rect(rx - 9, ty + 3, 18, th - 6, '#ffffff', C.muted, 2, 4));
  o.push(tc(rx, ty + th + 56, 'White ring of ammonium chloride', { size: 15, weight: 700, fill: C.ink }));
  o.push(tc(rx, ty + th + 78, 'NH₃(g) + HCl(g) → NH₄Cl(s)', { size: 15 }));
  // arrows above: distances travelled
  o.push(arrow(x1 + 70, ty - 40, rx - 20, ty - 40, { color: C.blue, marker: 'ah', w: 4 }));
  o.push(arrow(x2 - 70, ty - 40, rx + 20, ty - 40, { color: C.rust, marker: 'ahR', w: 4 }));
  o.push(t(x1 + 70, ty - 56, 'NH₃, Mr 17', { size: 16, weight: 700, fill: C.blue }));
  o.push(t(x2 - 70, ty - 56, 'HCl, Mr 36.5', { size: 16, weight: 700, fill: C.rust, anchor: 'end' }));
  // ends
  o.push(t(x1, ty + th + 26, 'Cotton wool with ammonia solution', { size: 15, weight: 700, fill: C.blue }));
  o.push(t(x2, ty + th + 26, 'Cotton wool with hydrochloric acid', { size: 15, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(tc(450, 140, 'Ends sealed: no gas escapes, no draughts, and the gases are harmful', { size: 16, fill: C.muted }));
  o.push(tc(450, 176, 'The ring forms nearer the HCl end', { size: 20, weight: 700, fill: C.tealDark }));
  return finish(o, 490, 'Diffusion: NH₃ and HCl in a sealed tube', ['The lighter gas, NH₃ (Mr 17), diffuses faster than HCl (Mr 36.5), so the ring is further from the ammonia end. The ring takes minutes because the molecules collide with air molecules in the tube.']);
}
export const figures = [{
  name: '01-ammonia-hydrogen-chloride-tube', after: '## The ammonia and hydrogen chloride experiment', notesAfter: '## Experiments',
  check: ['ammonium chloride', '36.5'], svg: fig(),
  alt: 'A horizontal tube sealed with stoppers has cotton wool soaked in ammonia solution at the left end and cotton wool soaked in hydrochloric acid at the right end. NH₃ with Mr 17 travels further than HCl with Mr 36.5, so a white ring of ammonium chloride forms nearer the HCl end. NH₃(g) + HCl(g) → NH₄Cl(s). The ring takes minutes because molecules collide with air molecules in the tube.',
  caption: 'The lighter NH₃ diffuses faster, so the white ring forms nearer the HCl end.' }];
