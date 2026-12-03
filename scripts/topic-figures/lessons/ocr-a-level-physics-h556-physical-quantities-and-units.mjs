// Figures for OCR A Level Physics A (H556) 2.1 Physical quantities and units.
// All facts and numbers are the lesson's own: the S.I. base units table, the derived-units table (F = ma, W = Fx, P = W/t,
// V = W/Q, R = V/I with their base units), worked example 4 (E = kx fails, E = 1/2 kx^2 passes), the prefix table and conversions.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'ocr-a-level-physics-h556-physical-quantities-and-units';
const W = 900;

// ---------- 1. Base quantities and two traps ----------
function baseUnits() {
  const o = [];
  const items = [['Mass', 'kilogram', 'kg'], ['Length', 'metre', 'm'], ['Time', 'second', 's'], ['Current', 'ampere', 'A'], ['Temperature', 'kelvin', 'K'], ['Amount of substance', 'mole', 'mol']];
  items.forEach(([q, u, s], i) => {
    const x = 60 + (i % 3) * 266, y = 100 + Math.floor(i / 3) * 112;
    o.push(panel(x, y, 248, 96, '#ffffff', C.tealDark));
    o.push(`<circle cx="${x + 48}" cy="${y + 48}" r="30" fill="${C.cream}" stroke="${C.ink}" stroke-width="3"/>`);
    o.push(t(x + 48, y + 57, s, { size: s.length > 2 ? 21 : 27, weight: 700, anchor: 'middle' }));
    o.push(t(x + 92, y + 40, q === 'Amount of substance' ? 'Amount of' : q, { size: 19, weight: 700 }));
    o.push(t(x + 92, y + (q === 'Amount of substance' ? 62 : 66), q === 'Amount of substance' ? 'substance: ' + u : u, { size: 17, fill: C.muted }));
  });
  o.push(t(450, 346, 'Two traps', { size: 22, weight: 700, anchor: 'middle' }));
  o.push(panel(60, 364, 380, 118, '#ffffff', C.rust));
  o.push(t(80, 398, 'Charge is not a base quantity', { size: 19, weight: 700, fill: C.rust }));
  o.push(t(80, 430, 'The coulomb is derived from the base', { size: 17 }));
  o.push(t(80, 454, 'unit ampere:  1 C = 1 A s', { size: 17, weight: 700 }));
  o.push(panel(460, 364, 380, 118, '#ffffff', C.rust));
  o.push(t(480, 398, 'Temperature must be in kelvin', { size: 19, weight: 700, fill: C.rust }));
  o.push(t(480, 430, 'T / K = θ / °C + 273 before pV = nRT', { size: 17, weight: 700 }));
  o.push(t(480, 454, 'A temperature difference is the same in K and °C', { size: 16 }));
  const n = note(60, 510, 780, [
    'Every other unit is a product of powers of these six base units.',
    'Give base units with negative powers, not fraction bars: m s⁻¹, not m/s.',
    ['Quantity = number × unit: 0.25 A is the number 0.25 times the ampere.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(510 + n.height + 40), 'The six S.I. base units', o.join('\n'));
}

// ---------- 2. Derived-unit chain ----------
function derived() {
  const o = [];
  const bx = [['newton', 'N', 'kg m s⁻²', 'F = ma'], ['joule', 'J', 'kg m² s⁻²', 'W = Fx'], ['watt', 'W', 'kg m² s⁻³', 'P = W/t'], ['volt', 'V', 'kg m² s⁻³ A⁻¹', 'V = W/Q'], ['ohm', 'Ω', 'kg m² s⁻³ A⁻²', 'R = V/I']];
  const ops = ['× m', '÷ s', '÷ A', '÷ A'];
  bx.forEach(([nm, sym, base, eq], i) => {
    const x = 35 + i * 175, y = 160;
    o.push(panel(x, y, 130, 130, '#ffffff', i < 3 ? C.tealDark : C.blue));
    o.push(t(x + 65, y + 46, sym, { size: 32, weight: 700, anchor: 'middle', fill: i < 3 ? C.tealDark : C.blue }));
    o.push(t(x + 65, y + 74, nm, { size: 17, anchor: 'middle', fill: C.muted }));
    o.push(t(x + 65, y + 108, base, { size: 15, weight: 700, anchor: 'middle' }));
    o.push(t(x + 65, y + 160, eq, { size: 18, weight: 700, anchor: 'middle' }));
    if (i < 4) {
      o.push(arrow(x + 132, y + 65, x + 173, y + 65, { color: C.ink, w: 3 }));
      o.push(t(x + 152, y + 48, ops[i], { size: 17, weight: 700, anchor: 'middle', fill: C.rust }));
    }
  });
  o.push(t(450, 130, 'Each unit follows from a defining equation', { size: 19, weight: 700, anchor: 'middle', fill: C.muted }));
  o.push(t(450, 378, 'Method: make the quantity the subject, substitute base units, then collect the powers of each.', { size: 16, anchor: 'middle', fill: C.muted, italic: true }));
  const n = note(60, 410, 780, [
    'Worked example: G = Fr² ÷ (Mm), because F = GMm ÷ r².',
    'Units of G = (kg m s⁻²)(m²) ÷ (kg × kg) = kg m³ s⁻² ÷ kg² = m³ kg⁻¹ s⁻².',
    ['The same method gives the base units of any constant.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(410 + n.height + 40), 'Derived units in base units', o.join('\n'));
}

// ---------- 3. Homogeneity ----------
function homogeneity() {
  const o = [];
  const box = (x, title, col, rows, verdict) => {
    o.push(panel(x, 100, 380, 290, '#ffffff', col));
    o.push(t(x + 190, 142, title, { size: 28, weight: 700, anchor: 'middle', fill: col }));
    rows.forEach(([a, b, wt], i) => {
      o.push(t(x + 24, 190 + i * 56, a, { size: 17, fill: C.muted }));
      o.push(t(x + 24, 216 + i * 56, b, { size: 20, weight: wt || 700 }));
    });
    o.push(t(x + 190, 372, verdict, { size: 21, weight: 700, anchor: 'middle', fill: col }));
  };
  box(60, 'E = kx', C.rust, [['units of k × x:', 'kg s⁻² × m = kg m s⁻²'], ['units of energy:', 'kg m² s⁻²'], ['kg m s⁻² is a force', 'not an energy', 400]], 'not homogeneous, so wrong');
  box(460, 'E = ½kx²', C.tealDark, [['units of k × x²:', 'kg s⁻² × m² = kg m² s⁻²'], ['units of energy:', 'kg m² s⁻²'], ['the check confirms the power of x', 'but cannot confirm the ½', 400]], 'homogeneous');
  const n = note(60, 420, 780, [
    'An equation is homogeneous when every term has the same base units.',
    'Pure numbers such as ½ or 2π have no units, so the check cannot see them.',
    ['A homogeneous equation can still be wrong, so it is never "proved correct".', { fill: C.tealDark }],
    'Drag: F = ½ρAv²C. ρAv² is kg m s⁻², the base units of force, so C has no unit.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(420 + n.height + 40), 'Checking homogeneity with base units', o.join('\n'));
}

// ---------- 4. Prefixes ----------
function prefixes() {
  const o = [];
  const P = [['p', 'pico', '10⁻¹²'], ['n', 'nano', '10⁻⁹'], ['μ', 'micro', '10⁻⁶'], ['m', 'milli', '10⁻³'], ['c', 'centi', '10⁻²'], ['d', 'deci', '10⁻¹'], ['k', 'kilo', '10³'], ['M', 'mega', '10⁶'], ['G', 'giga', '10⁹'], ['T', 'tera', '10¹²']];
  P.forEach(([s, nm, f], i) => {
    const x = 50 + i * 80, big = i >= 6;
    o.push(panel(x, 130, 74, 130, '#ffffff', big ? C.blue : C.rust));
    o.push(t(x + 37, 182, s, { size: 34, weight: 700, anchor: 'middle', fill: big ? C.blue : C.rust }));
    o.push(t(x + 37, 212, nm, { size: 16, anchor: 'middle' }));
    o.push(t(x + 37, 244, f, { size: 17, weight: 700, anchor: 'middle' }));
  });
  o.push(t(50, 112, 'smaller', { size: 17, weight: 700, fill: C.rust }));
  o.push(t(850, 112, 'larger', { size: 17, weight: 700, fill: C.blue, anchor: 'end' }));
  o.push(arrow(150, 106, 750, 106, { color: C.muted, w: 2.5 }));
  o.push(t(450, 300, 'A power on the unit applies to the prefix too:  mm² = (10⁻³ m)²', { size: 19, weight: 700, anchor: 'middle' }));
  o.push(t(450, 334, 'Case matters: m is milli, M is mega; mm is a millimetre, Mm a megametre.', { size: 17, anchor: 'middle', fill: C.muted }));
  const n = note(60, 365, 780, [
    '0.20 mm² = 0.20 × (10⁻³ m)² = 2.0 × 10⁻⁷ m²',
    '3.5 dm³ = 3.5 × (10⁻¹ m)³ = 3.5 × 10⁻³ m³',
    '13.6 g cm⁻³ = 13.6 × 10⁻³ kg ÷ 10⁻⁶ m³ = 1.36 × 10⁴ kg m⁻³',
    ['1.5 kW h = 1.5 × 10³ W × 3600 s = 5.4 × 10⁶ J', { fill: C.tealDark }],
  ], { head: false });
  o.push(n.svg);
  return svg(W, Math.ceil(365 + n.height + 40), 'Prefixes from pico to tera', o.join('\n'));
}

export const figures = [
  { name: '01-base-units', after: '## S.I. base quantities and units (2.1.2(a))', svg: baseUnits(),
    alt: 'The six S.I. base quantities and units: mass in kilograms, length in metres, time in seconds, current in amperes, temperature in kelvin and amount of substance in moles. Two traps are flagged: charge is derived (1 C = 1 A s) and temperatures must be in kelvin, T/K = θ/°C + 273.',
    caption: 'Six base units; charge is derived, and temperatures go into equations in kelvin.' },
  { name: '02-derived-unit-chain', after: '## Derived units (2.1.2(b)-(c))', svg: derived(),
    alt: 'A chain of derived units with their defining equations and base units: newton kg m s⁻² from F = ma, joule kg m² s⁻² from W = Fx, watt kg m² s⁻³ from P = W/t, volt kg m² s⁻³ A⁻¹ from V = W/Q and ohm kg m² s⁻³ A⁻² from R = V/I. The worked example finds the units of G as m³ kg⁻¹ s⁻².',
    caption: 'Each derived unit follows from a defining equation written in base units.' },
  { name: '03-homogeneity-check', after: '## Homogeneity (2.1.2(d))', svg: homogeneity(),
    alt: 'Two homogeneity checks of the energy stored in a spring. E = kx has base units kg m s⁻², which is a force, so it is not homogeneous and is wrong. E = ½kx² has base units kg m² s⁻², matching energy, so it is homogeneous; the check cannot confirm the ½.',
    caption: 'An equation must be homogeneous, but homogeneity alone does not prove it correct.' },
  { name: '04-prefix-ladder', after: '## Prefixes (2.1.2(e))', svg: prefixes(),
    alt: 'The ten S.I. prefixes in order of size: pico 10⁻¹², nano 10⁻⁹, micro 10⁻⁶, milli 10⁻³, centi 10⁻², deci 10⁻¹, kilo 10³, mega 10⁶, giga 10⁹ and tera 10¹². Worked conversions show that a power on the unit applies to the prefix as well, such as 0.20 mm² = 2.0 × 10⁻⁷ m².',
    caption: 'A prefix belongs to its unit, so a power on the unit applies to the prefix too.' },
];
