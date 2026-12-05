import { fig, tableBody } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-navigation-t17';
export const figures = [fig({
  name: '01-delete-effects', after: '## Deleting bookmarks and hyperlinks',
  title: 'What happens to the text and the link',
  alt: 'A table of four deleting actions. Remove hyperlink: the text is still there as plain text and the link is gone. Delete the linked text: the text and the link are gone. Delete a bookmark: the text is still there and any link to it is broken. Delete bookmarked text: the text is gone, the bookmark is gone and links to it are broken.',
  caption: 'Deleting a link or a bookmark: what remains of the text, and of the link.',
}, () => tableBody([300, 260, 300], ['Action', 'Text afterwards', 'Link afterwards'], [
  ['Remove hyperlink', 'Still there, plain', 'Gone'],
  ['Delete the linked text', 'Gone', 'Gone'],
  ['Delete a bookmark', 'Still there', 'Any link to it is broken'],
  ['Delete bookmarked text', 'Gone', 'Bookmark gone; links to it broken'],
], { size: 20 }))];
