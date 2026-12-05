import { fig, C, T, flowRow, TOP } from './_igcse-ict-helpers.mjs';
// The study guide for this page is igcse-ict-networks, so the figure uses that slug and a number after its existing figures.
export const slug = 'igcse-ict-networks';
export const figures = [fig({
  name: '07-wifi-bluetooth-steps', after: '## Wi-fi and Bluetooth',
  title: 'Connecting with wi-fi and with Bluetooth',
  alt: 'Two rows of steps. Connecting with wi-fi: turn on wi-fi; choose the network name from the list; enter the network password (key); the device receives an address and joins the network. Connecting with Bluetooth: turn on Bluetooth on both devices; make one discoverable; select it on the other device; confirm a pairing code if asked; the devices are paired and connect automatically next time.',
  caption: 'The steps to connect a device with wi-fi and to pair two devices with Bluetooth.',
}, () => {
  let s = T(20, TOP + 20, 'Connecting with wi-fi', { size: 20, weight: 700, fill: C.tealDark });
  const a = flowRow(TOP + 34, [
    { head: '1', body: 'Turn on wi-fi', fill: C.tealLight, edge: C.tealDark },
    { head: '2', body: 'Choose the network name from the list' },
    { head: '3', body: 'Enter the network password (key)' },
    { head: '4', body: 'Device receives an address and joins the network' },
  ], { gap: 36, h: 120, size: 16 });
  s += a.svg;
  const y2 = a.h + 54;
  s += T(20, y2, 'Connecting with Bluetooth', { size: 20, weight: 700, fill: C.olive });
  const b = flowRow(y2 + 14, [
    { head: '1', body: 'Turn on Bluetooth on both devices', fill: C.cream, edge: C.olive },
    { head: '2', body: 'Make one discoverable' },
    { head: '3', body: 'Select it on the other device' },
    { head: '4', body: 'Confirm a pairing code if asked' },
    { head: '5', body: 'Devices are paired and connect automatically next time' },
  ], { gap: 26, h: 150, size: 15 });
  s += b.svg;
  return { svg: s, h: b.h };
})];
