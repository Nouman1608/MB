import { fig, tableBody } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-microprocessor-controlled-devices';
export const figures = [fig({
  name: '01-home-dimensions', after: '### Effects in the home, dimension by dimension',
  title: 'Effects of devices in the home',
  alt: 'A table of five home dimensions with a positive and a negative effect each. Lifestyle: chores done automatically versus dependence on devices. Leisure time: time freed for hobbies and family versus freed time often spent on screens. Physical fitness: fitness trackers encourage exercise versus less walking and standing. Security of data: smart alarms and cameras protect the home versus hackers viewing cameras. Social interaction: video calls keep families in contact versus more time alone at home.',
  caption: 'Positive and negative effects of microprocessor-controlled devices on five dimensions of home life.',
}, () => tableBody([160, 350, 350], ['Dimension', 'Positive effect', 'Negative effect'], [
  ['Lifestyle', 'Chores done automatically; devices such as ovens and heating controlled remotely by app', 'Dependence on devices; more convenience food; costly repairs'],
  ['Leisure time', 'Time freed from chores for hobbies and family', 'Freed time often spent on screens'],
  ['Physical fitness', 'Fitness trackers encourage exercise', 'Less walking and standing as devices do tasks; risk of weight gain'],
  ['Security of data', 'Smart alarms and cameras protect the home and alert the owner', 'Hackers may view cameras, learn when the home is empty or steal account details'],
  ['Social interaction', 'Video calls keep families in contact', 'More time alone at home; fewer shared tasks'],
], { size: 16 }))];
