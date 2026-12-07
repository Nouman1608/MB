import * as H from '../history-pakistan-helpers.mjs';
export const slug = 'oxfordaqa-igcse-pakistan-studies-9236-cripps-mission-and-quit-india';
export const figures = H.figure({
  name: '01-war-years-timeline', after: "## Impact of Quit India",
  title: 'India at war, 1939-42', sub: 'Colour shows who took the step',
  alt: 'Timeline from September 1939 to August 1942: Linlithgow declares India at war, Congress ministries resign, Day of Deliverance, Lahore Resolution, August Offer, fall of Singapore, Cripps Mission, Quit India resolution and arrest of Congress leaders.',
  caption: 'British, Congress and Muslim League steps from the declaration of war to Quit India.',
}, (add) => {
  add((y) => H.legend(y, [['Britain', 'blue'], ['Congress', 'mustard'], ['Muslim League', 'teal'], ['War event', 'white']]), 18);
  add((y) => H.timeline(y, [
    ['3 Sep 1939', 'Linlithgow declares India at war without consulting Indian leaders', 'blue'],
    ['Oct-Nov 1939', 'Congress provincial ministries resign', 'mustard'],
    ['22 Dec 1939', 'Day of Deliverance from Congress rule', 'teal'],
    ['March 1940', 'Lahore Resolution', 'teal'],
    ['August 1940', 'August Offer', 'blue'],
    ['February 1942', 'Fall of Singapore to Japan'],
    ['March-April 1942', 'Cripps Mission: both Congress and the League reject it', 'blue'],
    ['8 Aug 1942', 'Quit India resolution in Bombay', 'mustard'],
    ['9 Aug 1942', 'Gandhi and Congress leaders arrested', 'blue'],
  ]));
  add(H.note('Effect: Congress leaders were imprisoned for most of the war, while the League was free to organise and recruit.'));
});
