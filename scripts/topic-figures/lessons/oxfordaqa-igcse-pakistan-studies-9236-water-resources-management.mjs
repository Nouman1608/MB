import * as H from '../history-pakistan-helpers.mjs';
export const slug = 'oxfordaqa-igcse-pakistan-studies-9236-water-resources-management';
export const figures = H.figure({
  name: '01-sharing-water', after: "## The 1960 treaty and the 1991 accord",
  title: 'Sharing and managing the water', sub: 'Treaty, project, accord and policy in date order',
  alt: 'The Indus Waters Treaty of 1960 allocates the Ravi, Beas and Sutlej to India and the Indus, Jhelum and Chenab to Pakistan. A timeline follows with the Indus Basin Project, the 1991 Water Apportionment Accord between the provinces, IRSA and the National Water Policy of 2018.',
  caption: 'The 1960 treaty shares rivers with India; the 1991 accord shares water between the provinces.',
}, (add) => {
  add(H.heading('Indus Waters Treaty, 1960 (with World Bank help)'), 8);
  add((y) => H.row(y, [
    { title: 'Eastern rivers: to India', items: ['Ravi, Beas, Sutlej'], tone: 'rust', center: true, size: 20 },
    { title: 'Western rivers: to Pakistan', items: ['Indus, Jhelum, Chenab'], tone: 'teal', center: true, size: 20 },
  ]), 20);
  add((y) => H.timeline(y, [
    ['1960', 'Indus Waters Treaty with India', 'mustard'],
    ['1960s-1970s', 'Indus Basin Project: Mangla Dam (1967), Tarbela Dam (1976), barrages and link canals'],
    ['1991', 'Water Apportionment Accord shares Indus water between the provinces', 'mustard'],
    ['After 1991', 'IRSA created to regulate distribution between provinces'],
    ['2018', 'National Water Policy: storage, efficiency and conservation'],
  ]));
});
