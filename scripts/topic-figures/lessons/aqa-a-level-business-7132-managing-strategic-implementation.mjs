// Figures for AQA A-level Business 7132, 3.10.3 Managing strategic implementation (network analysis method).
import { C, svg, steps, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'aqa-a-level-business-7132-managing-strategic-implementation';

function method() {
  const st = steps(50, 105, 800, [
    { title: 'Forward pass', body: ['EST = the largest earliest finish of the activities before it.', 'EFT = EST + duration.'], tone: 'teal' },
    { title: 'Backward pass', body: ['LFT of the last activity = the project duration.', 'LFT of an earlier activity = the smallest latest start of the activities that follow.', 'Latest start = LFT − duration.'], tone: 'cream' },
    { title: 'Total float', body: ['Total float = LFT − duration − EST.'], tone: 'blue' },
    { title: 'Critical path', body: ['The activities with zero float: the longest path from start to finish.'], tone: 'rust' },
  ], { gap: 26 });
  return fin('Network analysis: the four steps', [st.svg], 105 + st.h + 30, [
    'Shortening a critical activity shortens the project.',
    'Shortening a non-critical activity saves nothing overall.',
    'A delay longer than an activity’s float delays the project.',
  ]);
}

export const figures = [
  { name: '01-network-analysis-steps', after: '### Calculating', svg: method(),
    alt: 'Four steps of network analysis: forward pass to find earliest start and finish times; backward pass to find latest finish times; total float equals latest finish time minus duration minus earliest start time; the critical path is the zero-float activities, the longest path.',
    caption: 'Network analysis: forward pass, backward pass, total float and the critical path.' },
];
