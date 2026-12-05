import { fig, tableBody } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-present-data';
export const figures = [fig({
  name: '01-report-sections', after: '## The five report sections',
  title: 'Where does each item go in a report?',
  alt: 'A table of six report items, the section each belongs in and why. Report title: report header, needed once at the start. Column headings in a tabular report: page header, must appear above the data on every page. Field values: detail, one line or block per record. Page number: page footer, belongs on every page. Name, candidate number or date if asked: wherever the task states, often page header or footer. Total, average or count for all records: report footer, calculated once over every record.',
  caption: 'Report sections happen once, page sections happen on every page, detail happens for every record.',
}, () => tableBody([280, 220, 360], ['Item the task asks for', 'Section', 'Why'], [
  ['Report title', 'Report header', 'Needed once, at the start'],
  ['Column headings (tabular)', 'Page header', 'Must appear above the data on every page'],
  ['Field values', 'Detail', 'One line or block per record'],
  ['Page number, "Page 2 of 3"', 'Page footer', 'Belongs on every page'],
  ['Name, candidate number, date (if asked)', 'Wherever the task states, often page header or footer', 'Follow the instruction exactly'],
  ['Total, average, count for all records', 'Report footer', 'Calculated once over every record'],
], { size: 17 }))];
