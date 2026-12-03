import { figure, row, label, F } from '../cambridge-o-level-env-mgmt-helpers.mjs';

export const slug = 'cambridge-o-level-environmental-management-5014-oil-pollution-5014-2027';
export const figures = [{
  name: '01-prevention-and-minimising',
  after: '## Preventing oil spills',
  alt: 'Two columns. Prevention stops oil escaping: MARPOL, double-hulled tankers, risk assessments, regular maintenance. Minimising impacts reduces damage after a spill: improved navigation systems, booms and sorbents, detergent sprays, skimmers, controlled burning.',
  caption: 'Prevention stops oil escaping; minimising impacts reduces the damage after a spill.',
  svg: figure('Preventing spills and minimising impacts', null, [
    row([
      { title: 'Prevention: stop oil escaping', body: ['MARPOL: international rules limiting oily discharges and controlling tank cleaning and waste', 'Double hulls: the inner hull keeps oil in if the outer hull is holed', 'Risk assessments: find hazards and plan responses in advance', 'Regular maintenance: find corrosion and worn parts before failure'], bullets: true, style: F.teal, bsize: 16 },
      { title: 'Minimising impacts: reduce damage', body: ['Improved navigation: fewer groundings and collisions on dangerous routes', 'Booms: floating barriers that contain or divert a slick; sorbents soak up oil', 'Detergent sprays: break oil into droplets that disperse', 'Skimmers: lift oil off the surface into tanks', 'Controlled burning: burn thick, fresh oil at sea'], bullets: true, style: F.cream, bsize: 16 },
    ]),
  ]),
}];
