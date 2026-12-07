// Figure for OxfordAQA A-level Chemistry 9620 3.3.12.2: why polyesters hydrolyse but polyalkenes do not.
import { C, t, tc, arrow, finish, pnl, node, A, bond, dbond, curly, path } from './_oxa-chem-g4-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-3-12-2';
function fig() {
  const o = [];
  pnl(o, 110, 300, 'Polyalkene: not hydrolysed', 50, 330); pnl(o, 110, 300, 'Polyester or polyamide: hydrolysed', 395, 455);
  // polyalkene zigzag
  const pts = [[85, 270], [125, 240], [165, 270], [205, 240], [245, 270], [285, 240], [325, 270]];
  o.push(path('M' + pts.map((p) => p.join(',')).join(' L'), { w: 4 }));
  o.push(tc(215, 322, 'only C–C and C–H bonds', { size: 15 })); o.push(tc(215, 344, 'non-polar: no δ+ carbon', { size: 15 }));
  o.push(tc(215, 378, 'no site for a nucleophile', { size: 15, weight: 700, fill: C.rust }));
  // ester link
  const c = [650, 265];
  o.push(dbond(c[0], c[1], c[0], 205, 4.5)); A(o, c[0], 190, 'O', { fill: '#ffffff' });
  o.push(bond(c[0], c[1], 585, 295, { gap1: 14 })); o.push(tc(570, 308, 'R', { size: 22, weight: 700 }));
  o.push(bond(c[0], c[1], 715, 295, { gap1: 14, gap2: 14 })); A(o, 728, 302, 'O', { fill: '#ffffff' });
  o.push(bond(728, 302, 775, 275, { gap1: 14, gap2: 12 })); o.push(tc(790, 282, 'R′', { size: 22, weight: 700 }));
  A(o, c[0], c[1], 'C', { fill: '#ffffff' });
  o.push(tc(698, 250, 'δ+', { size: 16, weight: 700, fill: C.tealDark })); o.push(tc(692, 192, 'δ−', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(t(425, 168, 'H₂O or OH^−^', { size: 15, weight: 700, fill: C.rust }));
  o.push(curly(470, 178, 520, 230, 628, 252));
  o.push(tc(622, 385, 'polar C=O: δ+ carbon attacked by H₂O or OH^−^', { size: 14.5 }));
  pnl(o, 430, 150, 'Terylene hydrolysis products', 50, 800);
  node(o, 70, 480, 370, 80, ['Hot dilute acid', 'benzene-1,4-dicarboxylic acid + ethane-1,2-diol'], { size: 13.5, fill: C.cream, edge: C.olive });
  node(o, 460, 480, 370, 80, ['Hot aqueous NaOH', 'sodium benzene-1,4-dicarboxylate + ethane-1,2-diol'], { size: 13.5, fill: '#d6e8e4' });
  return finish(o, 610, 'Why polyesters hydrolyse but polyalkenes do not', ['In acid, amines are protonated; in alkali, acids are deprotonated. Polyalkenes are not biodegradable because they have no δ+ site; polyesters and polyamides are, slowly.']);
}
export const figures = [{ name: '01-hydrolysis-sites', after: '## Why polyesters and polyamides hydrolyse', svg: fig(),
  alt: 'Left: a polyalkene chain has only non-polar C-C and C-H bonds, so there is no delta-plus carbon for a nucleophile and no hydrolysis. Right: the ester link R-CO-O-R-prime has a polar C=O, with a delta-plus carbonyl carbon that a curly arrow from a lone pair on water or hydroxide ion attacks. Below, Terylene hydrolysis gives benzene-1,4-dicarboxylic acid and ethane-1,2-diol with hot dilute acid, and sodium benzene-1,4-dicarboxylate and ethane-1,2-diol with hot aqueous NaOH.',
  caption: 'A polar C=O gives polyesters and polyamides a δ+ carbon for water or OH⁻ to attack; polyalkenes have no such site.' }];
