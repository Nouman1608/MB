import { fig, tableBody } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-communication-with-other-ict-users-using-email';
export const figures = [fig({
  name: '01-email-features', after: '## Features: when to use them and when not to',
  title: 'Email features: purpose and pitfall',
  alt: 'A table of eight email features with the purpose and a pitfall of each: email group, To, cc, bcc, reply, reply all, forward and attachment. For example bcc hides recipients from each other, but forgetting it reveals a whole mailing list.',
  caption: 'Each email feature has a purpose and a pitfall.',
}, () => tableBody([150, 380, 330], ['Feature', 'Purpose', 'Pitfall'], [
  ['Email group', 'One name sends to many addresses; saves time and avoids missing anyone', 'Must be kept up to date; wrong group sends to wrong people'],
  ['To', 'Main recipients expected to act', 'Everyone can see these addresses'],
  ['cc', 'Others kept informed; visible to all', 'Overuse fills inboxes'],
  ['bcc', 'Recipients hidden from each other', 'Forgetting it reveals a whole mailing list'],
  ['Reply', 'Answers the sender only; attachments not included', 'Missing people who need the answer'],
  ['Reply all', 'Answers sender and all To and cc recipients', 'Sends unnecessary copies'],
  ['Forward', 'Sends message and attachments to a new person', 'May share content the sender wanted private'],
  ['Attachment', 'Sends a file with the message', 'Size limits, malware, recipient may lack software'],
], { size: 16 }))];
