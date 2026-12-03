import { figure, row, label, banner, F } from '../cambridge-o-level-env-mgmt-helpers.mjs';

export const slug = 'cambridge-o-level-environmental-management-5014-water-pollution-5014-2027';
const s = (text, style) => ({ body: text, bsize: 16, bweight: 600, vcenter: true, center: true, style });
export const figures = [{
  name: '01-eutrophication-chain',
  after: '## Impacts on people and the environment',
  alt: 'Eutrophication chain: fertiliser leaching or sewage, nutrient enrichment, algal bloom, light blocked, plants die, algae die, bacteria decompose dead matter using oxygen, fish die. Beside it, bioaccumulation is a rising concentration in one organism over time and biomagnification is a multiplying concentration up a food chain.',
  caption: 'The eutrophication chain, with the difference between bioaccumulation and biomagnification.',
  svg: figure('Eutrophication, bioaccumulation and biomagnification', null, [
    label('Eutrophication', { size: 19, fill: '#355a22' }),
    row([s('Fertiliser leaching or sewage'), s('Nutrient enrichment'), s('Algal bloom'), s('Light blocked')], { arrows: true, gap: 36 }),
    row([s('Plants die'), s('Algae die'), s('Bacteria decompose dead matter, using oxygen'), s('Fish die', F.rust)], { arrows: true, gap: 36 }),
    banner({ body: ['Organic shortcut: sewage organic matter is decomposed directly by bacteria, so oxygen falls close to the outfall even without a bloom.'], bsize: 16, style: F.cream }),
    label('Toxins in organisms', { size: 19, fill: '#355a22' }),
    row([
      { title: 'Bioaccumulation', body: ['One organism, over time: toxin absorbed faster than excreted, so its concentration rises with age'], bsize: 16 },
      { title: 'Biomagnification', body: ['Up a food chain: each consumer keeps the toxin from many prey, so concentration multiplies at each level'], bsize: 16 },
    ]),
  ]),
}];
