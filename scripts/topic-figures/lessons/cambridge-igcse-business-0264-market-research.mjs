// Cambridge IGCSE Business 0264, 3.2 Market research: primary versus secondary research (methods and sources as listed in lesson and notes).
import { C } from '../style.mjs';
import { gridCards, finish } from './_cambridge-igcse-commerce-helpers.mjs';

export const slug = 'cambridge-igcse-business-0264-market-research';
function fig() {
  const o = [];
  const y = gridCards(o, [
    { head: 'Primary research', bullets: false, lines: [
      ['New data, collected for this purpose', C.ink],
      ['Methods: questionnaire or survey, interview, focus group, observation', C.ink],
      ['Pro: up to date, specific to the question, not seen by rivals', C.tealDark],
      ['Con: costly and slow', C.rust]] },
    { head: 'Secondary research', bullets: false, lines: [
      ['Existing data, collected for another purpose', C.ink],
      ['Sources: competitor websites, government sources, market reports, trade magazines', C.ink],
      ['Pro: cheaper and quicker; wide view of the market', C.tealDark],
      ['Con: may be out of date, not specific, available to rivals too', C.rust]] },
  ], { y0: 110, cols: 2, size: 17 });
  return finish(o, y, 'Primary and secondary research', ['A common pattern is secondary first, primary second.', ['Secondary data gives the whole market; primary then answers the specific questions.', { fill: C.tealDark }]]);
}
export const figures = [
  { name: '01-primary-and-secondary', after: '## Secondary research: what each source is good for', svg: fig(),
    alt: 'Two cards. Primary research is new data collected for this purpose, by questionnaire or survey, interview, focus group or observation; it is up to date, specific and not seen by rivals, but costly and slow. Secondary research is existing data collected for another purpose, from competitor websites, government sources, market reports and trade magazines; it is cheaper and quicker with a wide view, but may be out of date, not specific and available to rivals.',
    caption: 'Primary research is tailored but costly; secondary research is cheaper but less specific.' },
];
