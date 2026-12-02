import { figure, row, down, downMany, banner, label, F } from '../cambridge-o-level-env-mgmt-helpers.mjs';

export const slug = 'cambridge-o-level-environmental-management-5014-ozone-depletion-5014-2027';
const s = (text, style) => ({ body: text, bsize: 16, bweight: 600, vcenter: true, center: true, style });
export const figures = [{
  name: '01-cfc-to-impacts-chain',
  after: '## The cause: CFCs',
  alt: 'Flow diagram: CFCs from aerosols and refrigerants are unreactive at ground level and drift up to the stratosphere; ultraviolet radiation breaks them apart; chlorine is released and destroys ozone; the thinner ozone layer lets higher levels of solar radiation reach the surface, causing increased rates of cancer and cataracts and damage to vegetation, so crop yields fall.',
  caption: 'From CFCs to impacts: how ozone depletion happens and what follows.',
  svg: figure('From CFCs to ozone depletion and its impacts', null, [
    row([
      { title: 'CFCs (chlorofluorocarbons)', body: ['Used in aerosols (propellant) and refrigerants (cooling fluid in fridges, freezers and air conditioners)'], style: F.cream, bsize: 16 },
    ]),
    down(),
    row([
      s('Unreactive at ground level, so not broken down'),
      s('Drift up to the stratosphere'),
      s('Ultraviolet radiation breaks them apart: chlorine released'),
    ], { arrows: true, gap: 40 }),
    down(),
    row([
      s('Chlorine destroys ozone; one chlorine atom destroys many ozone molecules'),
      s('Thinner ozone layer: less ultraviolet absorbed', F.rust),
    ], { arrows: true, gap: 50 }),
    down('higher levels of solar radiation reach the surface'),
    row([
      { title: 'Increased rates of cancer (skin) and cataracts', body: ['Cataracts: clouding of the eye lens'], bsize: 16, tsize: 17, style: F.blue },
      { title: 'Damage to vegetation', body: ['Crop yields fall'], bsize: 16, tsize: 17, style: F.grass },
    ]),
  ]),
}];
