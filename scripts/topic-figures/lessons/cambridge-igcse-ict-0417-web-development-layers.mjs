import { fig, tableBody } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-web-development-layers';
export const figures = [fig({
  name: '01-three-layers', after: '## How the layers fit together',
  title: 'The three layers side by side',
  alt: 'A table comparing the content, presentation and behaviour layers. The question each answers: what is on the page, how does it look, what does it do. Language: HTML, CSS, a scripting language such as JavaScript. Examples: content has headings, paragraphs, lists, tables, images, video, sound, hyperlinks, title and metatags; presentation has fonts, colours, backgrounds, borders, alignment and sizes; behaviour has pop-up messages, form checks, image changes on mouse-over and show or hide menus. Usually stored in the .html file, an attached .css file, and a script file or script element. Built in the 0417 practical: content yes (21.2), presentation yes (21.3), behaviour no, know and understand only.',
  caption: 'Content, presentation and behaviour layers: question, language, examples and where each is stored.',
}, () => tableBody([150, 240, 240, 230], ['', 'Content', 'Presentation', 'Behaviour'], [
  ['Question it answers', 'What is on the page?', 'How does it look?', 'What does it do?'],
  ['Language', 'HTML', 'CSS', 'Scripting language (for example JavaScript)'],
  ['Examples', 'Headings, paragraphs, lists, tables, images, video, sound, hyperlinks, title, metatags', 'Fonts, colours, backgrounds, borders, alignment, sizes', 'Pop-up messages, form checks, image changes on mouse-over, show/hide menus'],
  ['Usually stored in', 'The .html file', 'An attached .css file', 'A script file or script element'],
  ['Built in the 0417 practical?', 'Yes (21.2)', 'Yes (21.3)', 'No: know and understand only'],
], { size: 15 }))];
