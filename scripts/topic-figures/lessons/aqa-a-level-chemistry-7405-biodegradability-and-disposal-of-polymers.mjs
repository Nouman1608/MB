// Figure for AQA A-level Chemistry 7405, Biodegradability and disposal of polymers: why polyalkenes resist hydrolysis but polyesters/polyamides do not.
import { C, t, tc, bond, lab, arrow, curly, lonePair, finish, pnl, dbond } from './_aqa-chem-c02-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-biodegradability-and-disposal-of-polymers';
function fig() {
  const o = []; pnl(o, 110, 420, '', 50, 800);
  // left card
  o.push(t(70, 146, 'Polyalkene', { size: 20, weight: 700, fill: C.tealDark }));
  o.push(t(70, 172, 'C–C and C–H bonds only', { size: 16, fill: C.muted }));
  const y = 280;
  [110, 200, 290].forEach((x, i) => {
    lab(o, x, y, 'C');
    if (i < 2) o.push(bond(x, y, x + 90, y, { gap1: 16, gap2: 16 }));
    o.push(bond(x, y, x, y - 48, { gap1: 14, gap2: 14 })); lab(o, x, y - 62, 'H', { size: 18, r: 14 });
    o.push(bond(x, y, x, y + 48, { gap1: 14, gap2: 14 })); lab(o, x, y + 62, 'H', { size: 18, r: 14 });
  });
  o.push(`<line x1="62" y1="${y}" x2="94" y2="${y}" stroke="${C.ink}" stroke-width="3.5"/><line x1="306" y1="${y}" x2="338" y2="${y}" stroke="${C.ink}" stroke-width="3.5"/>`);
  o.push(tc(200, 392, 'Non-polar bonds: no δ+ atom', { size: 17, weight: 700 }));
  o.push(tc(200, 418, 'for a nucleophile to attack', { size: 17, weight: 700 }));
  o.push(tc(200, 466, 'Not biodegradable', { size: 18, weight: 700, fill: C.rust }));
  o.push(`<line x1="450" y1="130" x2="450" y2="510" stroke="${C.panelEdge}" stroke-width="2.5"/>`);
  // right card: ester link
  o.push(t(470, 146, 'Polyester or polyamide', { size: 20, weight: 700, fill: C.tealDark }));
  o.push(t(470, 172, 'polar link –CO–O– or –CO–NH–', { size: 16, fill: C.muted }));
  const cx = 600, cy = 290;
  lab(o, cx, cy, 'C');
  o.push(dbond(cx, cy - 18, cx, cy - 56)); lab(o, cx, cy - 72, 'O');
  o.push(t(cx + 20, cy - 66, 'δ−', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(t(cx + 20, cy - 14, 'δ+', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(bond(cx, cy, cx + 76, cy, { gap1: 16, gap2: 18 })); lab(o, cx + 90, cy, 'O', { r: 16 });
  o.push(`<line x1="${cx - 56}" y1="${cy}" x2="${cx - 18}" y2="${cy}" stroke="${C.ink}" stroke-width="3.5"/><line x1="${cx + 108}" y1="${cy}" x2="${cx + 140}" y2="${cy}" stroke="${C.ink}" stroke-width="3.5"/>`);
  lab(o, 540, 385, 'H₂O', { size: 20, r: 24 }); o.push(lonePair(520, 362, 'up'));
  o.push(curly(520, 354, 530, 318, cx - 16, cy + 14));
  o.push(tc(cx, 440, '–CO–O– + H₂O → –COOH + HO–', { size: 15, weight: 700 }));
  o.push(tc(cx, 464, '–CO–NH– + H₂O → –COOH + H₂N–', { size: 15, weight: 700 }));
  o.push(tc(cx + 20, 496, 'Hydrolysis: biodegradable', { size: 18, weight: 700, fill: C.tealDark }));
  return finish(o, 530, 'Polymer links and biodegradability', ['Polyesters and polyamides have polar links with a δ+ carbon that nucleophiles such as water can attack, whereas polyalkenes have only non-polar C–C and C–H bonds, so there is nothing for a nucleophile to attack.']);
}
export const figures = [{ name: '01-polar-link-vs-nonpolar-chain', after: '## Why polyesters and polyamides can be broken down', svg: fig(),
  alt: 'Left: a polyalkene chain of carbon atoms with hydrogens has only non-polar C-C and C-H bonds, so there is no delta-plus atom for a nucleophile to attack and it is not biodegradable. Right: the ester link -CO-O- has a delta-plus carbon, and a curly arrow from water attacks it, so the link is hydrolysed: -CO-O- + H2O gives -COOH + HO-, and -CO-NH- + H2O gives -COOH + H2N-. Polyesters and polyamides are biodegradable.',
  caption: 'Polar –CO–O– and –CO–NH– links (δ+ carbon) are attacked by water; non-polar polyalkene chains are not.' }];
