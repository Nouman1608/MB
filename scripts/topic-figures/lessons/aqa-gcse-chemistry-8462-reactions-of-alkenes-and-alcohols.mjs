// Figure for AQA GCSE Chemistry 8462, Reactions of alkenes and alcohols: addition reactions of ethene.
import { C, tableRows, finish } from './_aqa-gcse-chem-8462-helpers.mjs';
export const slug = 'aqa-gcse-chemistry-8462-reactions-of-alkenes-and-alcohols';
function fig() {
  const o = [];
  const y = tableRows(o, ['Added to ethene, C₂H₄', 'Conditions', 'Product'], [250, 320, 230], [
    ['Hydrogen: C₂H₄ + H₂ → C₂H₆', 'Nickel catalyst, about 60 °C', 'Ethane, C₂H₆ (an alkane)'],
    ['Steam: C₂H₄ + H₂O → C₂H₅OH', 'Phosphoric acid catalyst, high temperature and pressure', 'Ethanol, C₂H₅OH (an alcohol)'],
    ['Bromine: C₂H₄ + Br₂ → C₂H₄Br₂', 'Room temperature', 'A dihaloalkane, C₂H₄Br₂'],
  ], { y0: 104, size: 17 });
  return finish(o, y, 'Addition reactions of ethene', ['In an addition reaction atoms add across C=C, which becomes a single bond, and only one product forms. Bromine water goes from orange to colourless with an alkene.']);
}
export const figures = [{
  name: '01-ethene-addition-reactions', after: '### Addition reactions', svg: fig(),
  alt: 'Table of addition reactions of ethene, C2H4. With hydrogen, using a nickel catalyst at about 60 degrees Celsius, the product is ethane, C2H6, an alkane. With steam, using a phosphoric acid catalyst at high temperature and pressure, the product is ethanol, C2H5OH, an alcohol. With bromine at room temperature, the product is a dihaloalkane, C2H4Br2. Atoms add across the C=C bond, which becomes a single bond, and only one product forms.',
  caption: 'Ethene adds hydrogen, steam or bromine across C=C to give ethane, ethanol or a dihaloalkane.' }];
