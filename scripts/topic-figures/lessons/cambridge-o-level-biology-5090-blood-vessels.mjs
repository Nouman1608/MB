// Cambridge O Level Biology 5090 9.3: where the named vessels carry blood (notes and lesson agree on these ends).
import { C, eqrows, SLUG } from '../cambridge-o-level-biology-helpers.mjs';
export const slug = SLUG + 'blood-vessels';
const row = (label, from, to) => ({ label, fill: C.teal, steps: [{ head: from, fill: C.cream }, { head: to, fill: '#d9ead3' }] });
export const figures = [{
  name: '01-named-vessels', after: '## The main vessels',
  svg: eqrows('Where the main vessels carry blood', 'Arrows show the direction of blood flow', [
    row('Aorta', 'Left ventricle', 'Body'),
    row('Vena cava', 'Body', 'Right atrium'),
    row('Pulmonary artery', 'Heart', 'Lungs'),
    row('Pulmonary vein', 'Lungs', 'Heart'),
    row('Hepatic portal vein', 'Gut', 'Liver'),
  ], { W: 960, labelW: 270, gap: 90, heads: ['Vessel', 'From', 'To'] }),
  alt: 'Five rows, each naming a vessel and showing the direction of blood flow with an arrow. Aorta: from the left ventricle to the body. Vena cava: from the body to the right atrium. Pulmonary artery: from the heart to the lungs. Pulmonary vein: from the lungs to the heart. Hepatic portal vein: from the gut to the liver.',
  caption: 'Each vessel is named by the direction of flow, not by its oxygen content.',
}];
