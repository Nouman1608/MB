// Figure for OxfordAQA A-level Chemistry 9620 3.3.9.2: products of an acyl chloride with four nucleophiles.
import { C, t, tc, arrow, finish, pnl, node } from './_oxa-chem-g4-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-3-9-2';
function fig() {
  const o = []; pnl(o, 110, 400, 'Acyl chloride + nucleophile: addition–elimination', 50, 800);
  node(o, 65, 165, 130, 310, ['Acyl chloride', 'R–COCl', '', 'carbonyl C is', 'strongly δ+'], { size: 15, fill: C.cream, edge: C.olive });
  const rows = [
    ['H₂O', 'RCOOH', 'carboxylic acid', 'HCl'], ['R′OH', 'RCOOR′', 'ester', 'HCl'],
    ['NH₃', 'RCONH₂', 'amide', 'NH₄Cl'], ['R′NH₂', 'RCONHR′', 'N-substituted amide', 'R′NH₃^+^Cl^−^'],
  ];
  rows.forEach(([nu, p, pn, by], i) => {
    const y = 165 + i * 82, h = 70;
    o.push(tc(214, y + 42, '+', { size: 24, weight: 700 }));
    node(o, 232, y, 140, h, [nu, i >= 2 ? '(two needed)' : 'nucleophile'], { size: 15 });
    o.push(arrow(380, y + 35, 436, y + 35, { w: 4 }));
    node(o, 446, y, 200, h, [p, pn], { size: 16, fill: '#d6e8e4' });
    o.push(tc(664, y + 42, '+', { size: 24, weight: 700 }));
    node(o, 682, y, 150, h, [by, 'by-product'], { size: 15, fill: '#eef1f2', edge: C.muted });
  });
  return finish(o, 535, 'Acylation with acyl chlorides', ['The nucleophile (lone pair on O or N) attacks the δ+ carbonyl carbon, then C=O re-forms and Cl^−^ leaves. Acid anhydrides react in the same way but more slowly, and need warming.']);
}
export const figures = [{ name: '01-acyl-chloride-products', after: '## The mechanism with water', svg: fig(),
  alt: 'Reactions of an acyl chloride, R-COCl, with four nucleophiles. With water it gives the carboxylic acid RCOOH and HCl. With an alcohol R-prime-OH it gives the ester RCOOR-prime and HCl. With ammonia, two molecules needed, it gives the amide RCONH2 and NH4Cl. With a primary amine R-prime-NH2, two molecules needed, it gives the N-substituted amide RCONHR-prime and R-prime-NH3+ Cl-.',
  caption: 'An acyl chloride reacts with water, alcohols, ammonia and primary amines to give acids, esters, amides and N-substituted amides.' }];
