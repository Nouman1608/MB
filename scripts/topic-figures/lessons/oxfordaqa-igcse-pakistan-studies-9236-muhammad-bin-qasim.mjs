import * as H from '../history-pakistan-helpers.mjs';
export const slug = 'oxfordaqa-igcse-pakistan-studies-9236-muhammad-bin-qasim';
export const figures = H.figure({
  name: '01-campaign-sequence', after: "## Recall and death",
  title: 'The campaign in order, 711-715', sub: 'A sequence of events, not a map',
  alt: "Sequence of the campaign: march through Makran and capture of Debal, Nerun surrenders, Sehwan taken and the Indus crossed, Dahir killed near Raor, Brahmanabad and Alor captured, Multan taken, then the deaths of Hajjaj and al-Walid and the recall of Muhammad bin Qasim.",
  caption: 'From Debal to Multan, then recall: the conquest ended for political reasons, not defeat of the commander.',
}, (add) => {
  add((y) => H.legend(y, [['Campaign', 'teal'], ['Changes at the centre', 'rust']]), 18);
  add((y) => H.timeline(y, [
    ['711-712', 'March through Makran; siege equipment by sea; Debal captured', 'teal'],
    ['712', 'Nerun surrenders on terms; Sehwan taken; Indus crossed', 'teal'],
    ['712', 'Raja Dahir defeated and killed near Raor', 'teal'],
    ['712-713', 'Brahmanabad and Alor captured', 'teal'],
    ['713', 'Multan taken, with great wealth', 'teal'],
    ['714', 'Death of Hajjaj, his main backer', 'rust'],
    ['715', 'Caliph al-Walid dies; Sulaiman recalls Muhammad bin Qasim, who dies in prison in Iraq', 'rust'],
  ]));
});
