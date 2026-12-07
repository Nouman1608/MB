// Figure for Cambridge A Level Chemistry 9701 (AS), 13.1 Functional groups: the syllabus functional groups table (notes).
import { C, finish, rows3 } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-formulas-functional-groups-and-the-naming-of-organic';
function fig() {
  const o = [];
  const y = rows3(o, [
    [['Alkene'], ['C=C', 'CₙH₂ₙ'], ['-ene']],
    [['Halogenoalkane'], ['–X', 'CₙH₂ₙ₊₁X'], ['chloro-, bromo-, iodo-']],
    [['Alcohol'], ['–OH (hydroxyl)', 'CₙH₂ₙ₊₁OH'], ['-ol']],
    [['Aldehyde'], ['–CHO (carbonyl)', 'CₙH₂ₙO'], ['-al']],
    [['Ketone'], ['C=O (carbonyl)', 'CₙH₂ₙO'], ['-one']],
    [['Carboxylic acid'], ['–COOH (carboxyl)', 'CₙH₂ₙO₂'], ['-oic acid']],
    [['Ester'], ['–COO– (ester)', 'CₙH₂ₙO₂'], ['alkyl -oate']],
    [['Amine (primary only)'], ['–NH₂ (amine)', 'CₙH₂ₙ₊₁NH₂'], ['-amine']],
  ], { y0: 100, rh: 62, boxH: 50, size: 16, lw: 250, ax1: 312, ax2: 560, rx: 572, rw: 278 });
  return finish(o, y, 'The syllabus functional groups', ['Series, functional group and general formula, with the name ending or prefix. The functional group dictates the physical and chemical properties of a homologous series.']);
}
export const figures = [{ name: '01-groups', after: '## The functional groups', svg: fig(),
  alt: 'Table-style diagram: alkene C=C -ene; halogenoalkane -X chloro-, bromo-, iodo-; alcohol -OH -ol; aldehyde -CHO -al; ketone C=O -one; carboxylic acid -COOH -oic acid; ester -COO- alkyl -oate; primary amine -NH2 -amine, each with its general formula.',
  caption: 'The syllabus functional groups with general formulas and naming endings.' }];
