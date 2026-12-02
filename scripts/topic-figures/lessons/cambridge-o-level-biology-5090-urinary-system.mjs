// Cambridge O Level Biology 5090 13.2: the order of the organs of the urinary system (lesson and notes agree).
import { C, hflow, SLUG } from '../cambridge-o-level-biology-helpers.mjs';
export const slug = SLUG + 'urinary-system';
export const figures = [{
  name: '01-urinary-organs', after: '## The organs of the urinary system',
  svg: hflow('Organs of the urinary system, in order', 'The route taken by urine', [
    { head: 'Kidneys (2)', body: 'Remove urea and excess salts and water from the blood as urine', fill: C.cream },
    { head: 'Ureters (2)', body: 'Carry urine from the kidneys to the bladder', fill: C.tealLight },
    { head: 'Bladder', body: 'Stores urine', fill: C.tealLight },
    { head: 'Urethra', body: 'Carries urine from the bladder out of the body', fill: '#d9ead3' },
  ], { W: 1200, gap: 44 }),
  alt: 'Four boxes joined by arrows from left to right showing the route of urine. Kidneys, two of them, remove urea and excess salts and water from the blood as urine. Ureters, two of them, carry urine from the kidneys to the bladder. The bladder stores urine. The urethra carries urine from the bladder out of the body.',
  caption: 'Urine flows from the kidneys through the ureters, bladder and urethra.',
}];
