// Cambridge 9700 11.2: hybridoma method in five steps (from the revision notes).
import { rowsFig, fig } from '../cambridge-a-bio-helpers.mjs';
export const slug = 'cambridge-a-level-biology-9700-antibodies-and-vaccination';
export const figures = [
  fig('01-hybridoma-five-steps', '## Monoclonal antibodies',
    rowsFig('Making monoclonal antibodies: the hybridoma method', [
      { head: '1. Inject antigen', text: 'Inject a mouse with the antigen. This stimulates B cells that make the wanted antibody.' },
      { head: '2. Take B-lymphocytes', text: 'Collect them from the spleen, which holds many activated B cells.' },
      { head: '3. Fuse', text: 'Fuse with myeloma cells to make hybridomas. Plasma cells cannot divide; myeloma cells divide indefinitely.' },
      { head: '4. Screen and select', text: 'Only some hybridomas make the right antibody.' },
      { head: '5. Clone and culture', text: 'Collect the antibody: large amounts of identical antibody.', fill: '#dce9e7' },
    ], { per: 3, sub: 'Five steps, in order' }),
    'Five boxes in order: 1 inject a mouse with the antigen to stimulate B cells making the wanted antibody; 2 take B-lymphocytes from the spleen; 3 fuse them with myeloma cells to make hybridomas, because plasma cells cannot divide but myeloma cells divide indefinitely; 4 screen and select, since only some hybridomas make the right antibody; 5 clone and culture, then collect large amounts of identical antibody.',
    'The hybridoma method produces large amounts of identical monoclonal antibody.'),
];
