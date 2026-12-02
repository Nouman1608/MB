// Simple distillation apparatus (0620 12.4).
import { C, t, rect, line, arrow, wtext, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-separation-and-purification';
function fig() {
  const o = ['<g transform="translate(0,-70)">'];
  const LIQ = '#e6efee', CW = '#cfe3ef';
  // flask (round bottom) with solution
  const fx = 190, fy = 440, fr = 72;
  o.push(`<circle cx="${fx}" cy="${fy}" r="${fr}" fill="#ffffff" stroke="${C.ink}" stroke-width="4"/>`);
  o.push(`<path d="M${fx - 70},${fy + 14} A${fr},${fr} 0 0 0 ${fx + 70},${fy + 14} Z" fill="${LIQ}"/>`);
  o.push(`<circle cx="${fx}" cy="${fy}" r="${fr}" fill="none" stroke="${C.ink}" stroke-width="4"/>`);
  // neck
  o.push(`<path d="M${fx - 20},${fy - 70} L${fx - 20},250 L${fx + 20},250 L${fx + 20},${fy - 70}" fill="#ffffff" stroke="${C.ink}" stroke-width="4"/>`);
  o.push(`<rect x="${fx - 16}" y="${fy - 74}" width="32" height="8" fill="#ffffff"/>`);
  // bung and thermometer
  o.push(rect(fx - 24, 236, 48, 18, C.rockDark, C.ink, 2.5, 3));
  o.push(rect(fx - 4, 180, 8, 130, '#ffffff', C.ink, 2.5, 3));
  o.push(`<circle cx="${fx}" cy="316" r="9" fill="${C.rust}" stroke="${C.ink}" stroke-width="2.5"/>`);
  // side arm from neck to condenser
  o.push(`<path d="M${fx + 20},300 L300,300 L300,330 L${fx + 20},330" fill="#ffffff" stroke="${C.ink}" stroke-width="4"/>`);
  o.push(`<rect x="${fx + 14}" y="298" width="8" height="34" fill="#ffffff"/>`);
  // condenser (rotated slightly downward to the right)
  o.push(`<g transform="rotate(8 300 315)">`);
  o.push(`<rect x="300" y="285" width="330" height="60" fill="${CW}" stroke="${C.ink}" stroke-width="4"/>`);
  o.push(`<rect x="290" y="300" width="360" height="30" fill="#ffffff" stroke="${C.ink}" stroke-width="4"/>`);
  o.push(`</g>`);
  // water in at the bottom (right, lower end), out at the top (left, upper end)
  o.push(arrow(580, 436, 580, 372, { color: C.blue, w: 4 }));
  o.push(t(566, 430, 'water in (bottom)', { size: 16, weight: 700, anchor: 'end', fill: C.blue }));
  o.push(arrow(352, 288, 352, 214, { color: C.blue, w: 4 }));
  o.push(t(366, 232, 'water out (top)', { size: 16, weight: 700, fill: C.blue }));
  // receiving beaker and drip
  o.push(`<path d="M640,446 L640,520 L740,520 L740,446" fill="none" stroke="${C.ink}" stroke-width="4"/>`);
  o.push(`<rect x="643" y="490" width="94" height="28" fill="${CW}"/>`);
  o.push(`<circle cx="650" cy="418" r="5" fill="${CW}" stroke="${C.ink}" stroke-width="2"/>`);
  o.push(t(690, 548, 'distillate: pure solvent', { size: 16, weight: 700, anchor: 'middle' }));
  // flask heat
  o.push(t(fx, 556, 'heat', { size: 18, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(arrow(fx, 534, fx, 520, { color: C.rust, marker: 'ahR', w: 4 }));
  o.push(t(fx, 592, 'flask: solution; the solid stays here', { size: 15, anchor: 'middle', fill: C.muted }));
  // thermometer note
  o.push(t(14, 262, 'thermometer bulb', { size: 16, weight: 700 }));
  o.push(t(14, 284, 'level with the', { size: 16, weight: 700 }));
  o.push(t(14, 306, 'side arm', { size: 16, weight: 700 }));
  o.push(line(108, 312, fx - 12, 316, C.tealDark, 2));
  o.push('</g>');
  return done(o, 556, 'Simple distillation');
}
export const figures = [{
  name: '01-simple-distillation', after: '### (d) Simple distillation', svg: fig(),
  alt: 'Simple distillation apparatus. A flask of solution is heated; the thermometer bulb is level with the side arm to measure the vapour temperature. The vapour passes down a sloping condenser; cooling water enters at the bottom of the jacket and leaves at the top. The distillate, pure solvent, drips into a beaker and the dissolved solid stays in the flask.',
  caption: 'Simple distillation: thermometer bulb level with the side arm, condenser water in at the bottom and out at the top.' }];
