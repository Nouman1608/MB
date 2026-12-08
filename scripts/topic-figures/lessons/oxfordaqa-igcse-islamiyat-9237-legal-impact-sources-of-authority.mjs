import { sequence } from '../islamiyat-helpers.mjs';
export const slug = 'oxfordaqa-igcse-islamiyat-9237-legal-impact-sources-of-authority';
export const figures = [{
  name: '01-order-of-payment', after: '## Islamic wills (*wasiyyah*)', notesAfter: '## Islamic wills (wasiyyah)',
  svg: sequence('An estate: the order of payment', {
    sub: 'Worked example: £144,000 left after funeral costs and debts', numbered: true,
    items: [
      { head: 'Funeral costs and debts', text: 'Paid first' },
      { head: 'The will: up to one-third', text: ['Sunni rule: not to an heir', 'Ja\'fari law allows a bequest to an heir within the one-third', 'Here one-third to charity: £48,000'] },
      { head: 'Fixed shares (faraid) from the £96,000 left', text: ['Wife (one-eighth): £12,000', 'Son (two parts): £56,000', 'Daughter (one part): £28,000'] },
    ],
    note: 'Check: £48,000 + £12,000 + £56,000 + £28,000 = £144,000',
  }),
  alt: 'Order of payment from an estate: funeral costs and debts, then a will of up to one-third (Sunni rule: not to an heir; Ja\'fari law allows it), then fixed shares. Example of £144,000: £48,000 to charity, £12,000 to the wife, £56,000 to the son and £28,000 to the daughter.',
  caption: 'Debts, then the will, then fixed shares, with the worked example for a wife, son and daughter.',
}];
