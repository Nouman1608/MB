// Figures for IB DP Physics C.2 Wave model.
// Numbers are the lesson's own: worked example 1 (lambda 0.60 m, T 0.025 s, A 4.0 mm, v 24 m/s),
// example 2 (500 Hz, air 340 m/s -> 0.68 m, water 1500 m/s -> 3.0 m), example 5 (0.030 m, 3.0e-10 m).
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'ib-dp-physics-c-2';
const W = 900;

const poly = (pts, stroke = C.blue, w = 4) =>
  path(pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' '), { stroke, w });

// ---------- 1. The two graphs side by side ----------
function graphs() {
  const o = [];
  const yc = 260, A = 70;
  const panelGraph = (x0, w, title, xl, xs, f, ticks) => {
    o.push(t(x0 + w / 2, 112, title, { size: 19, weight: 700, anchor: 'middle' }));
    o.push(line(x0, yc, x0 + w, yc, C.ink, 3));
    o.push(line(x0, yc + A + 26, x0, yc - A - 26, C.ink, 3));
    o.push(t(x0 + w, yc + A + 48, xl, { size: 17, weight: 700, anchor: 'end' }));
    o.push(t(x0 + 8, yc - A - 40, 'y / mm', { size: 16, weight: 700, anchor: 'start' }));
    const pts = [];
    for (let px = 0; px <= w; px += 3) pts.push([x0 + px, yc - A * f(px / xs)]);
    o.push(poly(pts));
    ticks.forEach(([v, lab]) => {
      o.push(line(x0 + v * xs, yc, x0 + v * xs, yc + 8, C.ink, 2));
      o.push(t(x0 + v * xs, yc + 28, lab, { size: 14, anchor: 'middle' }));
    });
  };
  // snapshot: crests at 0.20, 0.80, 1.40 m
  const xs1 = 205;
  panelGraph(120, 330, 'Displacement–position (snapshot)', 'x / m', xs1, (x) => Math.cos((2 * Math.PI * (x - 0.2)) / 0.6), [[0.2, '0.20'], [0.8, '0.80'], [1.4, '1.40']]);
  const c1 = 120 + 0.2 * xs1, c2 = 120 + 0.8 * xs1;
  o.push(arrow(c1, yc - A - 20, c2, yc - A - 20, { color: C.tealDark, marker: 'ahT', w: 2.5 }));
  o.push(arrow(c2, yc - A - 20, c1, yc - A - 20, { color: C.tealDark, marker: 'ahT', w: 2.5 }));
  o.push(t((c1 + c2) / 2, yc - A - 30, 'λ = 0.60 m', { size: 17, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(dash(c1, yc - A, c1, yc - A - 26, C.muted, 1.5));
  o.push(dash(c2, yc - A, c2, yc - A - 26, C.muted, 1.5));
  // time graph: maxima at 0.010, 0.035, 0.060 s
  const xs2 = 4714;
  panelGraph(540, 330, 'Displacement–time (one particle)', 't / s', xs2, (tt) => Math.cos((2 * Math.PI * (tt - 0.01)) / 0.025), [[0.01, '0.010'], [0.035, '0.035'], [0.06, '0.060']]);
  const t1 = 540 + 0.01 * xs2, t2 = 540 + 0.035 * xs2;
  o.push(arrow(t1, yc - A - 20, t2, yc - A - 20, { color: C.rust, marker: 'ahR', w: 2.5 }));
  o.push(arrow(t2, yc - A - 20, t1, yc - A - 20, { color: C.rust, marker: 'ahR', w: 2.5 }));
  o.push(t((t1 + t2) / 2, yc - A - 30, 'T = 0.025 s', { size: 17, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(dash(t1, yc - A, t1, yc - A - 26, C.muted, 1.5));
  o.push(dash(t2, yc - A, t2, yc - A - 26, C.muted, 1.5));
  // amplitude marks
  for (const x of [120, 540]) {
    o.push(arrow(x - 18, yc, x - 18, yc - A + 2, { color: C.ink, w: 2.2 }));
    o.push(t(x - 26, yc - A / 2 + 5, 'A', { size: 16, weight: 700, anchor: 'end' }));
  }
  const n = note(60, 420, 780, [
    'A = 4.0 mm on either graph. Check the horizontal axis label before reading anything off.',
    'λ comes only from the position graph: 0.80 − 0.20 = 0.60 m.',
    'T comes only from the time graph: 0.035 − 0.010 = 0.025 s, so f = 1 ÷ T = 40 Hz.',
    ['v = fλ = 40 × 0.60 = 24 m s⁻¹.   A time graph never shows a distance.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 420 + n.height + 40, 'Reading the two wave graphs', o.join('\n'));
}

// ---------- 2. Particle speed is not wave speed ----------
function particles() {
  const o = [];
  const x0 = 100, yc = 240, A = 80, lam = 350;
  const pts = [];
  for (let px = 0; px <= 700; px += 3) pts.push([x0 + px, yc - A * Math.cos((2 * Math.PI * px) / lam)]);
  o.push(line(x0 - 10, yc, x0 + 710, yc, C.muted, 2));
  o.push(poly(pts));
  for (let i = 0; i <= 16; i++) {
    const px = (i * lam) / 8, ph = (2 * Math.PI * px) / lam;
    const x = x0 + px, y = yc - A * Math.cos(ph), vy = Math.sin(ph); // + = moving up
    o.push(dot(x, y, C.mustard, 6));
    if (Math.abs(vy) > 0.05) {
      const len = 52 * Math.abs(vy), dir = vy > 0 ? -1 : 1;
      o.push(arrow(x, y + (dir < 0 ? -10 : 10), x, y + dir * (len + 10), { color: vy > 0 ? C.tealDark : C.rust, marker: vy > 0 ? 'ahT' : 'ahR', w: 3 }));
    }
  }
  o.push(arrow(x0 + 20, 106, x0 + 160, 106, { color: C.ink, w: 3 }));
  o.push(t(x0 + 175, 112, 'wave moves right at 24 m s⁻¹ (constant)', { size: 17, weight: 700 }));
  [[0, 'crest', 'at rest', C.ink], [lam / 4, 'equilibrium', 'up, fastest', C.tealDark], [lam / 2, 'trough', 'at rest', C.ink], [(3 * lam) / 4, 'equilibrium', 'down, fastest', C.rust]].forEach(([dx, a, b, col]) => {
    o.push(t(x0 + dx, 352, a, { size: 14, weight: 700, anchor: 'middle', fill: col }));
    o.push(t(x0 + dx, 370, b, { size: 14, weight: 700, anchor: 'middle', fill: col }));
  });
  const n = note(60, 410, 780, [
    'Each particle oscillates about equilibrium; only the pattern travels.',
    'Maximum particle speed: vₘₐₓ = ωA = 2πfA = 2π × 40 × 4.0 × 10⁻³ ≈ 1.0 m s⁻¹.',
    ['The pattern moves at 24 m s⁻¹. The two speeds are unrelated.', { fill: C.tealDark }],
    'For a wave moving right, particles just in front of a crest are moving up.',
  ]);
  o.push(n.svg);
  return svg(W, 410 + n.height + 40, 'Particle speed is not wave speed', o.join('\n'));
}

// ---------- 3. Crossing into a new medium ----------
function medium() {
  const o = [];
  const yc = 250, A = 60, bx = 380, lamA = 70, lamW = (70 * 3.0) / 0.68;
  o.push(rect(bx, 170, 460, 160, '#dbe8f5', 'none', 0));
  o.push(rect(60, 170, bx - 60, 160, '#f7f3e4', 'none', 0));
  o.push(line(bx, 160, bx, 340, C.ink, 3));
  const ph0 = (2 * Math.PI * (bx - 60)) / lamA;
  const pts = [];
  for (let x = 60; x <= 840; x += 2) {
    const ph = x <= bx ? (2 * Math.PI * (x - 60)) / lamA : ph0 + (2 * Math.PI * (x - bx)) / lamW;
    pts.push([x, yc - A * Math.sin(ph)]);
  }
  o.push(poly(pts));
  o.push(t(220, 156, 'AIR', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(t(610, 156, 'WATER', { size: 20, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(t(220, 366, 'v = 340 m s⁻¹   λ = 0.68 m', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(610, 366, 'v = 1500 m s⁻¹   λ = 3.0 m', { size: 17, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(t(450, 396, 'f = 500 Hz on both sides', { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const n = note(60, 430, 780, [
    'The source sets the frequency; the medium sets the speed.',
    'f stays the same, v changes, and λ = v ÷ f changes in proportion to v.',
    ['Air: 340 ÷ 500 = 0.68 m.   Water: 1500 ÷ 500 = 3.0 m.   The pitch a swimmer hears is unchanged.', { fill: C.tealDark }],
    'Light is the same: 600 nm in a vacuum is 400 nm in glass; the colour does not change.',
  ]);
  o.push(n.svg);
  return svg(W, 430 + n.height + 40, 'Crossing a boundary: f is fixed, λ changes', o.join('\n'));
}

// ---------- 4. EM spectrum on a log scale ----------
function spectrum() {
  const o = [];
  const x0 = 60, per = 780 / 14, X = (e) => x0 + (e + 13) * per; // log10(lambda / m), -13..1
  const segs = [['Gamma', -13, -11, '#c9b8e0'], ['X-ray', -11, -8, '#b9c9e6'], ['UV', -8, -6.4, '#c9a8d8'], ['', -6.4, -6.15, C.rust],
                ['Infrared', -6.15, -3, '#e8b6a0'], ['Microwave', -3, -1, '#f0d28c'], ['Radio', -1, 1, '#cfe0b0']];
  const y = 200, h = 80;
  segs.forEach(([lab, a, b, fill]) => {
    o.push(rect(X(a), y, X(b) - X(a), h, fill, C.ink, 2));
    if (lab) o.push(t((X(a) + X(b)) / 2, y + 48, lab, { size: 17, weight: 700, anchor: 'middle' }));
  });
  o.push(t(X(-6.275), y - 30, 'Visible', { size: 17, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(line(X(-6.275), y - 24, X(-6.275), y, C.rust, 2.5));
  for (let e = -12; e <= 0; e += 2) {
    o.push(line(X(e), y + h, X(e), y + h + 10, C.ink, 2));
    o.push(t(X(e), y + h + 30, `10${String(e).replace('-', '⁻').split('').map((c) => ({ 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' }[c] ?? c)).join('')}`, { size: 14, anchor: 'middle' }));
  }
  o.push(t(450, y + h + 62, 'wavelength / m (log scale, longer to the right)', { size: 16, weight: 700, anchor: 'middle', fill: C.muted }));
  // worked example pins
  const pins = [[Math.log10(0.030), 'f = 1.0 × 10¹⁰ Hz', 'λ = 0.030 m: microwave'], [Math.log10(3.0e-10), 'f = 1.0 × 10¹⁸ Hz', 'λ = 3.0 × 10⁻¹⁰ m: X-ray']];
  pins.forEach(([e, a, b], i) => {
    o.push(dot(X(e), y - 14, C.mustard, 9));
    o.push(line(X(e), y - 5, X(e), y, C.ink, 2.5));
    o.push(t(X(e), y - 60 - (i ? 0 : 0), b, { size: 15, weight: 700, anchor: 'middle', fill: C.tealDark }));
    o.push(t(X(e), y - 40, a, { size: 14, anchor: 'middle', fill: C.muted }));
  });
  const n = note(60, 400, 780, [
    'Use λ = c ÷ f, then compare with the orders of magnitude.',
    'f = 1.0 × 10¹⁰ Hz gives λ = 3.0 × 10⁸ ÷ 1.0 × 10¹⁰ = 0.030 m: microwave.',
    'f = 1.0 × 10¹⁸ Hz gives λ = 3.0 × 10⁻¹⁰ m: X-ray.',
    'All EM waves travel at c = 3.00 × 10⁸ m s⁻¹ in a vacuum. Boundaries are approximate and overlap.',
  ]);
  o.push(n.svg);
  return svg(W, 400 + n.height + 40, 'Placing a wave in the electromagnetic spectrum', o.join('\n'));
}

export const figures = [
  { name: '01-two-graphs', after: '## Reading the two graphs', svg: graphs(),
    alt: 'Two wave graphs side by side. The displacement-position snapshot has crests at 0.20, 0.80 and 1.40 metres, so the wavelength is 0.60 metres and the amplitude 4.0 millimetres. The displacement-time graph for one particle has maxima at 0.010 and 0.035 seconds, so the period is 0.025 seconds and the frequency 40 hertz. Wave speed is 24 metres per second.',
    caption: 'Wavelength comes from the position graph, period from the time graph.' },
  { name: '02-particle-vs-wave-speed', after: '## Particle speed is not wave speed', svg: particles(),
    alt: 'A snapshot of a wave moving right with arrows on particles showing their velocity. Particles at crests and troughs are momentarily at rest. Particles passing through equilibrium move fastest, up just in front of a crest and down just behind it. Maximum particle speed is about 1.0 metres per second while the wave moves at 24 metres per second.',
    caption: 'Particles move fastest at equilibrium; the pattern travels at a constant speed.' },
  { name: '03-new-medium', after: '## Crossing into a new medium', svg: medium(),
    alt: 'A 500 hertz sound wave crossing from air into water. In air the speed is 340 metres per second and the wavelength 0.68 metres. In water the speed is 1500 metres per second and the wavelength 3.0 metres. The frequency is unchanged.',
    caption: 'At a boundary f is fixed and λ changes in proportion to v.' },
  { name: '04-em-spectrum', after: '### Placing a wave in the spectrum', svg: spectrum(),
    alt: 'The electromagnetic spectrum on a logarithmic wavelength scale from gamma rays and X-rays through ultraviolet, visible light, infrared and microwaves to radio waves. Two worked examples are marked: a wavelength of 0.030 metres is a microwave, and 3.0 times 10 to the minus 10 metres is an X-ray.',
    caption: 'Use λ = c ÷ f, then place the wavelength in the spectrum.' },
];
