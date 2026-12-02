import { svg } from '../style.mjs';
import { W, table } from './_cambridge-a-ict-helpers.mjs';

export const slug = 'cambridge-a-level-ict-9626-social-networking-services-platforms';

const rows = [
  ['Chat room', 'Many users talking live in a shared space', 'Real time, often on a topic'],
  ['Instant messaging', 'Private live messages', 'Delivery notices; groups; calls'],
  ['Email', 'Messages stored on a server', 'Formal record; attachments'],
  ['Forum', 'Threads of posts and replies', 'Searchable and lasting'],
  ['Blog', 'Dated posts by one author, with comments', 'Long-form writing'],
  ['Microblog', 'Very short public posts', 'Fast, widely shared'],
];
const t = table(20, 112, [210, 400, 250], ['Type', 'Description', 'Key feature'], rows, { size: 18 });

export const figures = [{
  name: '01-platform-types',
  after: '## Types of platform',
  svg: svg(W, Math.ceil(112 + t.h + 30), 'Types of social networking platform', t.svg),
  alt: 'A table of six platform types with a description and key feature. Chat room: many users talking live in a shared space; real time. Instant messaging: private live messages; delivery notices, groups, calls. Email: messages stored on a server; formal record and attachments. Forum: threads of posts and replies; searchable and lasting. Blog: dated posts by one author with comments; long-form writing. Microblog: very short public posts; fast and widely shared.',
  caption: 'Six types of social networking platform, each with a one-line description and key feature.',
}];
