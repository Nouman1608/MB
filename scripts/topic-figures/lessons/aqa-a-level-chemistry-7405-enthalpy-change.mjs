// Figure for AQA A-level Chemistry 7405, Enthalpy change: exothermic and endothermic profiles.
import { C, t, tc, rect, arrow, dash, finish, profile, axes } from './_aqa-chem-c02-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-enthalpy-change';
function fig() {
  const o = [];
  const y0 = 450;
  const panelFig = (x0, title, exo, lines) => {
    o.push(rect(x0 - 10, 110, 410, 410, '#ffffff', C.panelEdge, 2.5, 14));
    o.push(tc(x0 + 195, 146, title, { size: 21, weight: 700, fill: exo ? C.rust : C.blue }));
    const yR = exo ? 300 : 400, yP = exo ? 400 : 300, yT = 185;
    axes(o, x0 + 20, y0, 360, 290, 'Progress of reaction', 'Enthalpy');
    const p = profile(o, x0 + 20, 360, yR, yP, yT, { col: exo ? C.rust : C.blue });
    // activation energy
    o.push(dash(p.xr2 + 14, yT, p.xm, yT, C.muted, 2));
    o.push(arrow(p.xr2 + 14, yR, p.xr2 + 14, yT + 2, { w: 3, color: C.olive, marker: 'ahO' }));
    o.push(tc(p.xr2 - 40, (yR + yT) / 2 - 4, 'activation', { size: 15, fill: C.olive }));
    o.push(tc(p.xr2 - 40, (yR + yT) / 2 + 14, 'energy', { size: 15, fill: C.olive }));
    // delta H
    const ax = p.xp1 + 50;
    o.push(dash(p.xp1, yR, ax + 14, yR, C.muted, 2));
    o.push(arrow(ax, yR, ax, yP + (exo ? -2 : 2), { w: 3.5 }));
    o.push(t(ax + 10, (yR + yP) / 2 - 2, 'ΔH', { size: 17, weight: 700 }));
    o.push(t(ax + 10, (yR + yP) / 2 + 17, exo ? 'negative' : 'positive', { size: 15, weight: 700 }));
    lines.forEach((l, i) => o.push(tc(x0 + 195, 176 + i * 0, l, { size: 16, fill: C.muted })));
  };
  panelFig(50, 'Exothermic', true, ['Heat released; surroundings warm up']);
  panelFig(470, 'Endothermic', false, ['Heat absorbed; surroundings cool down']);
  return finish(o, 520, 'Enthalpy profiles: exothermic and endothermic', ['ΔH = H(products) − H(reactants), in kJ mol⁻¹ per mole of reaction as written. ΔH is the height difference between reactants and products; the activation energy is the height of the hump above the reactants.']);
}
export const figures = [{
  name: '01-exo-endo-profiles', after: '### Enthalpy profile diagrams', svg: fig(),
  alt: 'Two enthalpy profile diagrams. Exothermic: products lower than reactants, heat released, surroundings warm up, delta H negative. Endothermic: products higher than reactants, heat absorbed, surroundings cool down, delta H positive. In each, the activation energy is the height of the hump above the reactants and delta H is the height difference between reactants and products.',
  caption: 'Exothermic reactions have products lower than reactants (ΔH negative); endothermic reactions have products higher (ΔH positive).' }];
