import { C, mk, finish, table } from '../aqa-gcse-business-helpers.mjs';
export const slug = 'aqa-gcse-business-8132-business-ownership';
export const figures = [];
const add = mk(figures);

// 01 Comparison grid
{
  const cols = [{ w: 120, head: '' }, { w: 180, head: 'Sole trader' }, { w: 180, head: 'Partnership' }, { w: 180, head: 'Ltd' }, { w: 180, head: 'Plc' }];
  const rows = [
    ['Control', 'Owner alone', 'Shared by partners', 'Directors and shareholders; founders can keep a majority', 'Directors answer to many shareholders'],
    ['Finance', 'Savings, loans, retained profit', "Partners' capital, loans", 'Private share sales, loans', 'Public share sales, loans'],
    ['Liability', 'Unlimited', 'Unlimited', 'Limited', 'Limited'],
    ['Profits', 'All to owner', 'Shared by agreement', 'Dividends or retained', 'Dividends or retained'],
  ];
  const fills = [null, null, [C.panel, '#f6e6da', '#f6e6da', C.tealLight, C.tealLight], null];
  const t = table(30, 100, cols, rows, { size: 15, fills });
  const ty = 100 + t.h + 30;
  add('01-ownership-grid',
    finish('Four legal structures compared', t.svg, ty, 'Always compare on the four issues, using case figures.', 'Control, sources of finance, liability and distribution of profits. Not-for-profit organisations reinvest any surplus in their cause.'),
    'A grid comparing sole trader, partnership, private limited company and public limited company on control, finance, liability and profits. Sole traders and partnerships have unlimited liability; ltd and plc companies have limited liability.',
    'Four of the legal structures compared on the specification\'s four issues: control, finance, liability and profits.',
    '## What the specification asks');
}
