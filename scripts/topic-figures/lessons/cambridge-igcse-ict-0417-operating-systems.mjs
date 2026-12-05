import { fig, tableBody } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-operating-systems';
export const figures = [fig({
  name: '01-interface-comparison', after: '## Differences at a glance',
  title: 'Comparing the four interfaces',
  alt: 'A table comparing command line, graphical, dialogue-based and gesture-based interfaces. Input: typing, pointing and clicking, speech, movement. Learning: hard, easy, fairly easy, easy. Resources needed: low, high, high, high. Control: most, less, limited commands, limited gestures. Typical user: technician, most users, driver or user with a disability, phone or tablet user or gamer.',
  caption: 'CLI, GUI, dialogue-based and gesture-based interfaces compared.',
}, () => tableBody([190, 150, 170, 170, 180], ['', 'CLI', 'GUI', 'Dialogue', 'Gesture'], [
  ['Input', 'Typing', 'Pointing and clicking', 'Speech', 'Movement'],
  ['Learning', 'Hard', 'Easy', 'Fairly easy', 'Easy'],
  ['Resources needed', 'Low', 'High', 'High', 'High'],
  ['Control', 'Most', 'Less', 'Limited commands', 'Limited gestures'],
  ['Typical user', 'Technician', 'Most users', 'Driver, user with a disability', 'Phone or tablet user, gamer'],
], { size: 17 }))];
