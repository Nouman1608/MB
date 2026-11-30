// Figures for IB DP Physics C.5 Doppler effect.
// Numbers are the lesson's own: worked example 1 (656.3 -> 655.0 nm, v = 5.9e5 m/s), worked example 3
// (500.00 nm line between 499.88 and 500.12 nm, v = 7.2e4 m/s), worked example 4 (560 Hz / 480 Hz,
// v = 340 m/s, us = 26 m/s, f = 517 Hz).
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'ib-dp-physics-c-5';
const W = 900;

// ---------- 1. Wavefronts from a moving source ----------
function wavefronts() {
  const o = [];
  const sx = 420, cy = 330, vT = 52, us = 0.4;
  for (let n = 4; n >= 1; n--) {
    const cx = sx - n * vT * us, r = n * vT;
    o.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${C.blue}" stroke-width="3"/>`);
    o.push(dot(cx, cy, '#ffffff', 5));
  }
  o.push(dot(sx, cy, C.mustard, 11));
  o.push(arrow(sx + 18, cy, sx + 78, cy, { color: C.ink, w: 3 }));
  o.push(t(sx + 24, cy - 24, 'source, uₛ', { size: 15, weight: 700 }));
  // lambda' arrows on the axis (circles 3 and 4)
  const r3 = sx - 3 * vT * us + 3 * vT, r4 = sx - 4 * vT * us + 4 * vT;
  const l3 = sx - 3 * vT * us - 3 * vT, l4 = sx - 4 * vT * us - 4 * vT;
  o.push(arrow(r3 + 1, cy + 34, r4 - 1, cy + 34, { color: C.tealDark, marker: 'ahT', w: 2.5 }));
  o.push(arrow(r4 - 1, cy + 34, r3 + 1, cy + 34, { color: C.tealDark, marker: 'ahT', w: 2.5 }));
  o.push(arrow(l3 - 1, cy + 34, l4 + 1, cy + 34, { color: C.rust, marker: 'ahR', w: 2.5 }));
  o.push(arrow(l4 + 1, cy + 34, l3 - 1, cy + 34, { color: C.rust, marker: 'ahR', w: 2.5 }));
  o.push(t(580, cy + 60, 'ahead (teal arrows):', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(t(580, cy + 82, 'λ′ = (v − uₛ) ÷ f', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(t(580, cy + 116, 'behind (rust arrows):', { size: 16, weight: 700, fill: C.rust }));
  o.push(t(580, cy + 138, 'λ′ = (v + uₛ) ÷ f', { size: 17, weight: 700, fill: C.rust }));
  o.push(dot(800, cy, C.tealDark, 10));
  o.push(t(800, cy - 24, 'observer A', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(t(800, cy - 44, 'higher f′', { size: 16, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(dot(60, cy, C.rust, 10));
  o.push(t(36, cy - 54, 'observer B', { size: 16, weight: 700, anchor: 'start' }));
  o.push(t(36, cy - 34, 'lower f′', { size: 16, weight: 700, fill: C.rust, anchor: 'start' }));
  o.push(t(450, 90, 'Each circle is centred where the source was when it emitted it', { size: 17, weight: 700, anchor: 'middle', fill: C.muted }));
  const n = note(60, 590, 780, [
    'Wavefronts are emitted one period T apart; the wave speed v in the medium is unchanged.',
    'The source moves uₛ T between wavefronts, so they bunch up ahead and spread out behind.',
    ['Ahead: f′ = v ÷ λ′ = f v ÷ (v − uₛ). The source has changed the wavelength in the medium.', { fill: C.tealDark }],
    'A moving observer meets wavefronts more often, but λ itself is unchanged.',
  ]);
  o.push(n.svg);
  return svg(W, 590 + n.height + 40, 'Doppler effect: wavefronts from a moving source', o.join('\n'));
}

// ---------- 2. Spectral lines shifted by motion ----------
function lines() {
  const o = [];
  const X = (nm) => 140 + ((nm - 400) / 300) * 700;
  o.push(`<defs><linearGradient id="spec" x1="0" x2="1"><stop offset="0" stop-color="#6a2fb5"/><stop offset="0.15" stop-color="#2f4fd0"/><stop offset="0.35" stop-color="#2fb5c0"/><stop offset="0.5" stop-color="#4cc04c"/><stop offset="0.68" stop-color="#e6d12f"/><stop offset="0.82" stop-color="#e8862f"/><stop offset="1" stop-color="#d23a2f"/></linearGradient></defs>`);
  const lab = [410.2, 434.0, 486.1, 656.3];
  const rows = [['Laboratory (rest)', 1, C.ink, ''], ['Star approaching: blueshift', 0.96, C.tealDark, '← lines move to shorter λ'], ['Star receding: redshift', 1.04, C.rust, 'lines move to longer λ →']];
  rows.forEach(([name, k, col, tag], i) => {
    const y = 170 + i * 110;
    o.push(t(140, y - 12, name, { size: 18, weight: 700, fill: col }));
    o.push(rect(140, y, 700, 56, 'url(#spec)', C.ink, 2.5));
    lab.forEach((w) => {
      const x = X(w * k);
      if (x > 140 && x < 840) o.push(`<rect x="${x - 3}" y="${y}" width="6" height="56" fill="#111827"/>`);
    });
    if (tag) o.push(t(840, y - 12, tag, { size: 15, weight: 700, fill: col, anchor: 'end' }));
  });
  o.push(t(490, 124, 'Every line shifts by the same fraction of its own wavelength (shift exaggerated)', { size: 15, fill: C.muted, anchor: 'middle', italic: true }));
  o.push(t(140, 466, '400 nm', { size: 14, fill: C.muted }));
  o.push(t(840, 466, '700 nm', { size: 14, fill: C.muted, anchor: 'end' }));
  const n = note(60, 490, 780, [
    'Δf ÷ f = Δλ ÷ λ ≈ v ÷ c, with f and λ the emitted (rest) values.',
    'Hydrogen line 656.3 nm observed at 655.0 nm: Δλ = −1.3 nm, shorter, so the star is approaching.',
    ['v = c |Δλ| ÷ λ = 3.00 × 10⁸ × 1.3 ÷ 656.3 = 5.9 × 10⁵ m s⁻¹ (v ÷ c ≈ 0.002).', { fill: C.tealDark }],
    'The same pattern, shifted, shows it is motion and not a different element.',
  ]);
  o.push(n.svg);
  return svg(W, 490 + n.height + 40, 'Spectral lines: blueshift and redshift', o.join('\n'));
}

// ---------- 3. A star's line oscillating: an orbiting star ----------
function orbit() {
  const o = [];
  const x0 = 130, yc = 260, sc = 1000; // px per nm
  const Y = (nm) => yc - (nm - 500.0) * sc;
  o.push(rect(x0, yc - 130, 640, 130, '#f6e4dc', 'none', 0));
  o.push(rect(x0, yc, 640, 130, '#dfe9f6', 'none', 0));
  o.push(line(x0, yc - 150, x0, yc + 150, C.ink, 3));
  o.push(line(x0, yc, x0 + 660, yc, C.ink, 3));
  o.push(dash(x0, Y(500.12), x0 + 640, Y(500.12), C.muted, 1.5));
  o.push(dash(x0, Y(499.88), x0 + 640, Y(499.88), C.muted, 1.5));
  const pts = [];
  for (let px = 0; px <= 640; px += 4) pts.push([x0 + px, Y(500 + 0.12 * Math.sin((2 * Math.PI * px) / 320))]);
  o.push(path(pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' '), { stroke: C.blue, w: 4 }));
  o.push(t(x0 - 12, Y(500.12) + 5, '500.12', { size: 15, anchor: 'end' }));
  o.push(t(x0 - 12, yc + 5, '500.00', { size: 15, anchor: 'end', weight: 700 }));
  o.push(t(x0 - 12, Y(499.88) + 5, '499.88', { size: 15, anchor: 'end' }));
  o.push(t(x0 - 8, yc - 160, 'observed λ / nm', { size: 16, weight: 700 }));
  o.push(t(x0 + 664, yc + 24, 'time', { size: 16, weight: 700, anchor: 'start' }));
  o.push(t(x0 + 240, Y(500.12) + 34, 'longer λ: receding (red)', { size: 16, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t(x0 + 400, Y(499.88) - 24, 'shorter λ: approaching (blue)', { size: 16, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  const n = note(60, 430, 780, [
    'A line of rest wavelength 500.00 nm moves regularly between 499.88 and 500.12 nm.',
    'Maximum Δλ = 0.12 nm: speed = 3.00 × 10⁸ × 0.12 ÷ 500.00 = 7.2 × 10⁴ m s⁻¹.',
    ['The shift alternates blue and red: the star is orbiting another body, such as an unseen companion.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 430 + n.height + 40, 'An orbiting star: its line swings about rest', o.join('\n'));
}

// ---------- 4. HL: train horn, two readings ----------
function train() {
  const o = [];
  const train = (x, y, dir) => {
    o.push(rect(x, y - 28, 110, 56, C.cream, C.olive, 3, 8));
    o.push(rect(x + (dir > 0 ? 82 : 0), y - 28, 28, 56, '#c3ccd1', C.ink, 3, 8));
    o.push(`<circle cx="${x + 28}" cy="${y + 32}" r="9" fill="#7a7f86"/><circle cx="${x + 82}" cy="${y + 32}" r="9" fill="#7a7f86"/>`);
  };
  const listener = (x, y) => { o.push(dot(x, y - 18, C.tealLight, 11)); o.push(line(x, y - 7, x, y + 26, C.ink, 4)); };
  o.push(line(60, 200, 840, 200, C.rockDark, 3));
  o.push(line(60, 350, 840, 350, C.rockDark, 3));
  // approaching
  train(140, 168, 1);
  o.push(arrow(262, 168, 340, 168, { color: C.ink, w: 3 }));
  listener(640, 200);
  o.push(t(450, 130, 'Approaching: listener hears 560 Hz', { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark }));
  // receding
  listener(260, 350);
  train(540, 318, -1);
  o.push(arrow(655, 318, 740, 318, { color: C.ink, w: 3 }));
  o.push(t(450, 280, 'Receding: listener hears 480 Hz', { size: 19, weight: 700, anchor: 'middle', fill: C.rust }));
  const n = note(60, 420, 780, [
    'v = 340 m s⁻¹.  Approach: 560 = f v ÷ (v − uₛ).  Recession: 480 = f v ÷ (v + uₛ).',
    'Divide the equations to remove f:  560 ÷ 480 = (340 + uₛ) ÷ (340 − uₛ).',
    '7(340 − uₛ) = 6(340 + uₛ), so 13 uₛ = 340 and uₛ ≈ 26 m s⁻¹.',
    ['Then f = 560 × (340 − 26.2) ÷ 340 ≈ 517 Hz. Sign check: approaching always gives f′ > f.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 420 + n.height + 40, 'HL: finding a source speed from two readings', o.join('\n'));
}

export const figures = [
  { name: '01-moving-source-wavefronts', after: '## Wavefront diagrams: where the change comes from', svg: wavefronts(),
    alt: 'Wavefront diagram for a source moving to the right. Four circular wavefronts are each centred where the source was when it emitted them, so they bunch up ahead of the source (shorter wavelength, observer A hears a higher frequency) and spread out behind it (longer wavelength, observer B hears a lower frequency).',
    caption: 'Ahead of a moving source wavefronts bunch up; behind it they spread out.' },
  { name: '02-spectral-line-shift', after: '## Spectral lines and the motion of stars and galaxies (SL and HL)', svg: lines(),
    alt: 'Three visible spectra with dark hydrogen absorption lines. In the laboratory spectrum the lines are at their rest positions. For a star approaching, all lines move towards shorter wavelengths (blueshift); for a star receding they move towards longer wavelengths (redshift). Each line shifts by the same fraction of its wavelength.',
    caption: 'Approach shifts the whole line pattern to shorter wavelength; recession to longer.' },
  { name: '03-orbiting-star-line', after: '## Spectral lines and the motion of stars and galaxies (SL and HL)', svg: orbit(),
    alt: 'Graph of observed wavelength against time for a spectral line of rest wavelength 500.00 nanometres, swinging regularly between 499.88 and 500.12 nanometres. The alternating blueshift and redshift shows the star is orbiting another body, with a maximum line-of-sight speed of 7.2 times 10 to the 4 metres per second.',
    caption: 'A line swinging blue and red either side of rest means the star is orbiting.' },
  { name: '04-train-two-readings', after: '## HL only: sound and mechanical waves', svg: train(),
    alt: 'A train sounding its horn passes a stationary listener, who hears 560 hertz as it approaches and 480 hertz as it recedes. Using v = 340 metres per second and dividing the two Doppler equations gives a train speed of about 26 metres per second and a horn frequency of about 517 hertz.',
    caption: 'Dividing the approach and recession equations removes f.' },
];
