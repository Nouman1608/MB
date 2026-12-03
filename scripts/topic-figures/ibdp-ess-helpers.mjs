// Small helpers shared by the IB DP Environmental Systems and Societies revision-notes figures.
import { C, t } from './style.mjs';
export { box } from './ibdp-bio-helpers.mjs';
export { arrow as arr } from './style.mjs';

// Poly-line / curved arrow with an arrowhead at the end of the path. marker: ah | ahT | ahR | ahO
export const mpath = (d, { color = C.ink, w = 3.5, marker = 'ah', dash = '' } = {}) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" marker-end="url(#${marker})"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;

// Plain path without an arrowhead
export const curve = (d, { color = C.ink, w = 4, dash = '' } = {}) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;

export const F = { teal: C.tealLight, cream: C.cream, rose: '#efc9bd', blue: '#cfdcee', green: '#d5e6c6', white: '#ffffff' };
export const head = (x, y, s, o = {}) => t(x, y, s, { size: 18, weight: 700, anchor: 'middle', ...o });
