// Cambridge 9700 16.1: the eight stages of meiosis (from the revision notes' table).
import { rowsFig, fig } from '../cambridge-a-bio-helpers.mjs';
export const slug = 'cambridge-a-level-biology-9700-passage-of-information-from-parents-to-offspring-cambridge';
const I = '#dce9e7', II = '#f2e7b8';
export const figures = [
  fig('01-eight-stages-of-meiosis', '## Meiosis stage by stage',
    rowsFig('The eight stages of meiosis', [
      { head: 'Prophase I', text: 'Homologues pair (bivalents); crossing over at chiasmata; envelope breaks down; spindle forms.', fill: I },
      { head: 'Metaphase I', text: 'Bivalents on the equator; random orientation.', fill: I },
      { head: 'Anaphase I', text: 'Homologous chromosomes separate to opposite poles; centromeres intact.', fill: I },
      { head: 'Telophase I', text: 'Nuclear envelopes may re-form; cytokinesis gives two haploid cells.', fill: I },
      { head: 'Prophase II', text: 'Chromosomes condense; new spindles form.', fill: II },
      { head: 'Metaphase II', text: 'Single chromosomes on the equator; random orientation of chromatids.', fill: II },
      { head: 'Anaphase II', text: 'Centromeres divide; sister chromatids separate.', fill: II },
      { head: 'Telophase II', text: 'Nuclear envelopes re-form; cytokinesis gives four haploid cells.', fill: II },
    ], { per: 4, size: 15, gapX: 30, foot: 'Blue-green boxes: meiosis I. Yellow boxes: meiosis II.' }),
    'Eight boxes in two rows run in order. Meiosis I: prophase I, where homologues pair as bivalents, crossing over happens at chiasmata, the nuclear envelope breaks down and the spindle forms; metaphase I, with bivalents on the equator and random orientation; anaphase I, where homologous chromosomes separate to opposite poles with centromeres intact; telophase I, where nuclear envelopes may re-form and cytokinesis gives two haploid cells. Meiosis II: prophase II, where chromosomes condense and new spindles form; metaphase II, with single chromosomes on the equator and random orientation of chromatids; anaphase II, where centromeres divide and sister chromatids separate; telophase II, where nuclear envelopes re-form and cytokinesis gives four haploid cells.',
    'Meiosis I separates homologous chromosomes; meiosis II separates sister chromatids.'),
];
