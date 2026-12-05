// Figure for AQA A-level Chemistry 7405, Oxidation of alcohols: primary, secondary and tertiary alcohols with [O].
import { C, t, tc, rect, arrow, node, finish } from './_aqa-chem-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-oxidation-of-alcohols';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 440, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 144, 'Acidified K₂Cr₂O₇: orange → green if the alcohol is oxidised', { size: 18, weight: 700, fill: C.tealDark }));
  const h = 96;
  // primary
  let y = 170;
  node(o, 70, y, 200, h, ['Primary alcohol', 'R–CH₂OH', '2 H on C–OH'], { size: 17 });
  o.push(arrow(276, y + 48, 384, y + 48, { w: 4 })); o.push(tc(330, y + 30, '1 [O]', { size: 17, weight: 700 })); o.push(tc(330, y + 76, '+ H₂O', { size: 16, fill: C.muted }));
  node(o, 390, y, 190, h, ['Aldehyde', 'R–CHO', 'distil as it forms'], { size: 17, fill: '#dce9e7' });
  o.push(arrow(586, y + 48, 672, y + 48, { w: 4 })); o.push(tc(631, y + 30, '1 [O]', { size: 17, weight: 700 })); o.push(tc(631, y + 76, 'no H₂O', { size: 16, fill: C.muted }));
  node(o, 680, y, 150, h, ['Carboxylic acid', 'R–COOH', 'reflux'], { size: 17 });
  // secondary
  y = 290;
  node(o, 70, y, 200, h, ['Secondary alcohol', 'R–CH(OH)–R′', '1 H on C–OH'], { size: 17 });
  o.push(arrow(276, y + 48, 384, y + 48, { w: 4 })); o.push(tc(330, y + 30, '1 [O]', { size: 17, weight: 700 })); o.push(tc(330, y + 76, '+ H₂O', { size: 16, fill: C.muted }));
  node(o, 390, y, 190, h, ['Ketone', 'R–CO–R′'], { size: 17, fill: '#dce9e7' });
  // tertiary
  y = 410;
  node(o, 70, y, 200, h, ['Tertiary alcohol', '0 H on C–OH'], { size: 17, fill: '#f2e7b8', edge: C.olive });
  o.push(arrow(276, y + 48, 384, y + 48, { w: 4, color: C.rust, marker: 'ahR' })); o.push(tc(330, y + 30, '[O]', { size: 17, weight: 700, fill: C.rust }));
  o.push(rect(390, y, 190, h, '#fbeee4', C.rust, 3, 12)); o.push(tc(485, y + 42, 'No oxidation:', { size: 17, weight: 700, fill: C.rust })); o.push(tc(485, y + 66, 'stays orange', { size: 17, fill: C.rust }));
  return finish(o, 550, 'Oxidising primary, secondary and tertiary alcohols', ['Oxidation needs an H on the C–OH carbon. Distilling off the aldehyde as it forms stops it going on to the acid; heating under reflux with excess oxidant gives the carboxylic acid.']);
}
export const figures = [{ name: '01-oxidation-routes', after: '## Balancing [O] equations reliably', svg: fig(),
  alt: 'Three rows. Primary alcohol R-CH2OH has two hydrogens on the C-OH carbon; with one [O] and one H2O formed it gives an aldehyde R-CHO, distilled as it forms; one more [O] with no H2O gives the carboxylic acid R-COOH by reflux. Secondary alcohol, one hydrogen, gives a ketone R-CO-R with one [O] and one H2O. Tertiary alcohol has no hydrogen on the C-OH carbon, is not oxidised and the dichromate stays orange. Orange to green means oxidation happened.',
  caption: 'Oxidation of alcohols: primary → aldehyde → acid, secondary → ketone, tertiary unchanged (dichromate stays orange).' }];
