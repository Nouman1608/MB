// Figure for OxfordAQA A-level Chemistry 9620 3.1.7.1 Chemical equilibria: forward and reverse rates against time.
import { C, t, tc, rect, finish, path, ax, dash } from './_oxa-chem-g2-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-1-7-1';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 500, '#ffffff', C.panelEdge, 2.5, 14));
  const x0 = 130, y0 = 520, W = 640, H = 330, re = 0.4, r0 = 0.9, tau = 0.15;
  const X = (u) => x0 + u * W, Y = (v) => y0 - v * H;
  const fwd = (u) => re + (r0 - re) * Math.exp(-u / tau), rev = (u) => re * (1 - Math.exp(-u / tau));
  const ln = (f) => { let d = ''; for (let u = 0; u <= 1.0001; u += 0.01) d += `${u === 0 ? 'M' : ' L'}${X(u).toFixed(1)},${Y(f(u)).toFixed(1)}`; return d; };
  ax(o, x0, y0, W + 60, 390, 'Time', 'Rate of reaction');
  const ue = 0.62;
  o.push(dash(X(ue), y0, X(ue), 190, C.muted, 2.5));
  o.push(t(X(ue) + 10, 200, 'rates equal: dynamic equilibrium', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(path(ln(fwd), { w: 4.5 }));
  o.push(`<path d="${ln(rev)}" fill="none" stroke="${C.rust}" stroke-width="4.5" stroke-dasharray="12 8" stroke-linecap="round"/>`);
  o.push(t(X(0.05), Y(fwd(0.05)) - 22, 'forward reaction', { size: 17, weight: 700 }));
  o.push(t(X(0.3), Y(rev(0.3)) + 40, 'reverse reaction', { size: 17, weight: 700, fill: C.rust }));
  o.push(t(X(0.02) + 8, Y(0) - 12, 'reverse rate starts at zero', { size: 15, fill: C.rust }));
  return finish(o, 610, 'The approach to dynamic equilibrium', ['The forward rate falls as reactants are used up and the reverse rate rises as products form. When the two rates are equal, concentrations are constant (not necessarily equal) and both reactions continue.']);
}
export const figures = [{ name: '01-rates-to-equilibrium', after: '## How a system reaches dynamic equilibrium', svg: fig(),
  alt: 'Graph of rate of reaction against time. The forward rate starts high and falls. The reverse rate starts at zero and rises. The two curves meet and from then on the rates are equal, which is dynamic equilibrium.',
  caption: 'Forward rate falls, reverse rate rises, until the rates are equal: dynamic equilibrium.' }];
