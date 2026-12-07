import * as H from '../history-pakistan-helpers.mjs';
export const slug = 'cambridge-o-level-world-history-2147-league-of-nations-success';
export const figures = H.figure({
  name: '01-six-test-cases', after: "## The Depression and the crises of the 1930s",
  title: 'The League tested: six cases', sub: 'Each outcome with a reason you can use',
  alt: 'Six League of Nations cases. Successes: Aaland Islands 1920-21 and Bulgaria 1925. Failures: Vilna 1920, Corfu 1923, Manchuria 1931-33 and Abyssinia 1935-36, each with the reason.',
  caption: 'Two successes and two failures in the 1920s disputes, then failure in both great crises of the 1930s.',
}, (add) => {
  add((y) => H.legend(y, [['Success', 'teal'], ['Failure', 'rust']]), 18);
  add((y) => H.timeline(y, [
    ['Vilna 1920', 'Failure: Poland kept Vilna; Britain and France would not act against a likely ally', 'rust'],
    ['Aaland Islands 1920-21', 'Success: islands to Finland, demilitarised, Swedish culture protected; two small states accepted the ruling', 'teal'],
    ['Corfu 1923', "Failure: Conference of Ambassadors overruled the League; Greece paid Italy", 'rust'],
    ['Bulgaria 1925', 'Success: Greece withdrew and paid compensation; it was a small power, and Britain and France backed the League', 'teal'],
    ['Manchuria 1931-33', 'Failure: Lytton Report condemned Japan, but no sanctions; Japan left the League', 'rust'],
    ['Abyssinia 1935-36', 'Failure: sanctions excluded oil and Suez stayed open; Italy conquered Abyssinia', 'rust'],
  ]));
  add(H.note('Rule of thumb for the 1920s: small states obeyed; powerful states, or those protected by them, did not.'));
});
