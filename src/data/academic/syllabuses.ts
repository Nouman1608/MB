/**
 * Verified syllabus facts, taken from the awarding body's own pages.
 *
 * ONLY facts published by the board go here: official qualification title,
 * specification code, the board's own summary sentence, and the canonical
 * syllabus URL. Paper structures, topic lists, assessment weightings and
 * grade boundaries are NOT recorded unless read from the official syllabus
 * document — never paraphrased from memory or a third-party tutoring site.
 */
export interface Syllabus {
  boardSlug: string;
  qualificationSlug: string;
  subjectSlug: string;
  /** Exact official title as published by the board. */
  officialTitle: string;
  /**
   * The qualification's own code (matching assessments.ts and matrix.ts),
   * never a combined string of the qualification code plus its unit/paper
   * codes. Before this rule (I396/D-264), YBS11 and YEC11 stored composite
   * strings ('YBS11 / XBS11 / WBS11 / WBS12'), which rendered directly into
   * the hub and checklist page titles and only validated resources citing
   * unit codes by accident, via the codeIndex builder's generic '/'-split.
   * Put a qualification's unit or cash-in codes in `relatedCodes` instead.
   */
  code: string;
  /**
   * Other codes belonging to the same qualification family that a resource
   * may legitimately cite in its own `syllabusCodes` frontmatter -- unit
   * codes (e.g. Pearson's WBS11-WBS14), a linked AS cash-in code, or a
   * paper-suffixed unit code (e.g. 'WEC11/01'). Indexed into the same
   * codeIndex as `code` by validate-academic-content.mjs, so a resource can
   * cite any of them on its own terms rather than relying on `code` being a
   * '/'-joined combined string.
   */
  relatedCodes?: readonly string[];
  /** The board's own description. Quoted and attributed on the page. */
  boardSummary: string;
  officialUrl: string;
  verifiedOn: string;
  notes?: string;
  /**
   * D-366 (2026-09-28): a one-line note, shown on the subject hub, that the
   * site's content for this syllabus also applies to a later published
   * edition, with a link to that edition's official document. Set only
   * where the later edition has been compared with the current one and the
   * board states no significant changes affecting teaching (0580 and 9702:
   * docs/content-review/syllabus-changes-0580-9702-2028-2030.md).
   */
  /**
   * D-569: set where the current edition replaced one that pages were written
   * for. Resource and flashcard pages whose series is not `series` show the
   * note, and /syllabus-updates/ lists it.
   */
  revisedEdition?: {
    /** The current record's syllabusSeries in syllabus-topics.ts. */
    series: string;
    firstExam: string;
    /** What changed, in the words shown to students. */
    summary: string;
    /** The board's own PDF for the current edition. */
    url: string;
  };
  laterEditionNote?: {
    /** The later edition's exam years, e.g. '2028–2030'. */
    series: string;
    /** The sentence shown before the link. */
    text: string;
    /** The board's own PDF for that edition. */
    url: string;
  };
}

