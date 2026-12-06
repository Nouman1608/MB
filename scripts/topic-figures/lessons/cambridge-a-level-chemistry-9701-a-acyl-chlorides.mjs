// Figure for Cambridge A Level Chemistry 9701, Acyl chlorides: the five reactions of ethanoyl chloride (examples as printed in the notes).
import { C, t, tc, bx, arrow, finish, line } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-a-acyl-chlorides';
function fig() {
  const o = [];
  const rows = [
    ['H₂O', 'CH₃COOH + HCl', 'carboxylic acid'],
    ['ethanol', 'CH₃COOC₂H₅ + HCl', 'ester'],
    ['phenol C₆H₅OH', 'CH₃COOC₆H₅ + HCl', 'aryl ester'],
    ['NH₃', 'CH₃CONH₂ + HCl', 'primary amide'],
    ['CH₃NH₂ (primary amine)', 'CH₃CONHCH₃ + HCl', 'N-substituted amide'],
    ['(CH₃)₂NH (secondary amine)', 'CH₃CON(CH₃)₂ + HCl', 'N,N-disubstituted amide'],
  ];
  const y0 = 130, rh = 74;
  const hubY = y0, hubH = rows.length * rh - 14;
  bx(o, 50, hubY, 170, hubH, ['Ethanoyl chloride', 'CH₃COCl', 'room temperature,', 'no heat'], { size: 17, fill: '#fbf1d2', edge: C.olive });
  rows.forEach((r, i) => {
    const y = y0 + i * rh;
    o.push(line(220, hubY + hubH / 2, 262, y + 30, C.muted, 2));
    bx(o, 262, y, 230, 60, [r[0]], { size: 16, head: false, fill: '#ffffff', edge: C.panelEdge });
    o.push(arrow(494, y + 30, 540, y + 30, { w: 3.5 }));
    bx(o, 542, y, 308, 60, [r[1], r[2]], { size: 16 });
  });
  o.push(tc(377, y0 - 14, 'reagent', { size: 15, fill: C.muted, weight: 700 }));
  o.push(tc(696, y0 - 14, 'product (from CH₃COCl)', { size: 15, fill: C.muted, weight: 700 }));
  return finish(o, y0 + rows.length * rh, 'Ethanoyl chloride: its reactions', ['All reactions are at room temperature and all give HCl (steamy fumes). Ethanol is the example alcohol. With excess NH₃ or amine the HCl is neutralised, e.g. CH₃COCl + 2NH₃ → CH₃CONH₂ + NH₄Cl.']);
}
export const figures = [{ name: '01-five-reactions', after: '## The five reactions', svg: fig(),
  alt: 'Ethanoyl chloride CH3COCl at room temperature gives, with water, ethanoic acid and HCl; with ethanol, the ester CH3COOC2H5 and HCl; with phenol, CH3COOC6H5 and HCl; with ammonia, the primary amide CH3CONH2 and HCl; with methylamine, the N-substituted amide CH3CONHCH3 and HCl; with dimethylamine, the N,N-disubstituted amide CH3CON(CH3)2 and HCl.',
  caption: 'Ethanoyl chloride reacts at room temperature with water, an alcohol, phenol, ammonia and primary or secondary amines, giving HCl each time.' }];
