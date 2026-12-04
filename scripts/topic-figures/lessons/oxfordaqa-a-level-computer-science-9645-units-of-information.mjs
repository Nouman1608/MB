// Binary and decimal prefixes (revision notes, "Prefix tables").
import assert from 'node:assert/strict';
import { C, svg } from '../style.mjs';
import { W, table, ctext } from '../_oxa-cs-helpers.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-units-of-information';
const fmt = (n) => n.toLocaleString('en-GB');
assert.equal(fmt(2 ** 10), '1,024'); assert.equal(fmt(2 ** 20), '1,048,576'); assert.equal(fmt(2 ** 30), '1,073,741,824');
assert.equal(fmt(Number(2n ** 40n)), '1,099,511,627,776');
const pct = [10, 20, 30, 40].map((k, i) => ((2 ** k / 10 ** (3 * (i + 1)) - 1) * 100).toFixed(1));
assert.deepEqual(pct, ['2.4', '4.9', '7.4', '10.0']);
const rows = [
  ['kibi', 'Ki', `2^10 = ${fmt(2 ** 10)}`, 'kilo', 'k', '10^3 = 1,000'],
  ['mebi', 'Mi', `2^20 = ${fmt(2 ** 20)}`, 'mega', 'M', '10^6'],
  ['gibi', 'Gi', `2^30 = ${fmt(2 ** 30)}`, 'giga', 'G', '10^9'],
  ['tebi', 'Ti', '2^40 = 1,099,511,627,776', 'tera', 'T', '10^12'],
];
let body = table(30, 130, [105, 95, 250, 105, 95, 190], [['Binary', 'Symbol', 'Power of 2', 'Decimal', 'Symbol', 'Power of 10'], ...rows], { rh: 54, size: 18, aligns: ['c', 'c', 'c', 'c', 'c', 'c'], bold: (r, c) => c === 0 || c === 3 });
body += ctext(450, 450, 'Unit symbols: KiB, MiB, GiB, TiB against kB, MB, GB, TB.', { size: 19, weight: 700, fill: C.tealDark });
body += ctext(450, 484, 'Capital B means byte; small b means bit. A byte is 8 bits.', { size: 18, fill: C.muted });
body += ctext(450, 524, `The binary unit is larger than its decimal neighbour by ${pct[0]}% (kibi against kilo), ${pct[1]}% (mebi), ${pct[2]}% (gibi) and ${pct[3]}% (tebi).`, { size: 16, fill: C.muted });
export const figures = [{
  name: '01-binary-decimal-prefixes',
  after: '## Prefixes: powers of 10 and powers of 2',
  svg: svg(W, 570, 'Binary and decimal prefixes', body),
  alt: 'Table pairing binary and decimal prefixes. Kibi (Ki) is 2^10 = 1,024 and kilo (k) is 10^3 = 1,000. Mebi (Mi) is 2^20 = 1,048,576 and mega (M) is 10^6. Gibi (Gi) is 2^30 = 1,073,741,824 and giga (G) is 10^9. Tebi (Ti) is 2^40 = 1,099,511,627,776 and tera (T) is 10^12. The binary unit is larger than its decimal neighbour by 2.4%, 4.9%, 7.4% and 10.0%.',
  caption: 'Binary prefixes (kibi, mebi, gibi, tebi) are powers of 2; decimal prefixes (kilo, mega, giga, tera) are powers of 10.',
}];
