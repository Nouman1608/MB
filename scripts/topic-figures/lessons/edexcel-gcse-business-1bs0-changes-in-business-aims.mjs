import { compose, table } from '../edexcel-gcse-business-helpers.mjs';
export const slug = 'edexcel-gcse-business-1bs0-changes-in-business-aims';
export const needs = ['Market conditions', 'Technology', 'Performance', 'Legislation', 'Internal reasons', 'New owner or manager'];
export const figures = [{
  name: '01-five-reasons', after: '## Why aims and objectives change: the five reasons',
  svg: compose('Five reasons aims and objectives change', [
    table({ head: ['Reason', 'Typical triggers'], cols: [1, 2.4], rows: [
      ['Market conditions', 'New rivals; rising or falling demand; changing tastes'],
      ['Technology', 'Online selling; automation; products made out of date'],
      ['Performance', 'Profit rising or falling; objectives met early or missed'],
      ['Legislation', 'New costs (for example, wages); restrictions or bans'],
      ['Internal reasons', 'New owner or manager; owner retiring; lack of finance or skills'],
    ] }),
  ]),
  alt: 'Table of the five reasons aims and objectives change, with typical triggers. Market conditions: new rivals, rising or falling demand, changing tastes. Technology: online selling, automation, products made out of date. Performance: profit rising or falling, objectives met early or missed. Legislation: new costs, restrictions or bans. Internal reasons: new owner or manager, owner retiring, lack of finance or skills.',
  caption: 'The five reasons in the specification and the typical triggers for each.',
}];
