// Run-length encoding of AAAABBBBBBC (revision notes): 11 bytes become 4A 6B 1C = 6 bytes.
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, cell, arr } from '../_cambridge-a-cs-helpers.mjs';

export const slug = 'cambridge-a-level-computer-science-9618-compression';

const src = 'AAAABBBBBBC';
const runs = [...src.matchAll(/(.)\1*/g)].map((m) => [m[0].length, m[1]]);
assert.deepEqual(runs, [[4, 'A'], [6, 'B'], [1, 'C']]);
assert.equal(src.length, 11);
assert.equal(runs.length * 2, 6);

const fillOf = { A: C.teal, B: C.cream, C: '#f6d9cc' };
const cw = 50, x0 = (W - src.length * cw) / 2;
let body = t(W / 2, 140, 'Original data: 11 bytes, one character per byte', { size: 20, weight: 700, anchor: 'middle' });
[...src].forEach((ch, i) => { body += cell(x0 + i * cw, 160, cw, 52, ch, { size: 24, weight: 700, rx: 0, fill: fillOf[ch] }); });
let pos = 0;
runs.forEach(([n, ch]) => {
  const xa = x0 + pos * cw + 4, xb = x0 + (pos + n) * cw - 4;
  body += `<path d="M${xa} 226 V238 H${xb} V226" fill="none" stroke="${C.ink}" stroke-width="2.5"/>`;
  body += t((xa + xb) / 2, 266, `run of ${n}`, { size: 17, weight: 700, anchor: 'middle' });
  pos += n;
});
body += arr(W / 2, 290, W / 2, 346);
body += t(W / 2 + 20, 326, 'run-length encode', { size: 17, fill: C.muted });
body += t(W / 2, 392, 'Encoded data: 6 bytes, a count then the value for each run', { size: 20, weight: 700, anchor: 'middle' });
const ew = 70, ex = (W - runs.length * 2 * ew - 2 * 30) / 2;
runs.forEach(([n, ch], k) => {
  const gx = ex + k * (2 * ew + 30);
  body += cell(gx, 412, ew, 56, String(n), { size: 26, weight: 700, rx: 0, fill: '#ffffff' });
  body += cell(gx + ew, 412, ew, 56, ch, { size: 26, weight: 700, rx: 0, fill: fillOf[ch] });
});
body += t(W / 2, 520, '4A 6B 1C: decoding expands each pair back into its run, so no data is lost.', { size: 18, fill: C.muted, anchor: 'middle' });

export const figures = [{
  name: '01-rle-aaaabbbbbbc',
  after: '### Worked example 1: text',
  svg: svg(W, 560, 'Run-length encoding', body),
  alt: 'The 11 characters AAAABBBBBBC form three runs: four A, six B and one C. Run-length encoding stores each run as a count and a value, giving 4A 6B 1C, which is 6 bytes instead of 11.',
  caption: 'Run-length encoding turns AAAABBBBBBC (11 bytes) into 4A 6B 1C (6 bytes).',
}];
