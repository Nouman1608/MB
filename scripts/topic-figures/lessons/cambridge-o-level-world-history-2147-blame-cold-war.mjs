import * as H from '../history-pakistan-helpers.mjs';
export const slug = 'cambridge-o-level-world-history-2147-blame-cold-war';
export const figures = H.figure({
  name: '01-action-and-reaction', after: "## The occupation of Germany and the Berlin Blockade",
  title: 'The road to division, 1945-49', sub: 'Moves and diplomats\' reports, in date order',
  alt: "Two-column timeline of moves and reports from 1945 to 1949. Western side: atomic bomb August 1945, Kennan's confidential Long Telegram February 1946, Iron Curtain speech March 1946, Truman Doctrine March 1947, Marshall Plan June 1947, Deutschmark June 1948, NATO April 1949, Federal Republic May 1949. Soviet side: Novikov's confidential telegram September 1946, rigged Polish elections January 1947, Cominform September 1947, Czech takeover February 1948, Berlin Blockade June 1948, Comecon January 1949, atomic test August 1949, German Democratic Republic October 1949.",
  caption: 'Western and Soviet moves and reports side by side: use pairs of events as evidence when you argue about blame.',
}, (add) => {
  add((y) => H.lanes(y, [{ text: 'USA and the West', tone: 'blue' }, { text: 'USSR and its bloc', tone: 'rust' }], [
    ['Aug 1945', 0, 'Atomic bomb on Hiroshima'],
    ['Feb 1946', 0, "Kennan's Long Telegram (confidential report to Washington)"],
    ['Mar 1946', 0, "Churchill's Iron Curtain speech"],
    ['Sep 1946', 1, 'Novikov telegram (confidential report to Moscow)'],
    ['Jan 1947', 1, 'Rigged elections in Poland'],
    ['Mar 1947', 0, 'Truman Doctrine'],
    ['Jun 1947', 0, 'Marshall Plan announced'],
    ['Sep 1947', 1, 'Cominform set up'],
    ['Feb 1948', 1, 'Communist takeover in Czechoslovakia'],
    ['Jun 1948', 0, 'Deutschmark in the Western zones'],
    ['Jun 1948', 1, 'Berlin Blockade begins'],
    ['Jan 1949', 1, 'Comecon set up'],
    ['Apr 1949', 0, 'NATO formed'],
    ['May 1949', 0, 'Federal Republic of Germany founded'],
    ['Aug 1949', 1, 'First Soviet atomic test'],
    ['Oct 1949', 1, 'German Democratic Republic founded'],
  ]));
  add(H.note('Verdicts: orthodox blames the USSR; revisionist blames the USA; post-revisionist blames both, through mutual suspicion.'));
});
