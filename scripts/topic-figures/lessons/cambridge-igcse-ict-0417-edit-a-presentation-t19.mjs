import { fig, tableBody } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-edit-a-presentation-t19';
export const figures = [fig({
  name: '01-slide-operations', after: '## Slides: layout, insert, move, delete',
  title: 'What each slide action changes',
  alt: 'A table of four slide actions and their effect on slide count and numbering. Insert after slide n: count goes up by 1 and slides after n go up by 1. Delete slide n: count goes down by 1 and slides after n go down by 1. Move slide: count is the same and slides between the old and new position shift by 1. Hide slide: count is the same, numbering is unchanged and the slide is skipped only in the show.',
  caption: 'Insert, delete, move and hide: effect on the slide count and on slide numbers.',
}, () => tableBody([220, 180, 460], ['Action', 'Slide count', 'Numbering'], [
  ['Insert after slide n', '+1', 'Slides after n go up by 1'],
  ['Delete slide n', '−1', 'Slides after n go down by 1'],
  ['Move slide', 'Same', 'Slides between old and new position shift by 1'],
  ['Hide slide', 'Same', 'Unchanged; slide skipped only in the show'],
], { size: 19 }))];
