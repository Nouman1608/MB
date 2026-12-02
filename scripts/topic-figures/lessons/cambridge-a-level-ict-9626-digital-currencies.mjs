import { svg, panel } from '../style.mjs';
import { C, W, T, card, tc } from './_cambridge-a-ict-helpers.mjs';

export const slug = 'cambridge-a-level-ict-9626-digital-currencies';

let b = '';
const names = ['Block A', 'Block B', 'Block C'];
names.forEach((n, i) => {
  const x = 20 + i * 305, y = 130;
  b += `<rect x="${x}" y="${y}" width="250" height="196" rx="12" fill="${C.panel}" stroke="${C.tealDark}" stroke-width="3"/>`;
  b += T(x + 125, y + 32, n, { size: 21, weight: 700, anchor: 'middle' });
  b += `<rect x="${x + 14}" y="${y + 48}" width="222" height="36" fill="${C.tealLight}" stroke="${C.panelEdge}" stroke-width="2"/>` + T(x + 125, y + 72, 'Validated transactions', { size: 16, anchor: 'middle' });
  b += `<rect x="${x + 14}" y="${y + 92}" width="222" height="36" fill="${C.tealLight}" stroke="${C.panelEdge}" stroke-width="2"/>` + T(x + 125, y + 116, 'Time stamp', { size: 16, anchor: 'middle' });
  b += `<rect x="${x + 14}" y="${y + 138}" width="112" height="44" fill="${C.sand}" stroke="${C.ink}" stroke-width="2"/>` + T(x + 70, y + 165, 'Previous hash', { size: 15, weight: 700, anchor: 'middle' });
  b += `<rect x="${x + 126}" y="${y + 138}" width="110" height="44" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2"/>` + T(x + 181, y + 165, 'Own hash', { size: 15, weight: 700, anchor: 'middle' });
});
[1, 2].forEach((i) => {
  const xp = 20 + i * 305 + 14; // left edge of previous-hash cell
  const xo = 20 + (i - 1) * 305 + 236; // right edge of own-hash cell in the block before
  b += `<line x1="${xp - 2}" y1="${130 + 160}" x2="${xo + 14}" y2="${130 + 160}" stroke="${C.tealDark}" stroke-width="3.5" marker-end="url(#ahT)"/>`;
});
b += tc(450, 372, ['Each arrow: a block holds the hash of the block before it'], { size: 17, fill: C.tealDark, weight: 700 });
b += card(20, 398, 420, 'Hash', 'A fixed-length code worked out from the contents. A small change gives a very different hash.', { h: 118, size: 17, padTop: 14 }).svg;
b += card(460, 398, 420, 'Why the chain is trusted', 'Changing an old block breaks every later block. Copies are held by many nodes, so an altered copy is spotted and rejected.', { h: 118, size: 17, padTop: 14 }).svg;

export const figures = [{
  name: '01-blockchain-links',
  after: '## Blockchain as a distributed ledger',
  svg: svg(W, 550, 'Blocks linked by hashes', b),
  alt: 'Three blocks, A, B and C. Each block holds validated transactions, a time stamp, the hash of the previous block and its own hash. Arrows point from the previous-hash cell of block B to the own-hash cell of block A, and from block C to block B. A hash is a fixed-length code worked out from the contents; changing an old block breaks every later block.',
  caption: 'A blockchain: each block stores the hash of the block before it, so changing an old block breaks every later block.',
}];
