// Figure specs, part 8. Every cell is taken from the course revision notes.
export const PART8 = {
  'theories-of-media-influences-content': {
    notesAfter: '## Theories compared',
    specs: [{
      name: 'theories-compared', after: '## Mass manipulation versus hegemony',
      kind: 'table', title: 'Five theories of media content', head: ['Theory', 'Who shapes content?', 'Evidence', 'Criticism'], cols: [150, 170, 260, 220], size: 13,
      rows: [
        ['Pluralism', 'Audiences, professional journalists', 'Market competition; public-service broadcasting (Reith: “inform, educate and entertain”)', 'Ownership concentrated; choice limited to what is offered'],
        ['Manipulative Marxism', 'Owners', 'Harold Evans leaves The Times (1982) after disputes with Murdoch', 'Little evidence of direct orders in most newsrooms'],
        ['Political economy', 'Market pressures', 'Dependence on advertising, cost-cutting (Golding and Murdock)', 'Underplays journalists’ agency'],
        ['Hegemonic Marxism', 'Journalists’ shared assumptions', 'Glasgow University Media Group, Bad News (1976) and later studies', 'Hard to prove what is taken for granted'],
        ['Postmodernism', 'No single source; fragmented audiences', 'Baudrillard, The Gulf War Did Not Take Place (1991)', 'Ignores economic power'],
      ],
      note: ['Three Marxist approaches, not one: manipulation, political economy,', 'hegemony.'],
      caption: 'Five theories of who shapes media content, with evidence and criticism.',
    }],
  },
  'theories-role-of-education': {
    notesAfter: '## New Right and social democratic views',
    specs: [{
      name: 'new-right-social-democratic', after: '## New Right and social democratic views on education and the economy',
      kind: 'table', title: 'Social democratic and New Right views', head: ['', 'Social democratic', 'New Right'], cols: [150, 320, 330], size: 15,
      rows: [
        ['Core aim', 'Equal opportunity and growth together', 'Standards, efficiency and choice'],
        ['Key idea', 'Human capital: Schultz (1961)', 'Vouchers: Friedman (1955); competition: Chubb and Moe (1990)'],
        ['Policy', 'Comprehensive schools, free state education, wider higher education', 'Marketisation, league tables, vocationalism'],
        ['Main criticism', 'Expansion has not closed class gaps; Wolf doubts spending automatically boosts growth', 'Brown (1990): parentocracy, wealth and wishes of parents replace ability and effort; Finn (1987): youth training gave cheap labour, not real skills'],
      ],
      note: ['Both tie education to growth; they disagree about state versus market.'],
      caption: 'Social democratic and New Right views of education and the economy.',
    }],
  },
  'traditional-media-and-new-media': {
    notesAfter: '## Old versus new',
    specs: [{
      name: 'old-versus-new', after: '## Differences between traditional and new media',
      kind: 'table', label: false, title: 'Traditional media versus new media', head: ['Traditional', 'New'], size: 17,
      rows: [
        ['One-to-many', 'Many-to-many'],
        ['Professional producers', 'Professional plus user-generated'],
        ['Editors as gatekeepers', 'Algorithms and users as gatekeepers'],
        ['Scheduled', 'On demand'],
        ['National', 'Global'],
        ['Easier to regulate', 'Harder to regulate'],
      ],
      note: ['Lister et al. (2003): new media are digital, interactive,', 'hypertextual and virtual.', 'The boundary is blurred: newspapers online, broadcasters streaming.'],
      caption: 'Traditional media and new media compared.',
    }],
  },
  'types-of-data-methods-research-design': {
    notesAfter: '## Research design in eight steps',
    specs: [{
      name: 'research-design-steps', after: '## Research design, stage by stage',
      kind: 'cards', perRow: 4, title: 'Research design in eight steps', size: 14,
      items: [
        { title: '1. Strategy', body: 'Survey, case study, ethnography, experiment or mixed' },
        { title: '2. Question or hypothesis', body: 'Open question (interpretivist) or testable prediction (positivist)' },
        { title: '3. Operationalisation', body: 'Define indicators, such as measuring religiosity by attendance, prayer and belief' },
        { title: '4. Sampling frame', body: 'School registers, membership lists, electoral rolls' },
        { title: '5. Sampling technique', body: 'Random, systematic, stratified, quota, snowball, opportunity' },
        { title: '6. Pilot study', body: 'Tests wording, timing, access and ethics' },
        { title: '7. Conducting', body: 'Consent, anonymity, consistent procedures' },
        { title: '8. Interpreting', body: 'Patterns, alternative explanations, limits of the sample' },
      ],
      note: ['The frame is the list; the sample is drawn from it.', 'A hypothesis must be testable.'],
      caption: 'The eight steps of research design.',
    }],
  },
};
