// Figures for Cambridge A Level Sociology 9699: secularisation-debate. Specs live in cambridge-a-sociology-specs-*.mjs.
import { build } from './cambridge-a-sociology-spec.mjs';
import { SPECS } from './cambridge-a-sociology-specs.mjs';

export const slug = 'cambridge-a-level-sociology-9699-secularisation-debate';
export const figures = build(slug, SPECS['secularisation-debate'].specs);
