// Cambridge 9700 11.1: primary immune response, cell by cell (from the revision notes' table).
import { rowsFig, fig } from '../cambridge-a-bio-helpers.mjs';
export const slug = 'cambridge-a-level-biology-9700-the-immune-system';
export const figures = [
  fig('01-primary-immune-response', '## The primary immune response',
    rowsFig('Primary immune response: cell by cell', [
      { head: '1. Macrophage', text: 'Engulfs the pathogen; presents antigen.' },
      { head: '2. T-helper', text: 'Complementary receptor binds antigen (clonal selection).' },
      { head: '3. T-helper', text: 'Divides by mitosis (clonal expansion); releases cytokines.' },
      { head: '4. B-lymphocyte', text: 'Matching B cell (has bound antigen) is stimulated by cytokines; divides by mitosis.' },
      { head: '5. Plasma cell', text: 'Differentiates from B cells; secretes antibodies.'  },
      { head: '6. T-killer', text: 'Activated by cytokines; kills infected body cells showing the antigen.' },
      { head: '7. Memory cells', text: 'Memory B and T cells form from the clones and remain long term.' },
    ], { per: 4, size: 15, gapX: 30, sub: 'Main cells of the response (steps 5 and 6 happen at about the same time)' }),
    'Seven boxes in order: 1 a macrophage engulfs the pathogen and presents antigen; 2 a T-helper cell with a complementary receptor binds the antigen, which is clonal selection; 3 the T-helper cell divides by mitosis, which is clonal expansion, and releases cytokines; 4 the matching B-lymphocyte that has bound antigen is stimulated by cytokines and divides by mitosis; 5 plasma cells differentiate from B cells and secrete antibodies; 6 T-killer cells are activated by cytokines and kill infected body cells showing the antigen; 7 memory B and T cells form from the clones and remain long term.',
    'The primary immune response runs from macrophage to plasma cells, T-killer cells and memory cells.'),
];
