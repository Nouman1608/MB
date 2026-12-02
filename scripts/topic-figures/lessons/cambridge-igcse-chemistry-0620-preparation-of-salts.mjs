// The excess-solid method: steps and purposes (0620 7.3).
import { C, t, rect, wtext, band, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-preparation-of-salts';
function fig() {
  const o = [];
  band(o, 40, 100, 330, 'Step', C.tealDark, { size: 19, h: 40 });
  band(o, 380, 100, 480, 'Purpose', C.olive, { size: 19, h: 40 });
  const rows = [
    ['Warm the acid', 'speeds up the reaction'],
    ['Add solid until some remains', 'ensures all the acid reacts'],
    ['Filter', 'removes the excess solid'],
    ['Heat the filtrate until saturated', 'concentrates the solution (crystals on a cooled glass rod)'],
    ['Leave to cool', 'crystals form as solubility falls'],
    ['Filter, wash with a little cold distilled water', 'removes the remaining solution'],
    ['Dry between filter papers or in a low oven', 'removes surface water without losing water of crystallisation'],
  ];
  rows.forEach(([a, b], i) => {
    const y = 150 + i * 62;
    o.push(rect(40, y, 820, 54, i % 2 ? '#ffffff' : C.tealLight, C.panelEdge, 2, 8));
    o.push(`<circle cx="66" cy="${y + 27}" r="15" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`);
    o.push(t(66, y + 33, String(i + 1), { size: 16, weight: 700, anchor: 'middle' }));
    wtext(o, 94, y + 24, a, 270, { size: 16, weight: 700 });
    wtext(o, 396, y + 24, b, 450, { size: 16 });
  });
  o.push(rect(40, 596, 820, 76, C.cream, C.olive, 2.5, 12));
  o.push(t(60, 626, 'You know the acid has all reacted when:', { size: 17, weight: 700 }));
  o.push(t(60, 654, 'metal: fizzing stops  ·  carbonate: effervescence stops  ·  base: solid stops dissolving', { size: 17 }));
  return done(o, 700, 'Making a soluble salt with an excess of solid');
}
export const figures = [{
  name: '01-excess-solid-method', after: '## Method 1: excess insoluble base', svg: fig(),
  alt: 'The excess-solid method as seven steps with purposes: warm the acid to speed up the reaction; add solid until some remains to make sure all the acid reacts; filter to remove the excess solid; heat the filtrate until saturated to concentrate the solution; leave to cool so crystals form as solubility falls; filter and wash with a little cold distilled water to remove remaining solution; dry between filter papers or in a low oven to remove surface water without losing water of crystallisation. The acid has all reacted when fizzing stops for a metal, effervescence stops for a carbonate, or the solid stops dissolving for a base.',
  caption: 'The excess-solid method for a soluble salt, with the purpose of each step.' }];
