// Cambridge 9700 19.2.3: gene therapy for SCID in four steps (from the revision notes).
import { rowsFig, fig } from '../cambridge-a-bio-helpers.mjs';
export const slug = 'cambridge-a-level-biology-9700-genetic-technology-applied-to-medicine-cambridge';
export const figures = [
  fig('01-scid-gene-therapy-steps', '## Gene therapy (19.2.3)',
    rowsFig('Gene therapy for SCID in four steps', [
      { head: '1. Remove', text: 'Remove bone marrow stem cells.' },
      { head: '2. Insert allele', text: 'Insert the normal ADA allele using a retrovirus or lentivirus vector.' },
      { head: '3. Grow and return', text: 'Grow the cells and return them.' },
      { head: '4. Lymphocytes', text: 'The stem cells give lymphocytes that make ADA.', fill: '#dce9e7' },
    ], { per: 2, size: 18,
      foot: 'Risk: the vector inserted near a cell-division gene caused leukaemia in some early trial patients.' }),
    'Four boxes in order: remove bone marrow stem cells; insert the normal ADA allele using a retrovirus or lentivirus vector; grow the cells and return them; the stem cells give lymphocytes that make ADA. A note gives the risk: the vector inserted near a cell-division gene caused leukaemia in some early trial patients.',
    'SCID gene therapy inserts a normal ADA allele into bone marrow stem cells.'),
];
