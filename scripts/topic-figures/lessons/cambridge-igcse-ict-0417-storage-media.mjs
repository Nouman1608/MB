import { fig, tableBody } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-storage-media';
export const figures = [fig({
  name: '01-optical-discs', after: '## Optical media',
  title: 'CD, DVD and Blu-ray compared',
  alt: 'A table of three optical discs. CD: red laser, about 700 MB single-layer, music and small data. DVD: red laser with a shorter wavelength than CD, about 4.7 GB, standard-definition films and software. Blu-ray: blue-violet laser, about 25 GB, high-definition films, games and large backups.',
  caption: 'Laser, approximate single-layer capacity and typical use of CD, DVD and Blu-ray discs.',
}, () => tableBody([140, 290, 190, 240], ['Disc', 'Laser', 'Approximate single-layer capacity', 'Typical use'], [
  ['CD', 'Red', '700 MB', 'Music, small data'],
  ['DVD', 'Red (shorter wavelength than CD)', '4.7 GB', 'Standard-definition films, software'],
  ['Blu-ray', 'Blue-violet', '25 GB', 'High-definition films, games, large backups'],
], { size: 18 }))];
