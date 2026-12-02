import { figure, row, label, banner, F } from '../cambridge-o-level-env-mgmt-helpers.mjs';

export const slug = 'cambridge-o-level-environmental-management-5014-energy-resources-5014-2027';
const s = (n, text, style) => ({ body: `${n}. ${text}`, bsize: 16, bweight: 600, vcenter: true, style });
export const figures = [{
  name: '01-fossil-fuel-formation',
  after: '## How fossil fuels form',
  alt: 'Two step-by-step chains. Coal: swamp plants die, waterlogged low-oxygen ground stops full decay, peat builds up, buried under sediment, heat and pressure over millions of years give coal. Oil and gas: marine organisms die, sink into mud on the sea bed, buried without oxygen, heat and pressure over millions of years give oil and gas, which rise through permeable rock and are trapped under impermeable rock.',
  caption: 'Fossil fuel formation chains. Five key words: remains, no oxygen, burial, heat and pressure, millions of years.',
  svg: figure('How fossil fuels form', null, [
    label('Coal', { size: 20, fill: '#7a3a14' }),
    row([
      s(1, 'Swamp plants die'),
      s(2, 'Waterlogged, low-oxygen ground stops full decay'),
      s(3, 'Peat builds up'),
    ], { arrows: true, gap: 40 }),
    row([
      s(4, 'Buried under sediment'),
      s(5, 'Heat and pressure over millions of years'),
      s(6, 'Coal', F.rust),
    ], { arrows: true, gap: 40 }),
    label('Oil and gas', { size: 20, fill: '#7a3a14' }),
    row([
      s(1, 'Plankton and other marine organisms die'),
      s(2, 'Sink into mud on the sea bed'),
      s(3, 'Buried without oxygen'),
    ], { arrows: true, gap: 40 }),
    row([
      s(4, 'Heat and pressure over millions of years'),
      s(5, 'Oil and gas form', F.rust),
      s(6, 'Rise through permeable rock, then trapped under impermeable rock'),
    ], { arrows: true, gap: 40 }),
    banner({ body: ['Five key words: remains, no oxygen, burial, heat and pressure, millions of years'], center: true, bweight: 700, style: F.cream }),
  ]),
}];
