// Figure for OxfordAQA A-level Biology 9610 HIV (3.2.4): the replication cycle in seven steps.
import { C, svg, t, arrow } from '../style.mjs';
import { note } from '../shapes.mjs';
import { wbox } from './_oaqa-bio-helpers.mjs';

export const slug = 'oxfordaqa-a-level-biology-9610-hiv-as-an-example-of-a-human-disease-caused-by-a-virus';
const W = 900;

function fig() {
  const o = [];
  const steps = [
    ['1 Binding', 'Glycoproteins bind to CD4 receptors on a helper T-cell', ['Glycoproteins']],
    ['2 Entry', 'Envelope fuses with the cell membrane; RNA and enzymes released', ['Envelope']],
    [['3 Reverse','transcription'], 'Viral RNA used as a template to make double-strand DNA', ['Reverse transcriptase']],
    ['4 Integration', 'Viral DNA inserted into a host chromosome', ['Integrase']],
    ['5 Transcription', 'Viral DNA may be transcribed to give viral RNA', ['Host enzymes']],
    ['6 Translation', 'Viral proteins made on host ribosomes; long chains cut to size', ['Host ribosomes;','protease']],
    [['7 Assembly','and release'], 'RNA, enzymes and proteins packaged; particles leave with host membrane as envelope', ['Capsid proteins;','host membrane']],
  ];
  const w = 190, gap = 20, h = 215;
  steps.forEach(([hd, body, who], i) => {
    const row = i < 4 ? 0 : 1, col = i < 4 ? i : i - 4;
    const x = 40 + col * (w + gap), y = 100 + row * (h + 50);
    const fill = [C.tealLight, C.cream, '#dfe9f6', '#f6e3d6'][i % 4], edge = [C.tealDark, C.olive, C.blue, C.rust][i % 4];
    wbox(o, x, y, w, h - 46, hd, body, 21, fill, edge, { size: 15 });
    who.forEach((l, k) => o.push(t(x + w / 2, y + h - 8 - (who.length - 1 - k) * 18, l, { size: 14, weight: 700, anchor: 'middle', fill: edge })));
    if (col < (row === 0 ? 3 : 2)) o.push(arrow(x + w + 1, y + 90, x + w + gap - 1, y + 90, { w: 3 }));
  });
  const n = note(40, 100 + 2 * (h + 50) - 10, 820, [
    'Why the order matters',
    ['Only DNA can be integrated and transcribed by the host, so RNA is reverse-transcribed first.', { fill: C.tealDark }],
    'Integrated DNA is copied with the host chromosomes and can stay unexpressed.',
  ]);
  o.push(n.svg);
  return svg(W, 100 + 2 * (h + 50) - 10 + n.height + 40, 'HIV replication in seven steps', o.join('\n'));
}

export const figures = [
  { name: '01-replication-cycle', after: '## Why each step happens as it does', svg: fig(),
    alt: 'Seven numbered boxes show HIV replication, each with the enzyme or part involved. 1 Binding: glycoproteins bind to CD4 receptors on a helper T-cell. 2 Entry: the envelope fuses with the cell membrane and the RNA and enzymes are released. 3 Reverse transcription: reverse transcriptase makes double-strand DNA from viral RNA. 4 Integration: integrase inserts the viral DNA into a host chromosome. 5 Transcription: host enzymes may transcribe the viral DNA to viral RNA. 6 Translation: host ribosomes make viral proteins and protease cuts long chains to size. 7 Assembly and release: particles leave taking host membrane as their envelope. A panel says only DNA can be integrated and transcribed by the host, so RNA is reverse-transcribed first.',
    caption: 'The seven steps of HIV replication, with the enzyme or part that carries out each one.' },
];



