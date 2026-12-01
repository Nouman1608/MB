import { C, svg, t, arrow } from '../style.mjs';
import { tc, circ, W } from './_cambridge-igcse-cs-helpers.mjs';

export const slug = 'cambridge-igcse-computer-science-0478-digital-currency';

let b = '';
const bw = 250, g = 50, x0 = 25, y = 150, h = 190;
const prevs = ['Previous hash', 'Previous: hash of block 1', 'Previous: hash of block 2'];
for (let i = 0; i < 3; i++) {
  const x = x0 + i * (bw + g);
  const bad = i === 0;
  b += `<rect x="${x}" y="${y}" width="${bw}" height="${h}" rx="14" fill="${bad ? '#f6d9cc' : '#ffffff'}" stroke="${bad ? C.rust : C.tealDark}" stroke-width="3"${bad ? ' stroke-dasharray="8 5"' : ''}/>`;
  b += t(x + bw / 2, y + 36, `Block ${i + 1}`, { size: 24, weight: 700, anchor: 'middle' });
  b += t(x + 18, y + 72, 'Transactions', { size: 17 });
  b += t(x + 18, y + 100, 'Time stamp', { size: 17 });
  b += `<rect x="${x + 12}" y="${y + 114}" width="${bw - 24}" height="30" rx="6" fill="${C.cream}" stroke="${C.olive}" stroke-width="2"/>`;
  b += t(x + 18, y + 135, 'Own hash', { size: 17, weight: 700 });
  b += `<rect x="${x + 12}" y="${y + 150}" width="${bw - 24}" height="30" rx="6" fill="${C.tealLight}" stroke="${C.tealDark}" stroke-width="2"/>`;
  b += t(x + 18, y + 171, prevs[i], { size: 16, weight: 700 });
  if (i < 2) b += arrow(x + bw + 2, y + 132, x + bw + g - 2, y + 132, { w: 3.5 });
}
b += t(x0 + bw / 2, 135, 'someone alters this block', { size: 17, weight: 700, fill: C.rust, anchor: 'middle' });
const notes = [
  'Changing a block changes its hash.',
  'The next block still holds the old hash, so the mismatch shows the change.',
  'A cheat would have to recalculate every later block, and many computers hold copies.',
];
notes.forEach((s, i) => {
  b += circ(50, 392 + i * 52, 17, String(i + 1), C.mustard, 17);
  b += t(82, 398 + i * 52, s, { size: 19 });
});

export const figures = [{
  name: '01-blockchain-chain',
  after: '## Blockchain',
  svg: svg(W, 560, 'Why a blockchain cannot be altered', b, 'Each block stores the hash of the previous block'),
  alt: 'Three blocks joined in a chain. Each block holds transactions, a time stamp, its own hash and the hash of the previous block. Block 1 is shown altered. Changing a block changes its hash, the next block still holds the old hash so the mismatch shows the change, and a cheat would have to recalculate every later block while many computers hold copies.',
  caption: 'Each block stores the hash of the one before it, so altering a block breaks the link to the next.',
}];
