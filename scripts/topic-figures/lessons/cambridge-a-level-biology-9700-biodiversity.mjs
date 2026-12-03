// Cambridge 9700 18.2: Simpson's index method (from the revision notes).
import { rowsFig, fig } from '../cambridge-a-bio-helpers.mjs';
export const slug = 'cambridge-a-level-biology-9700-biodiversity';
export const figures = [
  fig('01-simpsons-index-steps', "## Simpson's index of diversity (18.2.6)",
    rowsFig("Simpson's index: D = 1 − Σ(n ÷ N)²", [
      { head: '1. Find N', text: 'N = total number of individuals.' },
      { head: '2. Divide', text: 'Divide each n (individuals of one species) by N.' },
      { head: '3. Square', text: 'Square each value.' },
      { head: '4. Add', text: 'Add the squares.' },
      { head: '5. Subtract', text: 'Subtract the total from 1 to give D.', fill: '#dce9e7' },
    ], { per: 3, sub: 'Method in five steps',
      foot: 'Near 1: high diversity (many species, evenly represented). Near 0: low diversity (few species, or one or two dominate).' }),
    "Five boxes in order give the method for Simpson's index of diversity D = 1 minus the sum of (n divided by N) squared: find N, the total number of individuals; divide each n by N; square each value; add the squares; subtract from 1. A D near 1 means high diversity with many species evenly represented; a D near 0 means low diversity with few species, or one or two dominating.",
    "Simpson's index: a five-step method, with D near 1 meaning high diversity."),
];
