// Figure for OxfordAQA A-level Chemistry 9620, 3.3.1.3 Isomerism: E-Z isomers of but-2-ene and the CIP rules.
import { C, t, tc, bond, lab, finish, pn, dbond } from './_oxa-chem-g3-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-3-1-3';
function mol(o, cx, cy, up2) {
  const xa = cx - 50, xb = cx + 50;
  o.push(dbond(xa, cy, xb, cy));
  const sub = [[xa - 55, cy - 50, 'CH₃', true], [xa - 55, cy + 50, 'H', false], [xb + 55, cy - 50, up2 ? 'CH₃' : 'H', up2], [xb + 55, cy + 50, up2 ? 'H' : 'CH₃', !up2]];
  sub.forEach(([x, y, s, hi]) => {
    o.push(bond(x < cx ? xa : xb, cy, x, y, { gap2: s === 'H' ? 15 : 24 }));
    lab(o, x, y, s, { size: 19, r: s === 'H' ? 15 : 24, fill: hi ? '#f4e3cf' : C.bg });
  });
}
function fig() {
  const o = [];
  pn(o, 50, 110, 390, 300, 'Z-but-2-ene'); pn(o, 460, 110, 390, 300, 'E-but-2-ene');
  mol(o, 245, 270, true); mol(o, 655, 270, false);
  o.push(tc(245, 380, 'higher-priority groups on the same side', { size: 15, fill: C.muted }));
  o.push(tc(655, 380, 'higher-priority groups on opposite sides', { size: 15, fill: C.muted }));
  pn(o, 50, 430, 800, 200, 'CIP rules in three steps');
  const ls = ['1. Compare the atoms attached to each C=C carbon: the higher atomic number wins (Br beats CH₃: 35 > 6).', '2. Tie? Compare the atoms one bond further out; the first difference decides.', '3. Same side: Z. Opposite sides: E.', 'E–Z needs two different groups on each C=C carbon. Shaded groups have the higher priority (C beats H).'];
  ls.forEach((s, i) => o.push(t(70, 490 + i * 34, s, { size: 15.5, weight: i === 3 ? 400 : 400, fill: i === 3 ? C.muted : C.ink })));
  return finish(o, 640, 'E–Z isomerism', ['Rotation about C=C is restricted because turning would break the π bond, so the two arrangements are different compounds. Cis does not always mean Z.']);
}
export const figures = [{ name: '01-e-z-but-2-ene', after: '## E–Z isomerism', svg: fig(),
  alt: 'Two drawings of but-2-ene with a C=C double bond and a CH3 and an H on each carbon. In Z-but-2-ene the two CH3 groups, which have the higher priority, are on the same side. In E-but-2-ene they are on opposite sides. CIP rules: higher atomic number wins at the first point of difference; if tied compare the atoms further out; same side is Z, opposite sides is E. E-Z isomerism needs two different groups on each C=C carbon.',
  caption: 'Z- and E-but-2-ene: higher-priority groups on the same side (Z) or opposite sides (E) of the C=C bond.' }];
