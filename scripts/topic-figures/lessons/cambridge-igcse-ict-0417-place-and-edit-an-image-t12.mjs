import { fig, C, T, tableBody } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-place-and-edit-an-image-t12';
export const figures = [fig({
  name: '01-crop-rotate-flip', after: '## Cropping',
  title: 'Crop, rotate and flip',
  alt: 'A table of five edits. Crop: edges removed, the remaining part keeps its scale; crop first then resize. Rotate 90 degrees: the image turns and width and height swap; check margins afterwards. Rotate by other angles: the image tilts; enter the exact angle. Flip horizontally: left and right swap, with a vertical mirror line; text becomes mirror writing. Flip vertically: top and bottom swap, with a horizontal mirror line; left and right stay in place. Rotate 180 degrees equals flip horizontally plus flip vertically.',
  caption: 'Crop, rotate and flip: what changes and what to watch for. Rotate 180° = flip horizontally + flip vertically.',
}, () => {
  const t = tableBody([210, 340, 310], ['Edit', 'What changes', 'Watch for'], [
    ['Crop', 'Edges removed; remaining part keeps its scale', 'Crop first, then resize to the final size'],
    ['Rotate 90°', 'Image turns; width and height swap', 'Check margins afterwards'],
    ['Rotate by other angles', 'Image tilts', 'Enter the exact angle'],
    ['Flip horizontally', 'Left and right swap (vertical mirror line)', 'Text becomes mirror writing'],
    ['Flip vertically', 'Top and bottom swap (horizontal mirror line)', 'Left and right stay in place'],
  ], { size: 17 });
  const y = t.h + 34;
  return { svg: t.svg + T(450, y, 'Rotate 180° = flip horizontally + flip vertically', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }), h: y + 8 };
})];
