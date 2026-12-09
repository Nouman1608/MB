// Mole hub for the A Level amount-of-substance pages (AQA 7405 mole pages and the OCR, Edexcel IAL and OxfordAQA pages that reuse it).
// Redrawn 9 Dec 2026 under a new file name (-v2): the old picture had OCR/Edexcel tags drawn in (OQ-8 a: no board labels).
import { C, bx, tc, arrow, finish } from './_cam-chem-helpers.mjs';
export const slug = 'a-level-aqa-chemistry-relative-mass-and-the-mole';

// Double-headed arrow from (x1,y1) to (x2,y2).
const dbl = (x1, y1, x2, y2) => arrow(x1, y1, x2, y2, { w: 3.5 }).replace('/>', ' marker-start="url(#ah)"/>');

function fig() {
  const o = [];
  // Hub in the centre.
  const hx = 340, hy = 390, hw = 220, hh = 150;
  // Top: mass. Bottom: solution. Left: particles. Right: gas volume.
  bx(o, 250, 110, 400, 140, ['Mass', '22.0 g of CO2', 'm = n × M', 'M(CO2) = 44.0 g mol^−1^'], { size: 17, fill: '#fbf1d2', edge: C.olive });
  bx(o, 30, 375, 230, 180, ['Particles', '3.01 × 10^23^', 'molecules', 'N = n × L', 'L = 6.02 × 10^23^ mol^−1^'], { size: 16, fill: '#d9e4f3', edge: C.blue });
  bx(o, hx, hy, hw, hh, ['Amount n', '0.50 mol', 'of CO2'], { size: 21, fill: C.tealLight, edge: C.tealDark });
  bx(o, 640, 375, 230, 180, ['Gas volume', '12.0 dm^3^ at RTP', 'V = n × 24.0 dm^3^ mol^−1^', 'or pV = nRT'], { size: 16, fill: '#e8f1e4', edge: C.olive });
  bx(o, 250, 680, 400, 140, ['Solution', 'n = c × V', '2.00 mol dm^−3^ × 0.250 dm^3^', '= 0.50 mol'], { size: 17, fill: '#f6e3da', edge: C.rust });
  // Double-headed arrows between hub and each box, with the operation each way.
  o.push(dbl(450, 258, 450, 382));
  o.push(tc(545, 312, 'n → m: × M', { size: 16 }), tc(545, 340, 'm → n: ÷ M', { size: 16 }));
  o.push(dbl(332, 465, 268, 465));
  o.push(dbl(568, 465, 632, 465));
  o.push(dbl(450, 548, 450, 672));
  o.push(tc(545, 602, 'c → n: × V', { size: 16 }), tc(545, 630, 'n → c: ÷ V', { size: 16 }));
  o.push(tc(145, 330, 'n → N: × L', { size: 16 }), tc(145, 358, 'N → n: ÷ L', { size: 16 }), tc(755, 330, 'n → V: × 24.0', { size: 16 }), tc(755, 358, 'V → n: ÷ 24.0', { size: 16 }));
  return finish(o, 830, 'The mole at the centre', [
    'Every route goes through moles: convert what you are given to n first, then from n to what you need. Here 0.50 mol of CO2 is 22.0 g, 3.01 × 10^23^ molecules and 12.0 dm^3^ of gas at RTP. For a gas under other conditions use pV = nRT (p in Pa, V in m^3^, T in K).',
  ]);
}

export const figures = [{ name: '01-mole-hub-v2', after: '## The mole', svg: fig(),
  alt: 'A hub with the amount in moles (0.50 mol of CO2) in the centre and four double-headed arrows to mass (22.0 g), particles (3.01 x 10^23), gas volume (12.0 dm3) and solution concentration times volume. Each box shows the formula linking it to moles.',
  caption: 'The mole is the bridge between mass, particle number, gas volume and solution quantities.' }];
