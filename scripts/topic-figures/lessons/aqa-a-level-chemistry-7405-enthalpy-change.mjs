// Figure for AQA A-level Chemistry 7405, Enthalpy change: exothermic and endothermic profiles.
import { C, t, tc, rect, arrow, dash, finish, bump, ax } from './_aqa-chem-c01-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-enthalpy-change';
function fig() {
  const o = [];
  const y0 = 450;
  const panelFig = (x0, title, exo, sub) => {
    o.push(rect(x0 - 10, 110, 410, 410, '#ffffff', C.panelEdge, 2.5, 14));
    o.push(tc(x0 + 195, 146, title, { size: 21, weight: 700, fill: exo ? C.rust : C.blue }));
    o.push(tc(x0 + 195, 176, sub, { size: 16, fill: C.muted }));
    const yR = exo ? 300 : 400, yP = exo ? 400 : 300, yT = 215, a0 = x0 + 40;
    ax(o, a0, y0, 335, 250, 'Progress of reaction', 'Enthalpy');
    const xs = a0 + 150, xm = a0 + 210, xe = a0 + 245;
    o.push(bump(a0 + 8, xs, xm, xe, a0 + 330, yR, yT, yP, exo ? C.rust : C.blue));
    // activation energy: arrow well left of the rising curve
    const xa = a0 + 108;
    o.push(dash(xa, yT, xm, yT, C.muted, 2));
    o.push(arrow(xa, yR, xa, yT + 2, { w: 3, color: C.olive, marker: 'ahO' }));
    o.push(tc(a0 + 56, (yR + yT) / 2 - 4, 'activation', { size: 15, fill: C.olive }));
    o.push(tc(a0 + 56, (yR + yT) / 2 + 14, 'energy', { size: 15, fill: C.olive }));
    // delta H
    const hx = a0 + 285;
    o.push(dash(xe, yR, hx + 10, yR, C.muted, 2));
    o.push(arrow(hx, yR, hx, yP + (exo ? -2 : 2), { w: 3.5 }));
    o.push(t(hx + 10, (yR + yP) / 2 - 2, 'ΔH', { size: 17, weight: 700 }));
    o.push(t(hx + 10, (yR + yP) / 2 + 17, exo ? 'negative' : 'positive', { size: 14, weight: 700 }));
    o.push(tc(a0 + 56, yR + 24, 'Reactants', { size: 16, weight: 700 }));
    o.push(tc(a0 + 290, exo ? yP + 24 : yP - 12, 'Products', { size: 16, weight: 700 }));
  };
  panelFig(50, 'Exothermic', true, 'Heat released; surroundings warm up');
  panelFig(470, 'Endothermic', false, 'Heat absorbed; surroundings cool down');
  return finish(o, 520, 'Enthalpy profiles: exothermic and endothermic', ['ΔH = H(products) − H(reactants), in kJ mol⁻¹ per mole of reaction as written. ΔH is the height difference between reactants and products; the activation energy is the height of the hump above the reactants.']);
}
export const figures = [{
  name: '01-exo-endo-profiles', after: '### Enthalpy profile diagrams', svg: fig(),
  alt: 'Two enthalpy profile diagrams. Exothermic: products lower than reactants, heat released, surroundings warm up, delta H negative. Endothermic: products higher than reactants, heat absorbed, surroundings cool down, delta H positive. In each, the activation energy is the height of the hump above the reactants and delta H is the height difference between reactants and products.',
  caption: 'Exothermic reactions have products lower than reactants (ΔH negative); endothermic reactions have products higher (ΔH positive).' }];
