// AQA A-level Biology 7402 3.8.3: finding potential vaccine antigens from a pathogen genome (from the notes' five steps).
import { C, svg, t } from '../style.mjs';
import { chain, footer, W } from '../aqa-a-bio-helpers.mjs';

export const slug = 'aqa-a-level-biology-7402-using-genome-projects';

function fig() {
  const c = chain([
    { text: 'Sequence the pathogen genome', fill: C.tealLight, edge: C.tealDark },
    'Predict the proteome',
    'Pick proteins likely to be on the pathogen surface (reachable by antibodies)',
    'Keep those with the same sequence in all strains',
    { text: 'Produce the candidates and test them for an immune response', fill: '#f3d9c8', edge: C.rust },
  ], { x: 110, w: 680, y: 104, gap: 30, size: 19 });
  const f = footer(c.y + 26, [
    ['Why "potential" antigens? A predicted protein may not be made in large amounts, may not be exposed, or may not trigger a protective response. It must be tested.', { size: 17 }],
    'This works in simpler organisms, where the genome lets the proteome be determined.',
  ]);
  return svg(W, Math.round(c.y + 26 + f.h + 30), 'Finding potential vaccine antigens from a genome', c.svg + f.svg);
}

export const figures = [
  { name: '01-vaccine-antigen-steps', after: '## Application: finding antigens for vaccines', svg: fig(),
    alt: 'Five boxes joined by downward arrows: sequence the pathogen genome; predict the proteome; pick proteins likely to be on the pathogen surface so antibodies can reach them; keep those with the same sequence in all strains; produce the candidates and test them for an immune response. A note explains that the antigens are only potential because a predicted protein may not be made in large amounts, may not be exposed or may not trigger a protective response.',
    caption: 'From genome to vaccine candidates: sequence, predict the proteome, select, then test.' },
];
