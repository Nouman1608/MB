// Cambridge 9700 5.2: the four stages of mitosis (from the revision notes' grid).
import { rowsFig, fig } from '../cambridge-a-bio-helpers.mjs';
export const slug = 'cambridge-a-level-biology-9700-chromosome-behaviour-in-mitosis';
export const figures = [
  fig('01-four-stages-of-mitosis', '## 5.2.1 Following each structure through mitosis',
    rowsFig('The four stages of mitosis', [
      { head: 'Prophase', text: 'Chromosomes condense; two sister chromatids joined at the centromere. Nuclear envelope breaks down at the end. Spindle forms.' },
      { head: 'Metaphase', text: 'Chromosomes line up on the equator. Spindle microtubules attach to each centromere.' },
      { head: 'Anaphase', text: 'Centromeres divide; sister chromatids pulled to opposite poles, centromere first (V-shapes). Attached microtubules shorten.' },
      { head: 'Telophase', text: 'Chromosomes reach the poles and uncoil. Nuclear envelope re-forms around each set. Spindle breaks down.' },
    ], { per: 2, size: 18, sub: 'Mnemonic: Please Make A Tea (prophase, metaphase, anaphase, telophase)' }),
    'Four boxes in order, linked by arrows: prophase, where chromosomes condense as two sister chromatids joined at the centromere, the nuclear envelope breaks down at the end and the spindle forms; metaphase, where chromosomes line up on the equator and spindle microtubules attach to each centromere; anaphase, where centromeres divide and sister chromatids are pulled to opposite poles centromere first as V-shapes while attached microtubules shorten; telophase, where chromosomes reach the poles and uncoil, the nuclear envelope re-forms around each set and the spindle breaks down.',
    'Mitosis runs prophase, metaphase, anaphase, telophase.'),
];
