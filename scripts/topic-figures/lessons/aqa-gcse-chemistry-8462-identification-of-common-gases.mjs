// Figure for AQA GCSE Chemistry 8462, Identification of common gases: the four tests.
import { C, gridCards, finish } from './_aqa-gcse-chem-8462-helpers.mjs';
export const slug = 'aqa-gcse-chemistry-8462-identification-of-common-gases';
function fig() {
  const o = [];
  const y = gridCards(o, [
    { head: 'Hydrogen, H₂', lines: ['Test: a burning splint held at the open end of a test tube of the gas', ['Positive result: burns rapidly with a pop (squeaky pop)', C.rust]] },
    { head: 'Oxygen, O₂', lines: ['Test: a glowing splint inserted into a test tube of the gas', ['Positive result: the splint relights', C.rust]] },
    { head: 'Carbon dioxide, CO₂', lines: ['Test: limewater (aqueous calcium hydroxide) bubbled through or shaken with the gas', ['Positive result: limewater turns milky (cloudy)', C.rust]] },
    { head: 'Chlorine, Cl₂', lines: ['Test: damp litmus paper put into the gas', ['Positive result: the paper is bleached and turns white', C.rust]] },
  ], { y0: 104, size: 17 });
  return finish(o, y, 'Tests for four common gases', ['A lit splint that goes out is not one of these tests. Use limewater to identify carbon dioxide.']);
}
export const figures = [{
  name: '01-four-gas-tests', after: '## Summary table', svg: fig(),
  alt: 'Four cards. Hydrogen: hold a burning splint at the open end of a test tube of the gas; positive result is a pop, a squeaky pop. Oxygen: insert a glowing splint; the splint relights. Carbon dioxide: bubble or shake with limewater, aqueous calcium hydroxide; the limewater turns milky. Chlorine: put damp litmus paper into the gas; the paper is bleached and turns white.',
  caption: 'Gas tests: squeaky pop for hydrogen, relit splint for oxygen, milky limewater for carbon dioxide, bleached litmus for chlorine.' }];
