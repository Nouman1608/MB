import { fig, C, T, card, arrow, flowRow, TOP } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-create-edit-and-apply-styles-t14';
export const figures = [fig({
  name: '01-four-actions', after: '## The four actions: create, modify, update, apply',
  title: 'Create, modify, update and apply a style',
  alt: 'Four actions on a style. Create: a new named style with its settings. Apply: give text the style. Modify goes from the style to the text: change the style\'s settings and all text with that style follows. Update goes from the text to the style: copy the formatting of selected text into the style and all text with that style follows. Updating from a faulty example spreads the fault.',
  caption: 'Modify goes style to text; update goes text to style. Updating from a faulty example spreads the fault.',
}, () => {
  let s = '';
  const top = flowRow(TOP + 4, [
    { head: 'Create', body: 'A new named style with its settings', fill: C.tealLight, edge: C.tealDark },
    { head: 'Apply', body: 'Give text the style', fill: C.tealLight, edge: C.tealDark },
  ], { gap: 40, h: 84, size: 17, arrows: false });
  s += top.svg;
  const y0 = top.h + 40;
  s += card(40, y0, 220, 'Style', 'Named settings', { h: 200, size: 17, fill: C.cream, edge: C.olive, align: 'center' }).svg;
  s += card(640, y0, 220, 'Text', 'Every paragraph with that style', { h: 200, size: 17, fill: C.panel, align: 'center' }).svg;
  const ay1 = y0 + 44, ay2 = y0 + 116;
  s += arrow(266, ay1, 634, ay1, {});
  s += T(450, ay1 - 12, 'Modify: change the style\'s settings', { size: 17, anchor: 'middle', weight: 700 });
  s += T(450, ay1 + 28, 'All text with that style follows', { size: 16, anchor: 'middle', fill: C.muted });
  s += arrow(634, ay2, 266, ay2, { color: C.rust, marker: 'ahR' });
  s += T(450, ay2 + 30, 'Update: copy the formatting of', { size: 17, anchor: 'middle', weight: 700, fill: C.rust }) + T(450, ay2 + 52, 'selected text into the style', { size: 17, anchor: 'middle', weight: 700, fill: C.rust });
  s += T(450, ay2 + 78, 'All text with that style follows', { size: 16, anchor: 'middle', fill: C.muted });
  const yb = y0 + 200 + 40;
  s += T(450, yb, 'Modify goes style to text. Update goes text to style.', { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark });
  return { svg: s, h: yb + 10 };
})];
