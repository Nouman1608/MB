// Figure for AQA A-level Chemistry 7405, General properties of transition metals: iron ions and which d-block elements count.
import { C, t, tc, rect, arrow, lines, finish, node } from './_aqa-chem-c03-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-general-properties-of-transition-metals';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 190, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 144, 'Forming ions: remove the 4s electrons first', { size: 19, weight: 700, fill: C.tealDark }));
  const cards = [['Fe atom', '[Ar] 3d^6^ 4s^2^', C.tealLight, C.tealDark], ['Fe^2+^', '[Ar] 3d^6^', '#f6ecd0', C.olive], ['Fe^3+^', '[Ar] 3d^5^', '#f6ecd0', C.olive]];
  cards.forEach((c, i) => { const x = 70 + i * 280; node(o, x, 165, 190, 80, [c[0], c[1]], { fill: c[2], edge: c[3], size: 20 }); });
  o.push(arrow(268, 215, 342, 215, { w: 4 })); o.push(arrow(548, 215, 622, 215, { w: 4 }));
  o.push(tc(305, 198, 'lose 4s^2^', { size: 14, fill: C.muted })); o.push(tc(585, 198, 'lose one 3d', { size: 14, fill: C.muted }));
  o.push(t(70, 280, 'Both ions have an incomplete d sub-level, so iron is a transition metal.', { size: 16, fill: C.muted }));
  o.push(rect(50, 320, 800, 250, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 354, 'Which d-block elements are transition metals?', { size: 19, weight: 700, fill: C.tealDark }));
  const b = [['Sc', 'Sc^3+^ has no d electrons', 'Not a transition metal', '#f3e0d4', C.rust], ['Ti to Cu', 'Ions with an incomplete d sub-level (Cu through Cu^2+^)', 'Transition metals', C.tealLight, C.tealDark], ['Zn', 'Zn^2+^ has a full 3d^10^', 'Not a transition metal', '#f3e0d4', C.rust]];
  b.forEach((r, i) => {
    const x = 70 + i * 262;
    o.push(rect(x, 375, 240, 175, r[3], r[4], 3, 12));
    o.push(tc(x + 120, 410, r[0], { size: 22, weight: 700, fill: r[4] }));
    let y = 440; lines(o, x + 14, y, [r[1]], 212, { size: 15.5, lh: 1.3 });
    o.push(tc(x + 120, 530, r[2], { size: 16, weight: 700, fill: r[4] }));
  });
  return finish(o, 570, 'Transition metals: incomplete d sub-level', ['A transition metal has an incomplete d sub-level in its atoms or ions. Ions form by removing 4s electrons first.']);
}
export const figures = [{ name: '01-transition-metal-definition', after: '### Worked example 1: Fe²⁺ and Fe³⁺', svg: fig(),
  alt: 'Top: iron atom [Ar] 3d6 4s2 loses its two 4s electrons to give Fe2+ [Ar] 3d6, then loses one 3d electron to give Fe3+ [Ar] 3d5. Both ions have an incomplete d sub-level. Bottom: Sc is not a transition metal because Sc3+ has no d electrons; Ti to Cu are transition metals because they form ions with an incomplete d sub-level; Zn is not because Zn2+ has a full 3d10.',
  caption: 'Fe atom to Fe²⁺ to Fe³⁺ (4s electrons first), and why Sc and Zn are not transition metals.' }];
