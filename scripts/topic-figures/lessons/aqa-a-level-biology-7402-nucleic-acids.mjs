// AQA A-level Biology 7402 3.1.5: DNA replication in order, ending in two semi-conservative molecules (from the notes).
import { C, svg, t, arrow, panel } from '../style.mjs';
import { card, numB, footer, W } from '../aqa-a-bio-helpers.mjs';

export const slug = 'aqa-a-level-biology-7402-nucleic-acids';

// two strands as vertical lines with rungs
function helix(x, y, h, left, right) {
  let s = '';
  for (let k = 0; k <= h; k += 24) s += `<line x1="${x}" y1="${y + k}" x2="${x + 44}" y2="${y + k}" stroke="${C.muted}" stroke-width="2.5"/>`;
  s += `<line x1="${x}" y1="${y - 6}" x2="${x}" y2="${y + h + 6}" stroke="${left}" stroke-width="7" stroke-linecap="round"/>`;
  s += `<line x1="${x + 44}" y1="${y - 6}" x2="${x + 44}" y2="${y + h + 6}" stroke="${right}" stroke-width="7" stroke-linecap="round"/>`;
  return s;
}

function fig() {
  const steps = [
    'Helicase unwinds the double helix',
    'Helicase breaks hydrogen bonds between complementary bases; the strands separate',
    'Free DNA nucleotides pair with exposed bases on both template strands',
    'DNA polymerase joins adjacent nucleotides by condensation (phosphodiester bonds)',
    'Two molecules form, each with one original and one new strand',
  ];
  let b = '';
  let y = 104;
  steps.forEach((s, i) => {
    const c = card(70, y, 470, s, { size: 18, align: 'start', minH: 64, pad: 14 });
    b += c.svg + numB(52, y + c.h / 2, i + 1);
    y += c.h + 18;
  });
  // diagram on the right
  b += panel(580, 104, 280, Math.max(y - 122, 446), '#ffffff');
  const dy = 150;
  b += t(720, dy, 'Parent molecule', { size: 17, weight: 700, anchor: 'middle' });
  b += helix(698, dy + 22, 96, C.olive, C.olive);
  b += arrow(720, dy + 134, 720, dy + 164, { w: 3.5 });
  b += t(720, dy + 200, 'Two new molecules', { size: 17, weight: 700, anchor: 'middle' });
  b += helix(630, dy + 220, 96, C.olive, C.tealDark) + helix(770, dy + 220, 96, C.tealDark, C.olive);
  b += `<rect x="610" y="${dy + 350}" width="22" height="12" fill="${C.olive}"/>` + t(640, dy + 361, 'original strand', { size: 16 });
  b += `<rect x="610" y="${dy + 374}" width="22" height="12" fill="${C.tealDark}"/>` + t(640, dy + 385, 'new strand', { size: 16 });
  const yy = Math.max(y, 560);
  const f = footer(yy + 6, ['Semi-conservative: each new molecule keeps one original strand.']);
  b += f.svg;
  return svg(W, Math.round(yy + 6 + f.h + 30), 'DNA replication in order', b);
}

export const figures = [
  { name: '01-dna-replication', after: '## DNA replication: who does what', svg: fig(),
    alt: 'Five numbered steps: helicase unwinds the double helix; helicase breaks hydrogen bonds between complementary bases so the strands separate; free DNA nucleotides pair with exposed bases on both template strands; DNA polymerase joins adjacent nucleotides by condensation, forming phosphodiester bonds; two molecules form, each with one original and one new strand. A diagram shows a parent double strand giving two new molecules, each made of one original strand and one new strand.',
    caption: 'Replication in order: helicase unwinds, nucleotides pair, DNA polymerase joins; each new molecule keeps one original strand.' },
];
