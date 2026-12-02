// Figure specs, part 3. Every cell is taken from the course revision notes.
export const PART3 = {
  'globalisation-and-migration': {
    notesAfter: '## Consequences',
    specs: [{
      name: 'consequences-of-migration', after: '## Consequences of migration',
      kind: 'table', title: 'Consequences of migration', head: ['', 'Receiving society', 'Sending society', 'Migrants'], cols: [120, 260, 220, 200], size: 15,
      rows: [
        ['Positive', 'Labour shortages filled; taxes; business start-ups; cultural diversity', 'Remittances; returning skills and investment', 'Higher income; safety; education for children'],
        ['Negative', 'Concern over scarce resources; tension; negative perceptions', 'Brain drain; family separation; dependence on remittances', 'Exploitation; insecure status; loss of occupational status; racism'],
      ],
      note: ['Always say who gains or loses, not just that migration has', '“positive and negative effects”.'],
      caption: 'Positive and negative consequences of migration for three groups.',
    }],
  },
  'globalisation-poverty-inequalities': {
    notesAfter: '## Explanations of global inequality',
    specs: [{
      name: 'explanations', after: '## Explaining global inequalities',
      kind: 'table', title: 'Explanations of global inequality', head: ['Explanation', 'Key names', 'Cause', 'Solution implied'], cols: [170, 250, 190, 190], size: 14,
      rows: [
        ['Modernisation / neo-liberal', 'Rostow (1960); Collier (2007)', 'Internal barriers', 'Integration and investment'],
        ['Capitalism: dependency / world-systems', 'Frank (1966); Wallerstein', 'Unequal global system', 'Change or delink from the system'],
        ['Colonialism', 'Rodney, How Europe Underdeveloped Africa (1972)', 'Extraction and export-oriented economies', 'Repair historical damage'],
        ['Post-colonialism', 'Nkrumah, Neo-Colonialism (1965)', 'Continuing economic and cultural control', 'End neo-colonial relations'],
        ['Patriarchy', 'Boserup (1970); Pearce (1978) feminisation of poverty; Mies (1986)', 'Women’s work ignored or exploited', 'Gender-focused development'],
      ],
      note: ['Compare causes and solutions, rather than just listing explanations.'],
      caption: 'Five explanations of global inequality: cause and solution implied.',
    }],
  },
  'globalisation-power-and-politics': {
    notesAfter: '## Nation state and global problems',
    specs: [{
      name: 'nation-state-views', after: '## The nation state and global problems',
      kind: 'table', label: false, title: 'The nation state and global problems', head: ['Weakened state', 'State still central', 'Transformationalist'], size: 14,
      rows: [
        ['Strange, The Retreat of the State (1996): power shifts to markets and non-state actors', 'States control borders, armies, law, tax, citizenship', 'States pool sovereignty'],
        ['Climate change crosses borders', 'Border closures in the coronavirus pandemic from 2020', 'WTO (1995), G20 leaders’ summits since 2008'],
        ['Capital mobility avoids tax and regulation', 'Paris Agreement (2015) relies on national commitments', 'Held: states change role'],
      ],
      note: ['Marxist view: states serve global capital, so weak regulation of', 'corporations reflects class interest, not incapacity.'],
      caption: 'Three views of the nation state in tackling global problems.',
    }],
  },
  'impact-of-media-on-behaviour': {
    notesAfter: '## Violent media: the evidence',
    specs: [{
      name: 'violent-media-evidence', after: '## Does violent media lead to violent behaviour?',
      kind: 'table', title: 'Violent media: the evidence', head: ['Study', 'Method', 'Finding', 'Evaluation'], cols: [170, 190, 250, 190], size: 14,
      rows: [
        ['Belson (1978)', 'Large interview survey of London boys', 'Heavier viewers of TV violence reported more serious violence', 'Correlation; relies on recall'],
        ['Bandura (1960s)', 'Laboratory experiments', 'Children imitated aggression against a doll', 'Artificial; short-term'],
        ['Feshbach and Singer (1971)', 'Field study in residential institutions', 'Boys shown aggressive TV were less aggressive', 'Supports catharsis; hard to control'],
        ['Hagell and Newburn (1994)', 'Comparison of young offenders and other young people', 'No special preference for violent programmes; less access to TV and video', 'Challenges a direct link'],
        ['St Helena natural experiment', 'Before-and-after study of television’s arrival', 'No rise in anti-social behaviour', 'Small, close-knit community'],
      ],
      note: ['Problems in the debate: defining violence; direction of cause;', 'artificial settings; time scale; other variables (family, peers, poverty).'],
      caption: 'Studies of violent media and behaviour, with an evaluation of each.',
    }],
  },
};
