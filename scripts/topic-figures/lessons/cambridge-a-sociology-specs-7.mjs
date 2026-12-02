// Figure specs, part 7. Every cell is taken from the course revision notes.
export const PART7 = {
  'research-issues': {
    notesAfter: '## The five concepts and their trade-offs',
    specs: [{
      name: 'five-concepts', after: '## The five concepts for judging research',
      kind: 'table', title: 'Five concepts and their trade-offs', head: ['Concept', 'Improved by', 'Trade-off'], cols: [180, 320, 300], size: 16,
      rows: [
        ['Validity', 'Rapport, natural settings, triangulation', 'Often lowers reliability and representativeness'],
        ['Reliability', 'Standardised questions, pilot studies, coding frames', 'Fixed questions may lower validity'],
        ['Objectivity', 'Standardisation, peer review, declaring values', 'Some argue full objectivity is impossible'],
        ['Representativeness', 'Good frame, random or stratified sample, high response', 'Large samples usually mean less depth'],
        ['Ethics', 'Consent, anonymity, overt methods', 'Overt methods may cause the Hawthorne effect'],
      ],
      note: ['Valid means true; reliable means repeatable.', 'A method can be reliable but invalid.'],
      caption: 'Five concepts for judging research, what improves each and the trade-off.',
    }],
  },
  'secularisation-debate': {
    notesAfter: '## 3. Rationalisation',
    specs: [{
      name: 'rationalisation', after: '## Is rationalisation leading to decline?',
      kind: 'table', label: false, title: 'Rationalisation and religious decline', head: ['For decline', 'Against decline'], size: 16,
      rows: [
        ['Weber: disenchantment; natural causes replace the supernatural', 'Belief persists among people who use science daily'],
        ['Protestantism removed magic and sacraments, preparing a secular worldview (Berger, Bruce)', 'New spiritualities suggest change of form, not loss (12.3)'],
        ['Technology gives practical control, so prayer is needed less (Bruce)', 'Explains institutional decline better than private belief'],
        ['Pluralism creates a “crisis of credibility” (Berger, 1967)', 'Built on Western European history; may not transfer elsewhere'],
      ],
      note: ['Is rationalisation leading to a decline in religious belief?', 'Weigh both columns before judging.'],
      caption: 'Arguments for and against the claim that rationalisation leads to religious decline.',
    }],
  },
  'social-class-educational-attainment': {
    notesAfter: '## Cultural explanations: three positions',
    specs: [{
      name: 'cultural-positions', after: '## Cultural explanations: deprivation, difference and capital',
      kind: 'table', title: 'Cultural explanations: three positions', head: ['Position', 'Claim', 'Names'], cols: [210, 360, 230], size: 16,
      rows: [
        ['Cultural deprivation', 'Home lacks what school needs', 'Douglas (1964); Sugarman; Hyman'],
        ['Cultural difference', 'Working-class culture is different, not deficient', 'Keddie (1973); Labov'],
        ['Cultural capital', 'School rewards middle-class culture as merit', 'Bourdieu; Sullivan (2001); Lareau (2003)'],
      ],
      note: ['Do not confuse cultural deprivation with cultural capital.'],
      caption: 'Three cultural explanations of class differences in attainment.',
    }],
  },
  'social-control-conformity-resistance': {
    notesAfter: '## Mechanisms of order',
    specs: [{
      name: 'mechanisms-of-order', after: '## How is order maintained?',
      kind: 'table', title: 'How order is maintained', head: ['Mechanism', 'Argument', 'Theory'], cols: [180, 450, 170], size: 16,
      rows: [
        ['Power and authority', 'Weber: traditional, charismatic, rational-legal authority make power legitimate', 'Weberian'],
        ['Ideology', 'Ruling ideas make inequality seem fair; false consciousness', 'Marxist'],
        ['Force', 'The state claims a monopoly of legitimate force (Weber, 1919)', 'Weberian, Marxist'],
        ['Consensus', 'Shared values; Durkheim’s collective conscience', 'Functionalist'],
        ['Surveillance', 'Foucault (1975): the panopticon; people discipline themselves', 'Post-structuralist'],
      ],
      note: ['Societies combine mechanisms; heavy use of force usually signals', 'weak consent.'],
      caption: 'Five mechanisms by which order is maintained, and the theory linked to each.',
    }],
  },
};
