import { figure, row, banner, label, F } from '../cambridge-o-level-env-mgmt-helpers.mjs';

export const slug = 'cambridge-o-level-environmental-management-5014-plastic-pollution-5014-2027';
export const figures = [{
  name: '01-two-questions-four-labels',
  after: '## Four ways to classify a plastic',
  alt: 'Two questions give four labels. What is it made from: fossil fuels gives conventional plastic, biological raw materials give a bioplastic. What happens at the end: decomposed by microorganisms gives biodegradable, breaks down slowly into fragments gives non-biodegradable. A single plastic gets one label from each question.',
  caption: 'Two questions, four labels: a plastic gets one label from each question.',
  svg: figure('Classifying plastics: two questions, four labels', null, [
    label('Question 1: What is it made from?', { size: 19, fill: '#7a3a14' }),
    row([
      { title: 'Conventional', body: ['Made from fossil fuels; generally non-biodegradable'], style: F.rust },
      { title: 'Bioplastic', body: ['Fully or partly made from biological raw materials; can be biodegradable or non-biodegradable'], style: F.grass },
    ]),
    label('Question 2: What happens at the end?', { size: 19, fill: '#7a3a14' }),
    row([
      { title: 'Biodegradable', body: ['Decomposed by bacteria and fungi into water, biomass and gases (carbon dioxide and methane)'], style: F.teal },
      { title: 'Non-biodegradable', body: ['Breaks down slowly into fragments over a long period of time'], style: F.cream },
    ]),
    banner({ body: ['"Bioplastic" never tells you on its own whether a plastic is biodegradable.', 'Microplastics: less than 5 mm in length; formed when larger plastics break down.'], center: true, bsize: 16 }),
  ]),
}];
