// Figure for AQA A-level Chemistry 7405, Chemical equilibria: cobalt chloride colour change.
import { C, t, tc, rect, arrow, finish, node, eq } from './_aqa-chem-c01-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-chemical-equilibria-and-le-chateliers-principle';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 380, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(tc(450, 148, '[Co(H₂O)₆]^2+^ + 4Cl^−^ ⇌ [CoCl₄]^2−^ + 6H₂O', { size: 20, weight: 700 }));
  node(o, 80, 190, 220, 110, ['[Co(H₂O)₆]^2+^', 'pink'], { size: 22, fill: '#f6c9d6', edge: '#a8476a' });
  node(o, 600, 190, 220, 110, ['[CoCl₄]^2−^', 'blue'], { size: 22, fill: '#c3d6f3', edge: C.blue });
  o.push(eq(340, 560, 245));
  o.push(tc(450, 200, 'forward (blue)', { size: 16, weight: 700, fill: C.blue }));
  o.push(tc(450, 292, 'reverse (pink)', { size: 16, weight: 700, fill: '#a8476a' }));
  node(o, 330, 330, 240, 62, ['Add concentrated HCl', '[Cl^−^] rises: solution turns blue'], { size: 16, fill: '#e8effb', edge: C.blue });
  node(o, 330, 410, 240, 62, ['Add water', 'shifts left: solution turns pink'], { size: 16, fill: '#fbe9ef', edge: '#a8476a' });
  o.push(t(90, 345, 'Colours: pink = hexaaqua', { size: 15, fill: C.muted })); o.push(t(90, 367, 'complex, blue = chloro complex', { size: 15, fill: C.muted }));
  return finish(o, 490, 'Le Chatelier: cobalt complex colour change', ['Adding concentrated HCl raises [Cl^−^], so the position shifts right and the solution turns blue. Adding water shifts it left and the solution turns pink.']);
}
export const figures = [{ name: '01-cobalt-colour-change', after: '### Worked example 2: a colour change', svg: fig(),
  alt: 'Equilibrium between the pink hexaaquacobalt(II) ion and the blue tetrachlorocobaltate(II) ion. Adding concentrated hydrochloric acid raises the chloride concentration, so the position shifts right and the solution turns blue. Adding water shifts the position left and the solution turns pink.',
  caption: 'Le Chatelier: more Cl⁻ shifts the cobalt equilibrium right (blue); adding water shifts it left (pink).' }];
