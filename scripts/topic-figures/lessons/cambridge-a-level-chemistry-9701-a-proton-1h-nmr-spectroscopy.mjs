// Figure for Cambridge A Level Chemistry 9701, Proton NMR: predicted spectrum of chloroethane (regions, areas and patterns from the notes).
import { C, t, tc, arrow, finish, rect } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-a-proton-1h-nmr-spectroscopy';
function fig() {
  const o = [];
  const X = (d) => 810 - d * 150, base = 400, S = 40;
  o.push(rect(X(1.7), 130, X(0.9) - X(1.7), base - 130, '#d9e4f3', '#d9e4f3', 1, 4)); o.push(rect(X(4.0), 130, X(3.2) - X(4.0), base - 130, '#f6dccc', '#f6dccc', 1, 4));
  o.push(tc((X(1.7) + X(0.9)) / 2, 150, '0.9–1.7', { size: 16, weight: 700, fill: C.blue })); o.push(tc((X(4.0) + X(3.2)) / 2, 150, '3.2–4.0', { size: 16, weight: 700, fill: C.rust }));
  const lines = (c, hs, col) => hs.forEach((h, i) => { const x = c + (i - (hs.length - 1) / 2) * 16; o.push(`<line x1="${x}" y1="${base}" x2="${x}" y2="${base - h * S}" stroke="${col}" stroke-width="5" stroke-linecap="round"/>`); });
  lines(X(1.3), [1, 2, 1], C.blue); lines(X(3.6), [1, 3, 3, 1], C.rust);
  o.push(tc(X(1.3), 186, 'CH₃: 3H,', { size: 16, weight: 700, fill: C.blue })); o.push(tc(X(1.3), 206, 'triplet', { size: 16, weight: 700, fill: C.blue })); o.push(tc(X(3.6), 186, 'CH₂: 2H,', { size: 16, weight: 700, fill: C.rust })); o.push(tc(X(3.6), 206, 'quartet', { size: 16, weight: 700, fill: C.rust }));
  o.push(tc(X(1.3), 232, 'next to 2 H', { size: 15 })); o.push(tc(X(3.6), 232, 'next to 3 H', { size: 15 })); o.push(tc(X(3.6), 252, 'and Cl', { size: 15 }));
  o.push(arrow(850, base, 70, base, { w: 3 }));
  [0, 1, 2, 3, 4].forEach((d) => { o.push(`<line x1="${X(d)}" y1="${base - 6}" x2="${X(d)}" y2="${base + 6}" stroke="${C.ink}" stroke-width="2.5"/>`); o.push(tc(X(d), base + 28, String(d), { size: 16 })); });
  o.push(tc(450, base + 58, 'δ / ppm', { size: 17, weight: 700 }));
  o.push(t(60, 118, 'chloroethane, CH₃CH₂Cl', { size: 17, weight: 700 }));
  return finish(o, base + 70, 'Predicted proton NMR: chloroethane', ['Shaded: the shift regions from the notes. Number of signals = proton environments; area ratio 3 : 2 = H count; splitting = adjacent H + 1 (n + 1).']);
}
export const figures = [{ name: '01-chloroethane-spectrum', after: '## Splitting: applying n + 1 carefully', svg: fig(),
  alt: 'Predicted proton NMR spectrum of chloroethane CH3CH2Cl on a delta ppm axis. A triplet for the CH3 group, 3H, lies in the 0.9 to 1.7 region; a quartet for the CH2 group, 2H, lies in the 3.2 to 4.0 region because it is next to Cl.',
  caption: 'Chloroethane: CH₃ gives a 3H triplet (0.9–1.7) and CH₂ a 2H quartet (3.2–4.0).' }];
