import { fig, C, T, tableBody, TOP } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-input-devices-and-their-uses';
export const figures = [fig({
  name: '01-sensors', after: '## Sensors',
  title: 'Match the sensor to the job',
  alt: 'A table of nine sensors with example jobs: temperature for central heating, greenhouse and patient monitoring; light for automatic street lights and greenhouse lighting; pressure for burglar alarm mats and traffic counting; moisture for soil in a greenhouse; humidity for greenhouses, museums and weather stations; pH for water quality and soil acidity; infrared or motion for burglar alarms and automatic doors; gas for pollution monitoring and gas leak detection; sound for noise monitoring and alarms. A note says sensors only measure; the computer or microprocessor compares the reading with a set value and decides what to do.',
  caption: 'Sensors and example jobs. Sensors only measure; the computer decides what to do.',
}, () => {
  const t = tableBody([240, 620], ['Sensor', 'Example job'], [
    ['Temperature', 'Central heating, greenhouse, patient monitoring'],
    ['Light', 'Automatic street lights, greenhouse lighting'],
    ['Pressure', 'Burglar alarm mats, traffic counting'],
    ['Moisture', 'Soil in a greenhouse'],
    ['Humidity', 'Greenhouses, museums, weather stations'],
    ['pH', 'Water quality, soil acidity'],
    ['Infrared / motion', 'Burglar alarms, automatic doors'],
    ['Gas', 'Pollution monitoring, gas leak detection'],
    ['Sound', 'Noise monitoring, alarms'],
  ], { size: 17 });
  const y = t.h + 32;
  return { svg: t.svg + T(450, y, 'Sensors only measure. The computer or microprocessor compares the reading', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }) + T(450, y + 24, 'with a set value and decides what to do.', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }), h: y + 30 };
})];
