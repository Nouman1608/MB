import * as H from '../history-pakistan-helpers.mjs';
export const slug = 'cambridge-o-level-world-history-2147-treaty-of-versailles';
export const figures = H.figure({
  name: '01-aims-and-compromises', after: "## Why did the victors not get everything they wanted?",
  title: 'The Big Three: clashing aims', sub: 'Why no leader got everything he wanted',
  alt: 'Diagram showing the aims of Wilson, Clemenceau and Lloyd George, which clashed, leading to compromises on the Rhineland, Danzig, Upper Silesia and reparations.',
  caption: 'The aims of Wilson, Clemenceau and Lloyd George clashed, so the Treaty contained compromises.',
}, (add) => {
  const r = {};
  add((y) => (r.top = H.row(y, [
    { title: 'Wilson (USA)', items: ['Fourteen Points', 'Self-determination', 'League of Nations', 'Fair peace without revenge'], tone: 'blue', bullets: true },
    { title: 'Clemenceau (France)', items: ['Security for France', 'Weak German army', 'Rhineland frontier', 'Reparations for devastation'], tone: 'rust', bullets: true },
    { title: 'Lloyd George (Britain)', items: ['Punish enough to satisfy voters', 'Remove navy and colonies', 'Keep a trading partner; avoid a war of revenge'], tone: 'teal', bullets: true },
  ])), 8);
  add((y) => ({ svg: [174, 450, 726].map((x) => H.down(x, y, 38)).join(''), h: 38 }), 8);
  add((y) => H.card(30, y, 840, { title: 'Compromises', items: ['Rhineland demilitarised and occupied, not separated from Germany', 'Danzig made a free city', 'Upper Silesia left to a plebiscite', 'Reparations figure delayed until 1921'], tone: 'mustard', bullets: true }));
  add(H.note('Then the US Senate rejected the Treaty: the USA stayed out of the League and the guarantee to France lapsed.', 'white'));
});
