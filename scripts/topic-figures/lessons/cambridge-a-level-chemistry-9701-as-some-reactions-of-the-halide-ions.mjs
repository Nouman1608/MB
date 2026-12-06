// Figure for Cambridge A Level Chemistry 9701 (AS), 11.3 Halide ions: silver halide precipitates and ammonia (notes table).
import { C, finish, rows3 } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-some-reactions-of-the-halide-ions';
function fig() {
  const o = [];
  const y = rows3(o, [
    [['Cl⁻ + Ag⁺(aq)', 'white AgCl precipitate'], ['dilute NH₃(aq): dissolves', 'concentrated NH₃(aq): dissolves'], ['dissolves in dilute NH₃']],
    [['Br⁻ + Ag⁺(aq)', 'cream AgBr precipitate'], ['dilute NH₃(aq): does not dissolve', 'concentrated NH₃(aq): dissolves'], ['dissolves only in', 'concentrated NH₃']],
    [['I⁻ + Ag⁺(aq)', 'yellow AgI precipitate'], ['dilute NH₃(aq): does not dissolve', 'concentrated NH₃(aq): does not dissolve'], ['insoluble in both']],
  ], { y0: 115, rh: 105, boxH: 82, size: 16, lw: 250, ax1: 312, ax2: 592, rx: 604, rw: 246 });
  return finish(o, y, 'Silver nitrate, then ammonia', ['Acidify with dilute HNO₃ first (it removes carbonate and adds no halide), add AgNO₃(aq), then add NH₃(aq). Ag⁺(aq) + X⁻(aq) → AgX(s).']);
}
export const figures = [{ name: '01-agx', after: '### The results', svg: fig(),
  alt: 'Chloride gives white AgCl, which dissolves in dilute and concentrated ammonia. Bromide gives cream AgBr, which does not dissolve in dilute ammonia but dissolves in concentrated. Iodide gives yellow AgI, which dissolves in neither.',
  caption: 'Silver halide precipitates and their solubility in dilute and concentrated ammonia.' }];
