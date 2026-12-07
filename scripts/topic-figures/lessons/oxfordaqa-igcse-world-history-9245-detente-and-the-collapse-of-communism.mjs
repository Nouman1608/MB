import * as H from '../history-pakistan-helpers.mjs';
export const slug = 'oxfordaqa-igcse-world-history-9245-detente-and-the-collapse-of-communism';
export const figures = H.figure({
  name: '01-four-phases', after: "## The end of the Cold War in the USSR, Central and Eastern Europe",
  title: 'From détente to the end of the USSR', sub: 'Four phases, c1969-1991',
  alt: 'Flow of four phases: détente from 1969 to 1979 with ABM, SALT I and Helsinki; collapse from late 1979 with Afghanistan, boycotts and SDI; the return of détente from 1985 with summits and the INF Treaty; and the end of the Cold War from 1989 to 1991.',
  caption: 'Détente, its collapse, its return and the end of the Cold War.',
}, (add) => {
  add((y) => H.flow(y, [
    { title: 'Détente, 1969-79', items: ['Ostpolitik; ABM Treaty and SALT I (1972); Helsinki Accords (1975); SALT II signed (1979)'], tone: 'teal' },
    { title: 'Collapse of détente, from December 1979', items: ['Soviet invasion of Afghanistan; Olympic boycotts (1980, 1984); SDI and new missiles in Europe (1983)'], tone: 'rust' },
    { title: 'Détente returns, from 1985', items: ['Gorbachev; Geneva (1985) and Reykjavik (1986) summits; INF Treaty (1987)'], tone: 'blue' },
    { title: 'End of the Cold War, 1989-91', items: ['Change across Eastern Europe; Berlin Wall opens; German reunification (1990); START and the end of the USSR (1991)'], tone: 'mustard' },
  ], { x: 40, w: 820 }));
});
