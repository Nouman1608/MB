// The three isotopes of hydrogen (0620 2.3).
import { C, t, rect, circ, eDot, wtext, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-isotopes';
function nucleus(o, cx, cy, n) {
  o.push(circ(cx, cy, 70, 'none', C.tealDark, 2.5));
  const e = [cx + 70 * Math.cos(-0.8), cy + 70 * Math.sin(-0.8)];
  o.push(eDot(Math.round(e[0]), Math.round(e[1])));
  const pos = n === 0 ? [[0, 0]] : n === 1 ? [[-13, 0], [13, 0]] : [[-13, 12], [13, 12], [0, -13]];
  const kinds = n === 0 ? ['p'] : n === 1 ? ['p', 'n'] : ['p', 'n', 'n'];
  pos.forEach(([dx, dy], i) => {
    const p = kinds[i] === 'p';
    o.push(circ(cx + dx, cy + dy, 13, p ? C.rust : '#b8bec6', C.ink, 2));
    o.push(t(cx + dx, cy + dy + 5, kinds[i], { size: 14, weight: 700, anchor: 'middle', fill: p ? '#ffffff' : C.ink }));
  });
}
function fig() {
  const o = [];
  const iso = [[1, 0], [2, 1], [3, 2]];
  iso.forEach(([m, n], i) => {
    const x = 40 + i * 280;
    o.push(rect(x, 100, 260, 360, '#ffffff', C.panelEdge, 2.5, 14));
    o.push(t(x + 50, 160, String(m), { size: 30, weight: 700, anchor: 'middle', fill: C.blue }));
    o.push(t(x + 50, 196, '1', { size: 30, weight: 700, anchor: 'middle', fill: C.rust }));
    o.push(t(x + 100, 196, 'H', { size: 58, weight: 700, anchor: 'middle' }));
    nucleus(o, x + 130, 290, n);
    o.push(t(x + 130, 398, `1 proton, ${n} neutron${n === 1 ? '' : 's'}`, { size: 17, weight: 700, anchor: 'middle' }));
    o.push(t(x + 130, 426, `mass number ${m}, 1 electron`, { size: 16, anchor: 'middle', fill: C.muted }));
  });
  o.push(rect(40, 480, 820, 96, C.cream, C.olive, 2.5, 12));
  o.push(t(60, 510, 'Isotopes: same number of protons, different numbers of neutrons.', { size: 18, weight: 700 }));
  o.push(t(60, 538, 'Same bottom number, different top number = isotopes.', { size: 16 }));
  o.push(t(60, 562, 'Different bottom numbers are different elements: ¹⁴₆C and ¹⁴₇N are not isotopes.', { size: 16 }));
  return done(o, 606, 'The isotopes of hydrogen');
}
export const figures = [{
  name: '01-hydrogen-isotopes', after: '## Reading symbols for atoms and ions', svg: fig(),
  alt: 'The three isotopes of hydrogen. Hydrogen-1, symbol 1 over 1 H, has 1 proton and 0 neutrons. Hydrogen-2, symbol 2 over 1 H, has 1 proton and 1 neutron. Hydrogen-3, symbol 3 over 1 H, has 1 proton and 2 neutrons. Each atom has 1 electron. Isotopes have the same number of protons and different numbers of neutrons; carbon-14 and nitrogen-14 are not isotopes because their proton numbers differ.',
  caption: 'The three isotopes of hydrogen differ only in their number of neutrons.' }];
