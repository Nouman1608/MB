// Coloured compounds and catalysts of the transition elements (0620 8.4).
import { C, t, rect, circ, band, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-transition-elements';
function fig() {
  const o = [];
  band(o, 40, 100, 440, 'Coloured compounds (the metals are not coloured)', C.tealDark, { size: 17, h: 42 });
  const comp = [['CuSO₄·5H₂O / Cu²⁺(aq)', 'blue', '#3f7fd0'], ['CuCO₃', 'green', '#4aa564'], ['CoCl₂·6H₂O', 'pink', '#f0a5c0'], ['Fe(OH)₂ precipitate', 'green', '#6fae7a'], ['Fe(OH)₃ precipitate', 'red-brown', '#a5522a'], ['KMnO₄ solution', 'purple', '#7b2fa0']];
  comp.forEach(([n, c, f], i) => {
    const y = 152 + i * 60;
    o.push(rect(40, y, 440, 52, i % 2 ? '#ffffff' : C.tealLight, C.panelEdge, 2, 8));
    o.push(circ(72, y + 26, 18, f, C.ink, 2.5));
    o.push(t(104, y + 33, n, { size: 18, weight: 700 }));
    o.push(t(460, y + 33, c, { size: 18, anchor: 'end' }));
  });
  band(o, 500, 100, 360, 'Catalysts', C.olive, { size: 19, h: 42 });
  const cat = [['Iron', 'element', 'Haber process (ammonia)'], ['Nickel', 'element', 'hydrogenation of alkenes'], ['Vanadium(V) oxide', 'compound', 'Contact process (SO₂ → SO₃)']];
  cat.forEach(([n, k, u], i) => {
    const y = 152 + i * 116;
    o.push(rect(500, y, 360, 106, i % 2 ? '#ffffff' : C.cream, C.panelEdge, 2, 10));
    o.push(t(520, y + 34, n, { size: 20, weight: 700 }));
    o.push(t(840, y + 34, k, { size: 16, anchor: 'end', fill: C.muted }));
    o.push(t(520, y + 70, u, { size: 17 }));
  });
  o.push(rect(40, 536, 820, 56, C.cream, C.olive, 2.5, 12));
  o.push(t(450, 571, 'Transition elements: high densities, high melting points, coloured compounds, often catalysts.', { size: 16, weight: 700, anchor: 'middle' }));
  return done(o, 622, 'Transition elements: colours and catalysts');
}
export const figures = [{
  name: '01-colours-and-catalysts', after: '## Property 4: catalysts, as elements and in compounds', svg: fig(),
  alt: 'Coloured compounds of transition elements: CuSO4.5H2O and Cu2+(aq) blue, CuCO3 green, CoCl2.6H2O pink, Fe(OH)2 precipitate green, Fe(OH)3 precipitate red-brown, KMnO4 solution purple. Catalysts: iron, an element, in the Haber process for ammonia; nickel, an element, for hydrogenation of alkenes; vanadium(V) oxide, a compound, in the Contact process converting SO2 to SO3. Transition elements have high densities, high melting points, coloured compounds and are often catalysts.',
  caption: 'Coloured compounds and named catalysts of the transition elements; always name the process with the catalyst.' }];
