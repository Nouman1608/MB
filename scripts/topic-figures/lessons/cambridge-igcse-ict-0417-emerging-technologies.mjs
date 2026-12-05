import { fig, tableBody } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-emerging-technologies';
export const figures = [fig({
  name: '01-vr-ar', after: '### VR and AR compared',
  title: 'Virtual reality and augmented reality',
  alt: 'A table comparing virtual reality and augmented reality. Definition: VR is a completely computer-generated environment replacing the real view; AR adds digital images or information to the real view. Hardware: VR uses a headset, motion sensors and hand controllers; AR uses a smartphone or tablet camera and screen, or smart glasses. Everyday uses are listed for each.',
  caption: 'Virtual reality replaces the real view; augmented reality adds to it.',
}, () => tableBody([170, 345, 345], ['', 'Virtual reality (VR)', 'Augmented reality (AR)'], [
  ['Definition', 'Completely computer-generated environment replacing the real view', 'Digital images or information added to the real view'],
  ['Hardware', 'Headset, motion sensors, hand controllers', 'Smartphone or tablet camera and screen, smart glasses'],
  ['Everyday uses', 'Training pilots, surgeons and firefighters; virtual school trips; games; walking through unbuilt buildings', 'Furniture placement, virtual try-on, street navigation arrows, museum information, repair instructions, games'],
], { size: 17 }))];
