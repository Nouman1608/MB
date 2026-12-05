import { fig, C, cardGrid, TOP } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-storage-devices';
export const figures = [fig({
  name: '01-access-methods', after: '## Ideas that apply to every device',
  title: 'Access methods and device versus medium',
  alt: 'Four cards. Direct (random) access goes straight to the data: hard disk drives, optical drives and SSDs. Serial (sequential) access reads through the data in order: magnetic tape. The device reads and writes. The medium holds the data: a DVD drive (device) reads a DVD (medium); in a hard disk drive or SSD the medium is sealed inside the device.',
  caption: 'Direct and serial access, and the difference between a storage device and its medium.',
}, () => cardGrid(TOP + 4, [
  { head: 'Direct (random) access', body: 'Goes straight to the data. Hard disk drives, optical drives, SSDs.', fill: C.tealLight, edge: C.tealDark },
  { head: 'Serial (sequential) access', body: 'Reads through the data in order. Magnetic tape.', fill: C.cream, edge: C.olive },
  { head: 'The device', body: 'Reads and writes. A DVD drive is a device.', fill: C.panel },
  { head: 'The medium', body: 'Holds the data. A DVD is a medium. In a hard disk drive or SSD, the medium is sealed inside the device.', fill: C.panel },
], 2, { size: 18, minH: 130, gap: 20 }))];
