// Figure for AQA GCSE Economics 8136, Free-trade agreements including the EU (3.2.4.3). The lesson's three levels of agreement.
import { C, svg } from '../style.mjs';
import { card, arrow, W } from '../aqa-gcse-economics-helpers.mjs';

export const slug = 'aqa-gcse-economics-8136-free-trade-agreements-including-the-european-union';

function ladder() {
  const o = [];
  const x = 30, y0 = 100, gap = 50;
  const levels = [
    [560, 'Free-trade agreement or area', ['Members remove or reduce tariffs and quotas on trade between them.', 'Each member keeps its own tariffs on goods from outside.'], C.tealLight, C.tealDark, ''],
    [700, 'Customs union', ['Everything above, plus a common external tariff: all members charge the same tariff on goods from outside.'], C.cream, C.olive, '+ common external tariff'],
    [840, 'Single market', ['Everything above, plus common rules on products and free movement of goods, services, capital and people.'], '#dfe9f6', C.blue, '+ common rules and free movement'],
  ];
  let y = y0;
  levels.forEach(([w, ti, body, fill, edge, up], i) => {
    const c = card(x, y, w, { title: ti, body, fill, edge, tsize: 22, bsize: 16, h: [136, 112, 112][i] });
    o.push(c.svg);
    if (i < 2) {
      o.push(arrow(x + 80, y + [136,112][i] + 4, x + 80, y + [136,112][i] + gap - 4, { w: 4 }));
      o.push(`<text x="${x + 106}" y="${y + [136, 112][i] + 31}" font-size="17" font-weight="700" fill="${C.ink}">${levels[i + 1][5]}</text>`);
    }
    y += [136, 112, 112][i] + gap;
  });
  const n1 = card(x, y - gap + 24, 400, { title: 'The EU', body: ['A customs union and a single market of 27 member states.'], fill: '#ffffff', edge: C.panelEdge, tsize: 20, bsize: 16 });
  o.push(n1.svg);
  const n2 = card(x + 420, y - gap + 24, 420, { title: 'Why rules of origin?', body: ['In a free-trade area only goods made mainly within the members trade tariff-free. A customs union does not need these checks between members.'], fill: '#ffffff', edge: C.panelEdge, tsize: 20, bsize: 16 });
  o.push(n2.svg);
  const hh = Math.max(n1.h, n2.h);
  return svg(W, y - gap + 24 + hh + 40, 'How far do trade agreements go?', o.join('\n'));
}

export const figures = [{
  name: '01-agreement-levels',
  after: '## How far do agreements go?',
  svg: ladder(),
  alt: 'Three stacked boxes of increasing width: a free-trade agreement removes tariffs and quotas between members; a customs union adds a common external tariff; a single market adds common rules and free movement of goods, services, capital and people.',
  caption: 'Each level of agreement includes the one before it: free-trade area, then customs union, then single market.',
}];
