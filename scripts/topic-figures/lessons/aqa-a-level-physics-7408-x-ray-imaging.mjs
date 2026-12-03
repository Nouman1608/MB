import { C, svg, panel, t, line, dash, poly, box, baseAxes, make } from '../aqa-a-physics-helpers.mjs';
const { slug, figures, add } = make('aqa-a-level-physics-7408-x-ray-imaging');
export { slug, figures };

const SUB = (b, x) => `${b}<tspan baseline-shift="sub" font-size="0.7em">${x}</tspan>`;

// 01 X-ray spectra: effect of tube current and tube voltage
{
  const lines = [105, 132]; // fixed positions of the characteristic lines (px from axis)
  const cont = (E, Em) => (E <= 0 || E >= Em ? 0 : (Em - E) * (1 - Math.exp(-E / 28)));
  const norm = 95 / cont(80, 220);
  const spectrum = (Em, k, col, dashed) => {
    const pts = [[0, 0]];
    for (let E = 4; E < Em; E += 4) {
      let y = cont(E, Em) * norm * k;
      pts.push([E, y]);
    }
    pts.push([Em, 0]);
    return pts;
  };
  const draw = (ox, oy, Em, k, col, dashed) => {
    let s = '';
    const pts = spectrum(Em, k).map(([E, y]) => [ox + E, oy - y]);
    s += `<polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="4" stroke-linejoin="round"${dashed ? ' stroke-dasharray="9 6"' : ''}/>`;
    for (const L of lines) { const y = cont(L, Em) * norm * k; s += `<line x1="${ox + L}" y1="${oy - y}" x2="${ox + L}" y2="${oy - y - 42 * k}" stroke="${col}" stroke-width="4"${dashed ? ' stroke-dasharray="9 6"' : ''}/>`; }
    return s;
  };
  let s = panel(30, 110, 410, 380) + panel(460, 110, 410, 380);
  const oy = 430;
  {
    const ox = 80;
    s += t(235, 145, 'Tube current up', { size: 20, weight: 700, anchor: 'middle' });
    s += baseAxes(ox, oy, 340, 250, '', 'intensity') + t(ox + 170, oy + 52, 'photon energy', { size: 18, weight: 700, anchor: 'middle' });
    s += draw(ox, oy, 220, 1, C.rust, false) + draw(ox, oy, 220, 1.5, C.tealDark, true);
    s += line(ox + 220, oy, ox + 220, oy + 8, C.ink, 2.5) + t(ox + 220, oy + 30, SUB('E', 'max'), { size: 18, weight: 700, anchor: 'middle' });
  }
  {
    const ox = 490;
    s += t(665, 145, 'Tube voltage up', { size: 20, weight: 700, anchor: 'middle' });
    s += baseAxes(ox, oy, 340, 250, '', 'intensity') + t(ox + 170, oy + 52, 'photon energy', { size: 18, weight: 700, anchor: 'middle' });
    s += draw(ox, oy, 220, 1, C.rust, false) + draw(ox, oy, 300, 1.2, C.tealDark, true);
    s += line(ox + 220, oy, ox + 220, oy + 8, C.ink, 2.5) + t(ox + 205, oy + 30, SUB('E', 'max'), { size: 17, weight: 700, anchor: 'middle' });
    s += line(ox + 300, oy, ox + 300, oy + 8, C.ink, 2.5) + t(ox + 300, oy + 30, 'higher ' + SUB('E', 'max'), { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark });
  }
  s += box(30, 505, 840, 120, ['Red: original spectrum. Dashed teal: after the change.', 'Higher current: more photons at every energy; ' + SUB('E', 'max') + ' and the lines are unchanged.', 'Higher voltage: ' + SUB('E', 'max') + ' = eV rises, with more intensity; the lines stay at fixed energies.'], { size: 17, weight: 600, lh: 30 });
  add('01-spectrum-changes',
    svg(900, 650, 'X-ray spectra: current and voltage', s),
    'Two graphs of X-ray intensity against photon energy, each showing a continuous spectrum with two sharp characteristic lines. Left: raising the tube current gives a taller spectrum with more photons at every energy, but the maximum photon energy and the line positions do not change. Right: raising the tube voltage extends the spectrum to a higher maximum photon energy with more intensity, while the lines stay at the same energies.',
    'Tube current changes only the intensity of an X-ray spectrum; tube voltage changes the maximum photon energy E_max = eV, while the characteristic lines stay at fixed energies.',
    '## 3.10.5.1 The physics of diagnostic X-rays');
}
