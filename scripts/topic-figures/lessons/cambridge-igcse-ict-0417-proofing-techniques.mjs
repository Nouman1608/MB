import { fig, tableBody } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-proofing-techniques';
export const figures = [fig({
  name: '01-verification-methods', after: '## Verification: the idea',
  title: 'Visual checking and double data entry',
  alt: 'A table comparing visual checking and double data entry. Who compares: a person, or the computer. Speed and cost: quick and cheap, or about twice the entry time. Best for: small amounts of data and reading back to a customer, or large volumes of important data and confirm password boxes. Misses: errors the checker overlooks, or the same error made in both entries and errors on the source.',
  caption: 'Visual checking compared with double data entry.',
}, () => tableBody([190, 330, 340], ['', 'Visual checking', 'Double data entry'], [
  ['Who compares', 'A person', 'The computer'],
  ['Speed and cost', 'Quick, cheap', 'About twice the entry time'],
  ['Best for', 'Small amounts of data; reading back to a customer', 'Large volumes of important data; "confirm password" boxes'],
  ['Misses', 'Errors the checker overlooks', 'The same error made in both entries; errors on the source'],
], { size: 18 }))];
