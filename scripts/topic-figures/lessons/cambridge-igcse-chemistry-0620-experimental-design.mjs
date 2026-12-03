// Choosing volume apparatus (0620 12.1).
import { C, t, rect, line, wtext, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-experimental-design';
const LIQ = '#cfe3ef';
function pipette(o, cx, y) {
  o.push(rect(cx - 5, y, 10, 70, '#ffffff', C.ink, 3, 3));
  o.push(`<ellipse cx="${cx}" cy="${y + 95}" rx="22" ry="34" fill="${LIQ}" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(rect(cx - 5, y + 128, 10, 56, LIQ, C.ink, 3, 3));
  o.push(line(cx - 12, y + 24, cx + 12, y + 24, C.ink, 3));
}
function burette(o, cx, y) {
  o.push(rect(cx - 14, y, 28, 150, '#ffffff', C.ink, 3, 3));
  for (let i = 0; i < 6; i++) o.push(line(cx - 14, y + 14 + i * 22, cx - 4, y + 14 + i * 22, C.ink, 2));
  o.push(rect(cx - 20, y + 150, 40, 12, C.mustard, C.ink, 2.5, 3));
  o.push(line(cx, y + 162, cx, y + 184, C.ink, 3));
}
function cylinder(o, cx, y) {
  o.push(rect(cx - 22, y, 44, 160, '#ffffff', C.ink, 3, 3));
  o.push(rect(cx - 22, y + 70, 44, 90, LIQ, 'none', 0));
  o.push(rect(cx - 22, y, 44, 160, 'none', C.ink, 3, 3));
  for (let i = 0; i < 7; i++) o.push(line(cx - 22, y + 16 + i * 20, cx - 10, y + 16 + i * 20, C.ink, 2));
  o.push(rect(cx - 36, y + 160, 72, 14, '#ffffff', C.ink, 3, 3));
}
function syringe(o, cx, y) {
  o.push(rect(cx - 62, y + 40, 100, 38, '#ffffff', C.ink, 3, 3));
  for (let i = 0; i < 5; i++) o.push(line(cx - 50 + i * 20, y + 40, cx - 50 + i * 20, y + 52, C.ink, 2));
  o.push(rect(cx + 38, y + 56, 46, 4, C.ink, C.ink, 1, 1));
  o.push(rect(cx + 82, y + 44, 8, 28, C.ink, C.ink, 1, 2));
  o.push(rect(cx - 70, y + 52, 8, 14, C.mustard, C.ink, 2, 2));
  o.push(line(cx - 70, y + 59, cx - 84, y + 59, C.ink, 3));
}
function fig() {
  const o = [];
  const cards = [
    ['Volumetric pipette', 'exactly 25.0 cm³ of alkali into a flask', pipette],
    ['Burette', 'add acid until the indicator changes colour', burette],
    ['Measuring cylinder', 'about 50 cm³ of acid, in excess', cylinder],
    ['Gas syringe', 'measure the gas given off every 20 s', syringe],
  ];
  o.push(t(450, 128, 'If the question says…', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
  cards.forEach(([name, q, draw], i) => {
    const x = 40 + i * 210;
    o.push(rect(x, 150, 195, 380, '#ffffff', C.panelEdge, 2.5, 14));
    o.push(rect(x, 150, 195, 56, C.tealDark, C.tealDark, 2, 14));
    o.push(t(x + 97, 185, name, { size: 18, weight: 700, anchor: 'middle', fill: '#ffffff' }));
    draw(o, x + 97, 226);
    o.push(`<rect x="${x + 12}" y="428" width="171" height="90" rx="10" fill="${C.cream}"/>`);
    wtext(o, x + 97, 456, `“${q}”`, 150, { size: 16, anchor: 'middle' });
  });
  o.push(t(450, 566, 'Use the apparatus that matches the quantity: fixed volume, variable volume, approximate volume, or gas.', { size: 16, anchor: 'middle', fill: C.muted }));
  return done(o, 596, 'Choosing apparatus to measure volume');
}
export const figures = [{
  name: '01-choosing-volume-apparatus', after: '## Matching apparatus to the quantity', svg: fig(),
  alt: 'Four pieces of volume apparatus matched to a phrase in a question. Volumetric pipette: exactly 25.0 cm3 of alkali into a flask. Burette: add acid until the indicator changes colour. Measuring cylinder: about 50 cm3 of acid, in excess. Gas syringe: measure the gas given off every 20 s.',
  caption: 'Match the apparatus to the wording: pipette for an exact volume, burette to add until a colour change, cylinder for approximate volumes, gas syringe for gas.' }];
