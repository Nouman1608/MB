// Figures for IB DP Business 5.9 Management information systems (HL).
// Content is the lesson's own five-link chain from data to decisions; no example numbers.
import { C, t, arrow, fin, box, row, steps } from './_ibdp-business-helpers.mjs';

export const slug = 'ib-dp-business-5-9';

function chain() {
  const o = [];
  const d = row(50, 100, [395, 395], [
    { title: 'Data', body: 'Raw facts, such as each till transaction.', tone: 'cream', anchor: 'start' },
    { title: 'Information', body: 'Processed data that means something to a manager.', tone: 'blue', anchor: 'start' },
  ], 10);
  o.push(d.svg);
  const y = 100 + d.h + 26;
  const s = steps(50, y, 800, [
    { title: 'Capture', body: 'Sensors (internet of things), tills, websites.', tone: 'teal' },
    { title: 'Storage', body: 'Databases held in data centres or in the cloud.', tone: 'blue' },
    { title: 'Processing', body: 'Data analytics, data mining or artificial intelligence.', tone: 'cream' },
    { title: 'Presentation', body: 'Dashboards and reports.', tone: 'teal' },
    { title: 'Decision', body: 'By a manager or, increasingly, by an automated system.', tone: 'rust' },
  ], { gap: 22 });
  o.push(s.svg);
  return fin('From data to decisions: five links', o, y + s.h + 32, [
    'A weakness in any link, such as poor-quality data at capture, spoils the decision.',
    'A management information system converts data to information and puts it before the decision maker.',
  ]);
}

export const figures = [
  { name: '01-data-to-decision-chain', after: '## From data to decisions', svg: chain(),
    alt: 'Chain of five links from data to decisions: capture (sensors, tills, websites), storage (databases in data centres or the cloud), processing (analytics, data mining, artificial intelligence), presentation (dashboards and reports) and decision (by a manager or an automated system). Data are raw facts; information is processed data. A weakness in any link spoils the decision.',
    caption: 'Capture, storage, processing, presentation and decision: a weak link spoils the decision.' },
];
