import { C, svg, tx, panel, rect } from './_o-level-cs-2210-helpers.mjs';

export const slug = 'cambridge-o-level-computer-science-2210-input-and-output-devices';
export const figures = [];

{
  const cols = [
    ['Input devices', C.olive, C.cream, ['Barcode scanner', 'Digital camera', 'Keyboard', 'Microphone', 'Optical mouse', 'QR code scanner', 'Touch screen: resistive', 'Touch screen: capacitive', 'Touch screen: infra-red', '2D scanner', '3D scanner']],
    ['Output devices', C.tealDark, C.tealLight, ['Actuator', 'DLP projector', 'Inkjet printer', 'Laser printer', 'LED screen', 'LCD projector', 'LCD screen', 'Speaker', '3D printer']],
    ['Sensors', C.rust, '#f3d9c8', ['Acoustic', 'Accelerometer', 'Flow', 'Gas', 'Humidity', 'Infra-red', 'Level', 'Light', 'Magnetic field', 'Moisture', 'pH', 'Pressure', 'Proximity', 'Temperature']],
  ];
  let b = '';
  const w = 270, gap = 15, x0 = 22, y0 = 110, rowh = 27;
  const H = 14 * rowh + 70;
  cols.forEach(([head, edge, fill, items], i) => {
    const x = x0 + i * (w + gap);
    b += panel(x, y0, w, H, '#ffffff', edge);
    b += rect(x, y0, w, 46, { fill, edge, rx: 14, sw: 2.5 });
    b += tx(x + w / 2, y0 + 31, head, { size: 21, weight: 700, anchor: 'middle' });
    items.forEach((it, j) => { b += tx(x + 22, y0 + 76 + j * rowh, it, { size: 17 }); });
  });
  figures.push({
    name: '01-syllabus-device-lists',
    svg: svg(900, y0 + H + 25, 'Input devices, output devices and sensors', b),
    alt: 'Three lists from the syllabus. Input devices: barcode scanner, digital camera, keyboard, microphone, optical mouse, QR code scanner, resistive, capacitive and infra-red touch screens, 2D and 3D scanners. Output devices: actuator, DLP projector, inkjet printer, laser printer, LED screen, LCD projector, LCD screen, speaker, 3D printer. Sensors: acoustic, accelerometer, flow, gas, humidity, infra-red, level, light, magnetic field, moisture, pH, pressure, proximity, temperature.',
    caption: 'The devices and sensors named in the syllabus, grouped by type.',
    after: '## Why the devices are required',
  });
}
