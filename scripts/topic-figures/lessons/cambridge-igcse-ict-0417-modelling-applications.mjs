import { fig, tableBody } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-modelling-applications';
export const figures = [fig({
  name: '01-five-applications', after: '## The five named applications',
  title: 'The five modelling applications',
  alt: 'A table of five modelling applications with typical inputs, typical outputs and the main reason to model. Personal finance, bridge and building design, flood water management, traffic management and weather forecasting.',
  caption: 'Five named modelling applications: inputs, outputs and the main reason to use a model.',
}, () => tableBody([150, 240, 230, 240], ['Application', 'Typical inputs', 'Typical outputs', 'Main reason to model'], [
  ['Personal finance', 'Income, bills, spending, interest rate', 'Money left, savings over time, loan cost', 'Test a decision before committing'],
  ['Bridge and building design', 'Shape, materials, loads, wind, earthquakes', 'Stress points, whether it bends or fails', 'Cannot test a real structure to destruction'],
  ['Flood water management', 'Rainfall, river level, land height, ground wetness, defences', 'Areas flooded, depth, timing', 'Plan barriers, warnings and evacuation without a real flood'],
  ['Traffic management', 'Vehicles per minute, light timings, layout, lanes', 'Queue lengths, journey times', 'Try changes before paying for roadworks'],
  ['Weather forecasting', 'Temperature, pressure, humidity, wind, rainfall from stations, satellites, balloons, buoys', 'Forecast maps, chance of rain', 'Data too large for people; cannot experiment on the atmosphere'],
], { size: 15 }))];
