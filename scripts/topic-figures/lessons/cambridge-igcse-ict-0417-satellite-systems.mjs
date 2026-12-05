import { fig, tableBody } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-satellite-systems';
export const figures = [fig({
  name: '01-five-systems', after: '## Two kinds of orbit, two kinds of job',
  title: 'The five satellite systems in one line each',
  alt: 'A table giving one line for each system. GPS: satellites broadcast time and position, the receiver measures signal travel time to at least three (normally four) satellites and calculates its own position. Sat nav: GPS position plus stored map plus route software gives spoken and on-screen directions, rerouting and arrival time. GIS: stores data about places in layers, then overlay, zoom and query support decisions. Satellite TV: uplink from broadcaster to satellite, then downlink over a wide area to a dish and receiver in the home. Satellite phone: the handset connects straight to a satellite and works where there are no mobile masts.',
  caption: 'How GPS, sat nav, GIS, satellite TV and satellite phones work, one line each.',
}, () => tableBody([200, 660], ['System', 'How it works'], [
  ['GPS', 'Satellites broadcast time and position; the receiver measures signal travel time to at least three (normally four) satellites and calculates its own position'],
  ['Sat nav', 'GPS position + stored map + route software gives spoken and on-screen directions, rerouting and arrival time'],
  ['GIS', 'Stores data about places in layers; overlay, zoom and query support decisions'],
  ['Satellite TV', 'Uplink from broadcaster to satellite, then downlink over a wide area to a dish and receiver in the home'],
  ['Satellite phone', 'Handset connects straight to a satellite; works where there are no mobile masts'],
], { size: 18 }))];
