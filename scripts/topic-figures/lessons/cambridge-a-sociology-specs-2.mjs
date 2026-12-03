// Figure specs, part 2. Every cell is taken from the course revision notes.
export const PART2 = {
  'gender-equality-family-life': {
    notesAfter: '## Three feminist perspectives',
    specs: [{
      name: 'three-feminist-perspectives', after: '## Three feminist perspectives on equality and power',
      kind: 'table', title: 'Three feminist perspectives on the family', head: ['', 'Liberal', 'Radical', 'Marxist feminist'], cols: [110, 230, 220, 240], size: 14,
      rows: [
        ['Cause', 'Socialisation, attitudes, laws', 'Patriarchy', 'Capitalism'],
        ['Change?', 'Real, gradual progress', 'Little', 'Limited under capitalism'],
        ['Remedy', 'Reform: equal pay, parental leave', 'Overturn patriarchal structures', 'End capitalism and gender roles'],
        ['Name', 'Equal pay and anti-discrimination law as evidence', 'Delphy and Leonard (1992)', 'Ansley (1972); Benston (1969)'],
        ['Criticism', 'Legal equality is not real equality', 'Treats men and women as uniform; ignores change', 'Gender inequality also exists outside capitalism'],
      ],
      note: ['Name the strand: do not write “feminists think…”.'],
      caption: 'Liberal, radical and Marxist feminists explain family inequality differently.',
    }],
  },
  'gender-feminism-and-religion': {
    notesAfter: '## Six explanations of inequality',
    specs: [{
      name: 'six-explanations-inequality', after: '## Explanations for patriarchy and inequality in religion',
      kind: 'table', title: 'Six explanations of inequality in religion', head: ['Type', 'Example'], cols: [250, 550], size: 16,
      rows: [
        ['Organisational', 'Leadership roles reserved for men'],
        ['Textual and interpretive', 'Texts written, translated and interpreted mainly by men'],
        ['Theological imagery', 'God as Father or King; male prophets and founders'],
        ['Ritual and purity', 'Restrictions linked to menstruation or childbirth'],
        ['Religious law and family', 'Marriage, divorce, inheritance and dress rules'],
        ['Historical', 'Armstrong: female deities before male-dominated monotheism'],
      ],
      note: ['All six show that inequality is socially produced, so it can change.', 'Radical feminists read them as a patriarchal core; liberal and', 'within-faith feminists as distortions.'],
      caption: 'Six ways religion produces gender inequality.',
    }],
  },
  'globalisation-and-crime': {
    notesAfter: '## The three named crimes',
    specs: [{
      name: 'trafficking-act-means-purpose', after: '## Three global crimes in more detail',
      kind: 'cards', perRow: 3, title: 'Human trafficking: act, means, purpose', size: 15,
      items: [
        { title: 'Act', body: 'Recruit, transport, transfer, harbour, receive' },
        { title: 'Means', body: 'Force, coercion, abduction, fraud, deception, abuse of power or vulnerability' },
        { title: 'Purpose', body: 'Sexual exploitation, forced labour, slavery, organ removal' },
      ],
      note: ['Children: “means” not required.', 'Not the same as smuggling, which ends on arrival; trafficking is', 'ongoing exploitation.'],
      caption: 'Human trafficking combines an act, a means and a purpose of exploitation.',
    }],
  },
  'globalisation-and-identity': {
    notesAfter: '## Convergence versus divergence',
    specs: [{
      name: 'convergence-divergence', after: '## Convergence versus divergence',
      kind: 'table', label: false, title: 'Convergence versus divergence', head: ['Convergence', 'Divergence'], size: 16,
      rows: [
        ['Ritzer: McDonaldization (efficiency, calculability, predictability, control)', 'Glocalisation'],
        ['Schiller (1969): cultural imperialism', 'Thussu (2007): contra-flows from non-Western media centres'],
        ['Global brands and English as a global language', 'Minority language revival'],
        ['Barber: McWorld', 'Tomlinson (1991): active audiences reinterpret imported media'],
      ],
      note: ['Cultures becoming more alike, or more distinct?', 'Contra-flows and active audiences complicate convergence.'],
      caption: 'Evidence and ideas for cultural convergence and divergence.',
    }],
  },
};
