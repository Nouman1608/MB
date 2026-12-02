// Figures for Cambridge A Level Sociology 9699: religion-and-society. Specs live in cambridge-a-sociology-specs-*.mjs.
import { build } from './cambridge-a-sociology-spec.mjs';
import { SPECS } from './cambridge-a-sociology-specs.mjs';

export const slug = 'cambridge-a-level-sociology-9699-religion-and-society';
export const figures = build(slug, SPECS['religion-and-society'].specs);
