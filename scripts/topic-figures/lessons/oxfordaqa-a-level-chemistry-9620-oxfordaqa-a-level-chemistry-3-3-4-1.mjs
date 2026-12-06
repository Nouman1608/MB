// Figure for OxfordAQA A-level Chemistry 9620 3.3.4.1: C=C structure and why electrophiles attack.
import { C, t, tc, arrow, finish, pnl, node, A, dbond, bond, path, circ } from './_oxa-chem-g4-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-3-4-1';
function fig() {
  const o = []; pnl(o, 110, 400, 'Ethene: the C=C bond', 50, 470);
  const c1 = [190, 330], c2 = [330, 330];
  const hs = [[145, 252], [145, 408], [375, 252], [375, 408]];
  o.push(`<ellipse cx="260" cy="330" rx="112" ry="40" fill="#f6e3d6" stroke="${C.rust}" stroke-width="2.5" stroke-dasharray="7 5"/>`);
  o.push(dbond(c1[0], c1[1], c2[0], c2[1], 5));
  [[c1, hs[0]], [c1, hs[1]], [c2, hs[2]], [c2, hs[3]]].forEach(([a, b]) => o.push(bond(a[0], a[1], b[0], b[1], { gap1: 16, gap2: 16 })));
  A(o, ...c1, 'C'); A(o, ...c2, 'C'); hs.forEach((h) => A(o, ...h, 'H', { fill: '#ffffff' }));
  o.push(path('M162,278 A55,55 0 0 0 162,382', { stroke: C.blue, w: 3 }));
  o.push(tc(86, 336, '120°', { size: 19, weight: 700, fill: C.blue }));
  o.push(tc(260, 450, 'Shaded: 4 electrons, high electron density', { size: 15, weight: 700, fill: C.rust }));
  o.push(tc(285, 176, 'E^+^  (electrophile, electron pair acceptor)', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(arrow(260, 190, 260, 282, { color: C.tealDark, marker: 'ahT', w: 4 }));
  o.push(t(276, 240, 'attracted to the C=C', { size: 15, fill: C.muted }));
  o.push(tc(285, 484, 'Trigonal planar around each carbon; rotation restricted', { size: 15, fill: C.ink }));
  // comparison
  o.push(t(590, 168, 'Reactive sites compared', { size: 18, weight: 700, fill: C.tealDark }));
  node(o, 570, 190, 270, 80, ['Alkane', 'no polar site: free radical substitution'], { size: 15 });
  node(o, 570, 285, 270, 80, ['Halogenoalkane', 'δ+ carbon: nucleophile attacks'], { size: 15, fill: C.cream, edge: C.olive });
  node(o, 570, 380, 270, 80, ['Alkene', 'electron-rich C=C: electrophile attacks'], { size: 15, fill: '#f6e3d6', edge: C.rust });
  return finish(o, 520, 'Why alkenes react with electrophiles', ['C=C contains four electrons between two carbons, a centre of high electron density, so electron pair acceptors (electrophiles) are attracted to it. Nucleophiles are repelled.']);
}
export const figures = [{ name: '01-ethene-electron-density', after: '## The double bond as a centre of high electron density', svg: fig(),
  alt: 'Displayed formula of ethene with each carbon bonded to two hydrogens at about 120 degrees, trigonal planar. The C=C region is shaded to show four electrons, a centre of high electron density, with an electrophile E+ attracted towards it. A panel compares reactive sites: alkanes have no polar site and undergo free radical substitution, halogenoalkanes have a delta-plus carbon attacked by nucleophiles, and alkenes have an electron-rich C=C attacked by electrophiles.',
  caption: 'The electron-rich C=C attracts electrophiles; each carbon is trigonal planar with bond angles of about 120°.' }];
