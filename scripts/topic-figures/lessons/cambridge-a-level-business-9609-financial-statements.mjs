import { make, C, svg, box, tx, ln, strip, wrap, lines, LH } from '../cambridge-a-business-helpers.mjs';
const m = make('cambridge-a-level-business-9609-financial-statements');
export const slug = m.slug;
export const figures = m.figures;

{
  const y0 = 100, pw = 415, rowH = 40;
  const panelH = 90 + 9 * rowH + 18 + 10;
  const panelFor = (x, head, sub, rows) => {
    let s = box(x, y0, pw, panelH, C.panel, C.panelEdge);
    s += tx(x + 20, y0 + 36, head, { size: 20, weight: 700 });
    s += lines(x + 20, y0 + 62, wrap(sub, pw - 40, 15), { size: 15, fill: C.muted });
    let y = y0 + 90 + 10;
    rows.forEach(([text, bold, subtext]) => {
      s += ln(x + 16, y - 6, x + pw - 16, y - 6, { color: C.panelEdge, w: 1.2 });
      s += tx(x + 22, y + 22, text, { size: 17, weight: bold ? 700 : 400, fill: bold ? C.tealDark : C.ink });
      if (subtext) s += tx(x + 22 + 0, y + 40, subtext, { size: 14, fill: C.muted });
      y += subtext ? rowH + 18 : rowH;
    });
    return s;
  };
  let b = panelFor(30, 'Statement of profit or loss', 'Profit or loss over a period', [
    ['Revenue'], ['− Cost of sales'], ['= Gross profit', 1], ['− Expenses'], ['= Profit from operations', 1, 'also called operating profit'], ['− Taxation'], ['= Profit for the year', 1], ['− Dividends'], ['= Retained earnings', 1],
  ]);
  b += panelFor(455, 'Statement of financial position', 'Assets, liabilities and equity on one date', [
    ['Non-current assets'], ['+ Current assets', 0, 'inventory, trade receivables, cash'], ['− Current liabilities'], ['− Non-current liabilities'], ['= Net assets', 1], ['= Equity', 1, 'issued shares + reserves'],
  ]);
  const yS = y0 + panelH + 24;
  const s = strip(yS, 'Two reminders', 'Amending: change the line, then recalculate every line below it. Profit is not cash: late-paying customers, inventory build-up and capital spending can leave a profitable business short of cash.');
  b += s.s;
  m.add('01-two-statements',
    svg(900, Math.ceil(yS + s.h + 28), 'Two statements, two questions', b),
    'Two columns. The statement of profit or loss runs from revenue less cost of sales to gross profit, less expenses to profit from operations, less taxation to profit for the year, and less dividends to retained earnings. The statement of financial position adds non-current assets and current assets, subtracts current and non-current liabilities to give net assets, which equal equity (issued shares plus reserves).',
    'The statement of profit or loss covers a period; the statement of financial position is a snapshot on one date.',
    '## Two statements, two questions');
}
