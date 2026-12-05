// Figure for AQA A-level Chemistry 7405, Nature of covalent and dative covalent bonds: NH3 + H+ -> NH4+.
import { C, t, tc, rect, arrow, bond, lab, lonePair, finish } from './_aqa-chem-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-nature-of-covalent-and-dative-covalent-bonds';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 400, '#ffffff', C.panelEdge, 2.5, 14));
  const y = 300, W = '#ffffff';
  // NH3
  lab(o, 170, y, 'N', { fill: W, size: 26, r: 19 });
  lab(o, 95, y, 'H', { fill: W, size: 26, r: 19 }); o.push(bond(95, y, 170, y, { gap1: 19, gap2: 19 }));
  lab(o, 170, y - 75, 'H', { fill: W, size: 26, r: 19 }); o.push(bond(170, y - 75, 170, y, { gap1: 19, gap2: 19 }));
  lab(o, 170, y + 75, 'H', { fill: W, size: 26, r: 19 }); o.push(bond(170, y + 75, 170, y, { gap1: 19, gap2: 19 }));
  o.push(lonePair(205, y, 'right'));
  // H+
  lab(o, 310, y, 'H^+^', { fill: W, size: 26, r: 24 });
  o.push(arrow(214, y, 276, y, { color: C.rust, marker: 'ahR', w: 4 }));
  o.push(tc(245, y - 18, 'lone pair', { size: 15, fill: C.rust }));
  o.push(tc(240, y + 112, 'NH₃ + H^+^', { size: 20, weight: 700, fill: C.tealDark }));
  o.push(arrow(375, y, 440, y, { w: 4 }));
  // NH4+
  lab(o, 600, y, 'N', { fill: W, size: 26, r: 19 });
  lab(o, 525, y, 'H', { fill: W, size: 26, r: 19 }); o.push(bond(525, y, 600, y, { gap1: 19, gap2: 19 }));
  lab(o, 600, y - 75, 'H', { fill: W, size: 26, r: 19 }); o.push(bond(600, y - 75, 600, y, { gap1: 19, gap2: 19 }));
  lab(o, 600, y + 75, 'H', { fill: W, size: 26, r: 19 }); o.push(bond(600, y + 75, 600, y, { gap1: 19, gap2: 19 }));
  lab(o, 690, y, 'H', { fill: W, size: 26, r: 19 }); o.push(arrow(622, y, 664, y, { color: C.rust, marker: 'ahR', w: 4 }));
  o.push(`<path d="M490,190 L480,190 L480,410 L490,410 M740,190 L750,190 L750,410 L740,410" fill="none" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(t(760, 196, '+', { size: 30, weight: 700, fill: C.rust }));
  o.push(tc(615, y + 112, 'NH₄^+^', { size: 20, weight: 700, fill: C.tealDark }));
  // key
  o.push(bond(90, 462, 140, 462)); o.push(t(152, 468, 'covalent bond: shared pair', { size: 16 }));
  o.push(arrow(430, 462, 480, 462, { color: C.rust, marker: 'ahR', w: 4 })); o.push(t(492, 468, 'dative bond: from donor to acceptor', { size: 16 }));
  o.push(t(70, 146, 'Ammonium ion: N donates its lone pair to H^+^', { size: 20, weight: 700, fill: C.tealDark }));
  return finish(o, 510, 'A dative covalent bond: NH₄^+^', ['Both electrons of the new N–H bond come from the nitrogen lone pair; H^+^ has an empty 1s orbital. Once formed, all four N–H bonds in NH₄^+^ are equal.']);
}
export const figures = [{ name: '01-ammonium-dative-bond', after: '### Worked example 4: the ammonium ion, NH₄⁺', svg: fig(),
  alt: 'NH3 with a lone pair on nitrogen donates it to an H+ ion. The product, in square brackets with a plus charge, is NH4+: three N-H lines and one arrow from N to H. A key says a line is a covalent bond, a shared pair, and an arrow is a dative bond from donor to acceptor.',
  caption: 'NH₃ + H⁺ → NH₄⁺: the lone pair on N is donated to H⁺, shown as an arrow from N to H.' }];
