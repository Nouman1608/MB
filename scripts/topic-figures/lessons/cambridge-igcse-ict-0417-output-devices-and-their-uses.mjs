import { fig, tableBody } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-output-devices-and-their-uses';
export const figures = [fig({
  name: '01-printers', after: '## Printer comparison',
  title: 'Five hard copy devices compared',
  alt: 'A table of five hard copy devices with how each prints, what it is best for, its main advantage and main disadvantage: laser, inkjet, dot matrix, plotter and 3D printer.',
  caption: 'Laser, inkjet, dot matrix, plotter and 3D printer: how each works, best use, advantage and disadvantage.',
}, () => tableBody([130, 200, 190, 170, 170], ['Printer', 'How', 'Best for', 'Main advantage', 'Main disadvantage'], [
  ['Laser', 'Toner, charged drum, heat fuses', 'High-volume documents', 'Fast, low cost per page', 'Expensive to buy; ozone and toner particles'],
  ['Inkjet', 'Ink droplets sprayed from nozzles', 'Photos, low volume', 'Cheap to buy; good colour', 'High cost per page; slow; smudges'],
  ['Dot matrix', 'Pins strike inked ribbon (impact)', 'Multi-part forms; dirty or damp places', 'Prints copies at once; robust', 'Noisy, slow, low quality'],
  ['Plotter', 'Pen or large-format ink', 'Plans, maps, CAD drawings', 'Very large, precise output', 'Expensive, slow, large'],
  ['3D printer', 'Layers of plastic, resin or metal', 'Prototypes, prosthetics, parts', 'Custom one-off items without moulds', 'Slow; costly materials; misuse risks'],
], { size: 15 }))];
