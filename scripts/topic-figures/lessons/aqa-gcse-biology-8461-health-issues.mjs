// AQA GCSE Biology 4.2.2.5: four interactions between types of disease (chains from the notes).
import { C } from '../style.mjs';
import { chains } from '../aqa-gcse-biology-helpers.mjs';
export const slug = 'aqa-gcse-biology-8461-health-issues';
export const figures = [{
  name: '01-disease-interactions', after: '## How different types of disease interact',
  svg: chains('Four ways diseases interact', 'Learn each as a cause-and-effect chain', [
    { label: 'Immune defects lead to infections', steps: ['Fewer working white blood cells', 'Pathogens are not destroyed', 'Infection'] },
    { label: 'Viruses lead to cancers', steps: ['A virus living inside cells changes them', 'Cells divide uncontrollably', 'Tumour'] },
    { label: 'Pathogen-triggered immune reactions lead to allergies', steps: ['The immune system later over-reacts', 'Skin rashes, asthma'] },
    { label: 'Severe physical ill health leads to mental illness', steps: ['Pain, disability, loss of work or independence', 'Depression'] },
  ]),
  alt: 'Four rows, each a chain of boxes joined by arrows. Immune defects lead to infections: fewer working white blood cells, pathogens are not destroyed, infection. Viruses lead to cancers: a virus living inside cells changes them, cells divide uncontrollably, tumour. Pathogen-triggered immune reactions lead to allergies: the immune system later over-reacts, skin rashes and asthma. Severe physical ill health leads to mental illness: pain, disability, loss of work or independence, depression.',
  caption: 'The four interactions between types of disease, each written as a chain of cause and effect.',
}];
