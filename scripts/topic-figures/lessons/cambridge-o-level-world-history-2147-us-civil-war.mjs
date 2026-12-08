import * as H from '../history-pakistan-helpers.mjs';
export const slug = 'cambridge-o-level-world-history-2147-us-civil-war';
export const figures = H.figure({
  name: '01-road-to-war', after: "## What was the significance of Lincoln's election?",
  title: 'The road to civil war, 1820-61', sub: 'Slavery in the West ran through the major crises',
  alt: 'Timeline of crises from the Missouri Compromise in 1820 through the Wilmot Proviso, Compromise of 1850, Kansas-Nebraska Act, Dred Scott, John Brown, the election of Lincoln, secession and Fort Sumter in April 1861.',
  caption: 'Crises over slavery led up to the election of Lincoln, secession and then the first fighting at Fort Sumter.',
}, (add) => {
  add((y) => H.legend(y, [['Crisis over slavery', 'teal'], ['Election and secession', 'mustard'], ['War begins', 'rust']]), 18);
  add((y) => H.timeline(y, [
    ['1820', 'Missouri Compromise', 'teal'],
    ['1846', 'Wilmot Proviso: proposed ban on slavery in land gained from Mexico', 'teal'],
    ['1850', 'Compromise of 1850 and Fugitive Slave Act', 'teal'],
    ['1854', 'Kansas-Nebraska Act; Republican Party formed', 'teal'],
    ['1857', 'Dred Scott decision; Lecompton constitution', 'teal'],
    ['1859', "John Brown's raid on Harpers Ferry", 'teal'],
    ['November 1860', 'Lincoln elected with no Southern electoral votes', 'mustard'],
    ['December 1860', 'South Carolina secedes', 'mustard'],
    ['February 1861', 'Seven states have seceded', 'mustard'],
    ['April 1861', 'Fort Sumter: war begins; more states then secede, making eleven by June', 'rust'],
  ]));
});
