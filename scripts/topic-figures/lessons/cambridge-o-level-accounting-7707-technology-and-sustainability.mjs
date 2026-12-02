// Figure for Cambridge O Level Accounting 7707, Technology and sustainability: the four types of storage system compared.
import { C } from '../style.mjs';
import { fig, table, note } from '../cambridge-o-level-accounting-helpers.mjs';

export const slug = 'cambridge-o-level-accounting-7707-technology-and-sustainability';

export const figures = [
  { name: '01-four-storage-systems', after: '## 5. The four types of storage system',
    svg: fig('Four types of storage system', [
      table({ cols: [170, 325, 325], size: 15, rows: [
        ['Type', 'Advantages', 'Disadvantages'],
        ['Manual', 'No power, internet or equipment needed; little training; cannot be hacked remotely', 'Destroyed by fire or flood with no copy; bulky; slow to search, total and copy; uses paper'],
        ['Data storage devices', 'Fast; large capacity; the business controls its data; no internet needed', 'Small devices lost or stolen; devices fail; a device kept in the office is lost with the office; electronic waste'],
        ['Cloud services', 'Access from anywhere with internet; held off-site; provider maintains equipment; shared working', 'Needs internet; continuing charge; depends on a third party; access must be controlled'],
        ['Other digital services', 'Records created automatically; less paper; independent evidence', 'Records spread across systems; kept for a limited time; format controlled by others'],
      ] }),
      note({ lines: ['Most businesses combine types: one copy can be lost without losing the record.'], size: 16 }),
    ]),
    alt: 'The four types of accounting storage system. Manual: advantages are no power, internet or equipment needed, little training, and no remote hacking; disadvantages are destruction by fire or flood with no copy, bulk, slow searching and copying, and paper use. Data storage devices: fast, large capacity, the business controls its data and no internet is needed; small devices are lost or stolen, devices fail, a device in the office is lost with the office, and old devices become electronic waste. Cloud services: access from anywhere with internet, data held off-site, the provider maintains equipment and staff can share work; they need internet, a continuing charge, depend on a third party and need controlled access. Other digital services: records created automatically, less paper and independent evidence; records are spread across systems, kept for a limited time and in a format controlled by others. Most businesses combine types.',
    caption: 'The four storage systems for accounting data, with the main advantages and disadvantages of each.' },
];
