// Cambridge 9700 10.2 Antibiotics: penicillin in six steps (from the revision notes).
import { rowsFig, fig } from '../cambridge-a-bio-helpers.mjs';
export const slug = 'cambridge-a-level-biology-9700-antibiotics';
export const figures = [
  fig('01-penicillin-six-steps', '## How penicillin acts',
    rowsFig('Penicillin in six steps', [
      { head: '1. Bacterial wall', text: 'Peptidoglycan: polysaccharide chains joined by peptide cross-links.' },
      { head: '2. Growth', text: 'Enzymes break bonds in the wall; new chains are added.' },
      { head: '3. Sealing', text: 'Transpeptidases form new cross-links to seal the wall.' },
      { head: '4. Penicillin', text: 'Inhibits transpeptidases: no new cross-links.', fill: '#f6e3d4', edge: '#b5602e' },
      { head: '5. Weakening', text: 'Wall weakens at growth points while breaking enzymes keep working.' },
      { head: '6. Lysis', text: 'Water enters by osmosis and the cell bursts (osmotic lysis).', fill: '#f6e3d4', edge: '#b5602e' },
    ], { per: 3, foot: 'Only growing bacteria are killed; human cells (no wall) are unharmed.' }),
    'Six boxes in order show penicillin action: the bacterial wall is peptidoglycan with peptide cross-links; growth needs wall bonds broken and new chains added; transpeptidases seal the wall with new cross-links; penicillin inhibits transpeptidases so no new cross-links form; the wall weakens at growth points; water enters by osmosis and the cell bursts. Only growing bacteria are killed and human cells without a wall are unharmed.',
    'Penicillin stops new cross-links forming, so growing bacteria burst by osmotic lysis.'),
];
