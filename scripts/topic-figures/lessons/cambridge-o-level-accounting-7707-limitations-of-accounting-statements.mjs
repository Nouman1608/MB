// Figure for Cambridge O Level Accounting 7707, Limitations of accounting statements: historic cost, accounting policies and non-financial aspects.
import { C } from '../style.mjs';
import { fig, cards, note } from '../cambridge-o-level-accounting-helpers.mjs';

export const slug = 'cambridge-o-level-accounting-7707-limitations-of-accounting-statements';

export const figures = [
  { name: '01-three-limitations', after: '## Why statements have limits',
    svg: fig('Three limitations of accounting statements', [
      cards({ items: [
        { head: 'Historic cost', lines: ['Assets recorded at cost less depreciation, not current value', 'Old assets make the statement of financial position understate the business', 'Low book values make ROCE look higher', 'Rising prices make growth look larger than the real increase in business done'], fill: C.cream, edge: C.olive },
        { head: 'Accounting policies', lines: ['Depreciation method and rate', 'Useful life of assets', 'Inventory valuation', 'Allowance percentage', 'Limit for treating small items as expenses', 'Different reasonable choices give different profits from the same transactions'], fill: C.tealLight, edge: C.tealDark },
        { head: 'Non-financial aspects', lines: ['Skill of the workforce', 'Location of the business', 'Economic climate', 'Reputation, customer loyalty, competition, staff morale', 'Only items measurable in money are recorded'], fill: '#f3ddd0', edge: C.rust },
      ], size: 15, headSize: 18 }),
      note({ lines: ['Consistency keeps one business’s trend reliable, but two businesses may still use different policies.'], size: 16 }),
    ]),
    alt: 'Three limitations of accounting statements. Historic cost: assets are recorded at cost less depreciation, not current value; old assets make the statement of financial position understate the business; low book values make ROCE look higher; rising prices make growth look larger than the real increase in business done. Accounting policies: depreciation method and rate, useful life of assets, inventory valuation, the allowance percentage and the limit for treating small items as expenses; different reasonable choices give different profits from the same transactions. Non-financial aspects: skill of the workforce, location, economic climate, and also reputation, customer loyalty, competition and staff morale; only items measurable in money are recorded. Consistency keeps one business’s trend reliable, but two businesses may still use different policies.',
    caption: 'Three reasons accounting statements give an incomplete picture: historic cost, accounting policies and non-financial aspects.' },
];
