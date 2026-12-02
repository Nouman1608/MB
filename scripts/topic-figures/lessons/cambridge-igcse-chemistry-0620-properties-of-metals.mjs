// The three chemical reactions of metals (0620 9.1).
import { C, t, rect, wtext, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-properties-of-metals';
function fig() {
  const o = [];
  const cards = [
    { h: 'Dilute acids', gen: 'metal + acid → salt + hydrogen', eq: ['Fe + 2HCl → FeCl₂ + H₂', 'Mg + H₂SO₄ → MgSO₄ + H₂'], obs: ['fizzing, metal dissolves, mixture warms', 'lighted splint: squeaky pop', 'Cu, Ag, Au: no reaction'], edge: C.rust, fill: '#f3d9c8' },
    { h: 'Cold water and steam', gen: 'metal + cold water → metal hydroxide + hydrogen', eq: ['2Na + 2H₂O → 2NaOH + H₂', 'metal + steam → metal oxide + hydrogen', 'Mg + H₂O → MgO + H₂'], obs: ['cold water gives an alkaline solution', 'only the most reactive metals react with cold water'], edge: C.blue, fill: '#dfe9f6' },
    { h: 'Oxygen', gen: 'metal + oxygen → metal oxide', eq: ['2Mg + O₂ → 2MgO', '2Cu + O₂ → 2CuO', '4Na + O₂ → 2Na₂O'], obs: ['Mg: bright white flame, white powder', 'Cu: no flame, surface turns black', 'Na: tarnishes quickly in air', 'metal oxides are generally basic'], edge: C.olive, fill: C.cream },
  ];
  cards.forEach((c, i) => {
    const x = 40 + i * 280;
    o.push(rect(x, 100, 260, 520, '#ffffff', c.edge, 3, 14));
    o.push(rect(x, 100, 260, 50, c.fill, c.edge, 3, 14));
    o.push(t(x + 130, 133, c.h, { size: 20, weight: 700, anchor: 'middle', fill: c.edge }));
    let y = wtext(o, x + 16, 182, c.gen, 230, { size: 16, weight: 700 }) + 10;
    c.eq.forEach((e) => { if (e.startsWith('metal +')) { y = wtext(o, x + 16, y + 4, e, 230, { size: 15, weight: 700 }) + 10; } else { o.push(rect(x + 12, y - 12, 236, 34, c.fill, 'none', 0, 8)); o.push(t(x + 130, y + 11, e, { size: 15, anchor: 'middle', weight: 700 })); y += 42; } });
    y += 14;
    c.obs.forEach((s) => { y = wtext(o, x + 16, y, '• ' + s, 230, { size: 15 }) + 8; });
  });
  return done(o, 650, 'The three chemical reactions of metals');
}
export const figures = [{
  name: '01-three-reactions-of-metals', after: '## The general chemical properties of metals', svg: fig(),
  alt: 'Three cards. Dilute acids: metal plus acid gives salt plus hydrogen, for example Fe plus 2HCl gives FeCl2 plus H2; fizzing, the metal dissolves, the mixture warms, a lighted splint gives a squeaky pop; copper, silver and gold do not react. Cold water and steam: metal plus cold water gives metal hydroxide plus hydrogen, such as 2Na plus 2H2O gives 2NaOH plus H2; metal plus steam gives metal oxide plus hydrogen, such as Mg plus H2O gives MgO plus H2. Oxygen: metal plus oxygen gives metal oxide, such as 2Mg plus O2 gives 2MgO with a bright white flame; metal oxides are generally basic.',
  caption: 'Metals react with dilute acids, with water or steam, and with oxygen; each has a general equation.' }];
