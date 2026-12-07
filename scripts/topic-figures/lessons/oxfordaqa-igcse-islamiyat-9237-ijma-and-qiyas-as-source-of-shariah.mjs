import { sequence } from '../islamiyat-helpers.mjs';
export const slug = 'oxfordaqa-igcse-islamiyat-9237-ijma-and-qiyas-as-source-of-shariah';
export const figures = [{
  name: '01-qiyas-steps', after: '## Qiyas (analogy)', notesAfter: '## Qiyas in brief',
  svg: sequence('How Qiyas works: a worked example', {
    items: [
      { head: 'Asl: the original case', text: 'Wine, which has a ruling in the Qur\'an (5:90)' },
      { head: '\'Illa: the cause', text: 'It clouds the mind and harms the person' },
      { head: 'Far\': the new case', text: 'A modern drug with no ruling in the text; it shares the same cause' },
      { head: 'Hukm: the ruling is carried across', text: 'The drug is forbidden, as wine is' },
    ],
    note: 'Order of the sources: Qur\'an, Sunnah, Ijma, Qiyas. Qiyas must never contradict the first two.',
  }),
  alt: 'Qiyas worked example: the original case is wine (Qur\'an 5:90); the cause is that it clouds the mind and harms the person; a modern drug shares that cause; so the same ruling applies and it is forbidden.',
  caption: 'The four parts of Qiyas applied to wine and a modern drug.',
}];
