import { fig, tableBody } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-direct-data-entry-and-associated-devices';
export const figures = [fig({
  name: '01-seven-devices', after: '## Comparing the devices',
  title: 'The seven direct data entry devices',
  alt: 'A table of seven devices with how each reads data and example uses: magnetic stripe reader, chip and PIN reader, RFID reader, OMR, OCR, bar code reader and QR scanner.',
  caption: 'Seven direct data entry devices: how each reads data and where it is used.',
}, () => tableBody([200, 360, 300], ['Device', 'How it reads data', 'Example uses'], [
  ['Magnetic stripe reader', 'Card swiped; the stripe holds a small amount of data', 'Hotel key cards, membership and library cards'],
  ['Chip and PIN reader', 'Card inserted; chip read; PIN typed on a keypad and checked', 'Shop payments, cash machines'],
  ['RFID reader', 'Radio waves read a tag (microchip and antenna)', 'Stock and parcel tracking, access cards, road tolls'],
  ['OMR', 'Detects marks in fixed positions on a designed form', 'Multiple-choice answer sheets, lottery tickets, surveys'],
  ['OCR', 'Software converts an image of text into editable text', 'Digitising printed documents, number plate recognition'],
  ['Bar code reader', 'Light reflected from lines of varying width gives a number used to look up a database record', 'Checkouts and stock control, libraries, parcels'],
  ['QR scanner', 'Two-dimensional square pattern read by scanners or phone cameras', 'Web links on posters and menus, e-tickets, payments'],
], { size: 16 }))];
