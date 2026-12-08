import * as H from '../history-pakistan-helpers.mjs';
export const slug = 'oxfordaqa-igcse-pakistan-studies-9236-khilafat-movement';
export const figures = H.figure({
  name: '01-aims-against-effects', after: "## Was the movement a failure?",
  title: 'Khilafat: aims against effects', sub: 'Separate what the movement wanted from what it caused',
  alt: 'Two columns comparing the three aims of the Khilafat movement with its effects on Indian Muslim politics, followed by the reasons it failed.',
  caption: 'The aims were not achieved, but the movement gave Muslims experience of mass politics.',
}, (add) => {
  add((y) => H.row(y, [
    { title: 'Aims: not achieved', items: ['Keep the Ottoman Sultan as Khalifa', 'Keep the holy places under Muslim control (they did not return to Ottoman control)', 'Stop the break-up of the Ottoman Empire'], tone: 'rust', bullets: true },
    { title: 'Effects', items: ['Ordinary Muslims and ulema brought into mass politics', 'Experience of organising', 'Showed the limits of relying on Congress'], tone: 'teal', bullets: true },
  ]));
  add(H.heading('Why it failed'), 8);
  add((y) => H.card(30, y, 840, { items: ['Gandhi called off Non-Cooperation after Chauri Chaura (1922)', 'The Hijrat ended in hardship and discredited parts of the leadership', 'Leaders were imprisoned', 'Moplah violence divided supporters', 'The Turkish government itself abolished the caliphate (1924)'], tone: 'mustard', bullets: true }));
});
