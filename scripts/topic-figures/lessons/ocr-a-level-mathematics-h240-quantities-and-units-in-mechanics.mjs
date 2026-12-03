// Figures for OCR A Level Mathematics H240, Quantities and Units in Mechanics (3.01).
// Numbers are the lesson's own: worked example 1 (1.2 t, 18 -> 54 km/h in 8 s, a = 1.25, F = 1500 N)
// and worked example 4 (d = v^2 / 2a is a length, d = v / 2a is a time).
import { C, svg, panel, t, arrow } from '../style.mjs';
import { line, rect, note } from '../shapes.mjs';

export const slug = 'ocr-a-level-mathematics-h240-quantities-and-units-in-mechanics';
const W = 900;

const CHIP = { m: [C.tealLight, C.tealDark], s: [C.cream, C.olive], kg: ['#f3d9c8', C.rust] };
function chip(x, y, label, base) {
  const [fill, edge] = CHIP[base];
  const w = 18 + label.length * 13;
  return { svg: rect(x, y, w, 34, fill, edge, 2.5, 8) + t(x + w / 2, y + 24, label, { size: 18, weight: 700, anchor: 'middle' }), w };
}

// ---------- 1. Base units build every derived unit ----------
function baseDerived() {
  const o = [];
  [['Length', 'metre, m', 'm', 130], ['Time', 'second, s', 's', 370], ['Mass', 'kilogram, kg', 'kg', 610]].forEach(([n, u, b, x]) => {
    const [fill, edge] = CHIP[b];
    o.push(rect(x, 110, 160, 76, fill, edge, 3, 12));
    o.push(t(x + 80, 142, n, { size: 20, weight: 700, anchor: 'middle' }));
    o.push(t(x + 80, 170, u, { size: 17, anchor: 'middle' }));
  });
  o.push(t(450, 100, 'Three independent base quantities', { size: 16, weight: 700, anchor: 'middle', fill: C.muted }));
  const rows = [
    ['Velocity', 'displacement ÷ time', [['m', 'm'], ['s⁻¹', 's']], 'm s⁻¹'],
    ['Acceleration', 'Δvelocity ÷ time', [['m', 'm'], ['s⁻²', 's']], 'm s⁻²'],
    ['Force', 'F = ma', [['kg', 'kg'], ['m', 'm'], ['s⁻²', 's']], 'newton, N'],
    ['Weight', 'W = mg', [['kg', 'kg'], ['m', 'm'], ['s⁻²', 's']], 'N (a force)'],
    ['Moment (A Level)', 'force × distance', [['kg', 'kg'], ['m²', 'm'], ['s⁻²', 's']], 'N m'],
  ];
  o.push(t(60, 232, 'Quantity', { size: 15, weight: 700, fill: C.muted }));
  o.push(t(290, 232, 'Defined from', { size: 15, weight: 700, fill: C.muted }));
  o.push(t(470, 232, 'In base units', { size: 15, weight: 700, fill: C.muted }));
  o.push(t(690, 232, 'Unit name', { size: 15, weight: 700, fill: C.muted }));
  rows.forEach(([q, d, chips, u], i) => {
    const y = 250 + i * 58;
    o.push(rect(50, y, 800, 48, i % 2 ? '#ffffff' : '#eef3f2', C.panelEdge, 1.5, 8));
    o.push(t(60, y + 31, q, { size: 18, weight: 700 }));
    o.push(t(290, y + 31, d, { size: 17 }));
    let x = 470;
    chips.forEach(([lab, b]) => { const c = chip(x, y + 7, lab, b); o.push(c.svg); x += c.w + 8; });
    o.push(t(690, y + 31, u, { size: 18, weight: 700, fill: C.tealDark }));
  });
  const n = note(50, 560, 800, [
    'Every other unit is a product of powers of m, s and kg, and in only one way.',
    ['The base unit of mass is the kilogram: convert grams and tonnes before using F = ma.', { fill: C.tealDark }],
    'Weight is a force, so it is measured in newtons, never in kilograms.',
  ]);
  o.push(n.svg);
  return svg(W, 560 + n.height + 40, 'Base units build every derived unit', o.join('\n'));
}

