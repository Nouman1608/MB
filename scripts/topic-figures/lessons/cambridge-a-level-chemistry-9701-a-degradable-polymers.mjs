// Figure for Cambridge A Level Chemistry 9701, Degradable polymers: the three types compared (notes table).
import { C, t, tc, bx, finish } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-a-degradable-polymers';
function fig() {
  const o = [];
  const cards = [
    ['Poly(alkene)', ['Breakable site in chain:', 'none', 'Agent: —', 'Products: —', '', 'inert: C–C and C–H only,', 'not biodegradable'], '#f6dccc', C.rust],
    ['Photodegradable', ['Breakable site in chain:', 'light-absorbing groups', '(e.g. C=O)', 'Agent: light (UV)', 'Products: shorter fragments'], '#fbf1d2', C.olive],
    ['Polyester / polyamide', ['Breakable site in chain:', 'ester or amide links', 'Agent: acid or alkali', 'with water', 'Products: monomers or', 'their salts'], C.tealLight, C.tealDark],
  ];
  cards.forEach((c, i) => {
    const x = 50 + i * 275;
    o.push(`<rect x="${x}" y="115" width="250" height="290" rx="14" fill="${c[2]}" stroke="${c[3]}" stroke-width="3"/>`);
    o.push(tc(x + 125, 156, c[0], { size: 20, weight: 700, fill: c[3] }));
    c[1].forEach((l, k) => o.push(tc(x + 125, 200 + k * 30, l, { size: 16.5, weight: l.startsWith('Breakable') || l.startsWith('Agent') || l.startsWith('Products') ? 700 : 400 })));
  });
  return finish(o, 410, 'Three outcomes for polymers', ['Poly(alkenes) have no functional group left and persist; photodegradable polymers fragment in UV; polyesters and polyamides hydrolyse at their ester or amide links.']);
}
export const figures = [{ name: '01-three-types', after: '## The three outcomes side by side', svg: fig(),
  alt: 'Three cards comparing polymers. Poly(alkene): no breakable site in the chain, no agent, no products, inert and not biodegradable. Photodegradable polymer: light-absorbing groups such as C=O, agent light (UV), products shorter fragments. Polyester or polyamide: ester or amide links broken by acid or alkali with water, giving monomers or their salts.',
  caption: 'Poly(alkenes) are inert; photodegradable polymers fragment in UV light; polyesters and polyamides hydrolyse to monomers or their salts.' }];
