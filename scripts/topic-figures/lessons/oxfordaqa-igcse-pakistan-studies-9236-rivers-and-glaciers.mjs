import * as H from '../history-pakistan-helpers.mjs';
export const slug = 'oxfordaqa-igcse-pakistan-studies-9236-rivers-and-glaciers';
export const figures = H.figure({
  name: '01-landforms-by-course', after: "## River landforms",
  title: 'River landforms from source to sea', sub: 'Course, process and Pakistani example',
  alt: 'Flow from upper course to mouth: upper course V-shaped valleys, gorges and interlocking spurs; middle and lower course meanders and oxbow lakes; lower course flood plains, levees and braided channels; mouth the Indus delta.',
  caption: 'Name the landform, the process that forms it and a Pakistani example.',
}, (add) => {
  add((y) => H.flow(y, [
    { title: 'Upper course', items: ['V-shaped valley and gorge: vertical erosion (Indus gorge around Nanga Parbat)', 'Interlocking spurs: river winds round ridges (northern mountain valleys)'], tone: 'rust' },
    { title: 'Middle and lower course', items: ['Meander: erosion on the outer bend, deposition inside (Punjab plains)', 'Oxbow lake: neck cut through in flood, ends sealed (old plain channels)'], tone: 'mustard' },
    { title: 'Lower course', items: ['Flood plain: silt from floods (Punjab and Sindh)', 'Levee: coarse sediment dropped at the banks (Indus banks)', 'Braided channel: heavy load and seasonal flow (Indus in the plains)'], tone: 'teal' },
    { title: 'Mouth', items: ['Delta: sediment deposited at the sea (Indus delta, with mangroves)'], tone: 'blue' },
  ], { x: 40, w: 820 }));
});
