import { C, svg, panel, tx, pill, rect, dline, elbow, textPanel } from './_o-level-cs-2210-helpers.mjs';

export const slug = 'cambridge-o-level-computer-science-2210-digital-currency';
export const figures = [];

{
  let b = '';
  const names = ['Block n−1', 'Block n', 'Block n+1'];
  const bx = [50, 330, 610], bw = 240, by = 110, bh = 190;
  const items = [['Transactions', C.tealLight], ['Time stamp', C.tealLight], ['Hash', C.cream], ['Hash of previous block', '#f3d9c8']];
  names.forEach((n, i) => {
    b += rect(bx[i], by, bw, bh, { fill: '#ffffff', edge: C.ink, rx: 12 });
    b += tx(bx[i] + bw / 2, by + 28, n, { size: 20, weight: 700, anchor: 'middle' });
    items.forEach(([l, f], j) => { b += pill(bx[i] + 14, by + 42 + j * 35, bw - 28, 30, [l], { fill: f, edge: C.panelEdge, size: 16, weight: 600, rx: 6, sw: 1.5 }); });
  });
  // links: hash of block on the left is stored as the previous hash in the next block
  for (let i = 0; i < 2; i++) {
    const x1 = bx[i] + bw, x2 = bx[i + 1], mid = (x1 + x2) / 2;
    b += elbow([[x1 - 14, by + 42 + 2 * 35 + 15], [mid, by + 42 + 2 * 35 + 15], [mid, by + 42 + 3 * 35 + 15], [x2 + 14, by + 42 + 3 * 35 + 15]], { color: C.tealDark, marker: 'ahT', w: 3 });
  }
  b += tx(450, 340, 'New blocks are always added at the end of the chain. Copies of the chain are held on many computers.', { size: 16, anchor: 'middle', fill: C.muted });
  const p = textPanel(30, 365, 840, [
    ['If someone alters an old block', { weight: 700, fill: C.rust }],
    '1  Its hash changes.   2  The next block still holds the old hash, so the two no longer match.',
    '3  The change is detected and the chain from that point is broken.   4  The other copies still hold the original record, so the altered copy is rejected.',
  ], { size: 16, gap: 6 });
  b += p.svg;
  figures.push({
    name: '01-blockchain-links',
    svg: svg(900, 365 + p.height + 30, 'How blocks are linked in a blockchain', b),
    alt: 'Three blocks in a row. Each block holds transactions, a time stamp, its own hash and the hash of the previous block. An arrow shows each block hash being stored in the next block. If an old block is altered, its hash changes and no longer matches the hash stored in the next block, so the change is detected, and other copies still hold the original.',
    caption: 'Each block stores the hash of the block before it, so changing an old block breaks the chain.',
    after: '## Part 4: blockchain',
  });
}
