import { compose, chain, callout } from '../edexcel-gcse-business-helpers.mjs';
export const slug = 'edexcel-gcse-business-1bs0-business-aims-and-objectives';
export const needs = ['Increase sales revenue by 10% by the end of next year', 'time limit', 'target figure', 'measurable'];
export const figures = [{
  name: '01-useful-objective', after: '## Part 1: from aim to objective',
  svg: compose('What makes an objective useful', [
    chain({ arrows: false, steps: [
      { h: '1. Says what is measured' },
      { h: '2. Has a target figure' },
      { h: '3. Has a time limit' },
    ] }),
    callout(['Weak: "Increase sales."', 'Useful: "Increase sales revenue by 10% by the end of next year."']),
    callout(['An aim is a long-term, general goal. An objective is a specific, measurable target with a time limit that moves the business towards its aim.'], { color: 'teal' }),
  ]),
  alt: 'An objective is useful when it says what is measured, has a target figure and has a time limit. Weak: increase sales. Useful: increase sales revenue by 10 per cent by the end of next year. An aim is a long-term general goal; an objective is a specific measurable target with a time limit.',
  caption: 'Three tests of a useful objective, with a weak and a useful example.',
}];
