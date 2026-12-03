import { figure, row, label, banner, F } from '../cambridge-o-level-env-mgmt-helpers.mjs';

export const slug = 'cambridge-o-level-environmental-management-5014-food-production-and-crop-yield-5014-2027';
const s = (text, style) => ({ body: text, bsize: 16, bweight: 600, vcenter: true, center: true, style });
export const figures = [{
  name: '01-eutrophication-and-salinisation',
  after: '## Nine impacts of unsustainable practices',
  alt: 'Two step-by-step chains. Eutrophication: fertiliser leaches into water, nutrients increase, algae grow rapidly, algae block light and die, bacteria decompose them using up oxygen, fish and other animals die. Salinisation: irrigation in a hot climate, water evaporates from the surface, salts are left behind, salts build up, crops cannot take up water, yields fall.',
  caption: 'Two impact chains from unsustainable agriculture: eutrophication from fertiliser and salinisation from irrigation.',
  svg: figure('Two chains from unsustainable farming', null, [
    label('Overuse of fertilisers: eutrophication', { size: 19, fill: '#355a22' }),
    row([s('Fertiliser leaches into water'), s('Nutrients increase'), s('Algae grow rapidly')], { arrows: true, gap: 40 }),
    row([s('Algae block light and die'), s('Bacteria decompose them, using up oxygen'), s('Fish and other animals die', F.rust)], { arrows: true, gap: 40 }),
    label('Mismanaged irrigation: salinisation', { size: 19, fill: '#355a22' }),
    row([s('Irrigation in a hot climate'), s('Water evaporates from the surface'), s('Salts are left behind')], { arrows: true, gap: 40 }),
    row([s('Salts build up'), s('Crops cannot take up water'), s('Yields fall', F.rust)], { arrows: true, gap: 40 }),
  ]),
}];
