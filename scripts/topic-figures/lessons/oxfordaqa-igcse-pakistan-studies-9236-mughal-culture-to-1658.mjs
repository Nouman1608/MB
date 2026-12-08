import * as H from '../history-pakistan-helpers.mjs';
export const slug = 'oxfordaqa-igcse-pakistan-studies-9236-mughal-culture-to-1658';
export const figures = H.figure({
  name: '01-three-traditions', after: "## Why Mughal culture was distinctive",
  title: 'Three traditions, one Mughal culture', sub: 'Persian, Central Asian Turkic and Indian strands to 1658',
  alt: 'Three boxes for the Persian, Central Asian Turkic and Indian traditions with arrows into Mughal court culture, followed by examples from literature, music, painting and architecture.',
  caption: 'Mughal culture combined Persian, Central Asian Turkic and Indian traditions.',
}, (add) => {
  add((y) => H.row(y, [
    { title: 'Persian', items: ['Court language', 'Literature', 'Painting', 'Garden design'], tone: 'teal', bullets: true },
    { title: 'Central Asian Turkic', items: ["Babur's heritage", "Babur's memoir"], tone: 'blue', bullets: true },
    { title: 'Indian', items: ['Music', 'Sanskrit learning', 'Local building styles', 'Rajput alliances'], tone: 'rust', bullets: true },
  ]), 8);
  add((y) => ({ svg: [168, 450, 732].map((x) => H.down(x, y, 38)).join(''), h: 38 }), 8);
  add((y) => H.card(30, y, 840, { title: 'Mughal culture: examples to name', tone: 'mustard', center: true }), 12);
  add((y) => H.row(y, [
    { title: 'Literature', items: ['Baburnama; Akbarnama; Razmnama, a Persian Mahabharata'] },
    { title: 'Music and painting', items: ["Tansen and dhrupad; Akbar's mixed workshop and the Hamzanama"] },
  ]), 12);
  add((y) => H.row(y, [
    { title: 'Architecture', items: ["Humayun's Tomb; Fatehpur Sikri; Taj Mahal; Wazir Khan Mosque"] },
    { title: 'Gardens', items: ['Charbagh at Agra; Shalimar Gardens at Lahore'] },
  ]));
});
