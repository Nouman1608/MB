// Figure for Cambridge A Level Chemistry 9701, Esters: disconnecting ethyl ethanoate at the C(=O)-O bond.
import { C, t, tc, lab, bond, dbond, finish } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-a-esters';
function fig() {
  const o = [];
  const A = [130, 310], Cc = [230, 255], Ox = [330, 310], D = [430, 255], E = [530, 310], Od = [230, 170];
  o.push(bond(A[0] + 22, A[1] - 12, Cc[0], Cc[1], {}));
  o.push(bond(Cc[0], Cc[1], Ox[0], Ox[1], { gap2: 14 }));
  o.push(bond(Ox[0], Ox[1], D[0], D[1], { gap1: 14 }));
  o.push(bond(D[0], D[1], E[0] - 22, E[1] - 12, {}));
  o.push(dbond(Cc[0], Cc[1], Od[0], Od[1] + 16));
  lab(o, Od[0], Od[1], 'O'); lab(o, Ox[0], Ox[1], 'O');
  o.push(tc(A[0] - 4, A[1] + 8, 'CH₃', { size: 22, weight: 700 })); o.push(tc(E[0] + 18, E[1] + 8, 'CH₃', { size: 22, weight: 700 }));
  o.push(tc(D[0], D[1] - 14, 'CH₂', { size: 22, weight: 700 }));
  o.push(`<line x1="280" y1="205" x2="280" y2="350" stroke="${C.rust}" stroke-width="4" stroke-dasharray="9 7"/>`);
  o.push(t(296, 215, 'break the C(=O)–O bond', { size: 17, weight: 700, fill: C.rust }));
  o.push(`<line x1="100" y1="372" x2="266" y2="372" stroke="${C.olive}" stroke-width="4"/>`);
  o.push(`<line x1="296" y1="372" x2="580" y2="372" stroke="${C.tealDark}" stroke-width="4"/>`);
  o.push(tc(183, 404, 'carbonyl side + Cl', { size: 18, weight: 700, fill: C.olive }));
  o.push(tc(183, 430, 'ethanoyl chloride', { size: 17 })); o.push(tc(183, 454, 'CH₃COCl', { size: 17 }));
  o.push(tc(438, 404, 'oxygen side + H', { size: 18, weight: 700, fill: C.tealDark }));
  o.push(tc(438, 430, 'ethanol', { size: 17 })); o.push(tc(438, 454, 'CH₃CH₂OH', { size: 17 }));
  return finish(o, 474, 'Disconnecting ethyl ethanoate', ['The ester name is alcohol part first (ethyl), then acid part (-oate). To plan a synthesis, break the C(=O)–O single bond: the carbonyl side with Cl is the acyl chloride, the oxygen side with H is the alcohol.']);
}
export const figures = [{ name: '01-ester-disconnection', after: '## Naming esters and working backwards', svg: fig(),
  alt: 'Displayed skeleton of ethyl ethanoate, CH3 C(=O) O CH2 CH3, with a dashed line cutting the C(=O)-O single bond. The carbonyl side plus Cl is ethanoyl chloride CH3COCl; the oxygen side plus H is ethanol CH3CH2OH.',
  caption: 'Working backwards from ethyl ethanoate: cutting C(=O)–O gives ethanoyl chloride (carbonyl side) and ethanol (oxygen side).' }];
