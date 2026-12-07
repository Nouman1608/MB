import * as H from '../history-pakistan-helpers.mjs';
export const slug = 'cambridge-o-level-world-history-2147-revolutions-1848';
export const figures = H.figure({
  name: '01-gains-and-outcomes', after: "## Germany",
  title: '1848: early gains and later outcomes', sub: 'The four places in key question 1.1',
  alt: 'Table for France, the Austrian Empire, Italy and Germany showing the early gains of 1848 and what had happened by the end of 1848 or in 1849.',
  caption: 'Quick concessions in spring 1848 were mostly reversed, although some changes lasted.',
}, (add) => {
  add((y) => H.table(y, [{ text: 'Early gains', tone: 'teal' }, { text: 'What followed', tone: 'rust' }], [
    { label: 'France', cells: ['Louis-Philippe abdicates; Second Republic; universal male suffrage', "June Days: workers' rising crushed; Louis Napoleon elected president in December"] },
    { label: 'Austrian Empire', cells: ['Metternich flees; April Laws give Hungary its own government', 'Prague and Vienna retaken; Hungary defeated in 1849 with Russian help'] },
    { label: 'Italy', cells: ['Milan drives out Radetzky; Venice republic; Piedmont grants the Statuto; Roman Republic (1849)', 'Custoza and Novara lost; French troops end the Roman Republic; Venice surrenders'] },
    { label: 'Germany', cells: ['Berlin fighting; king promises a constitution; Frankfurt Parliament meets', 'The king imposes a constitution in Prussia (December 1848), then refuses the crown (April 1849)'] },
  ], { labelW: 140, size: 18 }));
  add(H.note('Lasting changes: no return of serfdom in the Austrian Empire; Piedmont kept the Statuto; Prussia kept a limited constitution; France kept universal male suffrage.'));
});
