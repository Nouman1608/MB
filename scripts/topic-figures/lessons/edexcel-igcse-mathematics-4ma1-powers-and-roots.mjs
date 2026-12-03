// Edexcel IGCSE Mathematics A (4MA1) 1.4 D: prime factor tree for 540 = 2^2 x 3^3 x 5 (the notes' example).
import { assert, C, svg, t, line, circle, W, fig } from './_edexcel-igcse-maths-4ma1-helpers.mjs';
export const slug = 'edexcel-igcse-mathematics-4ma1-powers-and-roots';

// divide by primes until 1 is reached
const steps = []; let n = 540;
for (const p of [2, 2, 3, 3, 3, 5]) { assert.equal(n % p, 0); steps.push([n, p]); n /= p; }
assert.equal(n, 1);
assert.equal(2 ** 2 * 3 ** 3 * 5, 540);
const o = [];
let x = 230, y = 170;
const dy = 78;
steps.forEach(([val, p], i) => {
  const last = i === steps.length - 1;
  if (last) {
    // 15 -> 3 x 5 handled below; here val = 5 is itself prime
  }
});
const nodes = [];
let cur = 540; x = 230; y = 170;
const parts = [2, 2, 3, 3, 3];
o.push(`<g>`);
parts.forEach((p, i) => {
  const next = cur / p;
  const cx2 = x + 55, cy2 = y + dy, px = x - 70;
  o.push(line(x, y + 24, px, cy2 - 24, C.ink, 2.5), line(x, y + 24, cx2, cy2 - 24, C.ink, 2.5));
  nodes.push({ x, y, v: cur, prime: false }, { x: px, y: cy2, v: p, prime: true });
  cur = next; x = cx2; y = cy2;
});
nodes.push({ x, y, v: cur, prime: true }); // the last quotient, 5
assert.equal(cur, 5);
o.push(`</g>`);
nodes.forEach((nd) => {
  o.push(circle(nd.x, nd.y, 28, nd.prime ? C.mustard : '#ffffff', C.ink, 3));
  o.push(t(nd.x, nd.y + 7, String(nd.v), { size: 21, weight: 700, anchor: 'middle' }));
});
o.push(`<rect x="470" y="190" width="380" height="250" rx="14" fill="#ffffff" stroke="${C.panelEdge}" stroke-width="2.5"/>`);
o.push(t(490, 232, 'Divide by primes until you reach 1', { size: 18, weight: 700 }));
o.push(t(490, 276, '540 = 2 × 2 × 3 × 3 × 3 × 5', { size: 21 }));
o.push(t(490, 322, 'Write it as powers,', { size: 18, fill: C.muted }));
o.push(t(490, 346, 'smallest prime first:', { size: 18, fill: C.muted }));
o.push(t(490, 396, '540 = 2² × 3³ × 5', { size: 28, weight: 700, fill: C.rust }));
o.push(`<circle cx="560" cy="480" r="13" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`, t(584, 487, 'prime factor', { size: 17 }));
o.push(`<circle cx="710" cy="480" r="13" fill="#ffffff" stroke="${C.ink}" stroke-width="2.5"/>`, t(734, 487, 'still to split', { size: 17 }));
export const figures = [fig('01-prime-factor-tree-540', '## Product of powers of prime factors (1.4 D)',
  svg(W, 650, 'Prime factor tree for 540', o.join('\n')),
  'A factor tree for 540 splitting off the primes 2, 2, 3, 3, 3 and ending in 5, giving 540 = 2 × 2 × 3 × 3 × 3 × 5 = 2² × 3³ × 5.',
  'Prime factorisation of 540: 540 = 2 × 2 × 3 × 3 × 3 × 5 = 2² × 3³ × 5.')];
