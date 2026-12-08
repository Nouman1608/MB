import * as H from '../history-pakistan-helpers.mjs';
export const slug = 'cambridge-o-level-world-history-2147-hitlers-foreign-policy';
export const figures = H.figure({
  name: '01-factors-for-war', after: "## Why did Britain and France declare war?",
  title: 'How far was Hitler to blame for war?', sub: "Weigh Hitler's own policy against the other factors",
  alt: "Concept diagram of factors behind war in 1939: Hitler's aims and actions, the consequences of the Treaty of Versailles, the failures of the League, appeasement and the Nazi-Soviet Pact, all pointing to war in September 1939.",
  caption: "Five factors to weigh in a 'how far was Hitler to blame' answer.",
}, (add) => {
  add((y) => H.card(30, y, 840, { title: "Hitler's aims and actions", items: ['Revise Versailles; unite German speakers; expand eastwards for Lebensraum; destroy communism. March 1939 showed aims beyond German lands.'], tone: 'rust', center: true }), 12);
  add((y) => H.row(y, [
    { title: 'Versailles', items: ['Grievances gave Hitler popular targets', 'Many in Britain thought the Treaty unfair'], tone: 'teal', bullets: true },
    { title: 'League failures', items: ['Manchuria and Abyssinia showed collective security did not work', 'Abyssinia moved Mussolini towards Hitler'], tone: 'teal', bullets: true },
  ]), 12);
  add((y) => H.row(y, [
    { title: 'Appeasement', items: ['Hitler was encouraged; Germany grew stronger', 'But Britain was unready and the public feared war'], tone: 'teal', bullets: true },
    { title: 'Nazi-Soviet Pact', items: ['Removed the threat of a two-front war', 'Made an attack on Poland possible at once'], tone: 'teal', bullets: true },
  ]), 8);
  add((y) => ({ svg: H.down(450, y, 36), h: 36 }), 8);
  add((y) => H.card(180, y, 540, { title: 'War, September 1939', items: ['Poland invaded 1 September; Britain and France declare war 3 September'], tone: 'mustard', center: true }));
});
