// Figure for Cambridge A Level Chemistry 9701 (AS), 9.1 Periodicity of physical properties: melting point and structure type (notes table).
import { C, finish, rows3 } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-periodicity-of-physical-properties-of-the-elements';
function fig() {
  const o = [];
  const y = rows3(o, [
    [['Na, Mg, Al', 'giant metallic'], ['overcome on melting:', 'metallic bonding'], ['melting point increases', 'ion charge +1 → +3, 1 → 3 e⁻']],
    [['Si', 'giant covalent'], ['overcome on melting:', 'many strong covalent bonds'], ['maximum']],
    [['P₄, S₈, Cl₂', 'simple molecular'], ['overcome on melting:', 'weak id-id between molecules'], ['low: S₈ > P₄ > Cl₂', '(128, 60, 34 electrons)']],
    [['Ar', 'monatomic'], ['overcome on melting:', 'weak id-id between atoms'], ['lowest', '(18 electrons)']],
  ], { y0: 110, rh: 98, boxH: 80, size: 16, lw: 220, ax1: 282, ax2: 520, rx: 532, rw: 318 });
  return finish(o, y, 'Melting point across Period 3 and structure', ['Name the structure every time and say what is overcome on melting. Among the low-melting elements, more electrons mean stronger instantaneous dipole-induced dipole forces.']);
}
export const figures = [{ name: '01-melting-structure', after: '## Melting point: four structure types', svg: fig(),
  alt: 'Na, Mg and Al are giant metallic; metallic bonding is overcome and melting point increases. Si is giant covalent; many strong covalent bonds are overcome, giving the maximum. P4, S8 and Cl2 are simple molecular with weak id-id forces between molecules, low, ordered S8 > P4 > Cl2. Ar is monatomic and lowest.',
  caption: 'Period 3 melting points explained by structure type and the forces overcome.' }];
