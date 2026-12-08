import * as H from '../history-pakistan-helpers.mjs';
export const slug = 'oxfordaqa-igcse-world-history-9245-hitlers-foreign-policy-second-world-war';
export const figures = H.figure({
  name: '01-step-and-response', after: "### The outbreak of war",
  title: 'Each step and the response, 1933-39', sub: "Hitler's moves on the left; what followed on the right",
  alt: 'Table of Hitler steps and responses: leaving the League, conscription, Naval Agreement, Rhineland, Anschluss, Munich, occupation of the rest of Czechoslovakia, the Nazi-Soviet Pact and invasion of Poland, each with the response or effect.',
  caption: 'Appeasement ends after March 1939 with a guarantee to Poland; war follows the invasion of Poland.',
}, (add) => {
  add((y) => H.table(y, [{ text: "Hitler's step", tone: 'rust' }, { text: 'Response or effect', tone: 'teal' }], [
    { label: 'Oct 1933', cells: ['Leaves the League and the Disarmament Conference', 'Free to rearm; League shown to be weak'] },
    { label: 'March 1935', cells: ['Conscription announced', 'Stresa Front: Britain, France and Italy'] },
    { label: 'June 1935', cells: ['Anglo-German Naval Agreement', 'Britain broke the Stresa Front'] },
    { label: 'March 1936', cells: ['Rhineland remilitarised', 'France will not act alone; Britain does not oppose'] },
    { label: 'March 1938', cells: ['Anschluss with Austria', 'Britain and France only protest'] },
    { label: 'Sept 1938', cells: ['Demands the Sudetenland', 'Munich Agreement gives it to Germany'] },
    { label: 'March 1939', cells: ['Occupies the rest of Czechoslovakia', 'British guarantee to Poland'] },
    { label: '23 Aug 1939', cells: ['Nazi-Soviet Pact with the USSR', 'Secret terms to divide Poland; no threat of a war on two fronts'] },
    { label: 'Sept 1939', cells: ['Invades Poland', 'Britain and France declare war'] },
  ], { labelW: 140, size: 18 }));
});
