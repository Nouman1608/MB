import * as H from '../history-pakistan-helpers.mjs';
export const slug = 'oxfordaqa-igcse-world-history-9245-crises-of-the-cold-war';
export const figures = H.figure({
  name: '01-two-strands', after: "## Part 2: Conflict in Vietnam",
  title: 'Crises of the Cold War, 1960-75', sub: 'Two strands of the option side by side',
  alt: 'Two-column timeline. Threats to peace: U-2 crisis 1960, Bay of Pigs and Berlin Wall 1961, Cuban Missile Crisis 1962, Test Ban Treaty 1963, Czechoslovakia 1968. Vietnam: Gulf of Tonkin 1964, Rolling Thunder 1965, Tet and My Lai 1968, Vietnamisation 1969, Kent State 1970, Paris agreement 1973, fall of Saigon 1975.',
  caption: 'Threats to peace in Europe and Cuba on the left; the conflict in Vietnam on the right.',
}, (add) => {
  add((y) => H.lanes(y, [{ text: 'Threats to peace', tone: 'blue' }, { text: 'Vietnam', tone: 'rust' }], [
    ['May 1960', 0, 'U-2 shot down; Paris Summit collapses'],
    ['Apr 1961', 0, 'Bay of Pigs invasion fails'],
    ['Aug 1961', 0, 'Berlin Wall begins'],
    ['Oct 1962', 0, 'Cuban Missile Crisis'],
    ['1963', 0, 'Hotline; Partial Test Ban Treaty'],
    ['Aug 1964', 1, 'Gulf of Tonkin incident'],
    ['Mar 1965', 1, 'Rolling Thunder; first US combat troops'],
    ['Jan 1968', 1, 'Tet Offensive'],
    ['Mar 1968', 1, 'My Lai'],
    ['Aug 1968', 0, 'Warsaw Pact invades Czechoslovakia'],
    ['1969', 1, 'Vietnamisation begins'],
    ['May 1970', 1, 'Kent State shootings'],
    ['Jan 1973', 1, 'Paris peace agreement'],
    ['Apr 1975', 1, 'Fall of Saigon'],
  ]));
});
