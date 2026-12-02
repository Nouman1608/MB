// Figure specs, part 1. Every cell is taken from the course revision notes (the lesson shares the same content).
// key = lesson suffix after cambridge-a-level-sociology-9699-; notesAfter = heading on the revision-notes page.
export const PART1 = {
  'age-and-family-life': {
    notesAfter: '## Children\'s changing position',
    specs: [{
      name: 'march-of-progress-conflict', after: '## Changes in the role and social position of children',
      kind: 'table', label: false, title: 'Children’s changing position', head: ['March of progress', 'Conflict view'], size: 16,
      rows: [
        ['Laws on child labour and compulsory schooling', 'Gittins (1985): age patriarchy'],
        ['Child protection and the UN Convention on the Rights of the Child (1989)', 'Adults control time, space, bodies and money'],
        ['Child-centred families; more say in decisions', 'Protection doubles as control'],
        ['Lower infant mortality, smaller families, more investment per child', 'Abuse shows the danger of adult power'],
      ],
      note: ['Two views of how children’s position has changed.', 'Child-centred is not child power: investment does not mean control.'],
      caption: 'The march of progress view and the conflict view of children’s position.',
    }],
  },
  'diversity-and-social-change': {
    notesAfter: '## New Right versus postmodernist',
    specs: [{
      name: 'new-right-postmodernist', after: '## New Right and postmodernist perspectives',
      kind: 'table', title: 'New Right versus postmodernist', head: ['', 'New Right', 'Postmodernist'], firstCol: 170, size: 16,
      rows: [
        ['Diversity is', 'A problem', 'Choice'],
        ['Ideal', 'Married two-parent family', 'None'],
        ['Names', 'Murray (underclass); Dennis and Erdos (1992)', 'Stacey (1990)'],
        ['Criticism', 'Poverty, not family form, explains disadvantage; blames individuals', 'Overstates choice; structures still constrain'],
      ],
      note: ['Two perspectives on family diversity.', 'Late modern addition: Giddens’ pure relationship (1992).'],
      caption: 'The New Right and postmodernists disagree about family diversity.',
    }],
  },
  'education-and-social-mobility': {
    notesAfter: '## Is the system meritocratic? Evidence grid',
    specs: [{
      name: 'meritocracy-evidence-grid', after: '## How far are education systems meritocratic today?',
      kind: 'table', label: false, title: 'Is the system meritocratic?', head: ['Supports meritocracy', 'Challenges meritocracy'], size: 16,
      rows: [
        ['Saunders, Unequal but Fair? (1996): ability and effort predicted outcomes better than class in a British cohort', 'Halsey, Heath and Ridge, Origins and Destinations (1980): service-class boys far more likely to reach university'],
        ['Mass schooling and wider higher education', 'Brown (1990): parentocracy, wealth plus parental wishes'],
        ['Anonymous marking and anti-discrimination law', 'Collins, The Credential Society (1979): credentials filter for status culture'],
        ['Functionalist role allocation', 'Bourdieu: schools reward cultural capital as if it were ability'],
      ],
      note: ['Meritocracy: rewards allocated by ability plus effort (Young, 1958).', 'Counter to Saunders: childhood ability is shaped by class, so controlling', 'for it can hide class effects.'],
      caption: 'Evidence for and against the claim that education is meritocratic.',
    }],
  },
  'ethnicity-educational-attainment': {
    notesAfter: '## Ethnicity and subcultures',
    specs: [{
      name: 'ethnicity-subcultures', after: '## Ethnicity and subcultures',
      kind: 'table', title: 'Ethnicity and subcultures', head: ['Study', 'Group', 'Finding'], cols: [220, 210, 370], size: 16,
      rows: [
        ['Fuller (1984)', 'Black girls, London comprehensive', 'Pro-education, anti-school; used success to reject labels'],
        ['Mac an Ghaill, Young, Gifted and Black (1988)', 'Black and Asian students', '“Rasta Heads” and “Warriors” resisted school; “Black Sisters” pro-education, anti-school'],
        ['Sewell (1997)', 'African-Caribbean boys', 'Conformists, innovators, retreators, rebels'],
      ],
      note: ['The same pressures produce different responses, depending on', 'gender, peers and aims.', 'Pro-education, anti-school is not the same as anti-education.'],
      caption: 'Studies of ethnicity and subcultures show different responses to school.',
    }],
  },
  'gender-educational-attainment': {
    notesAfter: '## Wider social changes',
    specs: [{
      name: 'wider-social-changes', after: '## Wider social changes and changing female expectations',
      kind: 'table', title: 'Wider social changes and girls’ attainment', head: ['Evidence', 'Finding'], cols: [270, 530], size: 16,
      rows: [
        ['Sharpe, Just Like a Girl (1976; 1994)', 'Girls’ priorities shifted from love, marriage, husbands and children to jobs, careers and independence'],
        ['Wilkinson, No Turning Back (1994)', '“Genderquake”: young women’s values shifted towards independence and paid work'],
        ['Labour market', 'Growth in service and professional jobs open to women'],
        ['Family', 'Rising divorce, later marriage: independence matters more'],
        ['Policy and ideas', 'Equal opportunities; feminism reaching schools and media'],
      ],
      note: ['Feminist split: liberal feminists see real progress; radical feminists', 'stress continuing patriarchy in subject routes and occupations.'],
      caption: 'Wider social changes help explain changing female expectations.',
    }],
  },
};
