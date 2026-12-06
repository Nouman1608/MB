// Figure for Cambridge A Level Chemistry 9701 (AS), Chemical periodicity of other elements: evidence to conclusion (notes table).
import { C, finish, rows3 } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-chemical-periodicity-of-other-elements';
function fig() {
  const o = [];
  const y = rows3(o, [
    [['Chloride MCl, oxide M₂O'], ['gives'], ['Group 1 (oxidation number +1)']],
    [['Chloride MCl₂, oxide MO'], ['gives'], ['Group 2 (+2)']],
    [['Chloride MCl₃, oxide M₂O₃'], ['gives'], ['Group 13 (+3)']],
    [['Chloride XCl₄, oxide XO₂'], ['gives'], ['Group 14 (+4)']],
    [['Oxide gives alkaline solution;', 'reacts with acid only'], ['gives'], ['metal; basic oxide']],
    [['Oxide insoluble;', 'reacts with acid and NaOH'], ['gives'], ['boundary; amphoteric (like Al₂O₃)']],
    [['Oxide gives acidic solution;', 'reacts with NaOH'], ['gives'], ['non-metal; acidic oxide']],
  ], { y0: 100, rh: 68, boxH: 56, size: 15, lw: 330, ax1: 392, ax2: 480, rx: 492, rw: 358 });
  return finish(o, y, 'From evidence to conclusion', ['A large jump after the nth ionisation energy means n outer electrons, which fixes the group. Always quote the analogy: like sodium, like silicon, like sulfur.']);
}
export const figures = [{ name: '01-evidence', after: '## Deducing: the method', svg: fig(),
  alt: 'Evidence to conclusion: chloride MCl and oxide M2O mean Group 1; MCl2 and MO mean Group 2; MCl3 and M2O3 mean Group 13; XCl4 and XO2 mean Group 14. A basic oxide that reacts with acid only is a metal; an insoluble oxide reacting with acid and NaOH is amphoteric; an acidic oxide reacting with NaOH is a non-metal.',
  caption: 'Deducing group and character from the formulas and acid-base behaviour of an element\'s chloride and oxide.' }];
