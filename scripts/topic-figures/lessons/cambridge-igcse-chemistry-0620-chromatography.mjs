// Paper chromatography set-up and an Rf measurement (0620 12.3).
import { C, t, rect, panel, line, wtext, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-chromatography';
const dbl = (x1, y1, x2, y2, col = C.ink, mk = 'ah') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="3" marker-start="url(#${mk})" marker-end="url(#${mk})"/>`;
function fig() {
  const o = [];
  // ---- set-up ----
  o.push(panel(40, 100, 420, 460));
  o.push(t(250, 136, 'Set-up', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(rect(100, 230, 56, 190, '#fffdf3', C.ink, 2.5, 2));
  o.push(`<path d="M60,240 L60,440 Q60,450 70,450 L196,450 Q206,450 206,440 L206,240" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>`);
  o.push(`<rect x="62" y="396" width="142" height="52" fill="#cfe3e0" opacity="0.8"/>`);
  o.push(rect(54, 222, 158, 12, C.rock, C.ink, 2.5, 3));          // lid
  o.push(line(100, 370, 156, 370, C.ink, 3));                       // pencil baseline
  o.push(`<circle cx="128" cy="370" r="6" fill="${C.rust}" stroke="${C.ink}" stroke-width="1.5"/>`);
  const lx = 245;
  o.push(t(lx, 232, 'lid', { size: 18, weight: 700 }));
  o.push(t(lx, 254, 'stops the solvent', { size: 15, fill: C.muted }));
  o.push(t(lx, 272, 'evaporating', { size: 15, fill: C.muted }));
  o.push(line(lx - 8, 228, 216, 227, C.tealDark, 2));
  o.push(t(lx, 340, 'pencil baseline', { size: 18, weight: 700 }));
  o.push(t(lx, 362, 'graphite does not', { size: 15, fill: C.muted }));
  o.push(t(lx, 380, 'dissolve', { size: 15, fill: C.muted }));
  o.push(line(lx - 8, 336, 162, 368, C.tealDark, 2));
  o.push(t(lx, 440, 'solvent level', { size: 18, weight: 700 }));
  o.push(t(lx, 462, 'below the baseline', { size: 15, fill: C.muted }));
  o.push(line(lx - 8, 436, 208, 424, C.tealDark, 2));
  wtext(o, 70, 506, 'Small, concentrated spots. Remove the paper before the solvent reaches the top; mark the solvent front at once; dry.', 360, { size: 16, fill: C.muted });
  // ---- chromatogram ----
  o.push(panel(480, 100, 380, 460));
  o.push(t(670, 136, 'Rf worked number (Extended)', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(rect(510, 160, 320, 56, C.cream, C.olive, 2.5, 10));
  o.push(t(670, 196, 'Rf = 4.5 ÷ 10.0 = 0.45', { size: 22, weight: 700, anchor: 'middle' }));
  const px = 600, pw = 90, yb = 470, yf = 250, ys = yb - 4.5 * 22;   // 22 px per cm
  o.push(rect(px, yf - 4, pw, yb - yf + 24, '#fffdf3', C.ink, 2.5, 2));
  o.push(line(px, yb, px + pw, yb, C.ink, 3));
  o.push(line(px, yf, px + pw, yf, C.ink, 3));
  o.push(`<ellipse cx="${px + pw / 2}" cy="${ys}" rx="16" ry="12" fill="${C.rust}" stroke="${C.ink}" stroke-width="2"/>`);
  o.push(t(px - 10, yf + 5, 'solvent front', { size: 16, anchor: 'end' }));
  o.push(t(px - 10, yb + 5, 'baseline', { size: 16, anchor: 'end' }));
  o.push(dbl(px + pw + 22, yb, px + pw + 22, ys, C.rust, 'ahR'));
  o.push(dbl(px + pw + 66, yb, px + pw + 66, yf));
  o.push(t(px + pw + 82, (yb + yf) / 2 - 6, 'solvent', { size: 16, weight: 700 }));
  o.push(t(px + pw + 82, (yb + yf) / 2 + 14, '10.0 cm', { size: 16, weight: 700 }));
  o.push(t(px + pw + 82, (yb + ys) / 2 + 10, 'spot', { size: 16, weight: 700, fill: C.rust }));
  o.push(t(px + pw + 82, (yb + ys) / 2 + 32, '4.5 cm', { size: 16, weight: 700, fill: C.rust }));
  o.push(t(670, 524, 'Measure from the baseline to the centre of the spot.', { size: 15, anchor: 'middle', fill: C.muted }));
  o.push(t(670, 546, 'Rf has no units and lies between 0 and 1.', { size: 15, anchor: 'middle', fill: C.muted }));
  return done(o, 590, 'Paper chromatography');
}
export const figures = [{
  name: '01-chromatography-setup-and-rf', after: '## The method', svg: fig(),
  alt: 'Left: a beaker with a lid containing a strip of chromatography paper with a pencil baseline and a spot above the solvent level. Right: a developed chromatogram with the baseline, a spot 4.5 centimetres above it and the solvent front 10.0 centimetres above it, so Rf equals 4.5 divided by 10.0 which is 0.45 (Extended). Rf has no units and lies between 0 and 1.',
  caption: 'Paper chromatography set-up, and the Rf calculation (Extended) from distances measured from the baseline.' }];
