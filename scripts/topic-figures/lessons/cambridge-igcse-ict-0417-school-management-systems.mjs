import { fig, stepsCol } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-school-management-systems';
const steps = [
  ['Reader captures the learner ID from the card', ''],
  ['ID and time sent to the server', ''],
  ["Database finds the learner's record", 'Adds an attendance entry'],
  ['Time compared with the start time', 'On time or late'],
  ['Register updated for the tutor', 'No manual entry needed'],
];
export const figures = [fig({
  name: '01-card-swipe', after: '### Methods of recording attendance',
  title: 'What happens when a card is swiped',
  alt: 'Five numbered steps: the reader captures the learner ID from the card; the ID and time are sent to the server; the database finds the learner\'s record and adds an attendance entry; the time is compared with the start time to show on time or late; the register is updated for the tutor with no manual entry needed.',
  caption: 'Recording attendance with a swiped card: five steps from reader to register.',
}, () => stepsCol(steps, { x: 120, w: 660, h: 62, gap: 24, size: 17 }))];
