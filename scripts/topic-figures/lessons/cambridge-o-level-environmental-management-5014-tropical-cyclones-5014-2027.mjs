import { figure, row, label, banner, F } from '../cambridge-o-level-env-mgmt-helpers.mjs';

export const slug = 'cambridge-o-level-environmental-management-5014-tropical-cyclones-5014-2027';
const s = (text, style) => ({ body: text, bsize: 16, bweight: 600, vcenter: true, center: true, style });
export const figures = [{
  name: '01-formation-conditions-and-chain',
  after: '## Where and when they form (6.2.1)',
  alt: 'Three conditions for a tropical cyclone: latitude 5 to 30 degrees north or south, sea temperature at least 27 degrees Celsius, ocean depth at least 60 metres. Energy chain: warm sea, evaporation, moist air rises, condensation releases heat, lower pressure, more air drawn in, spiral due to the Earth\'s rotation, eye at the centre.',
  caption: 'Three formation conditions (5 to 30, 27, 60) and the energy chain that drives a tropical cyclone.',
  svg: figure('How a tropical cyclone forms', null, [
    row([
      { title: 'Latitude', body: ['5° to 30° N or S', 'Spin needs the Earth\'s rotation (too weak near the Equator); cooler sea beyond 30°'], style: F.teal, bsize: 16 },
      { title: 'Sea temperature', body: ['At least 27 °C', 'Rapid evaporation; condensation releases heat that drives the storm'], style: F.rust, bsize: 16 },
      { title: 'Ocean depth', body: ['At least 60 m', 'Deep warm layer, so the storm does not stir up cold water'], style: F.blue, bsize: 16 },
    ]),
    label('Energy chain'),
    row([s('Warm sea'), s('Evaporation'), s('Moist air rises'), s('Condensation releases heat')], { arrows: true, gap: 36 }),
    row([s('Lower pressure'), s('More air drawn in'), s('Spiral due to Earth\'s rotation'), s('Eye at the centre', F.rust)], { arrows: true, gap: 36 }),
    banner({ body: ['Over land or cold water the energy supply is cut and the storm weakens. Season: late summer and early autumn, when seas are warmest.'], bsize: 16, style: F.cream }),
  ]),
}];
