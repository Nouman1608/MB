import { fig, tableBody } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-recognition-systems';
export const figures = [fig({
  name: '01-biometrics', after: '## Biometric recognition',
  title: 'Biometric methods compared',
  alt: 'A table of six biometric methods with a key strength and a key weakness. Face: no contact and quick; affected by lighting, glasses, masks and ageing. Iris: very accurate and works with glasses; expensive. Retina: very accurate and hard to fake; intrusive and slow. Finger or thumb: cheap and quick; cuts, dirt and worn skin. Hand: easy to use; large scanner and less unique. Voice: works over the phone; colds, noise and recordings.',
  caption: 'Face, iris, retina, finger or thumb, hand and voice recognition: key strength and key weakness.',
}, () => tableBody([200, 330, 330], ['Method', 'Key strength', 'Key weakness'], [
  ['Face', 'No contact, quick', 'Lighting, glasses, masks, ageing'],
  ['Iris', 'Very accurate; works with glasses', 'Expensive'],
  ['Retina', 'Very accurate; hard to fake', 'Intrusive and slow'],
  ['Finger, thumb', 'Cheap, quick', 'Cuts, dirt, worn skin'],
  ['Hand', 'Easy to use', 'Large scanner; less unique'],
  ['Voice', 'Works over the phone', 'Colds, noise, recordings'],
], { size: 19 }))];
