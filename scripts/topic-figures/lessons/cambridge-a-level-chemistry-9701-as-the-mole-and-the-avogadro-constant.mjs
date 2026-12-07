// Figure for Cambridge A Level Chemistry 9701 (AS), The mole: mass to moles to particles for 9.00 g of water (notes example).
import { C, bx, harrow, finish } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-the-mole-and-the-avogadro-constant';
function fig() {
  const o = [];
  bx(o, 50, 140, 210, 110, ['mass m', '9.00 g H₂O'], { size: 18, fill: '#fbf1d2', edge: C.olive });
  bx(o, 345, 140, 210, 110, ['amount n', '0.500 mol'], { size: 18, fill: C.tealLight, edge: C.tealDark });
  bx(o, 640, 140, 210, 110, ['particles N', '3.01 × 10²³ molecules'], { size: 17, fill: '#d9e4f3', edge: C.blue });
  harrow(o, 264, 341, 195, ['÷ M'], { size: 17 });
  harrow(o, 559, 636, 195, ['× L'], { size: 17 });
  return finish(o, 290, 'Mass, moles and particles', ['n = m ÷ M and N = n × L, with L = 6.022 × 10²³ mol⁻¹. Here M(H₂O) = 18.0 g mol⁻¹, so 9.00 g is 0.500 mol, which contains 3.01 × 10²³ molecules (and three times as many atoms).']);
}
export const figures = [{ name: '01-mass-moles-particles', after: '## The two key relationships', svg: fig(),
  alt: 'Flow from mass to amount to particles: 9.00 g of water divided by M gives 0.500 mol; multiplying by the Avogadro constant L gives 3.01 times 10 to the 23 molecules.',
  caption: 'Converting mass to moles (÷ M) and moles to particles (× L), with 9.00 g of water.' }];
