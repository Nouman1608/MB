// Cambridge O Level Biology 5090 14.2: responses when hot and when cold (lesson and notes agree). Parallel responses, not steps.
import { C, fork, SLUG } from '../cambridge-o-level-biology-helpers.mjs';
export const slug = SLUG + 'temperature-control';
export const figures = [{
  name: '01-hot-and-cold', after: '### Reduced sweating',
  svg: fork('Responses to a change in body temperature', 'Negative feedback returns the temperature to about 37 degrees Celsius',
    { head: 'Temperature changes', body: 'Receptors detect it; the hypothalamus is the control centre', fill: C.cream },
    [
      { head: 'Too hot: lose heat', fill: '#f1d3c3', body: ['More sweat; evaporation cools the skin', 'Vasodilation: more blood near the surface', 'Hair erector muscles relax: hairs flat, less insulation'] },
      { head: 'Too cold: conserve and make heat', fill: C.tealLight, body: ['Little or no sweat', 'Vasoconstriction: less blood near the surface', 'Hair erector muscles contract: hairs upright, more insulation', 'Shivering: respiration releases heat'] },
    ], { W: 1060, size: 18, srcW: 520 }),
  alt: 'A box says temperature changes: receptors detect it and the hypothalamus is the control centre. Two arrows lead to two sets of responses, one for too hot and one for too cold. Within each set the responses happen together. Too hot, to lose heat: more sweat, with evaporation cooling the skin; vasodilation, with more blood near the surface; hair erector muscles relax so hairs lie flat and give less insulation. Too cold, to conserve and make heat: little or no sweat; vasoconstriction, with less blood near the surface; hair erector muscles contract so hairs are upright and give more insulation; shivering, in which respiration releases heat.',
  caption: 'When hot, the body loses heat; when cold, it conserves heat and makes more.',
}];
