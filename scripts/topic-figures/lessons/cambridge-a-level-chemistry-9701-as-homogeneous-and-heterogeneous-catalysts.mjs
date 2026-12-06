// Figure for Cambridge A Level Chemistry 9701 (AS), 8.3 Catalysts: pathway diagram with and without a catalyst (notes example values).
import { C, t, tc, arrow, finish, dline } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-homogeneous-and-heterogeneous-catalysts';
function fig() {
  const o = [];
  const Y = (v) => 340 - v * 0.8;
  o.push(arrow(90, 440, 800, 440, { w: 3 })); o.push(arrow(90, 440, 90, 120, { w: 3 }));
  o.push(tc(445, 478, 'progress of reaction', { size: 17, weight: 700 }));
  o.push(`<text x="52" y="285" font-size="16" font-weight="700" fill="${C.ink}" text-anchor="middle" transform="rotate(-90 52 285)">enthalpy</text>`);
  o.push(dline(100, Y(0), 800, Y(0)));
  o.push(`<path d="M100,${Y(0)} L170,${Y(0)} C270,${Y(0)} 300,${Y(180)} 400,${Y(180)} C500,${Y(180)} 540,${Y(-50)} 640,${Y(-50)} L780,${Y(-50)}" fill="none" stroke="${C.blue}" stroke-width="4.5"/>`);
  o.push(`<path d="M170,${Y(0)} C215,${Y(0)} 225,${Y(95)} 265,${Y(95)} C305,${Y(95)} 315,${Y(30)} 355,${Y(30)} C395,${Y(30)} 405,${Y(70)} 445,${Y(70)} C520,${Y(70)} 550,${Y(-50)} 640,${Y(-50)}" fill="none" stroke="${C.rust}" stroke-width="4.5"/>`);
  o.push(t(104, Y(0) + 24, 'reactants', { size: 16, weight: 700 }));
  o.push(t(700, Y(-50) + 26, 'products', { size: 16, weight: 700 }));
  o.push(t(560, 150, 'uncatalysed: Eₐ = +180', { size: 17, weight: 700, fill: C.blue }));
  o.push(t(560, 180, 'catalysed: humps at +95 and +70,', { size: 17, weight: 700, fill: C.rust }));
  o.push(t(560, 202, 'so Eₐ = +95 (the higher hump)', { size: 17, weight: 700, fill: C.rust }));
  o.push(t(560, 236, 'ΔH = −50 for both routes', { size: 17, weight: 700, fill: C.ink }));
  return finish(o, 500, 'Pathway diagram with and without a catalyst', ['Values in kJ mol⁻¹ are the notes\' example. The catalyst gives a lower route, often with an intermediate (the trough, drawn schematically); reactants, products and ΔH are unchanged. Reduction in Eₐ = 180 − 95 = 85.']);
}
export const figures = [{ name: '01-pathway', after: '## Constructing a reaction pathway diagram', svg: fig(),
  alt: 'Reaction pathway diagram of enthalpy against progress of reaction. The uncatalysed route has one high hump at +180 kJ per mole. The catalysed route has two lower humps at +95 and +70 with a trough between. Both end at the same products, 50 kJ per mole below the reactants.',
  caption: 'Pathway diagram: the catalysed route has lower humps (activation energy +95 against +180); ΔH is unchanged.' }];
