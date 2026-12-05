// Cambridge IGCSE Biology 0610 16.5: the menstrual cycle in a typical 28-day cycle (Core).
import { C, grid, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'sex-hormones-in-humans';
export const facts = ['menstruation', 'ovulation', 'corpus luteum', 'follicle', '28'];
export const figures = [{
  name: '01-menstrual-cycle', after: '## The menstrual cycle (Core)',
  svg: grid('The menstrual cycle', 'Day 1 is the first day of menstruation; a typical cycle is about 28 days, but real cycles vary',
    ['Days', 'Ovary', 'Uterus lining'],
    [['1–5', 'Follicle starts developing; egg matures', 'Menstruation: lining breaks down and is lost'],
     ['6–13', 'Follicle grows', 'Lining repairs and thickens'],
     ['About 14', 'Ovulation: egg released into the oviduct', 'Thick'],
     ['15–28', 'Corpus luteum forms', 'Lining maintained for implantation'],
     ['End of cycle', 'Corpus luteum breaks down (no pregnancy)', 'Lining breaks down; new cycle begins']],
    [150, 400, 350], { W: 960, size: 19 }),
  alt: 'A table of the menstrual cycle, with day 1 as the first day of menstruation. Days 1 to 5: a follicle starts developing in the ovary and an egg matures; the lining of the uterus breaks down and is lost in menstruation. Days 6 to 13: the follicle grows and the lining repairs and thickens. About day 14: ovulation, when an egg is released into the oviduct, and the lining is thick. Days 15 to 28: the corpus luteum forms and the lining is maintained for implantation. At the end of the cycle, if there is no pregnancy, the corpus luteum breaks down and the lining breaks down so a new cycle begins.',
  caption: 'In a typical 28-day cycle an egg is released about day 14 and the uterus lining is lost if there is no pregnancy.',
}];
