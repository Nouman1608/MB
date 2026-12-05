import { fig, tableBody } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-audience-appreciation';
export const figures = [fig({
  name: '01-purpose-features', after: '## Audience and purpose work together',
  title: 'Purpose shapes the design',
  alt: 'A table of four purposes with their key features. Inform: clear headings, short sections, tables and charts, neutral tone. Instruct: numbered steps, one action per step, screenshots. Persuade: headline, images, benefits, call to action. Entertain: images, colour, sound or animation, lively style.',
  caption: 'Key features for each purpose. The same audience with a different purpose needs a different solution.',
}, () => tableBody([200, 660], ['Purpose', 'Key features'], [
  ['Inform', 'Clear headings, short sections, tables and charts, neutral tone'],
  ['Instruct', 'Numbered steps, one action per step, screenshots'],
  ['Persuade', 'Headline, images, benefits, call to action'],
  ['Entertain', 'Images, colour, sound or animation, lively style'],
], { size: 19 }))];
