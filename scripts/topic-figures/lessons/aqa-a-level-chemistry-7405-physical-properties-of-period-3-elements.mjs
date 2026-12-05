// Figures for AQA A-level Chemistry 7405, Physical properties of Period 3 elements: first ionisation energy and melting point (data from the notes).
import { C, t, tc, rect, line, finish } from './_aqa-chem-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-physical-properties-of-period-3-elements';
const EL = ['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar'];
const IE = [496, 738, 578, 789, 1012, 1000, 1251, 1521];
const MP = [98, 650, 660, 1410, 44, 115, -101, -189];
const cx = (i) => 130 + i * 90;

function ie() {
  const o = [];
  o.push(rect(50, 110, 800, 460, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 146, 'First ionisation energy / kJ mol⁻¹', { size: 20, weight: 700, fill: C.tealDark }));
  const base = 500, k = 0.2;
  IE.forEach((v, i) => {
    const dip = i === 2 || i === 5;
    o.push(rect(cx(i) - 30, base - v * k, 60, v * k, dip ? C.rust : C.teal, C.ink, 2.5, 4));
    o.push(tc(cx(i), base - v * k - 10, String(v), { size: 17, weight: 700 }));
    o.push(tc(cx(i), base + 28, EL[i], { size: 20, weight: 700 }));
  });
  o.push(line(80, base, 800, base, C.ink, 3));
  o.push(tc(cx(2), 250, 'Drop: Al outer electron', { size: 14, weight: 700, fill: C.rust })); o.push(tc(cx(2), 268, 'in 3p, higher than 3s', { size: 14, fill: C.rust }));
  o.push(line(cx(2), 276, cx(2), base - IE[2] * k - 30, C.rust, 2));
  o.push(tc(cx(5), 195, 'Drop: S has two electrons', { size: 14, weight: 700, fill: C.rust })); o.push(tc(cx(5), 213, 'paired in one 3p orbital', { size: 14, fill: C.rust }));
  o.push(line(cx(5), 221, cx(5), base - IE[5] * k - 30, C.rust, 2));
  o.push(rect(70, 538, 18, 18, C.rust, C.ink, 2, 3)); o.push(t(96, 553, 'lower than the element before it (the two exceptions)', { size: 15 }));
  return finish(o, 570, 'First ionisation energy across Period 3', ['The general trend is an increase from Na to Ar: nuclear charge rises, the electrons go into the same shell and shielding is similar. Al and S are lower than the element before them.']);
}

function mp() {
  const o = [];
  o.push(rect(50, 110, 800, 500, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 146, 'Melting point / °C', { size: 20, weight: 700, fill: C.tealDark }));
  const top = 200, k = 0.19, zero = top + 1410 * k;
  const col = ['#b5d3cf', '#b5d3cf', '#b5d3cf', '#d4b02e', '#e6bcd0', '#e6bcd0', '#e6bcd0', '#dcdcdc'];
  MP.forEach((v, i) => {
    const h = Math.abs(v) * k, y = v >= 0 ? zero - h : zero;
    o.push(rect(cx(i) - 30, y, 60, Math.max(h, 2), col[i], C.ink, 2.5, 3));
    o.push(tc(cx(i), v >= 0 ? y - 8 : y + h + 22, String(v).replace('-', '−'), { size: 17, weight: 700 }));
    o.push(tc(cx(i), 560, EL[i], { size: 20, weight: 700 }));
  });
  o.push(line(80, zero, 800, zero, C.ink, 3)); o.push(t(86, zero - 8, '0', { size: 14, fill: C.muted }));
  const key = [['#b5d3cf', 'giant metallic'], ['#d4b02e', 'giant covalent'], ['#e6bcd0', 'simple molecular'], ['#dcdcdc', 'monatomic']];
  key.forEach(([f, s], i) => { const x = 70 + i * 195; o.push(rect(x, 580, 18, 18, f, C.ink, 2, 3)); o.push(t(x + 26, 595, s, { size: 15 })); });
  return finish(o, 610, 'Melting point across Period 3', ['The melting point rises from Na to a maximum at Si, then falls sharply to P: the structure changes from giant to simple molecular, where only weak London forces are overcome. S₈ > P₄ > Cl₂.']);
}
export const figures = [
  { name: '01-first-ionisation-energy', after: '## First ionisation energy', svg: ie(),
    alt: 'Bar chart of first ionisation energy in kJ per mol across Period 3: Na 496, Mg 738, Al 578, Si 789, P 1012, S 1000, Cl 1251, Ar 1521. The values generally rise. Al and S are drawn in a different colour because each is lower than the element before it: Al because its outer electron is in the higher-energy 3p sub-level, S because two electrons are paired in one 3p orbital.',
    caption: 'First ionisation energy across Period 3 rises, with drops at Al (3p electron) and S (paired 3p electrons).' },
  { name: '02-melting-point', after: '### The shape of the melting-point graph', svg: mp(),
    alt: 'Bar chart of melting point in degrees Celsius across Period 3: Na 98, Mg 650, Al 660, Si 1410, P 44, S 115, Cl minus 101, Ar minus 189. A key colours giant metallic Na, Mg and Al, giant covalent Si, simple molecular P, S and Cl, and monatomic Ar. The melting point peaks at silicon and then falls sharply.',
    caption: 'Melting point across Period 3: highest for giant covalent Si, then low for simple molecular P, S, Cl and for Ar.' },
];
