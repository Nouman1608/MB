import { fig, tableBody } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-reduce-file-sizes-for-storage-or-transmission';
export const figures = [fig({
  name: '01-compression-formulae', after: '## Calculations',
  title: 'Compression and transmission formulae',
  alt: 'A table of five formulae. Compression ratio equals original size divided by compressed size. Saving equals original size minus compressed size. Percentage reduction equals saving divided by original size times 100. Size in megabits equals size in megabytes times 8. Transmission time in seconds equals size in megabits divided by speed in Mbit/s.',
  caption: 'The five formulae for compression and transmission time.',
}, () => tableBody([300, 560], ['Quantity', 'Formula'], [
  ['Compression ratio', 'original size ÷ compressed size'],
  ['Saving', 'original size − compressed size'],
  ['Percentage reduction', 'saving ÷ original size × 100'],
  ['Size in megabits', 'size in megabytes × 8'],
  ['Transmission time (s)', 'size in megabits ÷ speed in Mbit/s'],
], { size: 20 }))];