export const SYLLABUSES: readonly Syllabus[] = [
  {
    boardSlug: 'cambridge', qualificationSlug: 'igcse', subjectSlug: 'chemistry',
    officialTitle: 'Cambridge IGCSE Chemistry (0620)',
    code: '0620',
    boardSummary:
      'The Cambridge IGCSE Chemistry syllabus enables learners to understand the technological world in which they live, and take an informed interest in science and scientific developments.',
    officialUrl: 'https://www.cambridgeinternational.org/programmes-and-qualifications/view/cambridge-igcse-chemistry-0620/',
    verifiedOn: '2026-08-17',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'o-level', subjectSlug: 'chemistry',
    officialTitle: 'Cambridge O Level Chemistry (5070)',
    code: '5070',
    boardSummary:
      'The Cambridge O Level Chemistry syllabus helps learners to understand the technological world in which they live, and take an informed interest in science and scientific developments.',
    officialUrl: 'https://www.cambridgeinternational.org/programmes-and-qualifications/view/cambridge-o-level-chemistry-5070/',
    verifiedOn: '2026-08-25',
    notes: 'Current syllabus is Version 1, published September 2023, confirmed directly from the official syllabus PDF as valid for exams in 2026, 2027 and 2028 (June and November series). No significant changes affecting teaching since the prior version; textbooks endorsed for examination from 2023 remain suitable.',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'a-level', subjectSlug: 'chemistry',
    officialTitle: 'Cambridge International AS & A Level Chemistry (9701)',
    code: '9701',
    boardSummary:
      'Cambridge International AS & A Level Chemistry builds on the skills acquired at Cambridge IGCSE (or equivalent level).',
    officialUrl: 'https://www.cambridgeinternational.org/programmes-and-qualifications/view/cambridge-international-as-and-a-level-chemistry-9701/',
    verifiedOn: '2026-08-17',
    notes: 'Cambridge publishes 9701 as a combined AS & A Level syllabus. Marlbridge treats AS Level as a distinct qualification; AS provision is not yet an approved Marlbridge offering.',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'a-level', subjectSlug: 'physics',
    officialTitle: 'Cambridge International AS & A Level Physics (9702)',
    code: '9702',
    boardSummary:
      'Cambridge International AS & A Level Physics develops a set of transferable skills including handling data, practical problem-solving, and applying the scientific method.',
    officialUrl: 'https://www.cambridgeinternational.org/programmes-and-qualifications/view/cambridge-international-as-and-a-level-physics-9702/',
    verifiedOn: '2026-08-18',
    notes: 'Cambridge publishes 9702 as a combined AS & A Level syllabus (AS Level topics 1-11, A Level topics 12-25), the same structure as 9701 Chemistry. Marlbridge treats AS Level as a distinct qualification; AS provision is not yet an approved Marlbridge offering.',
    laterEditionNote: {
      series: '2028–2030',
      text: 'The content on this page also applies to the 2028–2030 syllabus: Cambridge states there are no significant changes which affect teaching.',
      url: 'https://www.cambridgeinternational.org/Images/744626-2028-2030-syllabus.pdf',
    },
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'o-level', subjectSlug: 'physics',
    officialTitle: 'Cambridge O Level Physics (5054)',
    code: '5054',
    boardSummary:
      'The Cambridge O Level Physics syllabus helps learners to understand the technological world in which they live, and take an informed interest in science and scientific developments.',
    officialUrl: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-o-level-physics-5054/',
    verifiedOn: '2026-08-25',
    notes: 'Current syllabus is Version 2, published December 2025, confirmed directly from the official syllabus PDF as valid for exams in 2026, 2027 and 2028 (June and November series). No significant changes affecting teaching since the prior version; textbooks endorsed for examination from 2023 remain suitable. Four components: Paper 1 Multiple Choice and Paper 2 Theory (written), plus practical assessment via Paper 3 Practical Test or Paper 4 Alternative to Practical.',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'igcse', subjectSlug: 'physics',
    officialTitle: 'Cambridge IGCSE Physics (0625)',
    code: '0625',
    boardSummary:
      'Cambridge IGCSE Physics helps learners understand the technological world in which they live, and take an informed interest in science and scientific developments through Core and Extended tiers of study.',
    officialUrl: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-physics-0625/',
    verifiedOn: '2026-08-27',
    notes: 'Current syllabus confirmed directly from the official PDF as valid for the 2026, 2027 and 2028 series. Tiered (Core/Extended) via choice of Paper 1/3 (Core) or Paper 2/4 (Extended), plus a practical component via Paper 5 Practical Test or Paper 6 Alternative to Practical.',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'o-level', subjectSlug: 'mathematics',
    officialTitle: 'Cambridge O Level Mathematics (Syllabus D) (4024)',
    code: '4024',
    boardSummary:
      'Cambridge O Level Mathematics (Syllabus D) gives learners a solid foundation for further study, developing number, algebra, geometry, mensuration, trigonometry, statistics and probability skills for candidates going on to Cambridge International AS & A Level Mathematics or equivalent.',
    officialUrl: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-o-level-mathematics-d-4024/',
    verifiedOn: '2026-08-18',
    notes: 'The summary is a Marlbridge-written factual description, not a verbatim quote — the syllabus overview page could not be fetched directly on 2026-08-18 (redirect-only response); code, series and content verified independently against the official syllabus PDF.',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'o-level', subjectSlug: 'biology',
    officialTitle: 'Cambridge O Level Biology (5090)',
    code: '5090',
    boardSummary:
      'With an emphasis on human biology, the Cambridge O Level Biology syllabus enables learners to understand the technological world in which they live, and take an informed interest in science and scientific developments.',
    officialUrl: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-o-level-biology-5090/',
    verifiedOn: '2026-08-18',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'o-level', subjectSlug: 'business',
    officialTitle: 'Cambridge O Level Business Studies (7115)',
    code: '7115',
    boardSummary:
      'Learners consider a range of stakeholder perspectives, from the individual to national government, when studying the Cambridge O Level Business Studies syllabus.',
    officialUrl: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-o-level-business-studies-7115/',
    verifiedOn: '2026-08-18',
    notes: '7115 is current through its final examination series in 2026; Cambridge replaces it with 7081 "Cambridge O Level Business" (same lineage, shortened name) from 2027.',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'o-level', subjectSlug: 'economics',
    officialTitle: 'Cambridge O Level Economics (2281)',
    code: '2281',
    boardSummary:
      'The Cambridge O Level Economics syllabus develops an understanding of economic terminology and principles, and of basic economic theory. Learners find out about the economics of developed and developing nations and how these interrelate.',
    officialUrl: 'https://www.cambridgeinternational.org/Images/718206-2027-2029-syllabus.pdf',
    verifiedOn: '2026-12-14',
    notes: 'For exams in 2027, 2028 and 2029 this is a revised syllabus. Paper 1 is now 1 hour for 40 marks and Paper 2 is 2 hours for 80 marks, and some content has been removed or added. Cambridge lists as removed or much reduced: trade unions as a topic of its own, causes and forms of the growth of firms, the role of government, principles of taxation, changing patterns and levels of employment, part of deflation, interpreting population pyramids and fixed exchange rates. Additions include the concept of scarcity and the causes and consequences of changes in globalisation. Marlbridge study pages and flashcards for 2281 were written for the 2026 syllabus and are being checked against this one.',
    revisedEdition: {
      series: '2027-2029',
      firstExam: '2027',
      summary: 'Paper 1 is now 1 hour for 40 marks and Paper 2 is 2 hours for 80 marks, and some content has been removed or added.',
      url: 'https://www.cambridgeinternational.org/Images/718206-2027-2029-syllabus.pdf',
    },
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'a-level', subjectSlug: 'accounting',
    officialTitle: 'Cambridge International AS & A Level Accounting (9706)',
    code: '9706',
    boardSummary:
      'The Cambridge International AS and A Level Accounting syllabus enables learners to apply their accounting knowledge and understanding in order to analyse and present information, give reasoned explanations, and make judgements and recommendations.',
    officialUrl: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-accounting-9706/',
    verifiedOn: '2026-08-25',
    notes: 'Current syllabus is Version 2, published December 2025, confirmed directly from the official syllabus PDF as valid for exams in 2026, 2027 and 2028 (June, November and March-in-India series); only change from Version 1 (September 2023) was an updated weblink reference. Cambridge International AS Level candidates study topics 1.1-2.2; A Level candidates study all topics 1.1-4.4, with AS content assumed knowledge for A Level papers. Four components: Paper 1 Multiple Choice, Paper 2 Fundamentals of Accounting (AS Level), Paper 3 Financial Accounting, Paper 4 Cost and Management Accounting (A Level).',
  },
  {
    boardSlug: 'aqa', qualificationSlug: 'a-level', subjectSlug: 'accounting',
    officialTitle: 'AQA A-level Accounting (7127)',
    code: '7127',
    boardSummary:
      "AQA Accounting helps develop students' interest in the subject and their analytical and critical thinking skills.",
    officialUrl: 'https://www.aqa.org.uk/subjects/accounting/a-level/accounting-7127',
    verifiedOn: '2026-08-18',
    notes: 'Confirmed live and current (not withdrawn): next exam listed as 17 May 2027, specification first teaching 2017, subject content spans 18 topics from the role of the accountant through ethical considerations.',
  },

  // ===========================================================================
  // OCR — verified directly at ocr.org.uk (Cambridge OCR), 2026-08-18. OCR is
  // NOT offered by Marlbridge (see boards.ts, matrix.ts) — these entries exist
  // as real, verified reference data so OCR is first-class in the model,
  // ready if Marlbridge ever decides to offer it. GCSE quotes below were
  // captured directly from ocr.org.uk's individual GCSE qualification pages;
  // A-Level quotes were re-verified live in this session.
  // ===========================================================================
  {
    boardSlug: 'ocr', qualificationSlug: 'gcse', subjectSlug: 'chemistry',
    officialTitle: 'OCR GCSE Chemistry A (Gateway Science) (J248)',
    code: 'J248',
    boardSummary:
      "Our GCSE Chemistry A (Gateway Science) qualification develops students' broad scientific knowledge as well as their conceptual understanding of a range of topics within chemistry itself. They develop practical and problem-solving skills and an ability to evaluate claims based on science through critical analysis.",
    officialUrl: 'https://www.ocr.org.uk/qualifications/gcse/gateway-science-suite-chemistry-a-j248-from-2016/',
    verifiedOn: '2026-08-18',
    notes: 'Qualification number 601/8663/X. A parallel "Twenty First Century Science" suite (Chemistry B, J258) also exists; J248 (Gateway Science) recorded here for consistency with a single-code-per-subject pattern.',
  },
  {
    boardSlug: 'ocr', qualificationSlug: 'gcse', subjectSlug: 'physics',
    officialTitle: 'OCR GCSE Physics A (Gateway Science) (J249)',
    code: 'J249',
    boardSummary:
      "Our GCSE in Physics A (Gateway Science) introduces students to the key concepts of physics, integrating theory with practical skills. It helps students develop their knowledge of scientific methodology and their conceptual understanding of physics and how this can be applied to the world around them.",
    officialUrl: 'https://www.ocr.org.uk/qualifications/gcse/gateway-science-suite-physics-a-j249-from-2016/',
    verifiedOn: '2026-08-18',
    notes: 'Qualification number 601/8651/3.',
  },
  {
    boardSlug: 'ocr', qualificationSlug: 'gcse', subjectSlug: 'biology',
    officialTitle: 'OCR GCSE Biology A (Gateway Science) (J247)',
    code: 'J247',
    boardSummary:
      "Our GCSE in Biology A (Gateway Science) helps students develop their biological knowledge and scientific thinking. They discover how key concepts in biology make sense of the observed diversity of natural phenomena. Practical skills are integrated with the theoretical topics.",
    officialUrl: 'https://www.ocr.org.uk/qualifications/gcse/gateway-science-suite-biology-a-j247-from-2016/',
    verifiedOn: '2026-08-18',
    notes: 'Qualification number 601/8589/2.',
  },
  {
    boardSlug: 'ocr', qualificationSlug: 'gcse', subjectSlug: 'mathematics',
    officialTitle: 'OCR GCSE (9-1) Mathematics (J560)',
    code: 'J560',
    boardSummary:
      "Our GCSE (9-1) Mathematics qualification encourages students to develop a positive attitude towards the subject and recognise the importance of mathematics in daily life. Students build on a sound base of conceptual understanding to apply mathematical techniques in a variety of authentic contexts.",
    officialUrl: 'https://www.ocr.org.uk/qualifications/gcse/mathematics-j560-from-2015/',
    verifiedOn: '2026-08-18',
    notes: 'Qualification number 601/4606/0.',
  },
  {
    boardSlug: 'ocr', qualificationSlug: 'gcse', subjectSlug: 'business',
    officialTitle: 'OCR GCSE Business (J204)',
    code: 'J204',
    boardSummary:
      "Our GCSE in Business equips students with the skills and confidence to explore how different business situations affect decision-making. They develop their understanding of concepts, objectives and terminology, and the impact of contemporary issues on business operations.",
    officialUrl: 'https://www.ocr.org.uk/qualifications/gcse/business-j204-from-2017/',
    verifiedOn: '2026-08-18',
    notes: 'Qualification number 603/0295/1.',
  },
  {
    boardSlug: 'ocr', qualificationSlug: 'gcse', subjectSlug: 'economics',
    officialTitle: 'OCR GCSE Economics (J205)',
    code: 'J205',
    boardSummary:
      "Our GCSE in Economics introduces students to basic economic concepts and helps them develop the appropriate range of analytical, critical and reasoning skills to enable them to think as economists. They learn how consumers, producers and governments interact in markets nationally and internationally.",
    officialUrl: 'https://www.ocr.org.uk/qualifications/gcse/economics-j205-from-2017/',
    verifiedOn: '2026-08-18',
    notes: 'Qualification number 603/0143/0.',
  },
  {
    boardSlug: 'ocr', qualificationSlug: 'a-level', subjectSlug: 'chemistry',
    officialTitle: 'OCR A Level Chemistry A (H432)',
    code: 'H432',
    boardSummary:
      'Our A Level Chemistry A qualification is a content-led course designed to develop theoretical and practical chemistry skills, knowledge and understanding.',
    officialUrl: 'https://www.ocr.org.uk/qualifications/as-and-a-level/chemistry-a-h032-h432-from-2015/',
    verifiedOn: '2026-08-18',
    notes: 'Qualification number 601/5255/2. Sibling AS Level Chemistry A is H032, qualification number 601/5256/4 — not recorded as a separate matrix row (this repo records A Level codes, not AS siblings, for other boards too).',
  },
  {
    boardSlug: 'ocr', qualificationSlug: 'a-level', subjectSlug: 'physics',
    officialTitle: 'OCR A Level Physics A (H556)',
    code: 'H556',
    boardSummary:
      'Our A Level in Physics A, enables students to build on their knowledge of the laws of physics, applying their understanding to solve problems on topics ranging from subatomic particles to the entire universe. They also have the opportunity to develop all the relevant practical skills.',
    officialUrl: 'https://www.ocr.org.uk/qualifications/as-and-a-level/physics-a-h156-h556-from-2015/',
    verifiedOn: '2026-08-18',
    notes: 'Qualification number 601/4743/X.',
  },
  {
    boardSlug: 'ocr', qualificationSlug: 'a-level', subjectSlug: 'biology',
    officialTitle: 'OCR A Level Biology A (H420)',
    code: 'H420',
    boardSummary:
      'Our A Level in Biology A allows students to develop relevant practical skills alongside essential knowledge and understanding of a range of biological concepts and scientific methods. Biological mathematics and problem-solving skills can be fully integrated into teaching and learning.',
    officialUrl: 'https://www.ocr.org.uk/qualifications/as-and-a-level/biology-a-h020-h420-from-2015/',
    verifiedOn: '2026-08-18',
    notes: 'Qualification number 601/4260/1.',
  },
  {
    boardSlug: 'ocr', qualificationSlug: 'a-level', subjectSlug: 'mathematics',
    officialTitle: 'OCR A Level Mathematics A (H240)',
    code: 'H240',
    boardSummary:
      'Our new A Level Mathematics A qualification has been developed to provide students with a coherent course of study to develop mathematical understanding. Students are encouraged to think, act and communicate mathematically, providing them with the skills to analyse situations in mathematics and elsewhere.',
    officialUrl: 'https://www.ocr.org.uk/qualifications/as-and-a-level/mathematics-a-h230-h240-from-2017/',
    verifiedOn: '2026-08-18',
    notes: 'Qualification number 603/1038/8.',
  },
  {
    boardSlug: 'ocr', qualificationSlug: 'a-level', subjectSlug: 'business',
    officialTitle: 'OCR A Level Business (H431)',
    code: 'H431',
    boardSummary:
      "Our A Level Business qualification stimulates and encourages students' interest in how business works. It fosters an understanding of business operations in a variety of contexts and helps students develop a range of relevant generic skills and ways of thinking.",
    officialUrl: 'https://www.ocr.org.uk/qualifications/as-and-a-level/business-h031-h431-from-2015/',
    verifiedOn: '2026-08-18',
    notes: 'Qualification number 601/4675/8. H431 is being withdrawn: final first teach September 2025, final assessment summer 2027. OCR\'s replacement A Level Business (H436) has been taught from September 2026 and is the current specification for new students.',
  },
  {
    boardSlug: 'ocr', qualificationSlug: 'a-level', subjectSlug: 'economics',
    officialTitle: 'OCR A Level Economics (H460)',
    code: 'H460',
    boardSummary:
      'Our refreshed Economics A Level qualification gives a strong grounding in both micro- and macroeconomics, and applies both to the modern world, making it topical and engaging. It helps students develop the skills, knowledge and understanding that will enable them to think and reason as economists.',
    officialUrl: 'https://www.ocr.org.uk/qualifications/as-and-a-level/economics-h060-h460-from-2019/',
    verifiedOn: '2026-08-18',
    notes: 'Qualification number 601/4799/4.',
  },
  {
    boardSlug: 'ocr', qualificationSlug: 'as-level', subjectSlug: 'economics',
    officialTitle: 'OCR AS Level Economics (H060)',
    code: 'H060',
    boardSummary:
      'OCR AS Level Economics gives a grounding in both microeconomics and macroeconomics, applied to local, national and global contexts, and is co-teachable with OCR A Level Economics (H460).',
    officialUrl: 'https://www.ocr.org.uk/qualifications/as-and-a-level/economics-h060-h460-from-2019/',
    verifiedOn: '2026-11-19',
    notes: 'Version 3.0 (June 2026), for first assessment in 2020 (first teaching 2019; co-taught with A Level Economics H460). Two components, Microeconomics (H060/01) and Macroeconomics (H060/02), each 1 hour 30 minutes, 60 marks and 50% of the AS. Content: Introduction to microeconomics and The role of markets (Component 1); Aggregate demand and aggregate supply, Economic policy objectives, Implementing policy and The global context (Component 2).',
  },

  // ===========================================================================
  // AQA — verified directly at aqa.org.uk specification pages, 2026-08-18.
  // ===========================================================================
  {
    boardSlug: 'aqa', qualificationSlug: 'gcse', subjectSlug: 'english-language',
    officialTitle: 'AQA GCSE English Language (8700)',
    code: '8700',
    boardSummary:
      "The specification will enable students of all abilities to develop the skills they need to read, understand and analyse a wide range of different texts covering the 19th, 20th and 21st century time periods as well as to write clearly, coherently and accurately using a range of vocabulary and sentence structures.",
    officialUrl: 'https://www.aqa.org.uk/subjects/english/gcse/english-8700/specification',
    verifiedOn: '2026-08-18',
    notes: "Assessed across two equally-weighted papers: Paper 1 'Explorations in Creative Reading and Writing' and Paper 2 'Writers' Viewpoints and Perspectives', plus a separately-reported spoken language endorsement (not counted in the GCSE grade). Fully co-teachable with AQA GCSE English Literature (8702).",
  },
  {
    boardSlug: 'aqa', qualificationSlug: 'gcse', subjectSlug: 'world-history',
    officialTitle: 'AQA GCSE History (8145)',
    code: '8145',
    boardSummary:
      "AQA's GCSE History enables students to study different aspects of the past, so they can engage with key issues such as conflict, understand what drives change and how the past influences the present.",
    officialUrl: 'https://www.aqa.org.uk/subjects/history/gcse/history-8145/specification',
    verifiedOn: '2026-08-18',
    notes: "Subject content is organised into two components: 'Understanding the Modern World' and 'Shaping the Nation', including a historic environment study of specified sites (the specified sites are refreshed periodically — the 2026-2028 series list was current at verification).",
  },
  {
    boardSlug: 'aqa', qualificationSlug: 'a-level', subjectSlug: 'sociology',
    officialTitle: 'AQA A-level Sociology (7192)',
    code: '7192',
    boardSummary:
      "This qualification offers an engaging and effective introduction to Sociology. Students will learn the fundamentals of the subject and develop skills valued by higher education and employers, including critical analysis, independent thinking and research.",
    officialUrl: 'https://www.aqa.org.uk/subjects/sociology/a-level/sociology-7192/specification',
    verifiedOn: '2026-08-18',
    notes: "Subject content spans three components: Education with Theory and Methods, Topics in Sociology (options), and Crime and Deviance with Theory and Methods. Assessment uses short-answer and extended-essay questions, including a 'methods in context' question. AS (7191) and A-level are co-teachable within the first year of study.",
  },
  // =========================================================================
  // OXFORDAQA — syllabus prose completed, v1.1 WS2, 2026-08-18. All 30 ACTIVE
  // combinations. Every officialTitle, code, boardSummary quote and notes fact
  // was independently re-verified against the current oxfordaqa.com
  // qualification page and its linked specification PDF on 2026-08-18 — not
  // carried over from the WS4 matrix source citations, which only referenced
  // the qualifications index page. boardSummary is a genuine short quote from
  // the board's own overview text; notes is original Marlbridge prose.
  // =========================================================================
  {
    boardSlug: 'oxfordaqa', qualificationSlug: 'igcse', subjectSlug: 'mathematics',
    officialTitle: 'OxfordAQA International GCSE Mathematics (9260)',
    code: '9260',
    boardSummary:
      'With a focus on Pure Maths, reasoning skills and the real-life application of mathematical concepts, the OxfordAQA International GCSE Mathematics qualification ensures that students have the best possible preparation for A-level, university and beyond.',
    officialUrl: 'https://www.oxfordaqa.com/qualifications/international-gcse-mathematics/',
    verifiedOn: '2026-08-18',
    notes: 'Content is organised into four areas — number, algebra, geometry and measures, and probability and statistics — assessed across two linear papers with no coursework. Candidates sit either the Core tier (grades 1-5) or the Extension tier (grades 4-9); both papers in a tier are equally weighted and a scientific calculator is permitted throughout. First teaching September 2016, first examined May/June 2018.',
  },
  {
    boardSlug: 'oxfordaqa', qualificationSlug: 'a-level', subjectSlug: 'mathematics',
    officialTitle: 'OxfordAQA International AS and A-level Mathematics (9660)',
    code: '9660',
    boardSummary:
      'This qualification has a strong emphasis on pure mathematics to equip students for undergraduate study.',
    officialUrl: 'https://www.oxfordaqa.com/qualifications/international-as-a-level-mathematics/',
    verifiedOn: '2026-08-18',
    notes: 'A modular qualification built from four units: two AS units (Pure Maths, and Pure Maths with Statistics and Mechanics) and two A2 units (further Pure Maths, plus a choice of a Statistics or a Mechanics option). The AS units can be certificated as a stand-alone International AS award or carried forward, each worth 20% of the full A-level; units can be resat any number of times with the best result counted. First teaching September 2017; first AS exams May/June 2018; first A-level exams May/June 2019.',
  },
  {
    boardSlug: 'oxfordaqa', qualificationSlug: 'igcse', subjectSlug: 'computer-science',
    officialTitle: 'OxfordAQA International GCSE Computer Science (9210)',
    code: '9210',
    boardSummary:
      'This International GCSE Computer Science specification is a motivating, hands-on course designed to enable you to teach computing as a real science, one in which practical application of skills is at the heart of your classroom.',
    officialUrl: 'https://www.oxfordaqa.com/qualifications/international-gcse-computer-science/',
    verifiedOn: '2026-08-18',
    notes: 'Covers algorithms, programming, data representation, computer systems, networks, cyber security, relational databases and SQL, and web page design, across two linear papers: an on-screen programming paper set against a pre-released skeleton program (available in C#, Python or Visual Basic) and a written paper on concepts and principles, each worth 50%. No coursework. First teaching September 2017, first examined May/June 2019.',
  },
  {
    boardSlug: 'oxfordaqa', qualificationSlug: 'a-level', subjectSlug: 'computer-science',
    officialTitle: 'OxfordAQA International AS and A-level Computer Science (9645)',
    code: '9645',
    boardSummary:
      'Through a practical approach that balances traditional and modern computing methodologies with programming and creativity, our International AS/A-level Computer Science course develops the skills needed for the future.',
    officialUrl: 'https://www.oxfordaqa.com/qualifications/international-as-a-level-computer-science/',
    verifiedOn: '2026-08-18',
    notes: 'A modular qualification spanning procedural and object-oriented programming, data structures and algorithms, computer organisation and architecture, theory of computation, networking and cyber security, databases and artificial intelligence, across two AS papers (an on-screen programming exam and a written paper, each 50% of AS/20% of A-level) and two further A2 papers. This is a recently revised specification: first teaching September 2024, first International AS exams May/June 2025, first International A-level exams May/June 2026.',
  },
  {
    boardSlug: 'oxfordaqa', qualificationSlug: 'igcse', subjectSlug: 'biology',
    officialTitle: 'OxfordAQA International GCSE Biology (9201)',
    code: '9201',
    boardSummary:
      'Prepare for further study with this thorough grounding in the practical skills needed to be a working scientist.',
    officialUrl: 'https://www.oxfordaqa.com/qualifications/international-gcse-biology/',
    verifiedOn: '2026-08-18',
    notes: "Covers organisation, bioenergetics, ecology, organisms' interaction with the environment, and inheritance, variation and evolution, across two linear papers of equal weight; either paper may draw on any part of the specification, and practical skills are assessed within the written papers rather than through a separate practical exam. First teaching September 2016, first examined May/June 2018.",
  },
  {
    boardSlug: 'oxfordaqa', qualificationSlug: 'a-level', subjectSlug: 'biology',
    officialTitle: 'OxfordAQA International AS and A-level Biology (9610)',
    code: '9610',
    boardSummary:
      'Thanks to relevant, up-to-date and motivating content, this International AS and A-level Biology specification gives students an excellent springboard to higher level study, allowing them to demonstrate the skills required for university study of subjects such as Biology, Medicine or Dentistry.',
    officialUrl: 'https://www.oxfordaqa.com/qualifications/international-as-a-level-biology/',
    verifiedOn: '2026-08-18',
    notes: 'Five units carry students from diversity of living organisms and biological systems/disease at AS through to populations and genes, control, and a synoptic paper at A2. Students complete ten required practical activities, assessed through the written papers rather than a separate practical exam; AS units are cashable as a stand-alone AS award or carried forward at 20% each toward the full A-level, with unlimited resits. First teaching September 2016; first AS exams May/June 2017; first A-level exams May/June 2018.',
  },
  {
    boardSlug: 'oxfordaqa', qualificationSlug: 'igcse', subjectSlug: 'chemistry',
    officialTitle: 'OxfordAQA International GCSE Chemistry (9202)',
    code: '9202',
    boardSummary:
      'This International GCSE Chemistry qualification contains a broad range of topics designed to engage students in chemistry whilst providing the knowledge and understanding required for progression to A-level.',
    officialUrl: 'https://www.oxfordaqa.com/qualifications/international-gcse-chemistry/',
    verifiedOn: '2026-08-18',
    notes: 'Ten topic areas run from atomic structure and bonding through quantitative chemistry, periodicity, rates and energy changes to organic chemistry, assessed across two equally weighted linear papers with practical knowledge examined through the written papers. First teaching September 2016, first examined May/June 2018.',
  },
  {
    boardSlug: 'oxfordaqa', qualificationSlug: 'a-level', subjectSlug: 'chemistry',
    officialTitle: 'OxfordAQA International AS and A-level Chemistry (9620)',
    code: '9620',
    boardSummary:
      'Mirroring the way many universities split their content, each section begins with an overview, which puts the topic into a broader chemical context and ensures understanding of the place of each topic within the subject.',
    officialUrl: 'https://www.oxfordaqa.com/qualifications/international-as-a-level-chemistry/',
    verifiedOn: '2026-08-18',
    notes: "Structured around physical, inorganic and organic chemistry across five units, with a dedicated Practical and Synoptic paper at A2 built on ten required practicals (assessed through written questions rather than a hands-on exam). AS units are worth 50% of the AS award or 20% each toward the full A-level. First teaching September 2019; first AS and A-level exams May/June 2020 — a later first-teaching cohort than OxfordAQA's Biology and Physics AS/A-level.",
  },
  {
    boardSlug: 'oxfordaqa', qualificationSlug: 'igcse', subjectSlug: 'physics',
    officialTitle: 'OxfordAQA International GCSE Physics (9203)',
    code: '9203',
    boardSummary:
      'This International GCSE Physics qualification is designed to engage students in physics. It brings the science to life for non-native English speakers, while teaching students to reason and work scientifically.',
    officialUrl: 'https://www.oxfordaqa.com/qualifications/international-gcse-physics/',
    verifiedOn: '2026-08-18',
    notes: 'Covers forces, energy, waves, the particle model of matter, electricity and magnetism, electricity generation and distribution, nuclear physics and space physics, across two equally weighted linear papers with practical knowledge examined through the written papers. First teaching September 2016, first examined May/June 2018.',
  },
  {
    boardSlug: 'oxfordaqa', qualificationSlug: 'a-level', subjectSlug: 'physics',
    officialTitle: 'OxfordAQA International AS and A-level Physics (9630)',
    code: '9630',
    boardSummary:
      'This International AS/A-level specification covers all topics that students are expected to be familiar with in order to study Physics at university. It features carefully balanced depth and breadth of content that includes topics with contemporary and international relevance such as renewable energy.',
    officialUrl: 'https://www.oxfordaqa.com/qualifications/international-as-a-level-physics/',
    verifiedOn: '2026-08-18',
    notes: 'Five units run from mechanics, materials and atoms through fields, energy and energy resources to a dedicated Physics in Practice paper built on ten required practicals, assessed through written questions. AS units are worth 50% of the AS award or 20% each toward the full A-level, with unlimited resits. First teaching September 2019; first AS and A-level exams May/June 2020.',
  },
  {
    boardSlug: 'oxfordaqa', qualificationSlug: 'igcse', subjectSlug: 'accounting',
    officialTitle: 'OxfordAQA International GCSE Accounting (9215)',
    code: '9215',
    boardSummary:
      'With a focus on practical skills and application, our International GCSE Accounting course is both professionally relevant and academically engaging for students.',
    officialUrl: 'https://www.oxfordaqa.com/qualifications/international-gcse-accounting/',
    verifiedOn: '2026-08-18',
    notes: 'Covers sources and recording of data, verification of accounting records, the development of the accounting model, preparing financial statements, and interpreting and communicating financial information, across two equally weighted written papers with no coursework. First teaching September 2024, first examined May/June 2026 — a recently launched specification.',
  },
  {
    boardSlug: 'oxfordaqa', qualificationSlug: 'a-level', subjectSlug: 'accounting',
    officialTitle: 'OxfordAQA International AS and A-level Accounting (9615)',
    code: '9615',
    boardSummary:
      'Our International AS/A-level Accounting course emphasises applying skills to practical contexts, so your students are ready to take on the challenges accountants face in the workplace.',
    officialUrl: 'https://www.oxfordaqa.com/qualifications/international-as-a-level-accounting/',
    verifiedOn: '2026-08-18',
    notes: 'Builds from the role of the accountant and the double-entry model through verification, financial statements for different business types, budgeting and costing methods, to capital investment appraisal and ethics. AS content is half of the A-level content, contributing 40% of the final A-level marks (A2 content the remaining 60%); students may sit AS in year one and A2 in year two, or take all units together at the end. A recently launched specification: first teaching September 2024, first AS exams May/June 2025, first A-level exams May/June 2026.',
  },
  {
    boardSlug: 'oxfordaqa', qualificationSlug: 'igcse', subjectSlug: 'business',
    officialTitle: 'OxfordAQA International GCSE Business (9225)',
    code: '9225',
    boardSummary:
      'Designed for students outside of the UK, the OxfordAQA International GCSE Business specification teaches learners real-world business planning and operations skills using international case studies and terminology to ensure it is relevant and motivating.',
    officialUrl: 'https://www.oxfordaqa.com/qualifications/international-gcse-business/',
    verifiedOn: '2026-08-18',
    notes: 'Covers business in the real world, influences on business, business operations, human resources, marketing and finance, across two equally weighted written papers with no coursework. First teaching September 2020, first examined May/June 2022.',
  },
  {
    boardSlug: 'oxfordaqa', qualificationSlug: 'a-level', subjectSlug: 'business',
    officialTitle: 'OxfordAQA International AS and A-level Business (9625 / 9725)',
    code: '9625 / 9725',
    boardSummary:
      'OxfordAQA International AS and A-level Business is a relevant and engaging specification that supports progression to further education and employment.',
    officialUrl: 'https://www.oxfordaqa.com/qualifications/international-as-a-level-business-revised/',
    verifiedOn: '2026-08-18',
    notes: 'OxfordAQA is running two specifications side by side during a transition: the legacy 9625 (first teaching September 2018) is open to its final AS exams in May/June 2026 and final A-level exams in May/June 2027, while the revised 9725 takes over for new starts from September 2026, with first AS exams May/June 2027 and first A-level exams May/June 2028. Both cover what is business, marketing, operations, human resources and finance at AS, with strategy, analysis and decision-making content added at A2; the revised specification restructures A2 assessment around case-study questions. Students beginning the course from September 2026 follow 9725; those already partway through follow 9625 to completion.',
  },
  {
    boardSlug: 'oxfordaqa', qualificationSlug: 'igcse', subjectSlug: 'economics',
    officialTitle: 'OxfordAQA International GCSE Economics (9214)',
    code: '9214',
    boardSummary:
      'With a focus on the real-world applications of economics, this International GCSE Economics course will stimulate and inspire your students.',
    officialUrl: 'https://www.oxfordaqa.com/qualifications/international-gcse-economics/',
    verifiedOn: '2026-08-18',
    notes: 'Split into how markets work (resource allocation, price determination, costs and profit, market failure) and how economies work (government policy, international trade, money and financial markets), across two equally weighted written papers with no coursework. First teaching September 2023, first examined May/June 2025 — a recently launched specification.',
  },
  {
    boardSlug: 'oxfordaqa', qualificationSlug: 'a-level', subjectSlug: 'economics',
    officialTitle: 'OxfordAQA International AS and A-level Economics (9640)',
    code: '9640',
    boardSummary:
      'Reflecting recent developments in international economics, this International AS/A-level specification places an emphasis on behavioural economics, the importance of financial markets, inequality within and between countries, and environmental issues.',
    officialUrl: 'https://www.oxfordaqa.com/qualifications/international-as-a-level-economics/',
    verifiedOn: '2026-08-18',
    notes: 'AS content covers the operation of markets, market failure and the role of government, plus the national economy in a global environment; A2 adds business behaviour and the distribution of income, and economic development and the global environment, with a quantitative skills strand running throughout. AS content is 50% of the A-level content but contributes 40% of the final marks (A2 the remaining 60%); AS and A2 can be taken across two years or together at the end. First teaching September 2020; first AS exams May/June 2021; first A-level exams May/June 2022.',
  },
  {
    boardSlug: 'oxfordaqa', qualificationSlug: 'igcse', subjectSlug: 'english-language',
    officialTitle: 'OxfordAQA International GCSE English Language (9270)',
    code: '9270',
    boardSummary:
      "Thanks to its rigorous summative assessment of students' skills and abilities, this International English GCSE specification offers excellent preparation for International AS and A-level English Language, as well as giving students a grounding in a wide variety of language that will stay with them for life.",
    officialUrl: 'https://www.oxfordaqa.com/qualifications/international-gcse-english-language/',
    verifiedOn: '2026-08-18',
    notes: 'Paper 1 (Literary Non-Fiction and Composition) is sat by all candidates; Paper 2 offers a choice between a Source-Based Reading and Directed Writing exam or a teacher-assessed, board-moderated non-exam assessment, weighted 60/40 with Paper 1. An optional Speaking and Listening endorsement is separately certificated. First teaching September 2016, first examined May/June 2018.',
  },
  {
    boardSlug: 'oxfordaqa', qualificationSlug: 'a-level', subjectSlug: 'english-language',
    officialTitle: 'OxfordAQA International AS and A-level English Language (9670)',
    code: '9670',
    boardSummary:
      'The assessment of this qualification reflects the style of assessment adopted at university level, providing an ideal platform for higher education.',
    officialUrl: 'https://www.oxfordaqa.com/qualifications/international-as-a-level-english-language/',
    verifiedOn: '2026-08-18',
    notes: 'Four units move from language and context and language and society at AS to language variation and a final language exploration unit at A2, the last offered as either an exam or a non-exam assessment (a language investigation, teacher-assessed and board-moderated). AS is separately certificated or carried forward at 20% per unit toward the full A-level, with unlimited resits. First teaching September 2017; first AS exams May/June 2018; first A-level exams May/June 2019.',
  },
  {
    boardSlug: 'oxfordaqa', qualificationSlug: 'igcse', subjectSlug: 'english-literature',
    officialTitle: 'OxfordAQA International GCSE English Literature (9275)',
    code: '9275',
    boardSummary:
      "This International GCSE qualification takes a skills-based approach to the study of English literature that is consistent across the genres. So whatever your students' interests, you can be sure that the course will develop skills in independent research and learning and provide invaluable preparation for higher level study.",
    officialUrl: 'https://www.oxfordaqa.com/qualifications/international-gcse-english-literature/',
    verifiedOn: '2026-08-18',
    notes: 'Two routes are offered: Route A (two exam papers on Prose and Drama, then Poetry and Unseen Texts) and Route B (the same Prose and Drama paper, a shorter Poetry paper, plus a teacher-assessed, board-moderated non-exam assessment). This specification is being revised for first teaching September 2026 with a refreshed set-text and poetry list; the current set texts and papers remain live for cohorts already underway, with final exams May/June 2027 and final resits November 2027. Students starting from September 2026 follow the revised set-text list.',
  },
  {
    boardSlug: 'oxfordaqa', qualificationSlug: 'a-level', subjectSlug: 'english-literature',
    officialTitle: 'OxfordAQA International AS and A-level English Literature (9675)',
    code: '9675',
    boardSummary:
      'This International AS and A-level English Literature specification encourages the independent study of a range of texts within a shared context, giving logic and meaning to the way that texts are grouped for study.',
    officialUrl: 'https://www.oxfordaqa.com/qualifications/international-as-a-level-english-literature/',
    verifiedOn: '2026-08-18',
    notes: 'Four units run from Elizabethan/Jacobean and later dramatic tragedy, through prose and poetry, to a selection of crime and mystery-themed texts at A2, with the final unit offered as either an unseen-texts exam or two teacher-assessed, board-moderated essays. AS is separately certificated or carried forward at 20% per unit toward the full A-level. First teaching September 2017; first AS exams May/June 2018; first A-level exams May/June 2019.',
  },
  {
    boardSlug: 'oxfordaqa', qualificationSlug: 'igcse', subjectSlug: 'geography',
    officialTitle: 'OxfordAQA International GCSE Geography (9230)',
    code: '9230',
    boardSummary:
      'OxfordAQA International GCSE Geography is a globally relevant course which introduces students to the fundamental theories, concepts and processes of geography at global, regional and local scales, with the opportunity for teachers to use relevant local examples.',
    officialUrl: 'https://www.oxfordaqa.com/qualifications/international-gcse-geography/',
    verifiedOn: '2026-08-18',
    notes: 'Living with the Physical Environment and Challenges in the Human Environment are assessed through two written papers, with a third paper on geographical and fieldwork skills; no coursework component. First teaching September 2018, first examined May/June 2020.',
  },
  {
    boardSlug: 'oxfordaqa', qualificationSlug: 'a-level', subjectSlug: 'geography',
    officialTitle: 'OxfordAQA International AS and A-level Geography (9635)',
    code: '9635',
    boardSummary:
      'This OxfordAQA International AS and A-level Geography specification blends the best of the AQA specification, which is the most popular specification in England, with ideas, concepts and approaches to learning which make it more appropriate for international schools.',
    officialUrl: 'https://www.oxfordaqa.com/qualifications/international-as-a-level-geography/',
    verifiedOn: '2026-08-18',
    notes: 'AS content (hazards plus a choice of hot deserts or coastal systems, and global systems/governance plus resource security) is examined across two papers; A2 adds further physical and human geography units plus a fieldwork and skills paper. AS units are worth 50% of the AS award or 20% each toward the full A-level, with unlimited resits. First teaching September 2018; first AS exams May/June 2019; first A-level exams May/June 2020.',
  },
  {
    boardSlug: 'oxfordaqa', qualificationSlug: 'igcse', subjectSlug: 'psychology',
    officialTitle: 'OxfordAQA International GCSE Psychology (9218)',
    code: '9218',
    boardSummary:
      "This International GCSE Psychology course has been designed to develop your students' knowledge of psychological concepts whilst broadening their independent thinking and research skills.",
    officialUrl: 'https://www.oxfordaqa.com/qualifications/international-gcse-psychology/',
    verifiedOn: '2026-08-18',
    notes: 'Paper 1 (Cognition and Behaviour) covers memory, perception, biopsychology and research methods; Paper 2 (Social Context and Behaviour) covers communication, social influences, mental health and research methods. The two papers are equally weighted with no coursework. First teaching September 2023, first examined May/June 2025 — a recently launched specification.',
  },
  {
    boardSlug: 'oxfordaqa', qualificationSlug: 'a-level', subjectSlug: 'psychology',
    officialTitle: 'OxfordAQA International AS and A-level Psychology (9685)',
    code: '9685',
    boardSummary:
      'These qualifications use an accessible and coherent topic-based approach to offer a stimulating, effective introduction to psychology.',
    officialUrl: 'https://www.oxfordaqa.com/qualifications/international-as-a-level-psychology/',
    verifiedOn: '2026-08-18',
    notes: 'AS units cover introductory topics in psychology and biopsychology, development and research methods; A2 adds advanced topics and research methods, and approaches and application. AS content is 50% of the A-level content but contributes 40% of the final marks (A2 the remaining 60%), with units resittable any number of times. First teaching September 2018; first AS exams May/June 2019; first A-level exams May/June 2020.',
  },
  {
    boardSlug: 'oxfordaqa', qualificationSlug: 'igcse', subjectSlug: 'sociology',
    officialTitle: 'OxfordAQA International GCSE Sociology (9292)',
    code: '9292',
    boardSummary:
      "OxfordAQA's International GCSE and A-level Sociology qualifications, available for first teaching from September 2026, offer students a powerful lens for understanding the world around them — from families and education to inequality and globalisation.",
    officialUrl: 'https://www.oxfordaqa.com/qualifications/international-gcse-sociology/',
    verifiedOn: '2026-08-18',
    notes: 'Paper 1 covers families, education and research methods; Paper 2 covers differences and inequalities, socialisation and social control, and research methods, with the two papers equally weighted and no coursework. This is a newly launched specification with no prior OxfordAQA GCSE Sociology to succeed: first teaching September 2026, first examined May/June 2028.',
  },
  {
    boardSlug: 'oxfordaqa', qualificationSlug: 'a-level', subjectSlug: 'sociology',
    officialTitle: 'OxfordAQA International AS and A-level Sociology (9690)',
    code: '9690',
    boardSummary:
      'A relevant, engaging specification with culturally relevant, contemporary topics – designed for international students to develop their critical thinking skills and prepare them for university study.',
    officialUrl: 'https://www.oxfordaqa.com/qualifications/international-as-a-level-sociology/',
    verifiedOn: '2026-08-18',
    notes: 'AS units cover families and socialisation/social control alongside research methods; A2 adds people and development, people and the environment, and people and technology (Units 3-5, per the specification PDF Version 1.0). This is a newly launched specification: first teaching September 2026, first AS exams May/June 2027, first A-level exams May/June 2028.',
  },
  {
    boardSlug: 'oxfordaqa', qualificationSlug: 'igcse', subjectSlug: 'world-history',
    officialTitle: 'OxfordAQA International GCSE History (9245)',
    code: '9245',
    boardSummary:
      'A truly international specification, which engages students with modern international relations, relevant and contemporary themes and perspectives, and long-term global historical developments.',
    officialUrl: 'https://www.oxfordaqa.com/qualifications/international-gcse-history/',
    verifiedOn: '2026-08-18',
    notes: 'Paper 1 offers a choice of International Relations depth studies and origins/development studies; Paper 2 offers a choice of a study of societies in change and a thematic study in either technology or medicine. Paper 1 Section A is assessed on sources, including a pre-released booklet of three sources (specification Version 1.1). OxfordAQA publishes this qualification as International GCSE History; Marlbridge groups it under World History alongside the equivalent offering from other boards. A newly launched specification: first teaching 2026, first examined May/June 2028. OxfordAQA does not offer History at AS or A-level.',
  },
  {
    boardSlug: 'oxfordaqa', qualificationSlug: 'igcse', subjectSlug: 'islamiyat',
    officialTitle: 'OxfordAQA International GCSE Islamiat (9237)',
    code: '9237',
    boardSummary:
      'Our International GCSE Islamiat course integrates scripture and contextual knowledge to provide students a cohesive understanding of Islam, its teachings and texts.',
    officialUrl: 'https://www.oxfordaqa.com/qualifications/international-gcse-islamiat/',
    verifiedOn: '2026-08-18',
    notes: "Covers beliefs and teachings, practices, the life and teachings of the Prophet Muhammad, and sources of authority in Islam, with prescribed Qur'an and Hadith passages set out in the specification. Two equally weighted written papers, no coursework. OxfordAQA's own spelling is Islamiat. First examined May/June 2026 onwards. OxfordAQA does not offer Islamiat at AS or A-level — International GCSE is the only level offered.",
  },
  {
    boardSlug: 'oxfordaqa', qualificationSlug: 'igcse', subjectSlug: 'pakistan-studies',
    officialTitle: 'OxfordAQA International GCSE Pakistan Studies (9236)',
    code: '9236',
    boardSummary:
      "With a unique and modern syllabus, our International GCSE Pakistan Studies course offers students a thorough understanding of Pakistan's human and physical geography and its people's experiences throughout history and in recent times.",
    officialUrl: 'https://www.oxfordaqa.com/qualifications/international-gcse-pakistan-studies/',
    verifiedOn: '2026-08-18',
    notes: 'Paper 1 covers the Pakistan Movement (1857-1947) and Pakistan into the 21st century, with a choice between Islam in the subcontinent or the Mughal Empire; Paper 2 covers landscape and natural resources and people and economy, with a choice between globalisation and transport or a sustainable future. Two equally weighted written papers, no coursework. First examined May/June 2026 onwards. OxfordAQA does not offer Pakistan Studies at AS or A-level — International GCSE is the only level offered.',
  },
  {
    boardSlug: 'oxfordaqa', qualificationSlug: 'igcse', subjectSlug: 'urdu-language',
    officialTitle: 'OxfordAQA International GCSE Urdu (9264)',
    code: '9264',
    boardSummary:
      "Our International GCSE Urdu has been designed to develop your students' multilingualism alongside their communication and analytical skills.",
    officialUrl: 'https://www.oxfordaqa.com/qualifications/international-gcse-urdu/',
    verifiedOn: '2026-08-18',
    notes: "Built around three themes — identity and culture; local, national, international and global areas of interest; and current and future study and employment — assessed through a Reading, Grammar and Meaning paper (including English-to-Urdu translation) and a Writing paper, equally weighted with no coursework. OxfordAQA's official title for this qualification is simply Urdu, not Urdu Language. First teaching September 2024, first examined June 2026 onwards. OxfordAQA does not offer Urdu at AS or A-level — International GCSE is the only level offered.",
  },
  {
    boardSlug: 'edexcel', qualificationSlug: 'a-level', subjectSlug: 'physics',
    officialTitle: 'Pearson Edexcel International Advanced Level in Physics (YPH11)',
    code: 'YPH11',
    boardSummary:
      'The Pearson Edexcel International Advanced Subsidiary and Advanced Level in Physics develop knowledge and understanding of mechanics, materials, waves, electricity, fields, thermodynamics, radiation, particles, oscillations and cosmology, alongside practical, mathematical and problem-solving skills.',
    officialUrl: 'https://qualifications.pearson.com/en/qualifications/edexcel-international-advanced-levels/physics-2018.html',
    verifiedOn: '2026-08-18',
    notes: 'Modular qualification: the International Advanced Subsidiary (IAS, code XPH11) is claimed on completion of Units 1-3; the full International Advanced Level (IAL, code YPH11) requires all six units (1-6). Units 1, 2, 4 and 5 are content units; Units 3 and 6 are practical-skills-only externally examined papers. First teaching September 2018, first examination January 2019, current specification Issue 3 (July 2021).',
  },
  {
    boardSlug: 'edexcel', qualificationSlug: 'igcse', subjectSlug: 'physics',
    officialTitle: 'Pearson Edexcel International GCSE in Physics (4PH1)',
    code: '4PH1',
    boardSummary:
      'The Pearson Edexcel International GCSE in Physics gives students the opportunity to experience physics within the context of their general education, building a foundation for progression to Advanced GCE, International AS and A Level physics or equivalent qualifications.',
    officialUrl: 'https://qualifications.pearson.com/en/qualifications/edexcel-international-gcses/international-gcse-physics-2017.html',
    verifiedOn: '2026-08-18',
    notes: 'Untiered, linear qualification: two written papers taken in the same series (Paper 1, core content; Paper 2, all content including bold statements marked with a "P" reference that are Physics-only, not shared with the Science (Double Award) specification). Eight topics: Forces and motion; Electricity; Waves; Energy resources and energy transfers; Solids, liquids and gases; Magnetism and electromagnetism; Radioactivity and particles; Astrophysics. First teaching September 2017, first examination June 2019, current specification Issue 4 (September 2024).',
  },
  {
    boardSlug: 'aqa', qualificationSlug: 'gcse', subjectSlug: 'physics',
    officialTitle: 'AQA GCSE Physics (8463)',
    code: '8463',
    boardSummary:
      "You'll see that our GCSE Physics, along with Chemistry and Biology, is a clear straightforward specification, with clear straightforward exams, so all your students can realise their potential.",
    officialUrl: 'https://www.aqa.org.uk/subjects/physics/gcse/physics-8463/specification',
    verifiedOn: '2026-08-19',
    notes: 'Tiered: both papers are set at Foundation Tier and Higher Tier, and content assessed only at Higher Tier is marked "(HT only)" in the specification. Eight topics: Energy, Electricity, Particle model of matter, Atomic structure, Forces, Waves, Magnetism and electromagnetism, and Space physics. Most content is co-teachable with GCSE Combined Science: Trilogy (8464); content marked "(physics only)" in the official specification is Physics-only. First teaching September 2016. Assessed across two written papers (Paper 1: Energy, Electricity, Particle model of matter, Atomic structure; Paper 2: Forces, Waves, Magnetism and electromagnetism, Space physics), each 1 hour 45 minutes.',
  },

  {
    boardSlug: 'aqa', qualificationSlug: 'a-level', subjectSlug: 'physics',
    officialTitle: 'AQA A-level Physics (7408)',
    code: '7408',
    boardSummary:
      "We've ensured that the AS and A-level are fully co-teachable. The AS exams include similar questions to those in the A-level, with less difficulty. We've provided five optional topics as part of the full A-level course so students can focus on their areas of interest: Astrophysics, Medical physics, Turning points in physics, Engineering physics, Electronics.",
    officialUrl: 'https://www.aqa.org.uk/subjects/physics/a-level/physics-7408/specification',
    verifiedOn: '2026-08-19',
    notes: 'First teaching September 2015. Sections 3.1-3.5 (Measurements and their errors; Particles and radiation; Waves; Mechanics and materials; Electricity) are shared with the co-teachable AS Physics (7407) and are typically taught in year 1. Sections 3.6-3.8 (Further mechanics and thermal physics; Fields and their consequences; Nuclear physics) are A-level only, typically taught in year 2. Students also study one of five optional A-level-only topics chosen by their centre: Astrophysics, Medical physics, Engineering physics, Turning points in physics, or Electronics. Assessed across three written papers plus separately-certificated practical endorsement based on 12 required practical activities.',
  },

  {
    boardSlug: 'cambridge', qualificationSlug: 'igcse', subjectSlug: 'mathematics',
    officialTitle: 'Cambridge IGCSE Mathematics (0580)',
    code: '0580',
    boardSummary:
      'Cambridge IGCSE Mathematics develops learners\' mathematical knowledge and skills through a syllabus which encourages enjoyment, confidence and further study. It supports learners in applying their mathematical knowledge and skills to their own lives and the world around them, and in communicating mathematics clearly.',
    officialUrl: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-mathematics-0580/',
    verifiedOn: '2026-08-19',
    notes: 'Tiered: Core subject content targets grades C-G, Extended subject content targets grades A*-C (Extended contains all Core content plus additional material). Nine top-level topics: Number, Algebra and graphs, Coordinate geometry, Geometry, Mensuration, Trigonometry, Transformations and vectors, Probability, Statistics -- not presented in a required teaching order. Syllabus for examination series 2025, 2026 and 2027.',
    laterEditionNote: {
      series: '2028–2030',
      text: 'The content on this page also applies to the 2028–2030 syllabus: Cambridge states there are no significant changes which affect teaching.',
      url: 'https://www.cambridgeinternational.org/Images/745681-2028-2030-syllabus.pdf',
    },
  },

  {
    boardSlug: 'cambridge', qualificationSlug: 'a-level', subjectSlug: 'mathematics',
    officialTitle: 'Cambridge International AS & A Level Mathematics (9709)',
    code: '9709',
    boardSummary:
      'Cambridge International AS and A Level Mathematics develops a set of transferable skills, including a deep understanding of mathematical principles, the ability to analyse problems logically, and skills in presenting a mathematical argument. It gives learners a strong foundation for progressing to further study.',
    officialUrl: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/',
    verifiedOn: '2026-08-19',
    notes: 'Modular: 6 papers spanning 3 content strands -- Pure Mathematics (Papers 1-3), Mechanics (Paper 4), Probability & Statistics (Papers 5-6). Different combinations of papers lead to different AS or A-level awards (for example, Paper 1+2 gives AS Pure Mathematics only; Paper 1, 3, 4 and 5 gives the full A-level with Mechanics and Probability & Statistics 1). Syllabus for examination series 2026 and 2027.',
  },

  {
    boardSlug: 'aqa', qualificationSlug: 'gcse', subjectSlug: 'mathematics',
    officialTitle: 'AQA GCSE Mathematics (8300)',
    code: '8300',
    boardSummary:
      "This specification matches the content set out in the Department for Education's Mathematics GCSE subject content document. This content is common to all exam boards, so students learn the same mathematics whichever awarding body their school uses.",
    officialUrl: 'https://www.aqa.org.uk/subjects/mathematics/gcse/mathematics-8300/specification',
    verifiedOn: '2026-08-19',
    notes: 'Tiered: Foundation tier (grades 1-5) and Higher tier (grades 4-9). Students take three question papers at the same tier. Six topic areas: Number, Algebra, Ratio proportion and rates of change, Geometry and measures, Probability, Statistics -- the weighting of each is prescribed by Ofqual and is common to all exam boards offering GCSE Mathematics.',
  },
  {
    boardSlug: 'edexcel', qualificationSlug: 'igcse', subjectSlug: 'mathematics',
    officialTitle: 'Pearson Edexcel International GCSE in Mathematics (Specification A) (4MA1)',
    code: '4MA1',
    boardSummary:
      'The Pearson Edexcel International GCSE in Mathematics (Specification A) requires students to use numerical skills in a purely mathematical way and in real-life situations, use algebra to set up and solve problems, use properties of angles and understand transformations, and use a range of statistical techniques and basic ideas of probability.',
    officialUrl: 'https://qualifications.pearson.com/en/qualifications/edexcel-international-gcses/international-gcse-mathematics-a-2016.html',
    verifiedOn: '2026-08-19',
    notes: 'Tiered: Foundation tier (grades 5-1) and Higher tier (grades 9-4, with an allowed grade 3). Two written papers per tier, 2 hours each, 100 marks. Specification Issue 2 (November 2017).',
  },
  {
    boardSlug: 'edexcel', qualificationSlug: 'a-level', subjectSlug: 'mathematics',
    officialTitle: 'Pearson Edexcel International Advanced Level in Mathematics (YMA01)',
    code: 'YMA01',
    boardSummary:
      'The Pearson Edexcel International Advanced Subsidiary/Advanced Level in Mathematics is a modular qualification built from externally-assessed units: four compulsory Pure Mathematics units plus a pair of applied units chosen from a fixed menu of Mechanics, Statistics and Decision Mathematics combinations.',
    officialUrl: 'https://qualifications.pearson.com/en/qualifications/edexcel-international-advanced-levels/mathematics-2018.html',
    verifiedOn: '2026-08-19',
    notes: "International Advanced Level (IAL, six units): compulsory P1-P4 (Pure Mathematics 1-4) plus one of the following pairs: M1+S1, M1+D1, M1+M2, S1+D1, or S1+S2. The International Advanced Subsidiary (IAS, code XMA01, three units) requires only P1, P2 plus one of M1/S1/D1, and is not recorded as a separate matrix row. Further Pure Mathematics units (FP1-FP3) and units M3/S3 belong to the separate Further Mathematics (YFM01) and Pure Mathematics (YPM01) awards, not to the plain Mathematics award, and are not represented here. Specification Issue 3 (April 2019).",
  },
  {
    boardSlug: 'aqa', qualificationSlug: 'a-level', subjectSlug: 'mathematics',
    officialTitle: 'AQA A-level Mathematics (7357)',
    code: '7357',
    boardSummary:
      'The subject content for A-level Mathematics is set out by the Department for Education (DfE) and is common across all exam boards. The content set out in this specification covers the complete A-level course of study.',
    officialUrl: 'https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7357/specification',
    verifiedOn: '2026-08-19',
    notes: 'First teaching 2017; first A-level exams June 2018. 21 subject-content sections: Overarching themes, 19 lettered sections (A-S) and Use of data in statistics -- content and weighting are prescribed by the DfE and common to all boards offering A-level Mathematics, not set independently by AQA.',
  },

  {
    boardSlug: 'cambridge', qualificationSlug: 'a-level', subjectSlug: 'biology',
    officialTitle: 'Cambridge International AS & A Level Biology (9700)',
    code: '9700',
    boardSummary:
      "Cambridge International AS & A Level Biology develops a set of transferable skills including handling data, practical problem-solving and applying the scientific method, giving learners a strong foundation for progression to higher education in biology or related courses.",
    officialUrl: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-biology-9700/',
    verifiedOn: '2026-08-19',
    notes: 'Syllabus for exams in 2025, 2026 and 2027 (Version 1). AS Level covers Topics 1-11; A Level covers all 19 topics. Three routes: AS only, A Level staged over two years, or A Level in one series. Five papers: Paper 1 Multiple Choice, Paper 2 AS Structured Questions, Paper 3 Advanced Practical Skills, Paper 4 A Level Structured Questions, Paper 5 Planning, Analysis and Evaluation.',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'igcse', subjectSlug: 'biology',
    officialTitle: 'Cambridge IGCSE Biology (0610)',
    code: '0610',
    boardSummary:
      "Cambridge IGCSE Biology helps learners understand the biological world in which they live, and take an informed interest in science and scientific developments, building an understanding of the scientific skills essential for progression to further study.",
    officialUrl: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-biology-0610/',
    verifiedOn: '2026-08-19',
    notes: 'Syllabus for exams in 2026, 2027 and 2028. Tiered: Core (Papers 1 and 3, grades C-G) and Extended (Papers 2 and 4, grades A*-G), plus one practical paper (5 or 6).',
  },
  {
    boardSlug: 'edexcel', qualificationSlug: 'a-level', subjectSlug: 'biology',
    officialTitle: 'Pearson Edexcel International Advanced Subsidiary/Advanced Level Biology (XBI11/YBI11)',
    code: 'YBI11',
    boardSummary:
      "The Pearson Edexcel International Advanced Subsidiary and Advanced Level in Biology cover major topics including biological molecules, diet, transport, health, cells, development, biodiversity, conservation, energy, the environment, microbiology, immunity, respiration, the internal environment, coordination and gene technology.",
    officialUrl: 'https://qualifications.pearson.com/en/qualifications/edexcel-international-advanced-levels/biology-2018.html',
    verifiedOn: '2026-08-19',
    notes: 'Issue 2 (February 2021), first teaching September 2018. Modular: IAS = Units 1-3 (Unit 3 is Practical Skills in Biology I); full IAL = Units 1-6 (Unit 6 is Practical Skills in Biology II). Units 4-5 are IA2-only content.',
  },
  {
    boardSlug: 'edexcel', qualificationSlug: 'igcse', subjectSlug: 'biology',
    officialTitle: 'Pearson Edexcel International GCSE in Biology (4BI1)',
    code: '4BI1',
    boardSummary:
      "The Pearson Edexcel International GCSE in Biology gives students the opportunity to experience biology within the context of their general education, providing a solid basis for progression to Advanced GCE level or equivalent qualifications.",
    officialUrl: 'https://qualifications.pearson.com/en/qualifications/edexcel-international-gcses/international-gcse-biology-2017.html',
    verifiedOn: '2026-08-19',
    notes: 'Issue 3 (September 2024), first teaching September 2017. Untiered, linear qualification: two written papers (Biology Paper 1 and Paper 2) taken in the same series.',
  },
  {
    boardSlug: 'aqa', qualificationSlug: 'gcse', subjectSlug: 'biology',
    officialTitle: 'AQA GCSE Biology (8461)',
    code: '8461',
    boardSummary:
      "AQA GCSE Biology builds on the skills, knowledge and understanding established in key stage 3, developing scientific knowledge and conceptual understanding through biology's key ideas and the ability to evaluate claims based on science.",
    officialUrl: 'https://www.aqa.org.uk/subjects/biology/gcse/biology-8461',
    verifiedOn: '2026-08-19',
    notes: 'First teaching September 2016. Linear, tiered: Foundation and Higher tier. Two written papers (Paper 1: topics 1-4; Paper 2: topics 5-7), each also drawing on Key ideas and Working scientifically.',
  },
  {
    boardSlug: 'aqa', qualificationSlug: 'a-level', subjectSlug: 'biology',
    officialTitle: 'AQA AS and A-level Biology (7401/7402)',
    code: '7402',
    boardSummary:
      "AQA A-level Biology develops essential knowledge and understanding of different areas of the subject and how they relate to each other, alongside practical, mathematical and problem-solving skills, providing a foundation for further study or employment.",
    officialUrl: 'https://www.aqa.org.uk/subjects/biology/a-level/biology-7402',
    verifiedOn: '2026-08-19',
    notes: 'First teaching September 2015. Sections 3.1-3.4 form the AS content (also taught in year 1 of the A-level); sections 3.5-3.8 are A-level only.',
  },


  {
    boardSlug: 'cambridge', qualificationSlug: 'a-level', subjectSlug: 'business',
    officialTitle: 'Cambridge International AS & A Level Business (9609)',
    code: '9609',
    boardSummary:
      'Cambridge International AS & A Level Business allows students to experience the diverse and dynamic world within which businesses exist, with a focus on how decisions are made.',
    officialUrl: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-business-9609/',
    verifiedOn: '2026-08-19',
    notes: 'Syllabus for exams in 2026, 2027 and 2028 (Version 2). AS Level covers topics 1.1-5.5 (business and its environment, human resource management, marketing, operations management, finance and accounting); A Level adds topics 6.1-10.4 building strategic depth in the same five areas.',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'igcse', subjectSlug: 'business',
    officialTitle: 'Cambridge IGCSE Business Studies (0450) / Cambridge IGCSE Business (0264)',
    code: '0450 / 0264',
    boardSummary:
      "The Cambridge IGCSE Business Studies syllabus develops learners' understanding of business activity in the public and private sectors, and the importance of innovation and change.",
    officialUrl: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-business-studies-0450/',
    verifiedOn: '2026-08-19',
    notes: 'Syllabus for exams in 2026 (Version 2), the last examination year for 0450: Cambridge has changed the syllabus code to 0264 (Cambridge IGCSE Business) for first assessment in March 2027. Six topics: understanding business activity, people in business, marketing, operations management, financial information and decisions, and external influences on business activity. 0450 is replaced from 2027 by Cambridge IGCSE Business (0264), which has a new syllabus code and name and revised content (0264 syllabus for exams in 2027, 2028 and 2029; exams in the June and November series, and in the March series in India). Both codes now have their own assessment record (0450 legacy-teach-out, 0264 current) since 2026-09-17.',
  },
  {
    boardSlug: 'edexcel', qualificationSlug: 'a-level', subjectSlug: 'business',
    officialTitle: 'Pearson Edexcel International Advanced Level Business (YBS11 / XBS11)',
    code: 'YBS11',
    relatedCodes: ['XBS11', 'WBS11/01', 'WBS12/01', 'WBS13/01', 'WBS14/01'],
    boardSummary:
      'Pearson Edexcel International Advanced Level Business develops learners\' understanding of business concepts, decision-making and strategy through a modular four-unit structure.',
    officialUrl: 'https://qualifications.pearson.com/en/qualifications/edexcel-international-advanced-levels/business-2018.html',
    verifiedOn: '2026-09-17',
    notes: 'Issue 1, September 2017. Modular qualification: International AS (units 1-2, code XBS11) covering Marketing and people, and Managing business activities; full International A Level (units 1-4, code YBS11) adds Business decisions and strategy, and Global business. The qualification code (YBS11) is recorded alone here; the four unit codes, printed in the specification as WBS11/01, WBS12/01, WBS13/01 and WBS14/01, and the AS cash-in code (XBS11) are recorded separately as related codes, and every resource that names a unit cites it in that printed form.',
  },
  {
    boardSlug: 'aqa', qualificationSlug: 'gcse', subjectSlug: 'business',
    officialTitle: 'AQA GCSE Business (8132)',
    code: '8132',
    boardSummary:
      'AQA GCSE Business asks students to apply their knowledge and understanding to different business contexts ranging from small enterprises to large multinationals.',
    officialUrl: 'https://www.aqa.org.uk/subjects/business/gcse/business-8132',
    verifiedOn: '2026-08-19',
    notes: 'For first teaching from September 2017, linear qualification. Six subject-content sections: business in the real world, influences on business, business operations, human resources, marketing, and finance.',
  },
  {
    boardSlug: 'aqa', qualificationSlug: 'a-level', subjectSlug: 'business',
    officialTitle: 'AQA A-level Business (7132)',
    code: '7132',
    boardSummary:
      'AQA A-level Business asks students to study business in a variety of contexts and consider the interrelated nature of business activities and how they affect competitiveness.',
    officialUrl: 'https://www.aqa.org.uk/subjects/business/a-level/business-7132',
    verifiedOn: '2026-08-19',
    notes: 'For first teaching from September 2023; being taught out to cohorts taking exams through summer 2027. It is replaced by 7138, taught from September 2026, which runs alongside 7132 during the transition. Ten subject-content sections spanning functional decision-making (marketing, operations, finance, HR) through to business strategy.',
  },
  // Ordering (D-264; wording moved out of `notes` in D-265, round 48 E944 (3)):
  // this 7137 entry is listed before the withdrawn 7131 entry below so the
  // cross-board-integrity validator's first-match lookup resolves to the
  // current specification. Reader-facing `notes` never carry internal notes.
  {
    boardSlug: 'aqa', qualificationSlug: 'as-level', subjectSlug: 'business',
    officialTitle: 'AQA AS Business (7137)',
    code: '7137',
    boardSummary:
      'AQA AS Business (7137) is AQA\'s reformed AS specification, replacing 7131, sharing its subject content with the first two units of AQA A-level Business (7138).',
    officialUrl: 'https://www.aqa.org.uk/subjects/business/as-level/business-7137',
    verifiedOn: '2026-08-28',
    notes: 'For first teaching from September 2026; first AS exams June 2027. Replaces 7131, which was last examined in summer 2026. AS Paper 1 assesses the AS content in Unit 3.1 (What is business? Managing marketing and finance) and AS Paper 2 the AS content in Unit 3.2 (Managing people and operations), the first two units of the A-level Business (7138) content.',
  },
  {
    boardSlug: 'aqa', qualificationSlug: 'as-level', subjectSlug: 'business',
    officialTitle: 'AQA AS Business (7131)',
    code: '7131',
    boardSummary:
      'AQA AS Business is a stand-alone qualification sharing its subject content with the first half of AQA A-level Business, covering business decision-making in a functional context.',
    officialUrl: 'https://www.aqa.org.uk/subjects/business/as-level/business-7131',
    verifiedOn: '2026-08-19',
    notes: 'For first teaching from September 2023; last examined in summer 2026 and now withdrawn. Covered the first six of the ten A-level Business (7132) sections: what is business, managers/leadership/decision making, marketing management, operational management, financial management and human resource management. It is replaced by 7137, taught from September 2026.',
  },
  {
    boardSlug: 'aqa', qualificationSlug: 'a-level', subjectSlug: 'business',
    officialTitle: 'AQA A-level Business (7138)',
    code: '7138',
    boardSummary:
      'AQA A-level Business (7138) is AQA\'s reformed specification, replacing 7132, retaining the same emphasis on studying business in a variety of contexts and the interrelated nature of business activities and competitiveness.',
    officialUrl: 'https://www.aqa.org.uk/subjects/business/a-level/business-7138',
    verifiedOn: '2026-08-28',
    notes: 'For first teaching from September 2026 and the current A-level specification; first A-level exams June 2028. Replaces 7132, which continues to be examined for cohorts already partway through, through summer 2027. Three subject-content units: what is business (managing marketing and finance), managing people and operations, and (A-level only) business and society, the external environment, and business strategy.',
  },


  {
    boardSlug: 'cambridge', qualificationSlug: 'a-level', subjectSlug: 'economics',
    officialTitle: 'Cambridge International AS & A Level Economics (9708)',
    code: '9708',
    boardSummary:
      'Students learn how to explain and analyse economic issues and arguments, evaluate economic information, and organise, present and communicate ideas and judgements clearly.',
    officialUrl: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-economics-9708/',
    verifiedOn: '2026-09-17',
    notes: 'Syllabus for exams in 2026, 2027 and 2028 (Version 2, published December 2025). AS Level covers topics 1-6 (basic economic ideas and resource allocation, the price system and the microeconomy, government microeconomic intervention, the macroeconomy, government macroeconomic intervention, international economic issues); A Level adds topics 7-11, taking the price system and the microeconomy, government microeconomic intervention, the macroeconomy, government macroeconomic intervention and international economic issues to A Level depth.',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'igcse', subjectSlug: 'economics',
    officialTitle: 'Cambridge IGCSE Economics (0455)',
    code: '0455',
    boardSummary:
      'Cambridge IGCSE Economics gives learners a good foundation for further study, developing an understanding of economic terminology, theory and the tools of economic analysis.',
    officialUrl: 'https://www.cambridgeinternational.org/Images/718148-2027-2029-syllabus.pdf',
    verifiedOn: '2026-12-14',
    notes: 'For exams in 2027, 2028 and 2029 this is a revised syllabus. Paper 1 is now 1 hour for 40 marks and Paper 2 is 2 hours for 80 marks, and some content has been removed or added. Cambridge lists as removed or much reduced: trade unions as a topic of its own, causes and forms of the growth of firms, the role of government, principles of taxation, changing patterns and levels of employment, part of deflation, interpreting population pyramids and fixed exchange rates. Additions include the concept of scarcity and the causes and consequences of changes in globalisation. Marlbridge study pages and flashcards for 0455 were written for the 2026 syllabus and are being checked against this one.',
    revisedEdition: {
      series: '2027-2029',
      firstExam: '2027',
      summary: 'Paper 1 is now 1 hour for 40 marks and Paper 2 is 2 hours for 80 marks, and some content has been removed or added.',
      url: 'https://www.cambridgeinternational.org/Images/718148-2027-2029-syllabus.pdf',
    },
  },
  {
    boardSlug: 'edexcel', qualificationSlug: 'a-level', subjectSlug: 'economics',
    officialTitle: 'Pearson Edexcel International Advanced Level Economics (YEC11 / XEC11)',
    code: 'YEC11',
    relatedCodes: ['XEC11', 'WEC11/01', 'WEC12/01', 'WEC13/01', 'WEC14/01'],
    boardSummary:
      'Pearson Edexcel International Advanced Level Economics develops learners\' understanding of markets, macroeconomic performance, business behaviour and the global economy through a modular four-unit structure.',
    officialUrl: 'https://qualifications.pearson.com/en/qualifications/edexcel-international-advanced-levels/economics-2018.html',
    verifiedOn: '2026-09-17',
    notes: 'Issue 2, June 2018, first teaching September 2018, first external assessment 2019 -- confirmed still the current, unreplaced specification on Pearson\'s own qualification page. This is an evergreen specification with no year-versioned re-issue, so it continues to serve every future exam series (including 2027) until Pearson publishes a successor; there is no separate "2027 syllabus" to confirm or deny. Modular qualification: International AS (units WEC11, WEC12, code XEC11) covering Markets in action and Macroeconomic performance and policy; full International A Level (units WEC11-WEC14, code YEC11) adds Business behaviour and Developments in the global economy. The qualification code (YEC11) is recorded alone here; the four unit/paper codes (WEC11/01-WEC14/01) and the AS cash-in code (XEC11) are recorded separately as related codes.',
  },
  {
    boardSlug: 'edexcel', qualificationSlug: 'igcse', subjectSlug: 'economics',
    officialTitle: 'Pearson Edexcel International GCSE Economics (4EC1)',
    code: '4EC1',
    boardSummary:
      'Pearson Edexcel International GCSE Economics introduces learners to economic concepts and their application to real-life situations, across microeconomics, business economics, macroeconomics and the global economy.',
    officialUrl: 'https://qualifications.pearson.com/en/qualifications/edexcel-international-gcses/international-gcse-economics-2017.html',
    verifiedOn: '2026-08-19',
    notes: 'Issue 3, February 2026, for first teaching September 2017, first examination June 2019. Linear qualification assessed across two equally weighted papers: Paper 1 (Microeconomics and Business Economics) and Paper 2 (Macroeconomics and the Global Economy).',
  },
  {
    boardSlug: 'aqa', qualificationSlug: 'gcse', subjectSlug: 'economics',
    officialTitle: 'AQA GCSE Economics (8136)',
    code: '8136',
    boardSummary:
      'AQA GCSE Economics looks at economic activity through the lens of consumers, producers, government and the workings of the global economy.',
    officialUrl: 'https://www.aqa.org.uk/subjects/economics/gcse/economics-8136',
    verifiedOn: '2026-08-19',
    notes: 'For first teaching from September 2017. Two subject-content sections: how markets work, and how the economy works.',
  },
  {
    boardSlug: 'aqa', qualificationSlug: 'a-level', subjectSlug: 'economics',
    officialTitle: 'AQA A-level Economics (7136)',
    code: '7136',
    boardSummary:
      'AQA A-level Economics is split into a microeconomics-focused section and a macroeconomics-focused section, while recognising the two are not entirely distinct areas of study.',
    officialUrl: 'https://www.aqa.org.uk/subjects/economics/a-level/economics-7136',
    verifiedOn: '2026-08-25',
    notes: 'For first teaching from September 2015; this is an evergreen specification (no separate yearly syllabus editions), and AQA\'s own key-dates page confirms live exam dates for the June 2027 series (Paper 1: 10 May 2027, Paper 2: 17 May 2027, Paper 3: 7 June 2027), so it remains the current, genuine specification for that series. Two subject-content sections: individuals, firms, markets and market failure (microeconomics); and the national and international economy (macroeconomics).',
  },
  {
    boardSlug: 'aqa', qualificationSlug: 'as-level', subjectSlug: 'economics',
    officialTitle: 'AQA AS Economics (7135)',
    code: '7135',
    boardSummary:
      'AQA AS Economics is a stand-alone qualification covering the first-year content of AQA A-level Economics: the operation of markets and market failure, and the national economy in a global context.',
    officialUrl: 'https://www.aqa.org.uk/subjects/economics/as-level/economics-7135',
    verifiedOn: '2026-10-27',
    notes: 'For first teaching from September 2015; AS and A-level Economics share one specification document (Version 1.3, 29 June 2022). Two subject-content sections: 3.1 The operation of markets and market failure (microeconomics) and 3.2 The national economy in a global context (macroeconomics), assessed in two papers of 1 hour 30 minutes, 70 marks each, 50% each.',
  },


  {
    boardSlug: 'cambridge', qualificationSlug: 'igcse', subjectSlug: 'accounting',
    officialTitle: 'Cambridge IGCSE Accounting (0452)',
    code: '0452',
    boardSummary:
      'Cambridge IGCSE Accounting is accepted by universities and employers as proof of an understanding of the theory and concepts of accounting, and the ways in which accounting is used in a variety of modern economic and business contexts. Learners focus on the skills of recording, reporting, presenting and interpreting financial information.',
    officialUrl: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-accounting-0452/',
    verifiedOn: '2026-09-16',
    notes: 'Syllabus for exams in 2027, 2028 and 2029 (Version 1), used from the March 2027 series in India and June 2027 elsewhere. Not tiered. Paper 1 Multiple Choice (1h30, 40 marks, 30%) and Paper 2 Structured Written Paper (1h45, 100 marks, 70%). The 2026 syllabus (Version 2) is still examined in November 2026, its final series; Marlbridge resources follow 2027-2029 and state the 2026 differences in an edition note.',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'o-level', subjectSlug: 'accounting',
    officialTitle: 'Cambridge O Level Accounting (7707)',
    code: '7707',
    boardSummary:
      'Cambridge O Level Accounting introduces learners to the theory and concepts of accounting and the ways accounting is used in modern business. Learners focus on recording, reporting, presenting and interpreting financial information.',
    officialUrl: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-o-level-accounting-7707/',
    verifiedOn: '2026-10-25',
    notes: 'Syllabus for exams in 2027, 2028 and 2029 (Version 1), June and November series; not available in all administrative zones. Not tiered; eligible grades A* to E. Paper 1 Multiple Choice (1h30) and Paper 2 Structured Written Paper (1h45). Subject content is word-for-word the same as IGCSE Accounting 0452 for the same series (compared section by section 2026-10-25), so Marlbridge resources are tagged to both. Added as a free-resources course on 2026-10-25; no classes offered.',
  },
  {
    boardSlug: 'edexcel', qualificationSlug: 'a-level', subjectSlug: 'accounting',
    officialTitle: 'Pearson Edexcel International Advanced Subsidiary/Advanced Level in Accounting (YAC11 / XAC11)',
    code: 'YAC11',
    boardSummary:
      'Students develop an understanding of the importance of effective accounting information systems, the purposes, principles, concepts and techniques of accounting, and transferable skills of numeracy, communication, ICT, application, presentation, interpretation, analysis and evaluation in an accounting context.',
    officialUrl: 'https://qualifications.pearson.com/en/qualifications/edexcel-international-advanced-levels/accounting-2015.html',
    verifiedOn: '2026-08-19',
    notes: 'International Advanced Subsidiary code XAC11 (Unit 1 only); International Advanced Level code YAC11 (Unit 1 + Unit 2). Specification is Issue 2, reissued September 2018, first teaching September 2015, 100% externally assessed with January/June/October series.',
  },
  {
    boardSlug: 'edexcel', qualificationSlug: 'igcse', subjectSlug: 'accounting',
    officialTitle: 'Pearson Edexcel International GCSE in Accounting (4AC1)',
    code: '4AC1',
    boardSummary:
      'Students develop an understanding of accounting and bookkeeping principles, the preparation of financial statements for sole traders, partnerships and manufacturers, control processes, and the interpretation of accounting ratios.',
    officialUrl: 'https://qualifications.pearson.com/en/qualifications/edexcel-international-gcses/international-gcse-accounting-2017.html',
    verifiedOn: '2026-10-25',
    notes: 'Specification Issue 1 (October 2016), first teaching September 2017, first examination June 2019; linear, January and June series. Paper 1 Introduction to Bookkeeping and Accounting (2 hours, 100 marks, 66.6%) and Paper 2 Financial Statements (1 hour 15 minutes, 50 marks, 33.3%). Pearson also runs a modular route (4XAC1, first teaching September 2023) on the same topics. Added as a free-resources course on 2026-10-25; no classes offered.',
  },
  {
    boardSlug: 'edexcel', qualificationSlug: 'igcse', subjectSlug: 'business',
    officialTitle: 'Pearson Edexcel International GCSE in Business (4BS1)',
    code: '4BS1',
    boardSummary:
      'Students study business activity and influences on business, people in business, business finance, marketing and business operations, applying them to small-business and large-business scenarios.',
    officialUrl: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Business%20Studies/2017/specification-and-sample-assessment/9781446942765-international-gcse-business-specification.pdf',
    verifiedOn: '2026-10-27',
    notes: 'Specification Issue 2 (February 2026), valid for examination from June 2019; linear, June and November series; last assessment November 2028. Paper 1 Investigating small businesses (1 hour 30 minutes, 80 marks, 50%) and Paper 2 Investigating large businesses (1 hour 30 minutes, 80 marks, 50%); both draw on the whole content. A new modular International GCSE Business starts teaching in September 2027 and is not covered. Added as a free-resources course on 2026-10-27 (no classes offered).',
  },
  {
    boardSlug: 'edexcel', qualificationSlug: 'gcse', subjectSlug: 'business',
    officialTitle: 'Pearson Edexcel Level 1/Level 2 GCSE (9-1) in Business (1BS0)',
    code: '1BS0',
    boardSummary:
      'Students investigate small businesses (Theme 1) and then how businesses build and grow (Theme 2), covering enterprise, marketing, finance, operations and people, and apply them to business contexts.',
    officialUrl: 'https://qualifications.pearson.com/content/dam/pdf/GCSE/Business/2017/specification-and-sample-assessments/gcse-business-spec-2017.pdf',
    verifiedOn: '2026-10-27',
    notes: 'Specification Issue 2 (July 2022), first teaching September 2017, first assessment 2019; linear, all assessment in a single May/June series. Theme 1 Investigating small business (1 hour 45 minutes, 90 marks, 50%) and Theme 2 Building a business (1 hour 45 minutes, 90 marks, 50%). Added as a free-resources course on 2026-10-27 (no classes offered).',
  },

  {
    boardSlug: 'cambridge', qualificationSlug: 'a-level', subjectSlug: 'computer-science',
    officialTitle: 'Cambridge International AS & A Level Computer Science (9618)',
    code: '9618',
    boardSummary:
      'This syllabus enables learners to understand the main principles of problem-solving using computers and gives them opportunities to develop their skills in a number of programming languages, together with the skills necessary to apply this understanding to develop computer based solutions to problems.',
    officialUrl: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-computer-science-9618/',
    verifiedOn: '2026-08-19',
    notes: 'Syllabus for exams in 2026; Cambridge has published a 2027-2029 syllabus (721397) which states there are no significant changes which affect teaching, and the Marlbridge 9618 resources follow it. Staged: AS (sections 1-12) and A Level (adds 13-20), assessed across four papers (Theory Fundamentals, Fundamental Problem-solving and Programming, Advanced Theory, Practical).',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'igcse', subjectSlug: 'computer-science',
    officialTitle: 'Cambridge IGCSE Computer Science (0478)',
    code: '0478',
    boardSummary:
      'Cambridge IGCSE Computer Science is designed for learners who are already competent users of computer technology and who wish to further develop their computing skills and knowledge.',
    officialUrl: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-computer-science-0478/',
    verifiedOn: '2026-08-19',
    notes: 'Version 6, published September 2026 (information on the ROUND function updated), valid for the 2026, 2027 and 2028 series. Not tiered. Two components: Computer Systems (Topics 1-6) and Algorithms, Programming and Logic (Topics 7-10), each 50%.',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'o-level', subjectSlug: 'computer-science',
    officialTitle: 'Cambridge O Level Computer Science (2210)',
    code: '2210',
    boardSummary:
      'Cambridge O Level Computer Science shares its content with Cambridge IGCSE Computer Science (0478), giving learners the same grounding in computer systems, algorithms, programming and logic under the O Level grading scale.',
    officialUrl: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-o-level-computer-science-2210/',
    verifiedOn: '2026-08-19',
    notes: 'Valid for the 2026, 2027 and 2028 series. Not tiered. Shares its 10-topic content and two-component structure directly with IGCSE 0478 — the syllabus PDF states textbooks endorsed for 0478 are suitable for 2210.',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'a-level', subjectSlug: 'ict',
    officialTitle: 'Cambridge International AS & A Level Information Technology (9626)',
    code: '9626',
    boardSummary:
      'Cambridge International AS & A Level Information Technology gives learners the knowledge and skills to select and use a range of applications software to solve problems, and an understanding of how key applications are used in the outside world.',
    officialUrl: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-information-technology-9626/',
    verifiedOn: '2026-08-19',
    notes: 'Valid for the 2025, 2026 and 2027 series. Staged: AS (sections 1-11) and A Level (adds 12-21), assessed across four papers (Theory, Practical, Advanced Theory, Advanced Practical).',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'igcse', subjectSlug: 'ict',
    officialTitle: 'Cambridge IGCSE Information and Communication Technology (0417)',
    code: '0417',
    boardSummary:
      'Cambridge IGCSE Information and Communication Technology develops learners\' skills so that they can use a range of software applications confidently and effectively, and requires them to demonstrate their ability to use ICT to solve problems.',
    officialUrl: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-information-and-communication-technology-0417/',
    verifiedOn: '2026-08-19',
    notes: 'Valid for the 2026, 2027 and 2028 series. Not tiered. Three components: a theory paper plus two practical papers covering document/data/web-authoring skills. This is the plain A*-G qualification, distinct from the numeric-grade Cambridge IGCSE (9-1) ICT 0983 sibling syllabus, whose PDF was briefly and mistakenly fetched before this entry was corrected against the genuine 0417 source.',
  },
  {
    boardSlug: 'aqa', qualificationSlug: 'a-level', subjectSlug: 'computer-science',
    officialTitle: 'AQA A-level Computer Science (7517)',
    code: '7517',
    boardSummary:
      'AQA A-level Computer Science develops learners\' capacity for computational thinking, and their ability to design, program and evaluate computer systems to solve problems, supporting further study or employment in computing.',
    officialUrl: 'https://www.aqa.org.uk/subjects/computer-science/a-level/computer-science-7517',
    verifiedOn: '2026-08-19',
    notes: 'Confirmed live and current: first teaching 2015, 13 named subject-content sections (4.1-4.13) plus a non-exam-assessment computing practical project. Supports C#, Java, Python and VB.Net as programming languages.',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'a-level', subjectSlug: 'english-language',
    officialTitle: 'Cambridge International AS & A Level English Language (9093)',
    code: '9093',
    boardSummary:
      'Cambridge International AS and A Level English Language develops learners’ skills in analysing and producing a wide range of spoken and written texts, and their understanding of how English is used in different contexts and for different purposes.',
    officialUrl: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-english-language-9093/',
    verifiedOn: '2026-08-25',
    notes: 'Cambridge has since published a newer syllabus: Version 1, published September 2024, for exams in 2027 and 2028 (confirmed directly from the official syllabus PDF), with no significant content changes from the prior 2024-2026 version -- textbooks endorsed for examination from 2021 remain suitable. AS Level: Paper 1 Reading (50% of AS / 25% of A Level), Paper 2 Writing (50% of AS / 25% of A Level). A Level adds Paper 3 Language Analysis and Paper 4 Language Topics (each 25% of A Level), covering language change, child language acquisition, English in the world, and language and the self.',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'o-level', subjectSlug: 'english-language',
    officialTitle: 'Cambridge O Level English Language (1123)',
    code: '1123',
    boardSummary:
      'Cambridge O Level English Language is designed for learners who speak English at home or at school, at near first language level, and develops their ability to communicate clearly, accurately and effectively in English.',
    officialUrl: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-o-level-english-language-1123/',
    verifiedOn: '2026-08-19',
    notes: 'Version 2, published December 2022, valid for the 2024, 2025 and 2026 examination series. Content is organised into two skill strands only – Reading and Writing – assessed by Paper 1 (50%) and Paper 2 (50%), with no further named sub-sections.',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'igcse', subjectSlug: 'english-literature',
    officialTitle: 'Cambridge IGCSE Literature in English (0475)',
    code: '0475',
    boardSummary:
      'Cambridge IGCSE Literature in English enables learners to read, interpret and evaluate texts through the study of literature in English, developing an understanding of literal meaning, relevant contexts and deeper themes or attitudes.',
    officialUrl: 'https://www.cambridgeinternational.org/programmes-and-qualifications/english-literature-0475/',
    verifiedOn: '2026-08-19',
    notes: 'Version 2, published December 2025, valid for the 2026 examination series only – set texts (poetry, prose, drama) rotate by year. Candidates take Paper 1 plus EITHER Paper 2 OR (Paper 3 + Paper 4) OR (Paper 3 + Component 5 Coursework).',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'a-level', subjectSlug: 'english-literature',
    officialTitle: 'Cambridge International AS & A Level Literature in English (9695)',
    code: '9695',
    boardSummary:
      'Cambridge International AS and A Level Literature in English encourages learners to enjoy reading widely and enables them to appreciate the different ways in which writers use language to communicate meaning and effect.',
    officialUrl: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-english-literature-9695/',
    verifiedOn: '2026-08-25',
    notes: 'AS Level: Paper 1 Drama and Poetry, Paper 2 Prose and Unseen. A Level adds Paper 3 Shakespeare and Drama and Paper 4 Pre- and Post-1900 Poetry and Prose. Set texts rotate by examination year. The current syllabus (636097-2024-2026-syllabus.pdf) is valid for the 2024, 2025 and 2026 examination series; Cambridge has already published the successor syllabus for 2027 and 2028 (721410-2027-2028-syllabus.pdf, Version 2), which carries the same four-paper structure unchanged.',
  },
  {
    boardSlug: 'edexcel', qualificationSlug: 'igcse', subjectSlug: 'english-language',
    officialTitle: 'Pearson Edexcel International GCSE English Language A (4EA1)',
    code: '4EA1',
    boardSummary:
      'Pearson Edexcel International GCSE English Language A develops learners’ reading and writing skills across a range of non-fiction, poetry and prose texts, preparing them for further study and everyday communication.',
    officialUrl: 'https://qualifications.pearson.com/en/qualifications/edexcel-international-gcses/international-gcse-english-language-a-2016.html',
    verifiedOn: '2026-08-19',
    notes: 'For first teaching 2016 (specification Issue 6, 2023). Students take Component 1 (Non-fiction Texts and Transactional Writing) plus EITHER Component 2 (Poetry and Prose Texts and Imaginative Writing, examined) OR Component 3 (the non-exam-assessment alternative to Component 2). A modular version (4XEA1) is also offered for first teaching September 2025.',
  },
  {
    boardSlug: 'edexcel', qualificationSlug: 'igcse', subjectSlug: 'english-literature',
    officialTitle: 'Pearson Edexcel International GCSE English Literature (4ET1)',
    code: '4ET1',
    boardSummary:
      'Pearson Edexcel International GCSE English Literature develops learners’ understanding and enjoyment of literature through the study of poetry, prose and drama from a range of authors, periods and cultures.',
    officialUrl: 'https://qualifications.pearson.com/en/qualifications/edexcel-international-gcses/international-gcse-english-literature-2016.html',
    verifiedOn: '2026-08-19',
    notes: 'For first teaching 2016. Students take Component 1 (Poetry and Modern Prose) plus EITHER Component 2 (Modern Drama and Literary Heritage Texts, examined) OR Component 3 (Coursework, the alternative to Component 2). A modular version (4XET1) also exists.',
  },
  {
    boardSlug: 'edexcel', qualificationSlug: 'a-level', subjectSlug: 'english-literature',
    officialTitle: 'Pearson Edexcel International Advanced Level English Literature (YET01)',
    code: 'YET01',
    boardSummary:
      'Pearson Edexcel International Advanced Level English Literature develops learners’ skills of literary analysis, interpretation and independent judgement across poetry, prose and drama from different periods.',
    officialUrl: 'https://qualifications.pearson.com/en/qualifications/edexcel-international-advanced-levels/english-literature-2015.html',
    verifiedOn: '2026-08-19',
    notes: 'For first teaching 2015, assessed across units WET01-WET04. International Advanced Subsidiary = Unit 1 (Post-2000 Poetry and Prose) and Unit 2 (Drama); the full International Advanced Level adds Unit 3 (Poetry and Prose) and Unit 4 (Shakespeare and Pre-1900 Poetry).',
  },
  {
    boardSlug: 'aqa', qualificationSlug: 'gcse', subjectSlug: 'english-literature',
    officialTitle: 'AQA GCSE English Literature (8702)',
    code: '8702',
    boardSummary:
      'AQA GCSE English Literature encourages students to develop knowledge and skills in reading, writing and critical thinking through the study of a range of high-quality, intellectually challenging texts.',
    officialUrl: 'https://www.aqa.org.uk/subjects/english/gcse/english-8702/specification',
    verifiedOn: '2026-08-19',
    notes: 'For first teaching 2015. Assessed across two papers: Paper 1 ‘Shakespeare and the 19th-century Novel’ and Paper 2 ‘Modern Texts and Poetry’ (including an unseen poetry section). All assessments are closed book. Fully co-teachable with AQA GCSE English Language (8700).',
  },
  {
    boardSlug: 'aqa', qualificationSlug: 'a-level', subjectSlug: 'english-language',
    officialTitle: 'AQA A-level English Language (7702)',
    code: '7702',
    boardSummary:
      'AQA A-level English Language introduces students to the concepts and methods of language analysis appropriate to the description and interpretation of texts and transcripts of spoken language.',
    officialUrl: 'https://www.aqa.org.uk/subjects/english/a-level/english-7702/specification',
    verifiedOn: '2026-08-19',
    notes: 'For first teaching 2015, linear qualification. Paper 1 ‘Language, the Individual and Society’ and Paper 2 ‘Language Diversity and Change’, plus a non-exam-assessed ‘Language in Action’ component (investigation and original writing, 20% weighting).',
  },
  {
    boardSlug: 'aqa', qualificationSlug: 'a-level', subjectSlug: 'english-literature',
    officialTitle: 'AQA A-level English Literature B (7716/7717)',
    code: '7712 / 7717',
    boardSummary:
      'AQA A-level English Literature B centres on different ways of reading and the connections that exist between texts within a literary genre, encouraging students to arrive at their own interpretations.',
    officialUrl: 'https://www.aqa.org.uk/subjects/english/a-level/english-7717/specification',
    verifiedOn: '2026-08-19',
    notes: 'AQA offers two A-level English Literature specifications: Literature A (7711 AS / 7712 A-level) and Literature B (7716 AS / 7717 A-level). This entry’s taxonomy verifies Literature B (7717): Paper 1 ‘Literary Genres’ (tragedy/comedy options), Paper 2 ‘Texts and Genres’ (crime/protest writing options), plus non-exam assessment ‘Theory and Independence’. The ‘7712’ half of the code refers to Literature A: Paper 1 ‘Love through the ages’, Paper 2 ‘Texts in shared contexts’, plus non-exam assessment ‘Independent critical study: texts across time’ -- independently verified against its own official specification-at-a-glance page (2026-08-28), but NOT recorded as its own separate assessment record because this dataset\'s single english-literature entry for this board+qualification can only represent one \'current\' specification at a time; the verified 7712 facts are preserved for future work rather than re-researched.',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'a-level', subjectSlug: 'psychology',
    officialTitle: 'Cambridge International AS & A Level Psychology (9990)',
    code: '9990',
    boardSummary:
      'Cambridge International AS and A Level Psychology gives learners an insight into the scientific study of the human mind and behaviour, encouraging them to consider how psychology can help us understand the world.',
    officialUrl: 'https://www.cambridgeinternational.org/Images/721433-2027-syllabus.pdf',
    verifiedOn: '2026-11-18',
    notes: 'AS content covers four core approaches (Biological, Cognitive, Learning, Social), each built around 12 named core studies, assessed via Paper 1 (Approaches, Issues and Debates) and Paper 2 (Research Methods). A Level adds 2 of 4 specialist options (Clinical, Consumer, Health, Organisational Psychology), assessed via Paper 3 and Paper 4.',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'a-level', subjectSlug: 'sociology',
    officialTitle: 'Cambridge International AS & A Level Sociology (9699)',
    code: '9699',
    boardSummary:
      'Cambridge International AS and A Level Sociology encourages learners to develop a lively interest in society, and an ability to question critically what is often taken for granted.',
    officialUrl: 'https://www.cambridgeinternational.org/Images/636099-2024-2026-syllabus.pdf',
    verifiedOn: '2026-08-19',
    notes: "AS content is assessed via Paper 1 'Socialisation, Identity and Methods of Research' and Paper 2 'The Family'. A Level adds Paper 3 'Education' and Paper 4 'Globalisation, Media and Religion' (3 sections — Globalisation, Media, Religion — candidates answer on 2 of the 3).",
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'igcse', subjectSlug: 'sociology',
    officialTitle: 'Cambridge IGCSE Sociology (0495)',
    code: '0495',
    boardSummary:
      'Cambridge IGCSE Sociology develops learners’ understanding of human societies, and helps them recognise the influence of social structures and social change on individuals and groups.',
    officialUrl: 'https://www.cambridgeinternational.org/Images/662464-2025-2027-syllabus.pdf',
    verifiedOn: '2026-08-19',
    notes: "Version 3, for exams in 2025, 2026 and 2027. Paper 1 'Research Methods, Identity and Inequality' is compulsory and covers all 3 named topics (Research methods; Identity: self and society; Social stratification and inequality). Paper 2 'Family, Education and Crime' covers 3 further named topics (Family; Education; Crime, deviance and social control), and candidates answer questions on 2 of the 3.",
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'o-level', subjectSlug: 'sociology',
    officialTitle: 'Cambridge O Level Sociology (2251)',
    code: '2251',
    boardSummary:
      'Cambridge O Level Sociology develops learners’ understanding of human societies, and helps them recognise the influence of social structures and social change on individuals and groups.',
    officialUrl: 'https://www.cambridgeinternational.org/Images/662478-2025-2027-syllabus.pdf',
    verifiedOn: '2026-08-19',
    notes: "Version 3, for exams in 2025, 2026 and 2027. Mirrors Cambridge IGCSE Sociology (0495) in paper structure: Paper 1 'Research Methods, Identity and Inequality' (compulsory, all 3 topics taught, 2 of 3 questions answered) and Paper 2 'Family, Education and Crime' (candidates answer on 2 of the 3 topics). Independently confirmed against 2251's own syllabus PDF, not assumed from 0495.",
  },
  {
    boardSlug: 'aqa', qualificationSlug: 'gcse', subjectSlug: 'psychology',
    officialTitle: 'AQA GCSE Psychology (8182)',
    code: '8182',
    boardSummary:
      'AQA GCSE Psychology gives students an insight into the world of psychology, and stimulates their interest in learning more about this fast-growing subject.',
    officialUrl: 'https://www.aqa.org.uk/subjects/psychology/gcse/psychology-8182/specification',
    verifiedOn: '2026-08-19',
    notes: 'Paper 1 ‘Cognition and Behaviour’ covers Memory, Perception, Development and Research methods. Paper 2 ‘Social Context and Behaviour’ covers Social influence, Language/thought/communication, Brain and neuropsychology, and Psychological problems. The two papers are equally weighted with no coursework.',
  },
  {
    boardSlug: 'aqa', qualificationSlug: 'gcse', subjectSlug: 'sociology',
    officialTitle: 'AQA GCSE Sociology (8192)',
    code: '8192',
    boardSummary:
      'AQA GCSE Sociology encourages students to explore and interpret the social world in which they live, developing an understanding of the relationship between individuals and society.',
    officialUrl: 'https://www.aqa.org.uk/subjects/sociology/gcse/sociology-8192/specification',
    verifiedOn: '2026-08-28',
    notes: 'Paper 1 ‘The Sociology of Families and Education’ and Paper 2 ‘The Sociology of Crime and Deviance and Social Stratification’, both also drawing on relevant sociological theory and research methods content from across the course. The two papers are equally weighted with no coursework. Linear qualification, first teaching 2017, first examined May/June 2019, per the specification’s own scheme-of-assessment page.',
  },
  {
    boardSlug: 'aqa', qualificationSlug: 'a-level', subjectSlug: 'psychology',
    officialTitle: 'AQA A-level Psychology (7182)',
    code: '7182',
    boardSummary:
      'AQA A-level Psychology helps students develop essential knowledge and understanding of different areas of the subject, and how they relate to each other.',
    officialUrl: 'https://www.aqa.org.uk/subjects/psychology/a-level/psychology-7182/specification',
    verifiedOn: '2026-08-19',
    notes: 'AS content: Paper 1 ‘Introductory Topics’ (Social influence, Memory, Attachment) and Paper 2 ‘Psychology in Context’ (Approaches, Clinical Psychology and Mental Health, Research methods). The A-level (7182) is a separate linear qualification: Paper 1 adds Clinical Psychology and Mental Health to the three introductory topics; Paper 2 is Approaches, Biopsychology and Research methods; Paper 3 is Issues and debates plus one option from each of 3 groups (Relationships/Gender/Cognition and development; Schizophrenia/Eating behaviour/Stress; Aggression/Forensic Psychology/Addiction).',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'igcse', subjectSlug: 'geography',
    officialTitle: 'Cambridge IGCSE Geography (0460)',
    code: '0460',
    boardSummary:
      'Cambridge IGCSE Geography enables learners to appreciate the relevance of geography to their own lives and to think about the wider world, developing a range of skills relevant to geographical study.',
    officialUrl: 'https://www.cambridgeinternational.org/Images/664610-2025-2026-syllabus.pdf',
    verifiedOn: '2026-08-19',
    notes: 'Three themes: Population and settlement, The natural environment, Economic development, each split into named sub-topics with required case studies. All candidates take Paper 1 and Paper 2, plus either Component 3 Coursework or Paper 4 Alternative to Coursework. 0460 (A*-G grading) and 0976 (9-1 grading) are content-identical parallel variants; this entry verifies 0460.',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'o-level', subjectSlug: 'geography',
    officialTitle: 'Cambridge O Level Geography (2217)',
    code: '2217',
    boardSummary:
      'Cambridge O Level Geography enables learners to appreciate the relevance of geography to their own lives and to think about the wider world, developing a range of skills relevant to geographical study.',
    officialUrl: 'https://www.cambridgeinternational.org/Images/697292-2026-syllabus.pdf',
    verifiedOn: '2026-08-19',
    notes: 'Version 3, for exams in 2026 (November series). Independently confirmed against 2217’s own syllabus PDF: identical three-theme structure to Cambridge IGCSE Geography (0460) — Population and settlement, The natural environment, Economic development — with the same 19 named sub-topics.',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'a-level', subjectSlug: 'geography',
    officialTitle: 'Cambridge International AS & A Level Geography (9696)',
    code: '9696',
    boardSummary:
      'Cambridge International AS and A Level Geography helps learners to understand the relevance of geography to their own lives, the lives of others and the world in which we live, promoting well-informed, enthusiastic, engaged learners.',
    officialUrl: 'https://www.cambridgeinternational.org/Images/664556-2025-2026-syllabus.pdf',
    verifiedOn: '2026-08-19',
    notes: 'AS Level is assessed via Paper 1 Core Physical Geography and Paper 2 Core Human Geography (each 50% of the AS, 25% of the full A Level). A Level adds Paper 3 Advanced Physical Geography Options and Paper 4 Advanced Human Geography Options, each requiring candidates to answer on 2 of the optional topics offered (25% of the A Level each). The named options within Papers 3 and 4 are not itemised in this entry — only the paper-level structure is verified here.',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'a-level', subjectSlug: 'world-history',
    officialTitle: 'Cambridge International AS & A Level History (9489)',
    code: '9489',
    boardSummary:
      'Cambridge International AS and A Level History gives learners the opportunity to explore human progress and achievement across a range of political, social, economic, cultural, religious and technological developments.',
    officialUrl: 'https://www.cambridgeinternational.org/Images/718292-2027-2029-syllabus.pdf',
    verifiedOn: '2026-09-17',
    notes: '2027-2029 syllabus (Version 2, April 2025). AS Level: candidates study one of three options (European, American, or International history), each with three topics, assessed via Paper 1 (Historical Sources) and Paper 2 (Outline Study); AS topics rotate between Papers 1 and 2 year-on-year. A Level adds Paper 3 (Historical Interpretations, 3 named topics) and Paper 4 (Depth Study, 3 named options each with 3 topics — reduced from four at both AS and Paper 4 by this syllabus). Candidates may take AS only, A Level staged over two years, or A Level in one series. The previous syllabus (697368) remains current for the November 2026 series only, its final series.',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'igcse', subjectSlug: 'world-history',
    officialTitle: 'Cambridge IGCSE History (0470)',
    code: '0470',
    boardSummary:
      'Cambridge IGCSE History looks at some of the major international issues of the nineteenth and twentieth centuries, as well as covering the history of particular regions in more depth.',
    officialUrl: 'https://www.cambridgeinternational.org/Images/649636-2024-2026-syllabus.pdf',
    verifiedOn: '2026-08-19',
    notes: 'All candidates study Core content in either Option A (The nineteenth century: development of modern nation states, 1848-1914, six key questions) or Option B (The twentieth century: international relations since 1919, six key questions), plus at least one of five named Depth studies (A: The First World War 1914-18; B: Germany 1918-45; C: Russia 1905-41; D: The United States 1919-41; E: The Second World War in Europe and the Asia-Pacific 1939-c.1945). Assessed via Paper 1 (Structured Questions), Paper 2 (Document Questions), and either Component 3 Coursework or Paper 4.',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'o-level', subjectSlug: 'world-history',
    officialTitle: 'Cambridge O Level History (2147)',
    code: '2147',
    boardSummary:
      'Cambridge O Level History looks at some of the major international issues of the nineteenth and twentieth centuries, as well as covering the history of particular regions in more depth.',
    officialUrl: 'https://www.cambridgeinternational.org/Images/649640-2024-2026-syllabus.pdf',
    verifiedOn: '2026-08-19',
    notes: 'Independently confirmed against 2147’s own syllabus PDF: identical Core content options (A: nineteenth-century nation states; B: twentieth-century international relations) and identical five named Depth studies (A-E) to Cambridge IGCSE History (0470). Assessed via Paper 1 (Structured Questions, drawing on Core content and one Depth study) and Paper 2 (Document Questions, on a prescribed topic from the Core content, which changes in each exam series) — no coursework or Paper 4 alternative at this level.',
  },
  {
    boardSlug: 'edexcel', qualificationSlug: 'igcse', subjectSlug: 'world-history',
    officialTitle: 'Pearson Edexcel International GCSE History (4HI1)',
    code: '4HI1',
    boardSummary:
      'The Pearson Edexcel International GCSE in History gives students the opportunity to acquire knowledge and understanding of selected periods and aspects of history, exploring the significance of historical events, people, changes and issues.',
    officialUrl: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/History/2017/specification-and-sample-assessments/int-gcse-history-specification.pdf',
    verifiedOn: '2026-08-19',
    notes: 'Two mandatory papers. Paper 1 (Depth Studies, 50%): candidates study at least 2 of 8 named depth studies (The French Revolution; unification of Italy; Germany under dictatorship; colonial rule and nationalism in India; the USSR under dictatorship; superpower relations; US civil rights; South Africa from union to the end of apartheid). Paper 2 (Investigation and Breadth Studies, 50%): candidates study 1 of 5 named historical investigations plus 1 of 8 named breadth studies in change. Available as paper-based or onscreen assessment.',
  },

  {
    boardSlug: 'cambridge', qualificationSlug: 'igcse', subjectSlug: 'pakistan-studies',
    officialTitle: 'Cambridge IGCSE Pakistan Studies (0448)',
    code: '0448',
    boardSummary:
      'Cambridge IGCSE Pakistan Studies gives learners the opportunity to develop a deeper understanding of the history, culture, environment and society of Pakistan.',
    officialUrl: 'https://www.cambridgeinternational.org/Images/697142-2026-syllabus.pdf',
    verifiedOn: '2026-08-19',
    notes: 'Paper 1 The History and Culture of Pakistan is divided into three sections examined through key questions. Paper 2 The Environment of Pakistan is set out in eight numbered sections (1 The land of Pakistan to 8 Population and employment), with four themes running across them.',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'o-level', subjectSlug: 'pakistan-studies',
    officialTitle: 'Cambridge O Level Pakistan Studies (2059)',
    code: '2059',
    boardSummary:
      'Cambridge O Level Pakistan Studies gives learners the opportunity to develop a deeper understanding of the history, culture, environment and society of Pakistan.',
    officialUrl: 'https://www.cambridgeinternational.org/Images/697282-2026-syllabus.pdf',
    verifiedOn: '2026-08-19',
    notes: 'Syllabus for exams in 2026: the same structure as Cambridge IGCSE Pakistan Studies (0448), checked against both syllabuses. Paper 1 The history and culture of Pakistan (Section A one compulsory source-based question, 25 marks; Section B two questions from a choice of four, 50 marks) and Paper 2 The environment of Pakistan (three questions from a choice of five, 25 marks each), each 1 hour 30 minutes and 50%. Cambridge has published a 2028-2030 syllabus for both 2059 and 0448 with the same new structure in each: Paper 1 has four topics (candidates answer three questions from a choice of four) and Paper 2 three topics, each with three sub-topics, and both papers become 1 hour 45 minutes.',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'igcse', subjectSlug: 'islamiyat',
    officialTitle: 'Cambridge IGCSE Islamiyat (0493)',
    code: '0493',
    boardSummary:
      'Cambridge IGCSE Islamiyat gives learners the opportunity to develop knowledge and understanding of the Qur’an, Hadith, the life of the Prophet Muhammad (pbuh) and the early Islamic community.',
    officialUrl: 'https://www.cambridgeinternational.org/Images/697174-2026-2027-syllabus.pdf',
    verifiedOn: '2026-08-19',
    notes: 'Paper 1 (4 named topics on the Qur’an and the Prophet Muhammad) and Paper 2 (4 named topics on the Hadith, the Rightly Guided Caliphs, and the Articles of Faith and Pillars of Islam), each 1.5 hours with 5 questions (Q1-2 compulsory, plus 2 more chosen).',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'o-level', subjectSlug: 'islamiyat',
    officialTitle: 'Cambridge O Level Islamiyat (2058)',
    code: '2058',
    boardSummary:
      'Cambridge O Level Islamiyat gives learners the opportunity to develop knowledge and understanding of the Qur’an, Hadith, the life of the Prophet Muhammad (pbuh) and the early Islamic community.',
    officialUrl: 'https://www.cambridgeinternational.org/Images/697279-2026-2027-syllabus.pdf',
    verifiedOn: '2026-08-27',
    notes: 'The previously cited PDF (635787, window 2024-2025) had lapsed. Re-verified against the current 2026-2027 syllabus PDF (697279): identical Paper 1 / Paper 2 four-topic structure to Cambridge IGCSE Islamiyat (0493).',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'igcse', subjectSlug: 'urdu-language',
    officialTitle: 'Cambridge IGCSE Urdu as a Second Language (0539)',
    code: '0539',
    boardSummary:
      'Cambridge IGCSE Urdu as a Second Language encourages learners to develop practical communication skills in listening, speaking, reading and writing Urdu.',
    officialUrl: 'https://www.cambridgeinternational.org/Images/664633-2025-2027-syllabus.pdf',
    verifiedOn: '2026-08-25',
    notes: 'All candidates take Paper 1 (Reading and Writing, 67%, six exercises) and Paper 2 (Listening, 33%, four exercises). Centres can additionally enter candidates for the optional, separately-endorsed Component 5 Speaking, which does not count toward the overall qualification grade. Exams are offered in the June series only (no November series for this syllabus). Current syllabus is valid for 2025, 2026 and 2027; the published successor for 2028 and 2029 (745678-2028-2029-syllabus.pdf, Version 1) keeps the identical Paper 1/Paper 2/Component 5 structure and weightings.',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'o-level', subjectSlug: 'urdu-language',
    officialTitle: 'Cambridge O Level Urdu — First Language (3247) / Second Language (3248)',
    code: '3247 / 3248',
    boardSummary:
      'Cambridge O Level Urdu is offered as two distinct syllabuses: First Language Urdu for candidates whose mother tongue is Urdu, and Second Language Urdu for candidates learning Urdu as an additional language.',
    officialUrl: 'https://www.cambridgeinternational.org/Images/721463-2027-syllabus.pdf',
    verifiedOn: '2026-08-25',
    notes: 'First Language Urdu (3247): Paper 1 Reading and Writing (50%) and Paper 2 Texts — Unseen Passage, Poetry and Prose with prescribed set texts (50%). Second Language Urdu (3248, source: cambridgeinternational.org/Images/721465-2027-2029-syllabus.pdf, Version 1, for exams in 2027, 2028 and 2029): Paper 1 Reading and Writing (50%) and Paper 2 Grammar, Writing and Translation (50%). Candidates take one syllabus or the other, not both, in the same series. The 2024-2026 3248 syllabus (634455) is still examined in November 2026, its final series; the 2027-2029 syllabus keeps the identical two-paper split and states there are no significant changes which affect teaching. This combined record links the 3247 document; resources written for 3248 link the dedicated 3248 record instead.',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'o-level', subjectSlug: 'urdu-language',
    officialTitle: 'Cambridge O Level Second Language Urdu (3248)',
    code: '3248',
    boardSummary:
      'Cambridge O Level Second Language Urdu is for candidates learning Urdu as an additional language, covering reading, writing, grammar and translation from English into Urdu.',
    officialUrl: 'https://www.cambridgeinternational.org/Images/721465-2027-2029-syllabus.pdf',
    verifiedOn: '2026-09-16',
    notes: 'Split out from the combined 3247/3248 record so that resources written for 3248 link the Second Language document rather than the combined record\'s 3247 (First Language) URL. Now the syllabus for exams in 2027, 2028 and 2029 (721465, Version 1, September 2024), which the 3248 resources declare. Paper 1 Reading and Writing (1h45, 50 marks, 50%) and Paper 2 Grammar, Writing and Translation (1h30, 50 marks, 50%), identical to 2024-2026; the syllabus states there are no significant changes which affect teaching. The 2024-2026 syllabus (634455) is still examined in November 2026, its final series.',
  },
  {
    boardSlug: 'edexcel', qualificationSlug: 'a-level', subjectSlug: 'urdu-language',
    officialTitle: 'Pearson Edexcel GCE A Level Urdu (9UR0)',
    code: '9UR0',
    boardSummary:
      'The Pearson Edexcel GCE A Level in Urdu develops students’ ability to understand and use Urdu accurately and effectively for a range of purposes, including translation, comprehension, essay writing and response to set texts.',
    officialUrl: 'https://qualifications.pearson.com/content/dam/pdf/A%20Level/Urdu/2018/specification-and-sample-assessments/a-level-urdu-specification11.pdf',
    verifiedOn: '2026-08-19',
    notes: 'IMPORTANT: this is the UK GCE A Level Urdu (9UR0), not International A Level (IAL) — Edexcel does not offer Urdu as an IAL subject, unlike the other subjects available in this combination. Three papers: Paper 1 (9UR0/01) Translation into English, reading comprehension and writing (research question) in Urdu; Paper 2 (9UR0/02) Translation into Urdu and written response to works studied; Paper 3 (9UR0/03) Listening, reading and writing in Urdu.',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'a-level', subjectSlug: 'law',
    officialTitle: 'Cambridge International AS & A Level Law (9084)',
    code: '9084',
    boardSummary:
      'Cambridge International AS & A Level Law introduces students to the study of the law of England and Wales, developing transferable skills in legal analysis and argument.',
    officialUrl: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-law-9084/',
    verifiedOn: '2026-08-21',
    notes: 'Staged: AS Level (topics 1-2, English legal system and Criminal law) and A Level (adds topics 3-4, Law of contract and Law of tort).',
  },
  {
    boardSlug: 'edexcel', qualificationSlug: 'a-level', subjectSlug: 'law',
    officialTitle: 'Pearson Edexcel International Advanced Level in Law',
    code: 'YLA1',
    boardSummary:
      'The Edexcel International Advanced Level Law syllabus develops students\' knowledge and understanding of legal rules, institutions and principles across different branches of law, using English law terminology relevant to international customers.',
    officialUrl: 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Law/2015/specification-and-sample-assessments/Pearson-Edexcel-IAL-Law-Specification.pdf',
    verifiedOn: '2026-08-21',
    notes: 'Not split into separate IAS/IAL stages — two compulsory papers (Paper 1 YLA1/01, Paper 2 YLA1/02) both taken in the same series, each 50% of the total qualification. Specification Issue 4, November 2021.',
  },
  {
    boardSlug: 'aqa', qualificationSlug: 'a-level', subjectSlug: 'law',
    officialTitle: 'AQA A-level Law (7162)',
    code: '7162',
    boardSummary:
      'AQA A-level Law develops knowledge and understanding of legal rules and principles, and the ability to apply this to particular situations, together with skills in the analysis and evaluation of legal rules, principles and concepts.',
    officialUrl: 'https://www.aqa.org.uk/subjects/law/a-level/law-7162/specification',
    verifiedOn: '2026-08-21',
    notes: 'UK domestic GCE A-level, for teaching from September 2017, A-level exams 2019 onwards.',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'igcse', subjectSlug: 'global-perspectives',
    officialTitle: 'Cambridge IGCSE Global Perspectives (0457)',
    code: '0457',
    boardSummary:
      'Cambridge IGCSE Global Perspectives gives learners the opportunity to develop important skills while exploring significant global topics and issues within these topics.',
    officialUrl: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-global-perspectives-0457/',
    verifiedOn: '2026-08-21',
    notes: 'Skills-based syllabus; knowledge of content is not assessed. Three components: Written Exam, Individual Report, Team Project.',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'a-level', subjectSlug: 'global-perspectives',
    officialTitle: 'Cambridge International AS & A Level Global Perspectives & Research (9239)',
    code: '9239',
    boardSummary:
      'Cambridge International AS & A Level Global Perspectives & Research develops learners\' thinking skills of analysis, evaluation and synthesis through considering a range of global topics, using an approach called the Critical Path.',
    officialUrl: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-global-perspectives-and-research-9239/',
    verifiedOn: '2026-08-21',
    notes: 'AS Level: Components 1-3 (Written Exam, Essay, Team Project). Full A Level adds Component 4 (Cambridge Research Report).',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'igcse', subjectSlug: 'environmental-management',
    officialTitle: 'Cambridge IGCSE Environmental Management (0680)',
    code: '0680',
    boardSummary:
      'Cambridge IGCSE Environmental Management helps learners develop an understanding of both the natural and human environment, and of strategies for managing the environment sustainably.',
    officialUrl: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-environmental-management-0680/',
    verifiedOn: '2026-08-21',
    notes: '2027-2029 series: seven topics (Natural resources, Land, Water, The atmosphere and human activities, Ecosystems/biodiversity/fieldwork, Natural hazards, Human population).',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'o-level', subjectSlug: 'environmental-management',
    officialTitle: 'Cambridge O Level Environmental Management (5014)',
    code: '5014',
    boardSummary:
      'Cambridge O Level Environmental Management teaches learners about sustainable development in a world where the security of resources and life-sustaining systems is affected by human impact.',
    officialUrl: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-o-level-environmental-management-5014/',
    verifiedOn: '2026-09-21',
    notes: 'Coverage note: 5014 has two editions in use. The 2027-2029 edition (seven topics; Paper 1 Principles of Environmental Management and Paper 2 Environmental Management in Context) is the series shown on this page, with resources for Topic 1 Natural resources (rocks, ores and minerals; energy), Topic 2 Land and exam preparation. The 2025-2026 edition (nine topics) has its final sitting in the November 2026 series, in Mauritius only; the resources written for it say so and each links to its 2027-2029 companion.',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'igcse', subjectSlug: 'statistics',
    officialTitle: 'Cambridge IGCSE Statistics (0479)',
    code: '0479',
    boardSummary:
      'Cambridge IGCSE Statistics develops learners\' understanding of statistical concepts and techniques and their ability to apply these to interpret and evaluate data.',
    officialUrl: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-statistics-0479/',
    verifiedOn: '2026-08-21',
    notes: 'For examination 2027. Twelve topics across two compulsory papers.',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'o-level', subjectSlug: 'statistics',
    officialTitle: 'Cambridge O Level Statistics (4040)',
    code: '4040',
    boardSummary:
      'Cambridge O Level Statistics develops learners\' understanding of statistical concepts and techniques and their ability to apply these to interpret and evaluate data.',
    officialUrl: 'https://www.cambridgeinternational.org/Images/664481-2025-2027-syllabus.pdf',
    verifiedOn: '2026-09-24',
    notes: 'For examination 2025-2027. Twelve topics, closely mirroring sibling IGCSE Statistics 0479.',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'igcse', subjectSlug: 'commerce',
    officialTitle: 'Cambridge IGCSE Commerce (0715)',
    code: '0715',
    boardSummary:
      'Cambridge IGCSE Commerce covers trade and commerce, how enterprises are structured, international trade, logistics, aids to trade, and sustainability and ethics in commercial activity.',
    officialUrl: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-commerce-0715/',
    verifiedOn: '2026-08-21',
    notes: 'New syllabus, first exams 2028. Six topics.',
  },
  {
    boardSlug: 'cambridge', qualificationSlug: 'o-level', subjectSlug: 'commerce',
    officialTitle: 'Cambridge O Level Commerce (7100)',
    code: '7100',
    boardSummary:
      'Cambridge O Level Commerce covers trade and commerce, how enterprises are structured, international trade, logistics, aids to trade, and sustainability and ethics in commercial activity.',
    officialUrl: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-o-level-commerce-7100/',
    verifiedOn: '2026-08-21',
    notes: 'For examination 2026-2028. Six topics, identical structure to sibling IGCSE Commerce 0715.',
  },
  {
    boardSlug: 'aqa', qualificationSlug: 'gcse', subjectSlug: 'chemistry',
    officialTitle: 'AQA GCSE Chemistry (8462)',
    code: '8462',
    boardSummary:
      'AQA GCSE Chemistry develops learners\' understanding of chemistry, including how to work scientifically, and is co-teachable with AQA GCSE Combined Science.',
    officialUrl: 'https://www.aqa.org.uk/subjects/science/gcse/chemistry-8462/specification/specification-at-a-glance',
    verifiedOn: '2026-08-21',
    notes: 'For teaching from September 2016. Tiered Foundation/Higher. Eleven topics.',
  },
  {
    boardSlug: 'aqa', qualificationSlug: 'a-level', subjectSlug: 'chemistry',
    officialTitle: 'AQA A-level Chemistry (7405)',
    code: '7405',
    boardSummary:
      'AQA A-level Chemistry develops learners\' understanding of chemical concepts, principles and skills in physical, inorganic and organic chemistry.',
    officialUrl: 'https://www.aqa.org.uk/subjects/chemistry/a-level/chemistry-7405/specification/specification-at-a-glance',
    verifiedOn: '2026-08-21',
    notes: 'For teaching from September 2015. Three broad strands (Physical, Inorganic, Organic chemistry) with AS-shared and A-level-only sections.',
  },
  {
    boardSlug: 'edexcel', qualificationSlug: 'igcse', subjectSlug: 'chemistry',
    officialTitle: 'Pearson Edexcel International GCSE Chemistry (4CH1)',
    code: '4CH1',
    boardSummary:
      'The Pearson Edexcel International GCSE in Chemistry enables students to acquire knowledge and understanding of chemical concepts, skills and practices.',
    officialUrl: 'https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/Chemistry/2017/specification-and-sample-assessments/international-gcse-chemistry-2017-specification.pdf',
    verifiedOn: '2026-08-21',
    notes: 'First teaching September 2017. Untiered. Four topics assessed across two papers.',
  },
  {
    boardSlug: 'edexcel', qualificationSlug: 'a-level', subjectSlug: 'chemistry',
    officialTitle: 'Pearson Edexcel International Advanced Subsidiary/Advanced Level Chemistry (XCH11/YCH11)',
    code: 'YCH11',
    boardSummary:
      'The Pearson Edexcel International Advanced Level in Chemistry develops students\' knowledge and understanding of chemical concepts, principles and practical skills.',
    officialUrl: 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Chemistry/2018/Specification-and-Sample-Assessment/International-A-Level-Chemistry-Spec.pdf',
    verifiedOn: '2026-08-21',
    notes: 'First teaching September 2018. Six externally-examined units: Units 1-3 form the International AS (XCH11), the full International A Level (YCH11) adds Units 4-6.',
  },
  {
    boardSlug: 'ib', qualificationSlug: 'ib-dp', subjectSlug: 'economics',
    officialTitle: 'International Baccalaureate Diploma Programme Economics',
    code: 'DP Economics',
    boardSummary:
      'IB DP Economics develops a critical understanding of economic theories, models and tools across microeconomics, macroeconomics and the global economy, applied to real-world issues at Standard Level (SL) and Higher Level (HL).',
    officialUrl: 'https://www.ibo.org/en/programmes/diploma-programme/curriculum/individuals-and-societies/economics/',
    verifiedOn: '2026-08-28',
    notes: 'First assessments 2022. This record is sourced from the full subject guide (economics-guide.pdf), originally accessed under a 2026-08-22 owner licensing confirmation, plus the freely-public SL/HL subject briefs. Owner decision 2026-09-05 retired that licensing framing -- no formal IB license is claimed or required. Four content units (common to SL/HL, with HL-only extension material within several units) plus an internal assessment portfolio.',
  },
  {
    boardSlug: 'ib', qualificationSlug: 'ib-myp', subjectSlug: 'myp-sciences',
    officialTitle: 'International Baccalaureate Middle Years Programme Sciences',
    code: 'MYP Sciences',
    boardSummary:
      'MYP sciences guides students to independently and collaboratively investigate issues through research, observation and experimentation, exploring the connections between science and everyday life across biology, chemistry, physics and related disciplines.',
    officialUrl: 'https://www.ibo.org/globalassets/new-structure/brochures-and-infographics/pdfs/myp-brief-sciences-en.pdf',
    verifiedOn: '2026-09-04',
    notes: 'Source is the public IB MYP Sciences subject brief (framework current "from 2014"). No syllabus code exists at MYP level the way Cambridge/Edexcel/AQA/OCR publish one, so the course is listed as \'MYP Sciences\'. See this subject\'s own assessment-structure record for the sourced criterion-based assessment breakdown.',
  },
  {
    boardSlug: 'ib', qualificationSlug: 'ib-myp', subjectSlug: 'mathematics',
    officialTitle: 'International Baccalaureate Middle Years Programme Mathematics',
    code: 'MYP Mathematics',
    boardSummary:
      'MYP mathematics develops logical, abstract and critical thinking through four branches of mathematical study -- numerical and abstract reasoning, thinking with models, spatial reasoning, and reasoning with data -- offered at standard and extended levels of challenge.',
    officialUrl: 'https://www.ibo.org/globalassets/new-structure/brochures-and-infographics/pdfs/myp-brief-mathematics-en.pdf',
    verifiedOn: '2026-09-04',
    notes: 'Source is the public IB MYP Mathematics subject brief ("From 2020, first assessment 2022"). No syllabus code exists at MYP level, so the course is listed as \'MYP Mathematics\'. IB MYP Mathematics is a separate entry from every other board\'s Mathematics. See this subject\'s own assessment-structure record for the sourced criterion-based assessment breakdown.',
  },
  {
    boardSlug: 'ib', qualificationSlug: 'ib-myp', subjectSlug: 'myp-individuals-and-societies',
    officialTitle: 'International Baccalaureate Middle Years Programme Individuals and Societies',
    code: 'MYP Individuals and Societies',
    boardSummary:
      'MYP individuals and societies incorporates disciplines traditionally studied under humanities and social sciences -- including history, geography, economics, philosophy, sociology/anthropology, business management, psychology and world religions -- to help students inquire into the factors that affect individuals, societies and environments.',
    officialUrl: 'https://www.ibo.org/globalassets/new-structure/brochures-and-infographics/pdfs/myp-brief_individuals-societies_2015.pdf',
    verifiedOn: '2026-09-04',
    notes: 'Source is the public IB MYP Individuals and Societies subject brief ("From 2014"). No syllabus code exists at MYP level, so the course is listed as \'MYP Individuals and Societies\'. See this subject\'s own assessment-structure record for the sourced criterion-based assessment breakdown.',
  },
  {
    boardSlug: 'ib', qualificationSlug: 'ib-myp', subjectSlug: 'myp-design',
    officialTitle: 'International Baccalaureate Middle Years Programme Design',
    code: 'MYP Design',
    boardSummary:
      'MYP design challenges students to apply practical and creative-thinking skills to solve design problems using the design cycle -- inquiring and analysing, developing ideas, creating a solution, and evaluating it -- across product, digital or combined design contexts.',
    officialUrl: 'https://www.ibo.org/globalassets/new-structure/brochures-and-infographics/pdfs/myp-brief_design_2015.pdf',
    verifiedOn: '2026-09-04',
    notes: 'Source is the public IB MYP Design subject brief ("From 2014"). No syllabus code exists at MYP level, so the course is listed as \'MYP Design\'. See this subject\'s own assessment-structure record for the sourced criterion-based assessment breakdown.',
  },
  {
    boardSlug: 'ib', qualificationSlug: 'ib-myp', subjectSlug: 'myp-language-acquisition',
    officialTitle: 'International Baccalaureate Middle Years Programme Language Acquisition',
    code: 'MYP Language Acquisition',
    boardSummary:
      'MYP language acquisition develops proficiency in an additional language across listening, reading, speaking and writing, alongside intercultural understanding, and is compulsory in every year of the programme except for bilingual students following the language-and-literature route.',
    officialUrl: 'https://www.ibo.org/globalassets/new-structure/brochures-and-infographics/pdfs/myp-brief-language-acquisition-2020-en.pdf',
    verifiedOn: '2026-09-04',
    notes: 'Source is the public IB MYP Language Acquisition subject brief ("From 2020"; first read from a school-hosted copy on 2026-09-04 and re-checked against the IB\'s own copy at ibo.org on 2026-09-21). No syllabus code exists at MYP level, so the course is listed as \'MYP Language Acquisition\'. See this subject\'s own assessment-structure record for the sourced criterion-based assessment breakdown.',
  },
  {
    boardSlug: 'ib', qualificationSlug: 'ib-dp', subjectSlug: 'physics',
    officialTitle: 'International Baccalaureate Diploma Programme Physics',
    code: 'DP Physics',
    boardSummary:
      'IB DP Physics develops an understanding of the fundamental concepts and principles of physics through five topics (space/time/motion, particulate nature of matter, wave behaviour, fields, and nuclear/quantum physics), combining theory with a self-directed scientific investigation, at Standard Level (SL) and Higher Level (HL).',
    officialUrl: 'https://www.ibo.org/en/programmes/diploma-programme/curriculum/sciences/physics/',
    verifiedOn: '2026-08-28',
    notes: 'First assessments 2025. This record and its matching assessment record are sourced from the full subject guide (physics-guide.pdf), originally accessed under a 2026-08-22 owner licensing confirmation, cross-verified against a current (Aug 2026) published school IB Physics resource for the exact SL/HL paper mark totals -- see the matching assessment record\'s own notes for the full sourcing chain. Owner decision 2026-09-05 retired that licensing framing -- no formal IB license is claimed or required. Five topics (A-E, with HL-only sub-topics within several) plus an internal assessment (individual scientific investigation).',
  },
  {
    boardSlug: 'ib', qualificationSlug: 'ib-dp', subjectSlug: 'biology',
    officialTitle: 'International Baccalaureate Diploma Programme Biology',
    code: 'DP Biology',
    boardSummary:
      'IB DP Biology is primarily concerned with the study of life and living systems, from molecules and cells to ecosystems and the biosphere, combining theoretical understanding with an emphasis on scientific inquiry, at Standard Level (SL) and Higher Level (HL).',
    officialUrl: 'https://www.ibo.org/globalassets/new-structure/recognition/pdfs/dp_sciences_biology_subject-brief_jan_2022_e.pdf',
    verifiedOn: '2026-09-04',
    notes: 'First assessment 2025. Sourced from the freely public official subject brief plus the freely public official specimen exam papers, both read on 2026-09-04 -- no licensed subject guide was needed. Four unifying themes (Unity and diversity; Form and function; Interaction and interdependence; Continuity and change) plus an experimental programme including a scientific investigation. See the matching assessment record for the sourced paper-by-paper breakdown, at Standard Level and Higher Level (Standard Level added 2026-11-25 from the Biology guide).',
  },
  {
    boardSlug: 'ib', qualificationSlug: 'ib-dp', subjectSlug: 'chemistry',
    officialTitle: 'International Baccalaureate Diploma Programme Chemistry',
    code: 'DP Chemistry',
    boardSummary:
      'IB DP Chemistry is concerned with identifying patterns that help explain matter at the microscopic level, allowing its behaviour to be predicted and controlled at a macroscopic level, combining representative models and explanatory theories with an emphasis on scientific inquiry, at Standard Level (SL) and Higher Level (HL).',
    officialUrl: 'https://www.ibo.org/globalassets/new-structure/recognition/pdfs/dp_sciences_chemistry_subject-brief_jan_2022_e.pdf',
    verifiedOn: '2026-09-04',
    notes: 'First assessment 2025. Sourced from the freely public official subject brief plus the freely public official specimen exam papers, both read on 2026-09-04 -- no licensed subject guide was needed. Six structure/reactivity topics plus an experimental programme including a scientific investigation. See the matching assessment record for the sourced paper-by-paper breakdown, at Standard Level and Higher Level (Standard Level added 2026-11-25 from the Chemistry guide). The official link here is the public subject brief, which is what this entry\'s structure was checked against. Marlbridge\'s IB Chemistry study resources cite the full Chemistry guide instead, since they needed its fuller content; the two citations answer different questions.',
  },
  {
    boardSlug: 'ib', qualificationSlug: 'ib-dp', subjectSlug: 'geography',
    officialTitle: 'International Baccalaureate Diploma Programme Geography',
    code: 'DP Geography',
    boardSummary:
      'IB DP Geography focuses on the interactions between individuals, societies and physical processes in both time and space, integrating physical, environmental and human geography, at Standard Level (SL) and Higher Level (HL).',
    officialUrl: 'https://www.ibo.org/contentassets/5895a05412144fe890312bad52b17044/geography-sl-hl-2017-en.pdf',
    verifiedOn: '2026-09-04',
    notes: 'First assessments 2019. Sourced from the freely public official subject brief plus the freely public official specimen exam papers, both read on 2026-09-04 -- no licensed subject guide was needed. Optional geographic themes plus a compulsory core theme (global change), an HL-only extension (global interactions), and fieldwork. See the matching assessment record for the sourced paper-by-paper breakdown, modeled at both tiers.',
  },
  {
    boardSlug: 'ib', qualificationSlug: 'ib-dp', subjectSlug: 'world-history',
    officialTitle: 'International Baccalaureate Diploma Programme History',
    code: 'DP History / DP History (2028)',
    boardSummary:
      'IB DP History is a world history course based on a comparative and multi-perspective approach, covering prescribed subjects, world history topics and (at Higher Level) a regional depth study, at Standard Level (SL) and Higher Level (HL).',
    officialUrl: 'https://www.ibo.org/globalassets/new-structure/programmes/dp/pdfs/history-hl-2020-eng.pdf',
    verifiedOn: '2026-09-04',
    notes: 'First assessments 2017. Sourced from the freely public official subject briefs (Higher Level and Standard Level, published as two separate PDFs) plus the freely public official specimen exam papers, all read on 2026-09-04 -- no licensed subject guide was needed. See the matching assessment record for the sourced paper-by-paper breakdown, modeled at both tiers. A newer course (first teaching August 2026, first assessment 2028) has its own topic record, DP History (2028), which is now the current History record, with its own assessment record; the page for this entry covers both courses while the first-assessment-2017 course is still examined.',
  },
  {
    boardSlug: 'ib', qualificationSlug: 'ib-dp', subjectSlug: 'language-a-literature',
    officialTitle: 'International Baccalaureate Diploma Programme Language A: Literature',
    code: 'DP Language A: Literature',
    boardSummary:
      'IB DP Language A: Literature explores the various manifestations of literature as a powerful mode of writing across cultures and throughout history, through close analysis of literary texts in a number of forms and from different times and places, at Standard Level (SL) and Higher Level (HL).',
    officialUrl: 'https://www.ibo.org/contentassets/5895a05412144fe890312bad52b17044/curriculum.brief-languagea.literature-eng.pdf',
    verifiedOn: '2026-09-04',
    notes: 'First assessments 2021. Sourced from the freely public official subject brief plus the freely public official specimen exam papers, both read on 2026-09-04 -- no licensed subject guide was needed. Three syllabus areas (Readers, writers and texts; Time and space; Intertextuality: connecting texts) plus an Individual Oral and, at Higher Level, an additional written HL Essay. See the matching assessment record for the sourced paper-by-paper breakdown, modeled at both tiers.',
  },
  {
    boardSlug: 'ib', qualificationSlug: 'ib-dp', subjectSlug: 'language-b',
    officialTitle: 'International Baccalaureate Diploma Programme Language B',
    code: 'DP Language B',
    boardSummary:
      'IB DP Language B is a language acquisition course for students with some previous experience of the target language, developing communication skills across five prescribed themes, at Standard Level (SL) and Higher Level (HL).',
    officialUrl: 'https://www.ibo.org/contentassets/5895a05412144fe890312bad52b17044/lang-b-2018-en.pdf',
    verifiedOn: '2026-09-04',
    notes: 'First assessment 2020. Sourced from the freely public official subject brief plus the freely public official specimen exam papers, both read on 2026-09-04 -- no licensed subject guide was needed. Five prescribed themes (Identities; Experiences; Human ingenuity; Social organization; Sharing the planet); the assessment outline is identical at both tiers except for the complexity of language required. See the matching assessment record for the sourced paper-by-paper breakdown, modeled at both tiers. Marlbridge\'s Language B study resources are not written for one target language: they are written in English and model the themes, text types and skills so they can be applied to whichever language a student takes, with short examples in French, German and Spanish on some pages (added 2026-11-25, from the 34 IB Language B resources).',
  },
  {
    boardSlug: 'ib', qualificationSlug: 'ib-dp', subjectSlug: 'mathematics-analysis-and-approaches',
    officialTitle: 'International Baccalaureate Diploma Programme Mathematics: Analysis and Approaches',
    code: 'DP Mathematics: Analysis and Approaches',
    boardSummary:
      'IB DP Mathematics: Analysis and Approaches recognizes the need for analytical expertise, developing important mathematical concepts in a comprehensible, coherent and rigorous way with a strong emphasis on constructing, communicating and justifying correct mathematical arguments, at Standard Level (SL) and Higher Level (HL).',
    officialUrl: 'https://www.ibo.org/contentassets/5895a05412144fe890312bad52b17044/subject-brief-dp-math-analysis-and-approaches-en.pdf',
    verifiedOn: '2026-09-04',
    notes: 'First assessments 2021. Sourced from the freely public official subject brief plus the freely public official specimen exam papers, both read on 2026-09-04 -- no licensed subject guide was needed. Five syllabus topics (Number and algebra; Functions; Geometry and trigonometry; Statistics and probability; Calculus) plus an internally assessed Mathematical Exploration; Higher Level sits an additional Paper 3. See the matching assessment record for the sourced paper-by-paper breakdown, modeled at both tiers.',
  },
  {
    boardSlug: 'ib', qualificationSlug: 'ib-dp', subjectSlug: 'mathematics-applications-and-interpretation',
    officialTitle: 'International Baccalaureate Diploma Programme Mathematics: Applications and Interpretation',
    code: 'DP Mathematics: Applications and Interpretation',
    boardSummary:
      'IB DP Mathematics: Applications and Interpretation recognizes the increasing role of mathematics and technology in a data-rich world, focusing on topics used in real-world modelling and interpretation, at Standard Level (SL) and Higher Level (HL).',
    officialUrl: 'https://www.ibo.org/contentassets/5895a05412144fe890312bad52b17044/subject-brief-dp-math-applications-and-interpretations-en.pdf',
    verifiedOn: '2026-09-04',
    notes: 'First assessments 2021. Sourced from the freely public official subject brief plus the freely public official specimen exam papers, both read on 2026-09-04 -- no licensed subject guide was needed. Five syllabus topics (Number and algebra; Functions; Geometry and trigonometry; Statistics and probability; Calculus), sharing 60 hours of common content with Mathematics: Analysis and Approaches, plus an internally assessed Mathematical Exploration; Higher Level sits an additional Paper 3. All external assessment in this course requires technology. See the matching assessment record for the sourced paper-by-paper breakdown, modeled at both tiers.',
  },
  {
    boardSlug: 'ib', qualificationSlug: 'ib-dp', subjectSlug: 'business',
    officialTitle: 'International Baccalaureate Diploma Programme Business Management',
    code: 'DP Business Management',
    boardSummary:
      'The business management course is designed to meet the current and future needs of students who want to develop their knowledge of business content, concepts and tools to assist with business decision-making, at Standard Level (SL) and Higher Level (HL).',
    officialUrl: 'https://www.ibo.org/globalassets/new-structure/programmes/dp/pdfs/business-management-hl-subject-brief-en.pdf',
    verifiedOn: '2026-09-05',
    notes: 'First assessments 2024. Sourced from the freely public official Higher Level subject brief, read on 2026-09-05, plus the official subject guide\'s own "Assessment outline" appendix reproduced verbatim on two IB World Schools\' own sites (see the matching assessment record for both mirror URLs and the corroboration reasoning). Four interdisciplinary concepts (creativity, change, ethics, sustainability) explored across five core units (introduction to business management; human resource management; finance and accounts; marketing; operations management), each with Higher-Level-only extension content, plus a business management toolkit of analytical tools. See the matching assessment record for the sourced paper-by-paper breakdown, modeled at both tiers.',
  },
  {
    boardSlug: 'ib', qualificationSlug: 'ib-dp', subjectSlug: 'language-a-language-and-literature',
    officialTitle: 'International Baccalaureate Diploma Programme Language A: Language and Literature',
    code: 'DP Language A: Language and Literature',
    boardSummary:
      'Language A: language and literature studies the complex and dynamic nature of language and explores its practical and aesthetic dimensions across a range of literary and non-literary text types, at Standard Level (SL) and Higher Level (HL).',
    officialUrl: 'https://www.ibo.org/contentassets/5895a05412144fe890312bad52b17044/curriculum.brief-languagea.language.and.literature-eng.pdf',
    verifiedOn: '2026-09-05',
    notes: 'First assessment 2021, revised for May 2026 examinations onward (Paper 2\'s marking criteria and mark total changed; every other component confirmed unchanged -- see the matching assessment record for the detailed sourcing of this revision). Distinct from Language A: Literature, which has its own entry: Language A: Language and Literature studies a wider mix of literary and non-literary text types across three areas of exploration (Readers, writers and texts; Time and space; Intertextuality: connecting texts). See the matching assessment record for the sourced paper-by-paper breakdown, modeled at both tiers for the current (post-2026-revision) course.',
  },
  {
    boardSlug: 'ib', qualificationSlug: 'ib-dp', subjectSlug: 'psychology',
    officialTitle: 'International Baccalaureate Diploma Programme Psychology',
    code: 'DP Psychology (2019) / DP Psychology (2027)',
    boardSummary:
      'DP psychology introduces students to the biological, cognitive and sociocultural approaches to understanding behaviour, applied through four contexts of study, at Standard Level (SL) and Higher Level (HL).',
    officialUrl: 'https://www.ibo.org/university-admission/latest-curriculum-updates/psychology-updates/',
    verifiedOn: '2026-09-08',
    notes: 'IB is running two psychology specifications side by side during a transition. The earlier course (first assessment 2019, still examined for cohorts partway through it) covers three core approaches to understanding behaviour -- biological, cognitive and sociocultural -- plus one of four options (abnormal, developmental, health, or relationships psychology) and a research/ethics strand running throughout, assessed via an experimental-study internal assessment. The new course (launched February 2025, first teaching August 2025, first assessment May 2027, confirmed directly against the official public subject brief) restructures around four concepts (bias, causality, change, measurement, perspective, responsibility) explored through four contexts (health and well-being; human development; human relationships; learning and cognition), with Higher-Level-only extensions covering culture, motivation and technology plus data analysis and interpretation, assessed via a research-proposal internal assessment. See the two matching assessment records (the 2019 course being taught out and the 2027 course current since 2026-09-17, because teaching of the new course began in August 2025) for the sourced paper-by-paper breakdown of both.',
  },
  {
    boardSlug: 'ib', qualificationSlug: 'ib-dp', subjectSlug: 'environmental-systems-and-societies',
    officialTitle: 'International Baccalaureate Diploma Programme Environmental Systems and Societies',
    code: 'DP Environmental Systems and Societies',
    boardSummary:
      'Environmental systems and societies is an interdisciplinary course integrating scientific and sociocultural perspectives on environmental issues, offered at Standard Level (SL) and Higher Level (HL) under a single shared syllabus.',
    officialUrl: 'https://www.ibo.org/globalassets/new-structure/university-admission/pdfs/environmental-systems-and-societies-subject-brief-en.pdf',
    verifiedOn: '2026-09-05',
    notes: 'First assessment 2026 (confirmed against the official public subject brief on 2026-09-05). Sourced from that official subject brief for weighting and duration, plus independently corroborated third-party sources for exact mark totals -- see the matching assessment record for the full sourcing and confidence reasoning, including one figure (Higher Level mark totals) resting on weaker single-source evidence than the rest of the record. See the matching assessment record for the sourced paper-by-paper breakdown, modeled at both tiers.',
  },
  {
    boardSlug: 'ib', qualificationSlug: 'ib-dp', subjectSlug: 'global-politics',
    officialTitle: 'International Baccalaureate Diploma Programme Global Politics',
    code: 'DP Global Politics',
    boardSummary:
      'DP global politics is a course for students who want to understand more about how the world they live in works, drawing on political science, international relations and the wider social sciences and humanities, at Standard Level (SL) and Higher Level (HL).',
    officialUrl: 'https://www.ibo.org/globalassets/new-structure/university-admission/pdfs/global-politics-sl-hl-subject-brief-en.pdf',
    verifiedOn: '2026-09-05',
    notes: 'First assessment 2026 (confirmed against the official public subject brief on 2026-09-05). Core topic (understanding power and global politics) plus three thematic studies (rights and justice; development and sustainability; peace and conflict), with a Higher-Level-only extension on global political challenges. See the matching assessment record for the paper-by-paper breakdown, read from the IB Global politics guide (first assessment 2026); the guide gives Paper 2 as 1 hour 45 minutes, where the three-page subject brief gives 1.5 hours.',
  },
  {
    boardSlug: 'ib', qualificationSlug: 'ib-dp', subjectSlug: 'computer-science',
    officialTitle: 'International Baccalaureate Diploma Programme Computer Science',
    code: 'DP Computer Science (2014) / DP Computer Science (2027)',
    boardSummary:
      'The DP computer science course requires an understanding of the fundamental concepts of computing systems and the ability to apply the computational thinking process to solve problems in the real world. The course also requires students to develop skills in algorithmic thinking and computer programming.',
    officialUrl: 'https://www.ibo.org/globalassets/new-structure/university-admission/pdfs/dp_comp_sci_subjectbrief_en.pdf',
    verifiedOn: '2026-09-08',
    notes: 'IB is running two computer science specifications side by side during a transition. The legacy course (first assessment 2014) was examined for the last time in 2026: SL/HL core (system fundamentals, computer organization, networks, computational thinking/problem-solving/programming) plus an HL extension (abstract data structures, resource management, control) and an annually issued pre-seen case study (HL Paper 3 only), with an Option (Databases, Modelling and Simulation, Web Science, or Object-Oriented Programming) sat as Paper 2. The new course (launched February 2025, first teaching August 2025, first assessment May 2027, confirmed directly against the official public subject brief) is the one students now in the DP are examined under, from May 2027; it removes the option papers and HL-only Paper 3, folding databases and machine learning into the core Theme A and restructuring Theme B around computational thinking, programming, OOP and abstract data types, plus a case study and an internal-assessment computational solution, studied in Python or Java. This matches the theme/subtopic breakdown already used in this site\'s existing DP Computer Science resources -- their content was independently correct. See the two matching assessment records (2027 recorded as current, 2014 as withdrawn, last examined in 2026) for the sourced paper-by-paper breakdown of both. Corrected 2026-11-25: this note had called the 2014 course the one current cohorts are examined under; its final assessment was in 2026 and the 2027 course is first assessed in May 2027.',
  },
  {
    // AQA GCSE Combined Science: Trilogy (8464) is one double-award qualification spanning three
    // subjects. It is recorded once per subject so a resource tagged with its separate-science
    // subject can also declare 8464 (D-236, closing E485). It is placed after the separate-science
    // record (8461) so that board-subject pages and syllabusFor() without codes still resolve
    // to 8461; syllabusFor() with codes prefers 8461 when both are declared.
    boardSlug: 'aqa', qualificationSlug: 'gcse', subjectSlug: 'biology',
    officialTitle: 'AQA GCSE Combined Science: Trilogy (8464)',
    code: '8464',
    boardSummary:
      'The subject content and required practicals in this specification are also in our GCSE Biology, Chemistry and Physics. So you have the flexibility to co-teach and to move your students between courses.',
    officialUrl: 'https://www.aqa.org.uk/subjects/science/gcse/science-8464/specification',
    verifiedOn: '2026-09-16',
    notes: 'Specification Version 1.2 (August 2026), for teaching from September 2016 and exams from June 2018. A double-award GCSE graded on a 17-point scale (1-1 to 9-9). Six written papers, two each in biology, chemistry and physics, each 1 hour 15 minutes, 70 marks and 16.7% of the GCSE, all tiered Foundation and Higher. Biology Paper 1 covers topics 1-4 (cell biology, organisation, infection and response, bioenergetics) and Paper 2 topics 5-7 (homeostasis and response; inheritance, variation and evolution; ecology). Subject content sections 4 (biology), 5 (chemistry) and 6 (physics).',
  },
  {
    // AQA GCSE Combined Science: Trilogy (8464) is one double-award qualification spanning three
    // subjects. It is recorded once per subject so a resource tagged with its separate-science
    // subject can also declare 8464 (D-236, closing E485). It is placed after the separate-science
    // record (8462) so that board-subject pages and syllabusFor() without codes still resolve
    // to 8462; syllabusFor() with codes prefers 8462 when both are declared.
    boardSlug: 'aqa', qualificationSlug: 'gcse', subjectSlug: 'chemistry',
    officialTitle: 'AQA GCSE Combined Science: Trilogy (8464)',
    code: '8464',
    boardSummary:
      'The subject content and required practicals in this specification are also in our GCSE Biology, Chemistry and Physics. So you have the flexibility to co-teach and to move your students between courses.',
    officialUrl: 'https://www.aqa.org.uk/subjects/science/gcse/science-8464/specification',
    verifiedOn: '2026-09-16',
    notes: 'Specification Version 1.2 (August 2026), for teaching from September 2016 and exams from June 2018. A double-award GCSE graded on a 17-point scale (1-1 to 9-9). Six written papers, two each in biology, chemistry and physics, each 1 hour 15 minutes, 70 marks and 16.7% of the GCSE, all tiered Foundation and Higher. Chemistry Paper 1 covers topics 8-12 (atomic structure and the periodic table; bonding, structure and the properties of matter; quantitative chemistry; chemical changes; energy changes) and Paper 2 topics 13-17 (rate and extent of chemical change; organic chemistry; chemical analysis; chemistry of the atmosphere; using resources). Subject content sections 4 (biology), 5 (chemistry) and 6 (physics).',
  },
  {
    // AQA GCSE Combined Science: Trilogy (8464) is one double-award qualification spanning three
    // subjects. It is recorded once per subject so a resource tagged with its separate-science
    // subject can also declare 8464 (D-236, closing E485). It is placed after the separate-science
    // record (8463) so that board-subject pages and syllabusFor() without codes still resolve
    // to 8463; syllabusFor() with codes prefers 8463 when both are declared.
    boardSlug: 'aqa', qualificationSlug: 'gcse', subjectSlug: 'physics',
    officialTitle: 'AQA GCSE Combined Science: Trilogy (8464)',
    code: '8464',
    boardSummary:
      'The subject content and required practicals in this specification are also in our GCSE Biology, Chemistry and Physics. So you have the flexibility to co-teach and to move your students between courses.',
    officialUrl: 'https://www.aqa.org.uk/subjects/science/gcse/science-8464/specification',
    verifiedOn: '2026-09-16',
    notes: 'Specification Version 1.2 (August 2026), for teaching from September 2016 and exams from June 2018. A double-award GCSE graded on a 17-point scale (1-1 to 9-9). Six written papers, two each in biology, chemistry and physics, each 1 hour 15 minutes, 70 marks and 16.7% of the GCSE, all tiered Foundation and Higher. Physics Paper 1 covers topics 18-21 (energy, electricity, particle model of matter, atomic structure) and Paper 2 topics 22-24 (forces, waves, magnetism and electromagnetism); space physics is not in this qualification. Subject content sections 4 (biology), 5 (chemistry) and 6 (physics).',
  },
] as const;

