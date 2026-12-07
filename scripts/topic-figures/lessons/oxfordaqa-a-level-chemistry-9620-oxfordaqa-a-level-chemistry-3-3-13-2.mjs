// Figures for OxfordAQA A-level Chemistry 9620 3.3.13.2: Gly-Ala-Ser tripeptide and TLC Rf values.
import { C, t, tc, finish, pnl, node, rarrow, rect } from './_oxa-chem-g4-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-3-13-2';
function tri() {
  const o = [];
  pnl(o, 110, 270, 'Gly–Ala–Ser: two peptide links, n − 1 = 2', 50, 800);
  const y = 190, h = 90, w = 225;
  node(o, 70, y, w, h, ['Gly (R = H)', 'H₂N–CH₂–CO–'], { size: 16, fill: C.cream, edge: C.olive });
  node(o, 337, y, w, h, ['Ala (R = CH₃)', '–NH–CH(CH₃)–CO–'], { size: 16, fill: C.cream, edge: C.olive });
  node(o, 605, y, w, h, ['Ser (R = CH₂OH)', '–NH–CH(CH₂OH)–COOH'], { size: 16, fill: C.cream, edge: C.olive });
  [[295, 337], [562, 605]].forEach(([a, b]) => {
    o.push(`<line x1="${(a + b) / 2}" y1="${y + h + 8}" x2="${(a + b) / 2}" y2="${y + h + 28}" stroke="${C.rust}" stroke-width="3.5"/>`);
    o.push(tc((a + b) / 2, y + h + 50, 'peptide link', { size: 14.5, weight: 700, fill: C.rust }));
    o.push(tc((a + b) / 2, y + h + 69, '–CO–NH–', { size: 14.5, fill: C.rust }));
  });
  pnl(o, 400, 150, 'Mr of the tripeptide', 50, 800);
  o.push(tc(450, 470, 'Gly 75.0 + Ala 89.0 + Ser 105.0 = 269.0', { size: 17 }));
  o.push(tc(450, 500, '2 H₂O lost: 2 × 18.0 = 36.0', { size: 17 }));
  o.push(tc(450, 530, 'Mr = 269.0 − 36.0 = 233.0', { size: 18, weight: 700, fill: C.tealDark }));
  return finish(o, 580, 'A tripeptide: Gly–Ala–Ser', ['The first-named amino acid has the free –NH₂; the last has the free –COOH.']);
}
function tlc() {
  const o = [];
  const px = 70, pw = 230, top = 220, base = 480, sf = 7.2, k = (base - top) / sf; // px per cm
  pnl(o, 110, 440, 'TLC plate', 50, 390);
  o.push(rect(px, top - 30, pw, base - top + 60, '#ffffff', C.ink, 3, 4));
  o.push(`<line x1="${px}" y1="${top}" x2="${px + pw}" y2="${top}" stroke="${C.rust}" stroke-width="3" stroke-dasharray="8 6"/>`);
  o.push(`<line x1="${px}" y1="${base}" x2="${px + pw}" y2="${base}" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(t(px + 8, top - 18, 'solvent front', { size: 14, fill: C.rust }));
  o.push(t(px + 8, base + 22, 'baseline', { size: 14 }));
  [[1.8, 0.25], [3.6, 0.50], [5.4, 0.75]].forEach(([d, rf], i) => {
    const cx = px + 55 + i * 75, cy = base - d * k;
    o.push(`<ellipse cx="${cx}" cy="${cy}" rx="16" ry="12" fill="#7a4a8b" stroke="${C.ink}" stroke-width="2"/>`);
  });
  o.push(`<line x1="${px + pw + 24}" y1="${base}" x2="${px + pw + 24}" y2="${top + 4}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
  o.push(t(px + pw + 34, (base + top) / 2 + 5, '7.2 cm', { size: 15, weight: 700 }));
  pnl(o, 110, 440, 'Rf = spot ÷ front', 460, 390);
  o.push(t(480, 200, 'Spot', { size: 15, weight: 700 })); o.push(t(570, 200, 'Distance', { size: 15, weight: 700 })); o.push(t(690, 200, 'Rf', { size: 15, weight: 700 }));
  [['1', 1.8, 0.25], ['2', 3.6, 0.50], ['3', 5.4, 0.75]].forEach(([n, d, rf], i) => {
    const yy = 252 + i * 52;
    o.push(t(480, yy, `Spot ${n}`, { size: 16 })); o.push(t(570, yy, `${d} cm`, { size: 16 }));
    o.push(t(690, yy, `${d} ÷ 7.2 = ${rf.toFixed(2)}`, { size: 16, weight: 700, fill: C.tealDark }));
  });
  o.push(t(480, 440, 'Both distances are measured from the baseline.', { size: 14.5 }));
  o.push(t(480, 466, 'Rf has no units and is between 0 and 1.', { size: 14.5 }));
  return finish(o, 580, 'Working out Rf values on a TLC plate', ['TLC shows which amino acids are present, not their order in the chain.']);
}
export const figures = [
  { name: '01-gly-ala-ser', after: '## Skill 1: drawing peptides', svg: tri(),
    alt: 'The tripeptide Gly-Ala-Ser drawn as three boxes: glycine H2N-CH2-CO, alanine NH-CH(CH3)-CO and serine NH-CH(CH2OH)-COOH, with a peptide link CO-NH between each pair. Its Mr is 75.0 plus 89.0 plus 105.0 equals 269.0, minus 2 times 18.0 for two water molecules, giving 233.0.',
    caption: 'Gly–Ala–Ser has two peptide links, so two H₂O are lost: Mr = 269.0 − 36.0 = 233.0.' },
  { name: '02-tlc-rf', after: '## Skill 5: thin-layer chromatography', svg: tlc(),
    alt: 'A TLC plate with a baseline, three spots and a solvent front 7.2 cm above the baseline. Spots at 1.8 cm, 3.6 cm and 5.4 cm give Rf values of 0.25, 0.50 and 0.75, each worked out as distance moved by the spot divided by 7.2.',
    caption: 'Rf = distance moved by the spot ÷ distance moved by the solvent front, both measured from the baseline.' }];
