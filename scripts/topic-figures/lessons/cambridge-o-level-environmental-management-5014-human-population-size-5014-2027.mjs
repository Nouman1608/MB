import { figure, row, down, downMany, banner, label, F } from '../cambridge-o-level-env-mgmt-helpers.mjs';

export const slug = 'cambridge-o-level-environmental-management-5014-human-population-size-5014-2027';
export const figures = [{
  name: '01-population-change-equation',
  after: '## The population change equation',
  alt: 'Population change equals natural change (births minus deaths) plus net migration (immigrants minus emigrants). Growth rate is total change divided by starting population times 100. Five named factors change population.',
  caption: 'Population change = (births - deaths) + (immigrants - emigrants), and the five named factors that change it.',
  svg: figure('The population change equation', null, [
    row([
      { title: 'Natural change', body: ['Births - deaths', 'An increase if positive, a decrease if negative'], style: F.teal, center: true },
      { title: 'Net migration', body: ['Immigrants - emigrants'], style: F.blue, center: true },
    ]),
    downMany(2),
    banner({ title: 'Population change = (births - deaths) + (immigrants - emigrants)', center: true, style: F.cream, tsize: 20 }),
    down(),
    banner({ title: 'Growth rate (%) = total change / starting population x 100', center: true }),
    label('Five named factors that change population', { size: 18 }),
    row([
      { title: 'Birth rates', body: ['Measured as children per woman'], bsize: 16 },
      { title: 'Death rates', body: ['Measured as life expectancy'], bsize: 16 },
      { title: 'Migration', body: ['Emigration, immigration, push and pull'], bsize: 16 },
    ]),
    row([
      { title: 'Rural and urban migration', body: ['Movement between countryside and towns'], bsize: 16 },
      { title: 'Urbanisation', body: ['Rising urban share'], bsize: 16 },
    ]),
  ]),
}];
