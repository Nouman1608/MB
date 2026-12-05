import { fig, tableBody } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-create-a-web-page';
export const figures = [fig({
  name: '01-head-elements', after: '## The head section in detail',
  title: 'What goes in the head section',
  alt: 'A table of eight head elements with an example tag and its function: title shown on the browser tab; stylesheet links attach the presentation layer and later ones take priority; charset defines the character set; description is a summary for search engines; keywords are words for search engines to match; author names the author; viewport makes the page display on all devices; default target makes all links open in a new window unless stated.',
  caption: 'Head elements, an example tag for each, and what each does.',
}, () => tableBody([150, 450, 260], ['Element', 'Example', 'Function'], [
  ['Title', '<title>Hillside Library</title>', 'Shown on the browser tab'],
  ['Stylesheets', '<link rel="stylesheet" href="base.css"> then href="local.css"', 'Attach the presentation layer; later ones take priority'],
  ['charset', '<meta charset="UTF-8">', 'Defines the character set'],
  ['description', '<meta name="description" content="...">', 'Summary for search engines'],
  ['keywords', '<meta name="keywords" content="...">', 'Words for search engines to match'],
  ['author', '<meta name="author" content="...">', 'Names the author'],
  ['viewport', '<meta name="viewport" content="width=device-width, initial-scale=1.0">', 'Makes the page display on all devices'],
  ['Default target', '<base target="_blank">', 'All links open in a new window unless stated'],
], { size: 16 }))];
