// Figure for Cambridge O Level Chemistry 5070, Identification of ions and gases: cation tests with sodium hydroxide and ammonia.
import { C, t, tc, rect, circ, wrap, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-identification-of-ions-and-gases';
const WHITE = '#fafafa', GREEN = '#6fa86f', LBLUE = '#a9cdf0', DBLUE = '#1f3f8f', RBROWN = '#a64b2a';
function fig() {
  const o = [];
  const x0 = 50, w1 = 90, w2 = 335, w3 = 375, y0 = 100, rh = 52;
  o.push(rect(x0, y0, w1 + w2 + w3, 40, C.tealDark, C.tealDark, 2, 8));
  [['Ion', x0 + 12], ['Add NaOH(aq)', x0 + w1 + 12], ['Add NH₃(aq)', x0 + w1 + w2 + 12]].forEach(([s, x]) => o.push(t(x, y0 + 27, s, { size: 17, weight: 700, fill: '#ffffff' })));
  const rows = [
    ['Al³⁺', [WHITE, 'white ppt., dissolves in excess'], [WHITE, 'white ppt., stays in excess']],
    ['NH₄⁺', [null, 'NH₃ on warming'], [null, '—']],
    ['Ca²⁺', [WHITE, 'white ppt., stays in excess'], [WHITE, 'none or very slight white ppt.']],
    ['Cr³⁺', [GREEN, 'green ppt., dissolves in excess'], [GREEN, 'green ppt., stays in excess']],
    ['Cu²⁺', [LBLUE, 'light blue ppt., stays in excess'], [LBLUE, 'light blue ppt., dissolves to a dark blue solution', DBLUE]],
    ['Fe²⁺', [GREEN, 'green ppt., stays; browns at surface'], [GREEN, 'same']],
    ['Fe³⁺', [RBROWN, 'red-brown ppt., stays'], [RBROWN, 'same']],
    ['Zn²⁺', [WHITE, 'white ppt., dissolves in excess'], [WHITE, 'white ppt., dissolves in excess']],
  ];
  rows.forEach(([ion, a, b], i) => {
    const y = y0 + 46 + i * rh;
    o.push(rect(x0, y, w1 + w2 + w3, rh - 6, i % 2 ? '#ffffff' : C.tealLight, C.panelEdge, 2, 8));
    o.push(t(x0 + 12, y + 30, ion, { size: 19, weight: 700, fill: C.tealDark }));
    [[a, x0 + w1, w2], [b, x0 + w1 + w2, w3]].forEach(([cell, x, w]) => {
      const [col, txt, col2] = cell;
      let tx = x + 12;
      if (col) { o.push(circ(x + 24, y + 23, 11, col, C.ink, 2)); tx = x + 46; if (col2) { o.push(circ(x + 52, y + 23, 11, col2, C.ink, 2)); tx = x + 74; } }
      wrap(txt, 15, w - (tx - x) - 10).forEach((s, j, arr) => o.push(t(tx, y + 24 + (j - (arr.length - 1) / 2) * 18, s, { size: 15 })));
    });
  });
  return finish(o, y0 + 46 + rows.length * rh, 'Cation tests: hydroxide precipitates', ['Add each reagent dropwise, then in excess: two observations, not one. Circles show the colour of the precipitate (or solution). "White solution" is never right: a precipitate is a solid.']);
}
export const figures = [{
  name: '01-cation-precipitates', after: '## Cation tests: reading the pattern', notesAfter: '## Cations',
  check: ['Zn', 'Cu', 'Fe'], svg: fig(),
  alt: 'Table of cation tests with aqueous sodium hydroxide and aqueous ammonia, with a colour dot for each precipitate. Al³⁺: white ppt. that dissolves in excess NaOH and stays in excess NH₃. NH₄⁺: NH₃ on warming with NaOH. Ca²⁺: white ppt. that stays in excess NaOH, none or very slight white ppt. with NH₃. Cr³⁺: green ppt. that dissolves in excess NaOH and stays in excess NH₃. Cu²⁺: light blue ppt. that stays in excess NaOH and dissolves in excess NH₃ to a dark blue solution. Fe²⁺: green ppt. that stays and browns at the surface, same with NH₃. Fe³⁺: red-brown ppt. that stays, same with NH₃. Zn²⁺: white ppt. that dissolves in excess of both.',
  caption: 'Cation tests with NaOH(aq) and NH₃(aq): colour of precipitate and what happens in excess.' }];
