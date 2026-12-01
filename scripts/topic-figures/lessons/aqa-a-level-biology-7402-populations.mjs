// AQA A-level Biology 7402 3.7.2: where the Hardy-Weinberg equation comes from (random combination of gametes, from the notes).
import { C, svg, t, panel } from '../style.mjs';
import { footer, W } from '../aqa-a-bio-helpers.mjs';

export const slug = 'aqa-a-level-biology-7402-populations';

function fig() {
  let b = '';
  const gx = 280, gy = 200, cw = 170, ch = 100;
  b += t(450, 120, 'Random combination of gametes: (p + q)² = p² + 2pq + q²', { size: 21, weight: 700, anchor: 'middle' });
  b += t(gx + cw, gy - 52, 'Gametes from one parent', { size: 17, anchor: 'middle', fill: C.muted });
  b += t(gx + cw, gy - 18, '', {});
  b += t(gx + cw / 2, gy - 14, 'p', { size: 24, weight: 700, anchor: 'middle', fill: C.olive }) + t(gx + cw * 1.5, gy - 14, 'q', { size: 24, weight: 700, anchor: 'middle', fill: C.rust });
  b += `<text transform="translate(${gx - 100} ${gy + ch}) rotate(-90)" font-size="17" text-anchor="middle" fill="${C.muted}">Gametes from the other parent</text>`;
  b += t(gx - 24, gy + ch / 2 + 8, 'p', { size: 24, weight: 700, anchor: 'end', fill: C.olive }) + t(gx - 24, gy + ch * 1.5 + 8, 'q', { size: 24, weight: 700, anchor: 'end', fill: C.rust });
  const cells = [
    ['p²', 'homozygous dominant', C.cream, C.olive], ['pq', 'heterozygote', C.tealLight, C.tealDark],
    ['pq', 'heterozygote', C.tealLight, C.tealDark], ['q²', 'homozygous recessive', '#f3d9c8', C.rust],
  ];
  cells.forEach(([sym, lab, fill, edge], i) => {
    const x = gx + (i % 2) * cw, y = gy + Math.floor(i / 2) * ch;
    b += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="${fill}" stroke="${edge}" stroke-width="3"/>`;
    b += t(x + cw / 2, y + 48, sym, { size: 30, weight: 700, anchor: 'middle' }) + t(x + cw / 2, y + 76, lab, { size: 15, anchor: 'middle' });
  });
  // equations
  b += panel(40, 440, 820, 120);
  b += t(250, 484, 'p + q = 1', { size: 26, weight: 700, anchor: 'middle' }) + t(630, 484, 'p² + 2pq + q² = 1', { size: 26, weight: 700, anchor: 'middle' });
  b += t(250, 518, 'allele frequencies', { size: 17, anchor: 'middle', fill: C.muted }) + t(630, 518, 'genotype frequencies', { size: 17, anchor: 'middle', fill: C.muted });
  b += t(450, 546, '', {});
  const f = footer(580, [
    'p = frequency of the dominant allele; q = frequency of the recessive allele.',
    'p² + 2pq = dominant phenotype. q² = recessive phenotype (homozygous recessive).',
  ]);
  b += f.svg;
  return svg(W, Math.round(580 + f.h + 30), 'Where the Hardy–Weinberg equation comes from', b);
}

export const figures = [
  { name: '01-hardy-weinberg-origin', after: '## Where the equation comes from', svg: fig(),
    alt: 'A two by two grid for the random combination of gametes with p and q along each side. The cells give p squared for homozygous dominant, pq twice for heterozygotes and q squared for homozygous recessive, so (p + q) squared equals p squared plus 2pq plus q squared. Below are the two equations: p + q = 1 for allele frequencies and p squared + 2pq + q squared = 1 for genotype frequencies. p is the dominant allele frequency and q the recessive allele frequency; p squared + 2pq is the dominant phenotype and q squared the recessive phenotype.',
    caption: 'Random combination of gametes gives (p + q)² = p² + 2pq + q².' },
];
