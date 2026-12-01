import { C, svg } from '../style.mjs';
import { note } from '../shapes.mjs';
import { tx, rect, line, para } from './_o-level-commerce-rg-helpers.mjs';

export const slug = 'oxfordaqa-a-level-business-9625-9725-motivation-9725';
export const figures = [];

{
  let b = '';
  const cx = 250;
  const levels = [
    ['Self-actualisation', 230, '#d4b02e', 'Job enrichment, empowerment (Herzberg: motivators)'],
    ['Esteem', 290, '#e0c866', 'Recognition, promotion (Herzberg: motivators)'],
    ['Social', 350, C.cream, 'Teamwork'],
    ['Safety', 410, C.tealLight, 'Secure contracts, safe conditions (Herzberg: hygiene)'],
    ['Basic', 470, C.teal, ''],
  ];
  b += tx(cx, 124, "Maslow's levels", { size: 18, weight: 700, anchor: 'middle', fill: C.muted });
  b += tx(530, 124, 'Methods that fit the level', { size: 18, weight: 700, fill: C.muted });
  levels.forEach(([name, w, fill, methods], i) => {
    const y = 140 + i * 66;
    b += rect(cx - w / 2, y, w, 58, { fill, edge: C.ink, rx: 10 });
    b += tx(cx, y + 36, name, { size: 20, weight: 700, anchor: 'middle' });
    if (methods) {
      b += line(cx + w / 2 + 8, y + 29, 518, y + 29, { color: C.rockDark, w: 2, dash: '5 6' });
      b += para(530, y + 24, methods, 340, { size: 17 });
    }
  });
  const n = note(30, 495, 840, [
    'Maslow: meet the lowest unmet need first.',
    'Herzberg: pay is a hygiene factor, not a motivator.',
    'Taylor: piece rate and commission, pay by output.',
  ], { head: false });
  b += n.svg;
  figures.push({
    name: '01-maslow-methods',
    svg: svg(900, 495 + n.height + 28, 'Matching motivation methods to the theories', b),
    alt: 'Maslow five levels shown as a stepped pyramid, with the methods that fit each. Self-actualisation: job enrichment and empowerment, which are Herzberg motivators. Esteem: recognition and promotion, also motivators. Social: teamwork. Safety: secure contracts and safe conditions, which are Herzberg hygiene factors. Basic is the bottom level. Notes below say to meet the lowest unmet need first, that pay is a hygiene factor, and that Taylor links to piece rate and commission.',
    caption: "Maslow's five levels with the motivation methods that fit each, and how Herzberg and Taylor connect.",
    after: '## The three theories, applied',
  });
}
