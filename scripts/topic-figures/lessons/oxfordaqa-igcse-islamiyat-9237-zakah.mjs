import { sequence } from '../islamiyat-helpers.mjs';
export const slug = 'oxfordaqa-igcse-islamiyat-9237-zakah';
export const figures = [{
  name: '01-calculating-zakah', after: '## Worked example: calculating Zakah', notesAfter: '## Quick calculation method',
  svg: sequence('Working out Zakah on wealth', {
    sub: 'Wealth held for one full lunar year (hawl)', numbered: true,
    items: [
      { head: 'Add up qualifying wealth', text: 'Example: 9,500' },
      { head: 'Subtract debts due now', text: '9,500 minus 500 = 9,000' },
      { head: 'Compare with the Nisaab', text: 'Zakah is due if the wealth is at or above it' },
      { head: 'Multiply by 0.025 (2.5 per cent)', text: '9,000 x 0.025 = 225' },
    ],
    note: 'Crops (Ushr) differ: 10 per cent if watered naturally, 5 per cent if irrigated at cost, paid at harvest.',
  }),
  alt: 'Four steps to calculate Zakah: add qualifying wealth (9,500), subtract debts (9,000), compare with the Nisaab, multiply by 0.025 (225). Ushr on crops is 10 or 5 per cent depending on watering.',
  caption: 'The calculation method, with the different rates for crops.',
}];
