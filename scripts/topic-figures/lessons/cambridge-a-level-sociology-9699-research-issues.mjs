// Figures for Cambridge A Level Sociology 9699: research-issues. Specs live in cambridge-a-sociology-specs-*.mjs.
import { build } from './cambridge-a-sociology-spec.mjs';
import { SPECS } from './cambridge-a-sociology-specs.mjs';

export const slug = 'cambridge-a-level-sociology-9699-research-issues';
export const figures = build(slug, SPECS['research-issues'].specs);
