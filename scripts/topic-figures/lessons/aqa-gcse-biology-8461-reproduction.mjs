// AQA GCSE Biology 4.6.1.2: meiosis in four steps (notes).
import { C } from '../style.mjs';
import { hflow } from '../aqa-gcse-biology-helpers.mjs';
export const slug = 'aqa-gcse-biology-8461-reproduction';
export const figures = [{
  name: '01-meiosis-steps', after: '## 4.6.1.2 Meiosis',
  svg: hflow('Meiosis in four steps', 'Meiosis makes gametes for sexual reproduction', [
    { head: '1. Genetic information is copied', fill: C.tealLight },
    { head: '2. The cell divides twice', fill: C.tealLight },
    { head: '3. Four gametes are made', body: 'Each has a single set of chromosomes', fill: C.cream },
    { head: '4. All the gametes are genetically different', fill: C.cream },
  ], { W: 1100, foot: [{ head: 'After meiosis', body: 'Fertilisation restores the full number of chromosomes, then mitosis makes more cells, and the cells differentiate.' }] }),
  alt: 'Four boxes joined by arrows from left to right. One, genetic information is copied. Two, the cell divides twice. Three, four gametes are made, each with a single set of chromosomes. Four, all the gametes are genetically different. A note below says that fertilisation restores the full number of chromosomes, then mitosis makes more cells and the cells differentiate.',
  caption: 'Meiosis: one cell divides twice to make four genetically different gametes.',
}];
