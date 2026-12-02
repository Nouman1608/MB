// Ammonia and hydrogen chloride tube (0620 1.2).
import { C, t, rect, arrow, line, wtext, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-diffusion';
function fig() {
  const o = [];
  const x0 = 80, x1 = 820, y = 250, h = 70;
  o.push(rect(x0, y, x1 - x0, h, '#ffffff', C.ink, 4, 14));
  const ring = 620;
  o.push(`<ellipse cx="${ring}" cy="${y + h / 2}" rx="12" ry="${h / 2 - 6}" fill="#f2f2f2" stroke="${C.muted}" stroke-width="2"/>`);
  // end labels
  o.push(t(x0, 226, 'ammonia end', { size: 19, weight: 700, fill: C.blue }));
  o.push(t(x1, 226, 'hydrochloric acid end', { size: 19, weight: 700, anchor: 'end', fill: C.rust }));
  // arrows inside tube
  o.push(arrow(x0 + 20, y + h / 2, ring - 40, y + h / 2, { color: C.blue, w: 4 }));
  o.push(arrow(x1 - 20, y + h / 2, ring + 40, y + h / 2, { color: C.rust, w: 4 }));
  // ring label
  o.push(line(ring, y + h + 6, ring, y + h + 40, C.ink, 2));
  o.push(t(ring, y + h + 66, 'white ring of ammonium chloride', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(t(ring, y + h + 92, 'forms nearer the hydrochloric acid end', { size: 17, anchor: 'middle' }));
  // explanation panels
  o.push(rect(60, 100, 360, 74, '#dfe9f6', C.blue, 2.5, 12));
  o.push(t(240, 128, 'NH₃: Mᵣ 17 (lighter)', { size: 19, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(t(240, 156, 'moves faster, travels further', { size: 17, anchor: 'middle' }));
  o.push(rect(480, 100, 360, 74, '#f3d9c8', C.rust, 2.5, 12));
  o.push(t(660, 128, 'HCl: Mᵣ 36.5 (heavier)', { size: 19, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(660, 156, 'moves slower, travels less far', { size: 17, anchor: 'middle' }));
  o.push(rect(60, 440, 780, 64, C.cream, C.olive, 2.5, 12));
  o.push(t(450, 480, 'NH₃(g) + HCl(g) → NH₄Cl(s)', { size: 24, weight: 700, anchor: 'middle' }));
  o.push(t(450, 538, 'Extended: at the same temperature the lower the Mᵣ, the faster a gas diffuses.', { size: 16, anchor: 'middle', fill: C.muted }));
  return done(o, 566, 'Diffusion of ammonia and hydrogen chloride');
}
export const figures = [{
  name: '01-ammonia-hcl-tube', after: '### Two classic demonstrations', svg: fig(),
  alt: 'A horizontal tube with an ammonia end on the left and a hydrochloric acid end on the right. Ammonia (Mr 17) is lighter, moves faster and travels further, hydrogen chloride (Mr 36.5) travels less far, so a white ring of ammonium chloride forms nearer the hydrochloric acid end. NH3(g) plus HCl(g) gives NH4Cl(s). Extended: the lower the Mr, the faster a gas diffuses.',
  caption: 'Ammonia diffuses faster than hydrogen chloride, so the white ring forms nearer the hydrochloric acid end.' }];
