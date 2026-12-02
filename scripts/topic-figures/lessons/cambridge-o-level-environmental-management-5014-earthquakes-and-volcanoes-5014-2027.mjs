import { figure, row, down, downMany, label, F } from '../cambridge-o-level-env-mgmt-helpers.mjs';

export const slug = 'cambridge-o-level-environmental-management-5014-earthquakes-and-volcanoes-5014-2027';
export const figures = [{
  name: '01-convection-and-boundaries',
  after: '## How convection moves plates (6.1.4)',
  alt: 'Flow diagram: the core heats the base of the mantle, hot rock rises, spreads under the crust, cools and sinks, dragging plates; the three boundary types, divergent, convergent and conservative, have different results, and a hotspot is a plume of hot mantle away from boundaries.',
  caption: 'Convection currents drag the plates; what happens depends on the type of boundary.',
  svg: figure('Convection and plate boundaries', null, [
    row([
      { body: 'Core heats the base of the mantle', center: true, bweight: 700, bsize: 16 },
      { body: 'Hot rock rises', center: true, bweight: 700, bsize: 16 },
      { body: 'Spreads under the crust', center: true, bweight: 700, bsize: 16 },
      { body: 'Cools and sinks', center: true, bweight: 700, bsize: 16 },
      { body: 'Plates are dragged', center: true, bweight: 700, bsize: 16, style: F.rust },
    ], { arrows: true, gap: 34 }),
    label('Plates then meet at three kinds of boundary'),
    row([
      { title: 'Divergent (constructive)', body: ['Plates move apart', 'Magma rises: volcanic activity and earthquakes'], style: F.teal },
      { title: 'Convergent (destructive)', body: ['Plates move together; subduction', 'Earthquakes and a line of volcanoes'], style: F.rust },
      { title: 'Conservative', body: ['Plates slide past each other', 'Earthquakes only'], style: F.cream },
    ]),
    row([
      { title: 'Hotspot', body: ['A plume of hot mantle under a plate, away from boundaries; a moving plate gives a chain of volcanoes'], dash: true },
    ]),
  ]),
}];
