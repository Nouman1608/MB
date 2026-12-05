// Cambridge IGCSE Biology 0610 12.3: aerobic compared with anaerobic respiration in yeast and in muscle.
import { C, grid, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'anaerobic-respiration';
export const facts = ['lactic acid', 'alcohol + carbon dioxide', 'much less', '6 molecules', '2 molecules'];
export const figures = [{
  name: '01-aerobic-vs-anaerobic', after: '## 12.3.3 and 12.3.4 Two organisms, two equations',
  svg: grid('Aerobic and anaerobic respiration compared', 'Anaerobic respiration does not use oxygen and releases much less energy per glucose',
    ['', 'Aerobic', 'Anaerobic (yeast)', 'Anaerobic (muscle)'],
    [['Oxygen', 'Used', 'Not used', 'Not used'],
     ['Products', 'Carbon dioxide + water', 'Alcohol + carbon dioxide', 'Lactic acid'],
     ['Energy per glucose', 'Much more', 'Much less', 'Much less'],
     ['Carbon dioxide per glucose (Extended)', '6 molecules', '2 molecules', '0']],
    [270, 220, 220, 210], { W: 960, size: 19 }),
  alt: 'A table comparing aerobic respiration with anaerobic respiration in yeast and in muscle. Aerobic respiration uses oxygen, makes carbon dioxide and water, and releases much more energy per glucose. Yeast respiring anaerobically do not use oxygen, make alcohol and carbon dioxide, and release much less energy. Muscle respiring anaerobically does not use oxygen, makes lactic acid, and releases much less energy. For Extended, carbon dioxide per glucose is 6 molecules for aerobic, 2 for yeast and 0 for muscle.',
  caption: 'Anaerobic respiration releases much less energy per glucose; yeast make alcohol and carbon dioxide, muscle makes lactic acid.',
}];
