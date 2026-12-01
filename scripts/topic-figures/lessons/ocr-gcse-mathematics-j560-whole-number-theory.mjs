// OCR GCSE Maths J560 1.02 Whole number theory: HCF and LCM from a Venn diagram of prime factors.
import { C, t, ln, make, box } from '../ocr-gcse-maths-j560-helpers.mjs';
export const slug = 'ocr-gcse-mathematics-j560-whole-number-theory';
const o = [];
const cy = 300, r = 120, ax = 375, bx = 525;
o.push(`<circle cx="${ax}" cy="${cy}" r="${r}" fill="#f2e7b8" fill-opacity="0.75" stroke="${C.olive}" stroke-width="4"/>`);
o.push(`<circle cx="${bx}" cy="${cy}" r="${r}" fill="#dce9e7" fill-opacity="0.75" stroke="${C.tealDark}" stroke-width="4"/>`);
// overlap highlighted with a clip path
o.push(`<clipPath id="ov"><circle cx="${ax}" cy="${cy}" r="${r}"/></clipPath><circle cx="${bx}" cy="${cy}" r="${r}" fill="${C.rust}" fill-opacity="0.35" clip-path="url(#ov)"/>`);
o.push(t(330, 160, 'first number', { size: 19, weight: 700, anchor: 'middle', fill: C.olive }), t(570, 160, 'second number', { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(t(330, cy - 4, 'only in', { size: 18, anchor: 'middle' }), t(330, cy + 20, 'the first', { size: 18, anchor: 'middle' }));
o.push(t(450, cy - 4, 'shared', { size: 18, weight: 700, anchor: 'middle' }), t(450, cy + 20, 'primes', { size: 18, weight: 700, anchor: 'middle' }));
o.push(t(570, cy - 4, 'only in', { size: 18, anchor: 'middle' }), t(570, cy + 20, 'the second', { size: 18, anchor: 'middle' }));
o.push(box(25, 440, 425, 80, [['HCF', { weight: 700, fill: C.rust }], 'overlap: shared primes,', 'lowest power of each'], { size: 18, fill: '#f6e3d8', edge: C.rust, lh: 24 }));
o.push(box(465, 440, 410, 80, [['LCM', { weight: 700, fill: C.tealDark }], 'everything in both circles:', 'every prime, highest power of each'], { size: 18, fill: '#e6f1ef', edge: C.tealDark, lh: 24 }));
o.push(box(25, 535, 850, 50, ['Check: HCF × LCM = the product of the two numbers.'], { size: 20, weight: 700, fill: '#eef3f2' }));
export const figures = [{
  name: '01-hcf-lcm-venn', after: '## HCF and LCM with a Venn diagram',
  svg: make('wnt', 615, 'HCF and LCM on a Venn diagram', o, 'Venn diagram of the prime factors of two numbers'),
  alt: 'A Venn diagram of the prime factors of two numbers. The overlap holds the shared primes, and the HCF is the shared primes at the lowest power of each. Everything in both circles gives the LCM: every prime at the highest power of each. Check: HCF times LCM equals the product of the two numbers.',
  caption: 'Venn diagram of prime factors: the overlap gives the HCF; everything in both circles gives the LCM. HCF × LCM = the product of the two numbers.',
}];
