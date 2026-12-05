import { fig, tableBody } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-output-the-presentation-t19';
export const figures = [fig({
  name: '01-print-layouts', after: '## Printing the presentation',
  title: 'Three ways to print a presentation',
  alt: 'A table of three print layouts. Full page slides: 1 slide per page, full size, for checking work, display and evidence, typically landscape. Presenter notes: 1 slide with notes beneath, for the speaker, typically portrait. Handouts: several slides per page, commonly 1, 2, 3, 4, 6 or 9, for the audience, typically portrait.',
  caption: 'Full page slides, presenter notes and handouts: slides per page, who each is for, and typical orientation.',
}, () => tableBody([220, 240, 250, 150], ['Layout', 'Slides per page', 'Who it is for', 'Typical orientation'], [
  ['Full page slides', '1, full size', 'Checking work, display, evidence', 'Landscape'],
  ['Presenter notes', '1, with notes beneath', 'The speaker', 'Portrait'],
  ['Handouts', 'Several (commonly 1, 2, 3, 4, 6 or 9)', 'The audience', 'Portrait'],
], { size: 17 }))];
