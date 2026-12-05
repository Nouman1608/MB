import { fig, tableBody } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-implementation';
export const figures = [fig({
  name: '01-four-methods', after: '## The four methods in detail',
  title: 'The four implementation methods',
  alt: 'A table of four methods of changing to a new system, with what happens, when to use it, its main advantage and main disadvantage. Direct changeover: old system stops and new one starts the same day; cheapest and quickest but no fall-back. Parallel running: both run together and outputs are compared; old system is a fall-back but work is done twice. Pilot running: whole new system in one branch first; failure affects only one site but other sites wait. Phased implementation: one part at a time across the organisation; failure affects only one part but it is slow.',
  caption: 'Direct changeover, parallel running, pilot running and phased implementation compared.',
}, () => tableBody([150, 210, 180, 160, 160], ['Method', 'What happens', 'Use when', 'Main advantage', 'Main disadvantage'], [
  ['Direct changeover', 'Old system stops; new one starts the same day', 'Small organisation; low risk; old system cannot continue', 'Cheapest and quickest; benefits at once', 'No fall-back if the new system fails'],
  ['Parallel running', 'Both systems run together; outputs compared', 'Failure would be serious (money, health, legal)', 'Old system is a fall-back; errors found by comparison', 'Most expensive: work done twice'],
  ['Pilot running', 'Whole new system in one branch first, then the rest', 'Several similar branches or departments', 'Failure affects only one site', 'Other sites wait; pilot site may not be typical'],
  ['Phased implementation', 'One part of the system at a time, across the organisation', 'System splits into clear modules', 'Failure affects only one part', 'Slow; old and new parts must share data'],
], { size: 15 }))];
