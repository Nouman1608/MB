// AQA GCSE Biology 4.5.2.1 (as 4.5.2 homeostasis): the control-system chain (lesson and notes agree).
import { C } from '../style.mjs';
import { hflow } from '../aqa-gcse-biology-helpers.mjs';
export const slug = 'aqa-gcse-biology-8461-homeostasis';
export const figures = [{
  name: '01-control-system', after: '## The three parts of every control system',
  svg: hflow('A homeostatic control system', 'The response acts against the change', [
    { head: 'Stimulus', body: 'A change in the environment, inside or outside the body', fill: C.cream },
    { head: 'Receptor', body: 'A cell that detects the stimulus', fill: C.tealLight },
    { head: 'Coordination centre', body: 'Receives and processes information, e.g. brain, spinal cord, pancreas', fill: C.tealLight },
    { head: 'Effector', body: 'A muscle or gland', fill: C.tealLight },
    { head: 'Response', body: 'Restores the optimum level', fill: '#d9ead3' },
  ], { W: 1200, gap: 36 }),
  alt: 'Five boxes joined by arrows from left to right: stimulus, receptor, coordination centre, effector and response. The stimulus is a change in the environment inside or outside the body. The receptor is a cell that detects it. The coordination centre, such as the brain, spinal cord or pancreas, receives and processes information. The effector is a muscle or gland. The response restores the optimum level.',
  caption: 'Every control system links a stimulus to a response that restores the optimum.',
}];
