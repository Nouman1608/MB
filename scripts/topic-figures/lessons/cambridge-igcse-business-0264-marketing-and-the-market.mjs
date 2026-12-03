// Cambridge IGCSE Business 0264, 3.1 Marketing and the market: the five roles of marketing (definitions from the notes; order of logic as in the lesson).
import { C } from '../style.mjs';
import { gridCards, finish } from './_cambridge-igcse-commerce-helpers.mjs';

export const slug = 'cambridge-igcse-business-0264-marketing-and-the-market';
function fig() {
  const o = [];
  const y = gridCards(o, [
    { head: '1 Identifying customer needs', bullets: false, lines: ['Finding out what customers want'] },
    { head: '2 Satisfying customer needs', bullets: false, lines: ['Providing products that meet those wants'] },
    { head: '3 Maintaining customer loyalty', bullets: false, lines: ['Making customers come back'] },
    { head: '4 Building customer relationships', bullets: false, lines: ['Creating trust over time'] },
    { head: '5 Anticipating changes in needs', bullets: false, lines: ['Spotting future wants before rivals'] },
    { head: 'Why the order matters', bullets: false, pal: ['#ffffff', C.muted], lines: ['A business cannot satisfy a need it has not found'] },
  ], { y0: 110, cols: 2, size: 18 });
  return finish(o, y, 'The five roles of marketing', ['Identify first, then satisfy, then keep customers.', ['Anticipating change stops the business being left behind.', { fill: C.tealDark }]]);
}
export const figures = [
  { name: '01-five-roles', after: '## 3.1.1 The role of marketing: one business, five jobs', svg: fig(),
    alt: 'Five numbered roles of marketing. 1 Identifying customer needs: finding out what customers want. 2 Satisfying customer needs: providing products that meet those wants. 3 Maintaining customer loyalty: making customers come back. 4 Building customer relationships: creating trust over time. 5 Anticipating changes in customer needs: spotting future wants before rivals. A sixth card notes that a business cannot satisfy a need it has not found.',
    caption: 'Identify needs first, then satisfy them, keep customers, and look ahead.' },
];
