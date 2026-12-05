// Figure for AQA A-level Chemistry 7405, Shapes of simple molecules and ions: CH4, NH3, H2O and the effect of lone pairs on the angle.
import { C, t, tc, finish, atomAt, arm, card, lonePair } from './_aqa-chem-c04-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-shapes-of-simple-molecules-and-ions';
function fig() {
  const o = [];
  const defs = [
    { x: 50, name: 'Methane, CH₄', pairs: '4 bonding pairs, 0 lone pairs', shape: 'Tetrahedral', ang: '109.5°', c: 'C',
      arms: [[0, -66, 'plain'], [-60, 40, 'plain'], [60, 40, 'wedge'], [52, -16, 'hash']], lp: [] },
    { x: 323, name: 'Ammonia, NH₃', pairs: '3 bonding pairs, 1 lone pair', shape: 'Pyramidal', ang: '107°', c: 'N',
      arms: [[-62, 36, 'plain'], [62, 36, 'plain'], [0, 70, 'wedge']], lp: [[0, -30, 'up']] },
    { x: 596, name: 'Water, H₂O', pairs: '2 bonding pairs, 2 lone pairs', shape: 'Bent', ang: '104.5°', c: 'O',
      arms: [[-60, 40, 'plain'], [60, 40, 'plain']], lp: [[-24, -30, 'up'], [24, -30, 'up']] },
  ];
  for (const d of defs) {
    card(o, d.x, 110, 254, 360, d.name, '#ffffff', C.tealDark);
    const cx = d.x + 127, cy = 270;
    for (const [dx, dy, k] of d.arms) arm(o, cx, cy, dx, dy, k, 17, 14);
    for (const [dx, dy] of d.arms) atomAt(o, cx + dx, cy + dy, 'H', { r: 14, size: 17 });
    atomAt(o, cx, cy, d.c, { r: 18, fill: C.mustard, size: 20 });
    for (const [dx, dy, k] of d.lp) o.push(lonePair(cx + dx, cy + dy, k));
    o.push(tc(d.x + 127, 392, d.pairs, { size: 14.5, fill: C.muted }));
    o.push(tc(d.x + 127, 420, d.shape, { size: 19, weight: 700, fill: C.tealDark }));
    o.push(tc(d.x + 127, 448, 'angle ' + d.ang, { size: 19, weight: 700 }));
  }
  return finish(o, 470, 'Lone pairs reduce the bond angle', ['A lone pair repels more strongly than a bonding pair. Each lone pair reduces the angle by about 2.5°: ammonia 107°, water 104.5°. Plain line: in the plane of the paper; solid wedge: towards you; dashed line: away from you.']);
}
export const figures = [{
  name: '01-lone-pairs-and-angles', after: '## Step 4: explain the bond angles', svg: fig(),
  alt: 'Three molecules with the central atom and hydrogens drawn with plain, wedge and dashed bonds. Methane has 4 bonding pairs and no lone pairs: tetrahedral, 109.5 degrees. Ammonia has 3 bonding pairs and 1 lone pair: pyramidal, 107 degrees. Water has 2 bonding pairs and 2 lone pairs: bent, 104.5 degrees. Each lone pair reduces the angle by about 2.5 degrees.',
  caption: 'Methane 109.5°, ammonia 107°, water 104.5°: each lone pair reduces the bond angle by about 2.5°.' }];
