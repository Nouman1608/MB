import { fig, C, T, card, arrow, TOP } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-expert-systems';
export const figures = [fig({
  name: '01-components', after: '## The five components',
  title: 'How the components work together',
  alt: 'Five components. The user interface passes the answer to the inference engine, and the inference engine sends back the next question. The inference engine compares answers with the rules base and uses facts in the knowledge base. A separate explanation system shows the reasoning if asked.',
  caption: 'The five components of an expert system and how a question is processed.',
}, () => {
  let s = '';
  const uiX = 20, uiW = 200, enX = 360, enW = 200, kbX = 700, kbW = 180;
  const ey = TOP + 40, eh = 110;
  s += card(uiX, ey, uiW, 'User interface', 'Asks the questions', { h: eh, size: 17, fill: C.cream, edge: C.olive, align: 'center' }).svg;
  s += card(enX, ey, enW, 'Inference engine', 'Compares answers with the rules', { h: eh, size: 17, fill: C.tealLight, edge: C.tealDark, align: 'center' }).svg;
  s += card(kbX, TOP, kbW, 'Knowledge base', 'Facts', { h: 84, size: 17, align: 'center' }).svg;
  s += card(kbX, TOP + 176, kbW, 'Rules base', 'Rules', { h: 84, size: 17, align: 'center' }).svg;
  // interface <-> engine
  s += arrow(uiX + uiW + 6, ey + 34, enX - 6, ey + 34, {});
  s += T((uiX + uiW + enX) / 2, ey + 22, 'Answer', { size: 16, anchor: 'middle' });
  s += arrow(enX - 6, ey + 80, uiX + uiW + 6, ey + 80, { color: C.tealDark, marker: 'ahT' });
  s += T((uiX + uiW + enX) / 2, ey + 106, 'Next question', { size: 16, anchor: 'middle', fill: C.tealDark });
  // engine -> knowledge base and rules base
  s += arrow(enX + enW + 6, ey + 30, kbX - 6, TOP + 52, {});
  s += T(630, TOP + 22, 'Uses facts', { size: 16, anchor: 'middle' });
  s += arrow(enX + enW + 6, ey + 80, kbX - 6, TOP + 210, {});
  s += T(610, TOP + 236, 'Compares answers', { size: 16, anchor: 'middle' });
  // explanation system
  s += card(uiX, TOP + 200, 330, 'Explanation system', 'Shows the reasoning if asked', { h: 90, size: 17, fill: C.sand, edge: C.olive, align: 'center' }).svg;
  return { svg: s, h: TOP + 290 };
})];
