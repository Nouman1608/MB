import { one, table, steps, band, cols, down, gap, box, C } from '../english-urdu-helpers.mjs';
import { t, tl, arrow } from '../style.mjs';

export const slug = 'oxfordaqa-igcse-english-language-9270-brief-and-visual-texts';
export const notesAfter = '## The five-layer method';
export const figures = one('01-five-layers', 'Reading a visual text in five layers', 'Work down the list; each layer can give a point', [
  steps([
    { title: 'Salience', text: 'What do I see first? (often the main message)' },
    { title: 'Composition', text: 'Where are things placed? Foreground, background, empty space?' },
    { title: 'Gaze and angle', text: 'Does the figure look at me? Is the camera high or low?' },
    { title: 'Colour, light, typography', text: 'What stands out, and what does it suggest?' },
    { title: 'Image and words', text: 'Does the caption fix or change the meaning of the image?' },
  ], { size: 21 }),
  gap(18),
  band([{ b: 'Evidence: describe precisely' }, 'position, size, colour, gaze, expression']),
], {
  after: '## A method for visual texts: five layers',
  alt: 'Five layers for analysing a visual text in order: salience, composition, gaze and angle, colour, light and typography, and image with words. Evidence is given by describing position, size, colour, gaze and expression precisely.',
  caption: 'Five layers of questions to ask of an image.',
});
