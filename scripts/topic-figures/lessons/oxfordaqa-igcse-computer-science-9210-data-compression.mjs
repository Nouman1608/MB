import { C, svg, T, code, lbox, ctext, box, bitRow, table, arrow, plainline, circ, path } from '../oxfordaqa-igcse-cs-helpers.mjs';

export const slug = 'oxfordaqa-igcse-computer-science-9210-data-compression';
export const figures = [];

// 01 Huffman tree for MAMMAL
{
  const text = 'MAMMAL';
  const freq = {};
  for (const ch of text) freq[ch] = (freq[ch] || 0) + 1; // M3 A2 L1
  if (freq.M !== 3 || freq.A !== 2 || freq.L !== 1) throw new Error('freq');
  const codes = { M: '0', L: '10', A: '11' };
  const compressed = Object.keys(freq).reduce((a, k) => a + freq[k] * codes[k].length, 0); // 9
  const uncompressed = text.length * 7; // 42
  if (compressed !== 9 || uncompressed !== 42) throw new Error('bits');
  let b = '';
  const node = (x, y, label, sub, o = {}) => circ(x, y, 36, o.fill || C.cream, o.edge || C.olive, 3) + T(x, y - 2, label, { size: o.size || 22, weight: 700, anchor: 'middle' }) + (sub ? T(x, y + 22, sub, { size: 15, anchor: 'middle', fill: C.muted }) : '');
  // tree geometry
  const R = [250, 160], N = [370, 290], M = [130, 290], L = [290, 420], A = [450, 420];
  const link = (p, q, lab, dx) => plainline(p[0], p[1] + 34, q[0], q[1] - 34, C.ink, 3) + circ((p[0] + q[0]) / 2 + dx, (p[1] + q[1]) / 2, 14, '#ffffff', C.ink, 2) + T((p[0] + q[0]) / 2 + dx, (p[1] + q[1]) / 2 + 6, lab, { size: 17, weight: 700, anchor: 'middle' });
  b += link(R, M, '0', -10) + link(R, N, '1', 10) + link(N, L, '0', -10) + link(N, A, '1', 10);
  b += node(R[0], R[1], '6', 'root', {});
  b += node(M[0], M[1], 'M', '3', { fill: C.teal, edge: C.tealDark });
  b += node(N[0], N[1], '3', '', {});
  b += node(L[0], L[1], 'L', '1', { fill: C.teal, edge: C.tealDark });
  b += node(A[0], A[1], 'A', '2', { fill: C.teal, edge: C.tealDark });
  b += T(250, 112, 'Join the two lowest: L (1) + A (2) = 3, then M (3) + 3 = 6', { size: 16, anchor: 'middle', fill: C.muted });
  // table
  const rows = ['M', 'A', 'L'].map((k) => [k, String(freq[k]), codes[k], `${freq[k]} × ${codes[k].length} = ${freq[k] * codes[k].length}`]);
  const tb = table(560, 150, [{ w: 60, head: 'Char' }, { w: 60, head: 'Freq' }, { w: 70, head: 'Code' }, { w: 120, head: 'Bits' }], rows, { rowH: 44, size: 18 });
  b += tb.s;
  b += lbox(560, 150 + tb.h + 20, 310, 130, [
    ['Compressed', { weight: 700 }],
    [`3 + 4 + 2 = ${compressed} bits`, { size: 20, weight: 700, fill: C.tealDark }],
    ['Uncompressed (7-bit ASCII)', { weight: 700 }],
    [`6 × 7 = ${uncompressed} bits`, { size: 20, weight: 700, fill: C.olive }],
  ], { size: 17, lh: 28 });
  b += lbox(560, 150 + tb.h + 160, 310, 50, [[`Saved: ${uncompressed} − ${compressed} = ${uncompressed - compressed} bits`, { weight: 700 }]], { size: 18, fill: C.cream, edge: C.olive });
  b += lbox(30, 552, 840, 76, [
    ['Left branch = 0, right branch = 1. A character\'s code is the path from the root.', { weight: 700 }],
    ['MAMMAL encodes as 0 11 0 0 11 10 = 011001110, which is 9 bits.', { fill: C.muted }],
  ], { size: 18 });
  const enc = [...text].map((c) => codes[c]).join('');
  if (enc !== '011001110') throw new Error('enc');
  figures.push({
    name: '01-huffman-tree-mamal',
    svg: svg(900, 658, 'Huffman tree for MAMMAL', b),
    alt: 'A Huffman tree for the word MAMMAL. The characters have frequencies M 3, A 2 and L 1. L and A are joined to make a node of 3, then M and that node are joined to make the root of 6. Left branches are 0 and right branches are 1, giving the codes M = 0, L = 10 and A = 11. Compressed size is 3 times 1 plus 2 times 2 plus 1 times 2, which is 9 bits. Uncompressed in 7-bit ASCII it is 6 times 7, which is 42 bits, so 33 bits are saved.',
    caption: 'The two lowest frequencies are joined each time; frequent characters end up with the shortest codes.',
    after: '### Worked example 1: MAMMAL',
  });
}

