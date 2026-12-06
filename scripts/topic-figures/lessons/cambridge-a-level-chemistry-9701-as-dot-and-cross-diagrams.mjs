// Figure for Cambridge A Level Chemistry 9701 (AS), Dot-and-cross diagrams: drawing conventions (notes table).
import { C, finish, rows3 } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-dot-and-cross-diagrams';
function fig() {
  const o = [];
  const y = rows3(o, [
    [['Covalent bond'], ['draw as'], ['shared pair in the overlap:', 'one dot + one cross']],
    [['Coordinate bond'], ['draw as'], ['shared pair from one atom:', 'two dots (or two crosses)']],
    [['Double / triple bond'], ['draw as'], ['two / three shared pairs', 'between the same two atoms']],
    [['Ionic compound'], ['draw as'], ['separate ions in square brackets,', 'charge outside, top right']],
  ], { y0: 110, rh: 90, boxH: 70, size: 17, lw: 230, ax1: 292, ax2: 380, rx: 392, rw: 458 });
  return finish(o, y, 'Dot-and-cross conventions', ['Show outer-shell electrons only, grouped clearly in pairs. Total electrons = sum for all atoms, plus 1 per negative charge, minus 1 per positive charge.']);
}
export const figures = [{ name: '01-conventions', after: '## Conventions examiners expect', svg: fig(),
  alt: 'Conventions: a covalent bond is one dot and one cross in the overlap; a coordinate bond is two dots or two crosses; double and triple bonds are two or three shared pairs; ionic compounds are separate ions in square brackets with the charge outside, top right.',
  caption: 'How to draw each bond type in a dot-and-cross diagram.' }];
