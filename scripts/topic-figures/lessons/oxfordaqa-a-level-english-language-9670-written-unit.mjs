import { one, table, steps, band, cols, down, gap, box, C } from '../english-urdu-helpers.mjs';
import { t, tl, arrow } from '../style.mjs';

export const slug = 'oxfordaqa-a-level-english-language-9670-written-unit';
export const notesAfter = '## Time plan (suggestion)';
const stages = [['Read all data and note patterns', 10], ['Choose question, frameworks, categories, examples', 20], ['Write aim and method', 20], ['Write analysis', 80], ['Write conclusion', 15], ['Check', 5]];
const bar = (y) => {
  const fills = [C.cream, C.sand, C.teal, C.mustard, C.tealLight, '#ffffff'];
  let x = 30, s = '';
  stages.forEach(([, m], i) => {
    const w = (840 * m) / 150;
    s += `<rect x="${x}" y="${y}" width="${w}" height="64" fill="${fills[i]}" stroke="${C.ink}" stroke-width="2"/>`;
    s += t(x + w / 2, y + 40, String(i + 1), { size: 20, weight: 700, anchor: 'middle' });
    x += w;
  });
  s += t(30, y + 90, '0 minutes', { size: 18, fill: C.muted }) + t(870, y + 90, '150 minutes', { size: 18, fill: C.muted, anchor: 'end' });
  return { svg: s, h: 112 };
};
export const figures = one('01-time-plan', 'Written unit: a 150-minute plan', 'A suggested guide; bar drawn to scale', [
  bar,
  table({ head: ['Stage', 'Minutes'], widths: [690, 150], rows: stages.map(([s, m], i) => [`${i + 1}. ${s}`, { b: String(m) }]), size: 21 }),
], {
  after: 'none (revision notes only, not placed on the lesson)',
  alt: 'Suggested time plan drawn to scale over 150 minutes: read the data 10, choose question and frameworks 20, write aim and method 20, write analysis 80, write conclusion 15, check 5.',
  caption: 'A suggested split of the 2 hours 30 minutes; adjust it to your writing speed.',
});
