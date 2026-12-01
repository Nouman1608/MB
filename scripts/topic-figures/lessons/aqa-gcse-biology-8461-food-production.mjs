// AQA GCSE Biology 4.6.5: mycoprotein production (chain in both the lesson and the notes).
import { C } from '../style.mjs';
import { hflow } from '../aqa-gcse-biology-helpers.mjs';
export const slug = 'aqa-gcse-biology-8461-food-production';
export const figures = [{
  name: '01-mycoprotein-steps', after: '## The role of biotechnology',
  svg: hflow('Making mycoprotein', 'Four steps from fungus to food', [
    { head: 'Fusarium + glucose syrup', body: 'The fungus is given glucose syrup to grow on', fill: C.tealLight },
    { head: 'Grown with oxygen', body: 'Aerobic conditions: the fungus respires aerobically', fill: C.tealLight },
    { head: 'Biomass harvested', fill: C.cream },
    { head: 'Purified into food', body: 'Protein-rich and suitable for vegetarians', fill: '#d9ead3' },
  ], { W: 1000, foot: [{ head: 'Model answer (2 marks)', body: 'Oxygen is supplied so the fungus can respire aerobically, transferring enough energy for rapid growth of biomass.' }] }),
  alt: 'Four boxes joined by arrows from left to right. The fungus Fusarium is given glucose syrup. It is grown with oxygen in aerobic conditions. The biomass is harvested. It is purified into food that is protein-rich and suitable for vegetarians. A note below explains that oxygen is supplied so the fungus can respire aerobically, transferring enough energy for rapid growth of biomass.',
  caption: 'Mycoprotein: Fusarium grown on glucose syrup with oxygen, then harvested and purified.',
}];
