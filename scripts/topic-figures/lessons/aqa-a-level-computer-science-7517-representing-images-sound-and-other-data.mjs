// Run length encoding examples from the revision notes (4.5.6): AAAABBBCCD and 0000011111100. Runs are computed.
import assert from 'node:assert/strict';
import { C, svg, t, panel, ctext, W, cell } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-representing-images-sound-and-other-data';
export const keys = ['AAAABBBCCD', '0000011111100', '(4, A)', '(5, 0)'];

const runs = (s) => { const out = []; for (const ch of s) { if (out.length && out[out.length - 1][1] === ch) out[out.length - 1][0]++; else out.push([1, ch]); } return out; };
assert.deepEqual(runs('AAAABBBCCD'), [[4, 'A'], [3, 'B'], [2, 'C'], [1, 'D']]);
assert.deepEqual(runs('0000011111100'), [[5, '0'], [6, '1'], [2, '0']]);
const fills = [C.cream, '#d6dff0', C.tealLight, '#efdfd2'];

function panelRle(y, title, s, cw) {
  let o = panel(30, y, 840, 220);
  o += t(56, y + 38, title, { size: 20, weight: 700 });
  const r = runs(s), x0 = Math.round((W - s.length * cw) / 2);
  let pos = 0;
  r.forEach(([n, ch], k) => {
    for (let i = 0; i < n; i++) o += cell(x0 + (pos + i) * cw, y + 64, cw, 48, ch, { size: 22, weight: 700, rx: 0, sw: 2, fill: fills[k % fills.length] });
    const xs = x0 + pos * cw, xe = x0 + (pos + n) * cw;
    o += `<path d="M${xs + 3} ${y + 122} V${y + 132} H${xe - 3} V${y + 122}" fill="none" stroke="${C.ink}" stroke-width="2.5"/>`;
    o += ctext((xs + xe) / 2, y + 164, `(${n}, ${ch})`, { size: 20, weight: 700, fill: C.tealDark });
    pos += n;
  });
  o += ctext(W / 2, y + 204, 'each run is stored as a count and a value', { size: 16, fill: C.muted });
  return o;
}
let b = panelRle(108, 'AAAABBBCCD', 'AAAABBBCCD', 56);
b += panelRle(348, 'The bit row 0000011111100', '0000011111100', 48);
b += ctext(W / 2, 600, 'RLE works well with long runs and badly where few values repeat', { size: 18, weight: 700 });
export const figures = [{
  name: '01-run-length-encoding',
  after: '### Run length encoding (RLE)',
  svg: svg(W, 630, 'Run length encoding', b),
  alt: 'Run length encoding stores each run as a count and a value. AAAABBBCCD becomes (4, A), (3, B), (2, C), (1, D). The bit row 0000011111100 becomes (5, 0), (6, 1), (2, 0). RLE works well with long runs and badly where few values repeat.',
  caption: 'Run length encoding: AAAABBBCCD becomes (4, A), (3, B), (2, C), (1, D); 0000011111100 becomes (5, 0), (6, 1), (2, 0).',
}];
