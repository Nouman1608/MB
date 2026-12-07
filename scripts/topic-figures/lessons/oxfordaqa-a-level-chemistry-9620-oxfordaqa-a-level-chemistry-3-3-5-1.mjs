// Figure for OxfordAQA A-level Chemistry 9620 3.3.5.1: oxidation of primary, secondary and tertiary alcohols.
import { C, t, tc, arrow, finish, pnl, node } from './_oxa-chem-g4-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-3-5-1';
function fig() {
  const o = []; pnl(o, 110, 450, 'Acidified potassium dichromate(VI): what each alcohol gives', 50, 800);
  const X = [60, 340, 640], W = 180, H = 90;
  const row = (y, a, b, c) => { [a, b, c].forEach((s, i) => s && node(o, X[i], y, W, H, s[0], { size: 15, fill: s[1] || C.tealLight, edge: s[2] || C.tealDark })); };
  row(175, [['Primary alcohol', 'propan-1-ol', 'CH₃CH₂CH₂OH']], [['Aldehyde', 'propanal', 'CH₃CH₂CHO'], '#e8efe0'], [['Carboxylic acid', 'propanoic acid', 'CH₃CH₂COOH'], '#d6e8e4']);
  row(290, [['Secondary alcohol', 'propan-2-ol', 'CH₃CH(OH)CH₃']], [['Ketone', 'propanone', 'CH₃COCH₃'], '#e8efe0'], null);
  row(405, [['Tertiary alcohol', '2-methylbutan-2-ol']], [['No oxidation', 'stays orange', ''], C.cream, C.olive], null);
  const ar = (x1, x2, y, l1, l2) => { o.push(arrow(x1, y, x2, y, { w: 4 })); o.push(tc((x1 + x2) / 2, y - 22, '+ [O]', { size: 15, weight: 700, fill: C.rust })); if (l1) o.push(tc((x1 + x2) / 2, y + 24, l1, { size: 13.5, fill: C.muted })); if (l2) o.push(tc((x1 + x2) / 2, y + 40, l2, { size: 13.5, fill: C.muted })); };
  ar(260, 340, 220, 'distil', 'as formed'); ar(530, 630, 220, 'reflux, excess', 'oxidant');
  ar(260, 340, 335); ar(260, 340, 450);
  o.push(tc(450, 532, 'Colour change when oxidation occurs: orange (Cr₂O₇^2−^) to green (Cr^3+^)', { size: 16, weight: 700, fill: C.tealDark }));
  return finish(o, 565, 'Oxidation of alcohols', ['Aldehydes (not ketones) give a red precipitate with warm Fehling\'s solution and a silver mirror with warm Tollens\' reagent. Distilling off the aldehyde as it forms stops further oxidation to the acid.']);
}
export const figures = [{ name: '01-alcohol-oxidation-routes', after: '## Classifying alcohols systematically', svg: fig(),
  alt: 'Flow diagram of acidified potassium dichromate oxidation. Primary alcohol propan-1-ol gives the aldehyde propanal when distilled as formed, and propanoic acid with reflux and excess oxidant. Secondary alcohol propan-2-ol gives the ketone propanone. Tertiary alcohol 2-methylbutan-2-ol is not oxidised and the mixture stays orange. Oxidation turns orange dichromate green.',
  caption: 'Primary alcohols oxidise to aldehydes and then acids, secondary alcohols to ketones; tertiary alcohols are not oxidised.' }];
