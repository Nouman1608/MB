import { C, svg } from '../style.mjs';
import { steps, W } from './_cambridge-igcse-cs-helpers.mjs';

export const slug = 'cambridge-igcse-computer-science-0478-types-of-software-and-interrupts';

const s = steps(50, 124, 800, [
  ['An interrupt is generated', 'hardware (a key is pressed) or software (division by zero)'],
  ['The processor checks for it', 'at the end of each fetch-decode-execute cycle and compares its priority'],
  ['The processor saves the current state', 'the contents of the registers'],
  ['The interrupt service routine (ISR) runs', 'each type of interrupt has its own ISR'],
  ['The state is restored', 'the original program carries on from where it stopped'],
], { h: 74, gap: 26, size: 21 });

export const figures = [{
  name: '01-interrupt-handling',
  after: '## Interrupts',
  svg: svg(W, 124 + s.height + 34, 'How an interrupt is handled', s.svg, 'Five steps'),
  alt: 'Five numbered steps. 1: an interrupt is generated, by hardware such as a key press or by software such as division by zero. 2: the processor checks for it at the end of each fetch-decode-execute cycle and compares its priority with the current task. 3: the processor saves the current state, the contents of the registers. 4: the interrupt service routine for that interrupt runs. 5: the state is restored and the original program carries on from where it stopped.',
  caption: 'Interrupt handling: generate, check priority, save the state, run the ISR, restore the state.',
}];
