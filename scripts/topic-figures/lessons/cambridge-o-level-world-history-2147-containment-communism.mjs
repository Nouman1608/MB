import * as H from '../history-pakistan-helpers.mjs';
export const slug = 'cambridge-o-level-world-history-2147-containment-communism';
export const figures = H.figure({
  name: '01-three-case-studies', after: "## Comparing the cases",
  title: 'How effective was containment?', sub: 'Aim, action, outcome and judgement in the three cases',
  alt: 'Table comparing containment in Korea 1950-53, Cuba 1959-62 and Vietnam 1955-75 by aim, key actions, outcome and whether the aim was achieved: Korea partly, Cuba partly, Vietnam no.',
  caption: 'Korea and Cuba were partial successes for containment; Vietnam was a failure.',
}, (add) => {
  add((y) => H.table(y, [{ text: 'Korea 1950-53' }, { text: 'Cuba 1959-62' }, { text: 'Vietnam 1955-75' }], [
    { label: 'Aim', cells: ['Defend South Korea', 'Remove or isolate a communist state; stop Soviet missiles there', 'Stop the domino effect; keep South Vietnam non-communist'] },
    { label: 'Actions', cells: ['UN force led by the USA; Inchon landing; advance to the Yalu', 'Embargo; Bay of Pigs; quarantine; deal of 28 October 1962', 'Bombing; ground troops; search and destroy; Vietnamisation'] },
    { label: 'Outcome', cells: ['South Korea saved; rollback of the North failed', 'Missiles removed without war; Cuba stayed communist', 'Saigon fell in 1975; Vietnam united under communism'] },
    { label: 'Aim achieved?', cells: ['Partly', 'Partly', 'No'] },
    { label: 'Main reason', cells: ['Force held the South, but Chinese intervention prevented rollback', 'Firm diplomacy removed the missiles, but Castro survived', 'Guerrilla war, a weak Southern government and loss of support at home'] },
  ], { labelW: 130, size: 18 }));
});
