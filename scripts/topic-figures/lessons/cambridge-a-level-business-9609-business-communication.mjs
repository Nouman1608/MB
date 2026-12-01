import { make, flow } from '../cambridge-a-business-helpers.mjs';
const m = make('cambridge-a-level-business-9609-business-communication');
export const slug = m.slug;
export const figures = m.figures;

m.add('01-process-and-failure',
  flow({ title: 'The communication process: where it fails', perRow: 3,
    steps: [
      { h: 'Sender', b: 'Badly worded message: a sender problem.' },
      { h: 'Message', b: 'What is being communicated.' },
      { h: 'Method', b: 'Right words, wrong medium: a method problem.' },
      { h: 'Channel', b: 'Delayed or changed on the way: a channel problem.' },
      { h: 'Receiver', b: 'Not read, not trusted, overloaded: a receiver problem.' },
      { h: 'Feedback', b: 'Nobody checked: a feedback problem.' },
    ],
    take: 'Anything that distorts the message is noise. Use the process to locate where a failure arose, then match the remedy to it.', takeHead: 'Noise' }),
  'A six-step flow: sender, message, method, channel, receiver and feedback. Each step is paired with its typical failure: badly worded message, wrong medium, delayed or changed on the way, not read or trusted or overloaded, and nobody checked. Anything that distorts the message is noise.',
  'Locate a communication failure by finding which step of the process broke down.',
  '## How communication works within a business');