// ---------- 2. Convert first, then calculate ----------
function conversion() {
  const o = [];
  const row = (y, from, how, to) => {
    o.push(rect(60, y, 230, 56, C.cream, C.olive, 2.5, 10));
    o.push(t(175, y + 35, from, { size: 20, weight: 700, anchor: 'middle' }));
    o.push(arrow(300, y + 28, 520, y + 28, { color: C.ink, w: 3 }));
    o.push(t(410, y + 18, how, { size: 16, weight: 700, anchor: 'middle', fill: C.muted }));
    o.push(rect(530, y, 230, 56, C.tealLight, C.tealDark, 2.5, 10));
    o.push(t(645, y + 35, to, { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
  };
  o.push(t(60, 108, 'A 1.2 tonne car speeds up from 18 to 54 km h⁻¹ in 8 s', { size: 19, weight: 700 }));
  row(130, '1.2 tonnes', '× 1000', '1200 kg');
  row(205, '18 km h⁻¹', '÷ 3.6', '5 m s⁻¹');
  row(280, '54 km h⁻¹', '÷ 3.6', '15 m s⁻¹');
  o.push(rect(60, 370, 700, 120, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(80, 408, 'a = (15 − 5) ÷ 8 = 1.25 m s⁻²', { size: 21, weight: 700 }));
  o.push(t(80, 448, 'F = ma = 1200 × 1.25 = 1500 N', { size: 21, weight: 700, fill: C.tealDark }));
  o.push(t(80, 478, 'Show the conversion as its own line: it earns a method mark.', { size: 15, fill: C.muted }));
  const n = note(60, 520, 780, [
    'Mechanics formulae only give S.I. answers when every input is in S.I. units.',
    ['Substituting 18 and 54 directly gives a = 4.5, which is in km h⁻¹ per second: a mixed unit.', { fill: C.rust }],
    'km h⁻¹ → m s⁻¹: ÷ 3.6.   cm, mm → m: ÷ 100, ÷ 1000.   minutes, hours → s: × 60, × 3600.',
  ]);
  o.push(n.svg);
  return svg(W, 520 + n.height + 40, 'Convert to S.I. units first, then calculate', o.join('\n'));
}

// ---------- 3. Checking an equation with units ----------
function unitCheck() {
  const o = [];
  const card = (x, ok, title, steps, verdict) => {
    const edge = ok ? C.tealDark : C.rust, fill = ok ? C.tealLight : '#f7e1d6';
    o.push(rect(x, 120, 390, 290, fill, edge, 3.5, 16));
    o.push(t(x + 195, 162, title, { size: 24, weight: 700, anchor: 'middle' }));
    steps.forEach((s, i) => o.push(t(x + 195, 210 + i * 40, s, { size: 18, anchor: 'middle' })));
    o.push(`<circle cx="${x + 195}" cy="${340}" r="22" fill="${edge}"/>`);
    o.push(t(x + 195, 349, ok ? '✓' : '✗', { size: 26, weight: 700, anchor: 'middle', fill: '#ffffff' }));
    o.push(t(x + 195, 381, verdict, { size: 17, weight: 700, anchor: 'middle', fill: edge }));
  };
  o.push(t(450, 100, 'Distance d to stop from speed v with deceleration a', { size: 19, weight: 700, anchor: 'middle' }));
  card(50, true, 'd = v² ÷ (2a)', ['(m s⁻¹)² ÷ (m s⁻²)', '= m² s⁻² ÷ m s⁻²', '= m'], 'consistent: a length');
  card(460, false, 'd = v ÷ (2a)', ['(m s⁻¹) ÷ (m s⁻²)', '= s', ''], 'not a length: must be wrong');
  const n = note(50, 450, 800, [
    'Numbers such as 2 and ½ have no unit, so a unit check cannot spot a wrong numerical factor.',
    'It does catch many slips: every term in a valid equation has the same unit.',
    ['Pendulum: T = 2π√(l ÷ g). l ÷ g = m ÷ m s⁻² = s², and √(s²) = s, a time. Consistent.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 450 + n.height + 40, 'Checking an equation with units', o.join('\n'));
}

export const figures = [
  { name: '01-base-and-derived-units', after: '## Derived quantities and units (3.01b and 3.01c)', svg: baseDerived(),
    alt: 'Three independent base quantities: length in metres, time in seconds and mass in kilograms. A table shows velocity as m s to the minus 1, acceleration as m s to the minus 2, force and weight in newtons as kg m s to the minus 2, and moment in N m as kg m squared s to the minus 2.',
    caption: 'Every derived unit is a product of powers of m, s and kg.' },
  { name: '02-convert-first', after: '### Worked example 1: a conversion chain', svg: conversion(),
    alt: 'Worked example: a 1.2 tonne car speeds up from 18 to 54 kilometres per hour in 8 seconds. Convert first: 1.2 tonnes is 1200 kilograms, and 18 and 54 kilometres per hour divided by 3.6 are 5 and 15 metres per second. Then acceleration is 1.25 metres per second squared and force is 1500 newtons.',
    caption: 'Convert every input to S.I. units before substituting.' },
  { name: '03-unit-check', after: '### Worked example 4: testing two formulae', svg: unitCheck(),
    alt: 'Two candidate formulae for stopping distance. d equals v squared over 2a has units of metres and is consistent. d equals v over 2a has units of seconds, which is not a length, so it must be wrong. A unit check cannot detect a missing numerical factor.',
    caption: 'A formula whose units do not match must be wrong.' },
];
