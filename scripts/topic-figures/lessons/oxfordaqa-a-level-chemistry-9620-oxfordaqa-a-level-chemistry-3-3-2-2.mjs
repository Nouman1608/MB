// Figure for OxfordAQA A-level Chemistry 9620, 3.3.2.2 Cracking: thermal and catalytic conditions and products.
import { C, t, tc, rect, finish, lines } from './_oxa-chem-g3-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-3-2-2';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 110, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 142, 'Cracking breaks C–C bonds in a long-chain alkane. Example (balanced):', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(tc(450, 195, 'C₁₀H₂₂  →  C₆H₁₄  +  2C₂H₄', { size: 28, weight: 700 }));
  const cols = [
    { h: 'Thermal cracking', pal: ['#f3e0d4', C.rust], rows: [['Pressure', 'High'], ['Temperature', 'High'], ['Catalyst', 'None'], ['Mainly gives', 'A high percentage of alkenes']] },
    { h: 'Catalytic cracking', pal: [C.tealLight, C.tealDark], rows: [['Pressure', 'Slight'], ['Temperature', 'High'], ['Catalyst', 'Zeolite'], ['Mainly gives', 'Motor fuels and aromatic hydrocarbons']] },
  ];
  cols.forEach((c, i) => {
    const x = 50 + i * 410, y = 240;
    o.push(rect(x, y, 390, 330, c.pal[0], c.pal[1], 3, 14));
    o.push(t(x + 18, y + 34, c.h, { size: 20, weight: 700, fill: c.pal[1] }));
    let yy = y + 70;
    c.rows.forEach(([k, v]) => {
      o.push(t(x + 18, yy, k, { size: 15, weight: 700, fill: C.muted }));
      yy = lines(o, x + 18, yy + 24, [v], 350, { size: 18, lh: 1.3 }) + 14;
    });
  });
  return finish(o, 580, 'Thermal and catalytic cracking', ['At least one product is an alkene: the alkane CₙH₂ₙ₊₂ cannot split into two alkanes without two extra hydrogen atoms. Cracking turns surplus long-chain fractions into scarcer, more valuable short-chain products and alkenes.']);
}
export const figures = [{ name: '01-cracking', after: '## The two types', svg: fig(),
  alt: 'Cracking breaks C-C bonds in a long-chain alkane, for example C10H22 gives C6H14 plus 2 C2H4. Thermal cracking: high pressure, high temperature, no catalyst, a high percentage of alkenes. Catalytic cracking: slight pressure, high temperature, zeolite catalyst, mainly motor fuels and aromatic hydrocarbons.',
  caption: 'Thermal and catalytic cracking: conditions and main products.' }];
