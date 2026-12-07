// Figure for Cambridge A Level Chemistry 9701 (AS), The gaseous state: unit conversions for pV = nRT (notes table).
import { C, finish, rows3 } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-the-gaseous-state';
function fig() {
  const o = [];
  const y = rows3(o, [
    [['p', 'pressure in kPa'], ['× 10³'], ['pascals (Pa)']],
    [['V', 'volume in dm³'], ['× 10⁻³'], ['cubic metres (m³)']],
    [['V', 'volume in cm³'], ['× 10⁻⁶'], ['cubic metres (m³)']],
    [['T', 'temperature in °C'], ['+ 273'], ['kelvin (K)']],
    [['n', 'mass in g'], ['÷ M'], ['moles (mol)']],
  ], { y0: 108, rh: 78, boxH: 62, size: 17, lw: 270, ax1: 332, ax2: 520, rx: 532, rw: 318 });
  return finish(o, y, 'Units for pV = nRT', ['Convert every quantity before substituting. R = 8.31 J K⁻¹ mol⁻¹ (data booklet). Mr = mRT ÷ pV with m in g.']);
}
export const figures = [{ name: '01-ideal-gas-units', after: '## The ideal gas equation', svg: fig(),
  alt: 'Unit conversions for pV = nRT: pressure kPa times 10^3 gives Pa; volume dm3 times 10^-3 or cm3 times 10^-6 gives m3; temperature in degrees Celsius plus 273 gives kelvin; mass in g divided by M gives moles.',
  caption: 'Convert to Pa, m³, K and mol before using pV = nRT.' }];