// 02 Run length encoding of one bitmap row
{
  const row = '0000011100000011';
  const runs = [];
  for (const ch of row) { if (runs.length && runs[runs.length - 1][1] === ch) runs[runs.length - 1][0]++; else runs.push([1, ch]); }
  const flat = runs.map((r) => r.join(' ')).join(' ');
  if (flat !== '5 0 3 1 6 0 2 1' || runs.length * 2 !== 8) throw new Error('rle');
  const cw = 46, x0 = (900 - 16 * cw) / 2, y = 150;
  let b = '';
  b += T(450, 120, 'One row of a bitmap (16 bits)', { size: 18, weight: 700, anchor: 'middle' });
  let pos = 0;
  runs.forEach(([n, v], i) => {
    const fill = i % 2 ? C.cream : C.tealLight, edge = i % 2 ? C.olive : C.tealDark;
    for (let k = 0; k < n; k++) {
      b += `<rect x="${x0 + (pos + k) * cw}" y="${y}" width="${cw}" height="50" fill="${fill}" stroke="${C.ink}" stroke-width="2"/>`;
      b += code(x0 + (pos + k) * cw + cw / 2, y + 33, v, { size: 24, weight: 700, anchor: 'middle' });
    }
    const x1 = x0 + pos * cw + 3, x2 = x0 + (pos + n) * cw - 3;
    b += path(`M${x1},222 V232 H${x2} V222`, { stroke: edge, w: 3 });
    b += T((x1 + x2) / 2, 258, `${n} × ${v}`, { size: 18, weight: 700, anchor: 'middle', fill: i % 2 ? C.olive : C.tealDark });
    b += arrow((x1 + x2) / 2, 272, (x1 + x2) / 2, 312, { w: 3 });
    const pw = 84, px = (x1 + x2) / 2 - pw / 2;
    b += `<rect x="${px}" y="318" width="${pw}" height="52" rx="10" fill="${fill}" stroke="${edge}" stroke-width="2.5"/>`;
    b += code((x1 + x2) / 2, 352, `${n} ${v}`, { size: 24, weight: 700, anchor: 'middle' });
    pos += n;
  });
  b += T(450, 404, 'Each run is stored as a frequency/data pair: how many, then the value.', { size: 17, anchor: 'middle', fill: C.muted });
  b += lbox(30, 430, 840, 84, [
    [`RLE: ${flat}`, { weight: 700, size: 22 }],
    ['Eight numbers are stored instead of 16 separate bits.', { fill: C.muted }],
  ], { size: 18, fill: '#ffffff' });
  figures.push({
    name: '02-run-length-encoding',
    svg: svg(900, 544, 'Run length encoding of 0000011100000011', b),
    alt: 'The 16-bit row 0000011100000011 is split into runs: five 0s, three 1s, six 0s and two 1s. Each run becomes a frequency and data pair: 5 0, 3 1, 6 0 and 2 1. The row is stored as 5 0 3 1 6 0 2 1, eight numbers instead of 16 separate bits.',
    caption: 'Run length encoding stores each run as a frequency/data pair, so long runs shrink well.',
    after: '### Encoding',
  });
}
