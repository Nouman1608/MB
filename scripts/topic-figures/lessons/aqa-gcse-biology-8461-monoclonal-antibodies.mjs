// AQA GCSE Biology 4.3.2.1: producing monoclonal antibodies (Higher tier). Five steps from the notes.
import { C } from '../style.mjs';
import { stack } from '../aqa-gcse-biology-helpers.mjs';
export const slug = 'aqa-gcse-biology-8461-monoclonal-antibodies';
export const figures = [{
  name: '01-production-steps', after: '## 4.3.2.1 Producing monoclonal antibodies',
  svg: stack('Producing monoclonal antibodies', 'Five steps, in order', [
    { head: '1. Stimulate mouse lymphocytes to make a particular antibody', fill: C.tealLight },
    { head: '2. Combine the lymphocytes with a particular kind of tumour cell', fill: C.tealLight },
    { head: '3. This makes a hybridoma cell', body: 'It can both divide (from the tumour cell) and make the antibody (from the lymphocyte)', fill: C.cream },
    { head: '4. Clone a single hybridoma cell', body: 'Many identical cells, all making the same antibody' },
    { head: '5. Collect and purify a large amount of the antibody', fill: '#d9ead3' },
  ], { boxW: 760 }),
  alt: 'A downward flow chart of five steps. One, stimulate mouse lymphocytes to make a particular antibody. Two, combine the lymphocytes with a particular kind of tumour cell. Three, this makes a hybridoma cell, which can both divide and make the antibody. Four, clone a single hybridoma cell to give many identical cells all making the same antibody. Five, collect and purify a large amount of the antibody.',
  caption: 'Monoclonal antibody production: a hybridoma cell is cloned, then the antibody is collected and purified.',
}];
