// Cambridge IGCSE Biology 0610 9.2: vessels attached to each chamber of the heart.
import { C, grid, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'heart';
export const facts = ['right atrium', 'left atrium', 'right ventricle', 'left ventricle', 'vena cava', 'pulmonary artery', 'pulmonary vein', 'aorta'];
export const figures = [{
  name: '01-vessels', after: '## Arteries, veins and the heart (9.2.2)',
  svg: grid('Vessels attached to the heart', 'Arteries carry blood away from the heart; veins carry it back',
    ['Chamber', 'Vessel', 'Artery or vein', 'Blood'],
    [['Right atrium', 'Vena cava (in)', 'Vein', 'Deoxygenated'],
     ['Right ventricle', 'Pulmonary artery (out)', 'Artery', 'Deoxygenated'],
     ['Left atrium', 'Pulmonary vein (in)', 'Vein', 'Oxygenated'],
     ['Left ventricle', 'Aorta (out)', 'Artery', 'Oxygenated']],
    [220, 300, 190, 190], { W: 960, size: 20 }),
  alt: 'A table of the vessels attached to the heart. The right atrium receives the vena cava, a vein carrying deoxygenated blood. The right ventricle sends blood out through the pulmonary artery, an artery carrying deoxygenated blood. The left atrium receives the pulmonary vein, a vein carrying oxygenated blood. The left ventricle sends blood out through the aorta, an artery carrying oxygenated blood.',
  caption: 'Arteries carry blood away from the heart and veins carry it back; the name does not depend on oxygen content.',
}];