/**
 * Audit I07 fix (2026-09-05): the 'resources' content collection's `subject`
 * reference for English Language material is the generic id 'english' (see
 * src/content/subjects/english.md -- that hub page's own description is
 * "English Language teaching and study resources"; English Literature has
 * always had its own separate 'english-literature' subject/hub, and every
 * SYLLABUSES record above correctly uses the same 'english-literature'
 * slug on both sides). Every SYLLABUSES record for an English Language
 * specification, however, uses the more specific subjectSlug
 * 'english-language', to sit unambiguously alongside 'english-literature'
 * in this registry. Without this alias, 49 English Language resources --
 * each carrying a perfectly correct board/qualification/syllabusCode --
 * silently failed to resolve their own official-specification link, since
 * 'english' never matched any 'english-language' record. This is the only
 * content-subject-id/registry-subjectSlug split in the codebase (spot-
 * checked: every other subject's content id already equals its
 * SYLLABUSES subjectSlug), so a single hard-coded alias is the complete,
 * minimal fix -- not a general-purpose alias system for a problem that
 * exists nowhere else.
 */
const SUBJECT_ALIASES: Readonly<Record<string, string>> = { english: 'english-language' };

export const syllabusFor = (
  b: string,
  q: string,
  s: string,
  /** Resource's own declared syllabus code(s), to disambiguate when a board/qualification/
   * subject combination carries more than one Syllabus record (e.g. Cambridge O Level Urdu:
   * First Language 3247 and Second Language 3248 are two different documents but share the
   * subject slug 'urdu-language'). When omitted, or when none of the codes match exactly, this
   * falls back to the first record for the combination -- the same behaviour as before this
   * parameter existed, so every existing caller that doesn't pass it is unaffected. */
  codes?: readonly string[],
): Syllabus | undefined => {
  const subjectSlug = SUBJECT_ALIASES[s] ?? s;
  const matches = SYLLABUSES.filter((x) => x.boardSlug === b && x.qualificationSlug === q && x.subjectSlug === subjectSlug);
  if (matches.length === 0) return undefined;
  if (codes && codes.length > 0) {
    const exact = matches.find((x) => codes.includes(x.code));
    if (exact) return exact;
  }
  return matches[0];
};
