/**
 * D-444 -- flashcards for Cambridge O Level Urdu 3247 (First Language) / 3248
 * (Second Language).
 *
 * The syllabus record itemises four topics, each with subtopics, so card ids
 * are `<subtopic number>-<n>` and are permanent: add a new card with the next
 * unused n, never renumber. Every topic numbers its subtopics from 1, so each
 * topic keeps its own range of n to keep ids unique: topic 1 (3247 Paper 1)
 * uses 1 upwards, topic 2 (3247 Paper 2) 101 upwards, topic 3 (3248 Paper 1)
 * 201 upwards and topic 4 (3248 Paper 2) 301 upwards. On 20 Nov 2026 the cards
 * were re-filed from the topics onto their subtopics, and `idMigration` below
 * moves saved progress onto the new ids.
 *
 * Authored from the course's own Marlbridge pages and the syllabus record. The
 * 3247 Paper 2 cards name the prescribed authors and forms only as the Marlbridge
 * page lists them; nothing about the content of any poem or essay is stated.
 * Urdu is kept to simple, common words and sentences.
 *
 * Plain text only (see types.ts).
 */
import type { Flashcard, FlashcardDeck } from './types.ts';

interface Spec { n: number; f: string; b: string; src?: string }

const sub = (topic: string, subtopic: string, number: string, specs: Spec[]): Flashcard[] =>
  specs.map(({ n, f, b, src }) => ({
    id: `${number}-${n}`,
    topic,
    subtopic,
    front: f,
    back: b,
    origin: src ? 'revision-notes' as const : 'authored' as const,
    ...(src ? { source: src } : {}),
  }));

export const DECK_CAMBRIDGE_O_LEVEL_URDU_LANGUAGE: FlashcardDeck = {
  boardSlug: 'cambridge',
  qualificationSlug: 'o-level',
  subjectSlug: 'urdu-language',
  syllabusCode: '3247 / 3248',
  syllabusSeries: '3247: 2027; 3248: 2027-2029',
  author: 'marlbridge-academic-team',
  updated: '2026-12-13',
  deckReview: { reviewerSlug: 'farheen-zehra', reviewedOn: '2026-11-15' },
  idMigration: {
    id: '3247-3248-subtopics-2026-11-20',
    before: '2026-11-20',
    map: {
      '1-1': '1-1', '1-2': '1-2', '1-3': '1-3', '1-4': '1-4', '1-5': '2-1',
      '1-6': '2-2', '1-7': '2-3', '1-8': '2-4', '1-9': '2-5', '1-10': '2-6',
      '1-11': '2-7', '1-12': '2-8', '2-1': '1-101', '2-2': '1-102', '2-3': '1-103',
      '2-4': '2-101', '2-5': '2-102', '2-6': '2-103', '2-7': '3-101', '2-8': '3-102',
      '2-9': '2-104', '2-10': '2-105', '2-11': '1-104', '2-13': '2-106', '3-1': '1-201',
      '3-2': '1-202', '3-3': '1-203', '3-4': '2-201', '3-5': '3-201', '3-6': '4-201',
      '3-7': '5-201', '3-8': '1-204', '3-9': '5-202', '3-10': '5-203', '3-11': '5-204',
      '3-12': '5-205', '4-1': '1-301', '4-2': '1-302', '4-3': '1-303', '4-4': '1-304',
      '4-5': '2-301', '4-6': '2-302', '4-7': '2-303', '4-8': '3-301', '4-9': '3-302',
      '4-10': '4-301', '4-11': '4-302', '4-12': '4-303',
    },
  },
  cards: [
    // 1 3247 First Language Urdu -- Paper 1 Reading and Writing
    ...sub('fl-paper-1-reading-writing-3247', 'part-1-reading-3247', '1', [
      { n: 1, f: '3247 Paper 1: length, marks and parts?', b: '1 hour 30 minutes, 50 marks: Part 1 Reading (25 marks) and Part 2 Writing (25 marks). Paper 2 Texts carries the other 50%.' },
      { n: 2, f: '3247 Paper 1 Part 1 Reading: text and marks?', b: '25 marks. A non-literary text of roughly 400 words followed by comprehension questions of differing lengths.' },
      { n: 3, f: 'The four reading objectives R1 to R4 (3247)', b: 'R1 understand and convey information; R2 understand, order and present facts, ideas and opinions; R3 evaluate information and select what is relevant; R4 recognise implicit meanings and attitudes.' },
      { n: 4, f: 'Which objective tests inference and the writer\'s attitude?', b: 'R4: recognising implicit meanings and attitudes. "Why" questions need inference, so copying the text gives no credit; look at word choice for tone.' },
      { n: 5, f: 'How should you answer a کیوں (why) question in 3247 Part 1 Reading?', b: 'Give the reason, not what happened, starting with کیونکہ or اس لیے کہ. A two-mark question often wants both a cause and its result.', src: 'cambridge-o-level-urdu-language-3247-paper-1-reading-comprehension-revision-notes' },
    ]),
    ...sub('fl-paper-1-reading-writing-3247', 'part-2-writing-3247', '2', [
      { n: 1, f: '3247 Paper 1 Part 2 Writing: what must you write?', b: 'One composition of 300-400 words, 25 marks, chosen from argumentative, discursive, descriptive and narrative titles.' },
      { n: 2, f: 'The four topic areas of the 3247 writing titles', b: 'Health and fitness (food and diet, sport); the world of youth (music, culture, technology, fashion, family); education and training (school and college, work, professions); the world we live in (current affairs, environment, travel, media).' },
      { n: 3, f: 'How are the 25 Writing marks split in 3247?', b: 'Three strands: task achievement and content 10 marks, structure 5 marks, language 10 marks. Top-band content needs insight and full relevance, not just correctness.' },
      { n: 4, f: 'What does top-band language need in 3247 Part 2?', b: 'A confident range of complex sentence structures and wide, accurate vocabulary. An ambitious word used wrongly scores below a simpler word used correctly.' },
      { n: 5, f: 'Trap when choosing a 3247 Part 2 title?', b: 'Choosing without checking its topic area, then running out of things to say. Also writing under 300 words or drifting well past 400.' },
      { n: 6, f: 'Register in formal Urdu writing: which pronoun and why?', b: 'Use آپ throughout a formal piece, with respectful plural verbs: آپ جاتے ہیں. Drifting to تم mid-answer costs marks even if every sentence is correct.' },
      { n: 7, f: 'Accuracy points that decide the grade in Urdu writing', b: 'Gender agreement of noun, adjective and verb; tense and person; postpositions (نے، کو، سے، میں، پر); izafat in formal writing; dots and diacritics; Urdu punctuation.' },
      { n: 8, f: 'Why does a misplaced dot matter in Urdu?', b: 'Letters are distinguished by the number and position of dots, for example ب پ ت ٹ share a shape. Moving a dot gives a different letter and so a different word.' },
    ]),

    // 2 3247 First Language Urdu -- Paper 2 Texts
    ...sub('fl-paper-2-texts-3247', 'part-1-unseen-passage-3247', '1', [
      { n: 101, f: '3247 Paper 2 Texts: the three parts and marks', b: 'Part 1 Unseen Passage 20 marks; Part 2 Poetry 15 marks; Part 3 Prose 15 marks. All three parts test AO3 (Literature).' },
      { n: 102, f: 'What does AO3 reward in 3247 Paper 2?', b: 'First-hand textual knowledge, literal and deeper meaning, how writers create effect through language, and an informed personal response.' },
      { n: 103, f: 'Part 1 Unseen Passage: can you learn it?', b: 'No. The extract (poetry or prose) is unseen, so you practise a skill: read unfamiliar extracts and say how the writer creates effect through word choice, imagery and structure, not only what it says.' },
      { n: 104, f: 'The four qualities the Paper 2 mark schemes reward', b: 'A personal, informed response; understanding beyond the literal meaning; explicit engagement with how effects are achieved; close, well-chosen textual reference rather than paraphrase. The top levels need sustained engagement with the writer\'s craft.' },
      { n: 105, f: 'The analytical sentence for the 3247 Unseen Passage', b: 'Point, short quotation, technique, effect on the reader, then a link to the question or a deeper implication. Naming a device with no effect earns little.', src: 'cambridge-o-level-urdu-language-3247-paper-2-unseen-passage-revision-notes' },
    ]),
    ...sub('fl-paper-2-texts-3247', 'part-2-poetry-3247', '2', [
      { n: 101, f: 'Part 2 Poetry: what is prescribed and how many questions?', b: '10 ghazals and 3 nazms. You answer 1 of 2 essay questions.' },
      { n: 102, f: 'The five ghazal poets prescribed for 3247', b: 'Khwaja Haider Ali Aatish, Parveen Shakir, Momin Khan Momin, Allama Iqbal and Ahmed Faraz.' },
      { n: 103, f: 'The three prescribed nazms (3247)', b: 'Hali\'s Musaddas (17 selected stanzas), Zameer Jafri\'s "Admi" and Mahmood Sarhadi\'s "Qitaat", as listed on the Marlbridge Paper 2 page.' },
      { n: 104, f: 'Define ghazal and nazm', b: 'A ghazal is made of couplets (اشعار) that each stand alone, linked by a shared rhyme and refrain. A nazm is a poem with a single unified theme developed from beginning to end.' },
      { n: 105, f: 'Ghazal terms: قافیہ، ردیف، مطلع، تخلص', b: 'قافیہ rhyme word; ردیف refrain repeated after the rhyme; مطلع opening couplet where both lines rhyme; تخلص the poet\'s pen name, usually in the last couplet.' },
      { n: 106, f: 'How do you choose between the two essay questions?', b: 'Work out which prescribed text each question draws on, then choose the one you know in more depth. Depth of reference is rewarded, not how easy the wording looks.' },
    ]),
    ...sub('fl-paper-2-texts-3247', 'part-3-prose-3247', '3', [
      { n: 101, f: 'Part 3 Prose: what is prescribed and how many questions?', b: '8 prose articles. You answer 1 of 2 essay questions.' },
      { n: 102, f: 'Authors of the prescribed prose (3247)', b: 'Muhammad Hussain Azad, Mirza Farhatullah Baig, Ghulam Abbas, Ahmad Nadeem Qasmi, Sir Syed Ahmed Khan, Mushtaq Ahmed Yousafi, Syed Imtiaz Ali Taj, and two letters of Ghalib (Khatoot-e-Ghalib).' },
      { n: 103, f: 'The four question shapes in the 3247 Prose essay', b: 'Character (actions, speech, change), theme or idea (three or four key moments, each with method), writer\'s methods (a named technique and its effects) and empathic (a character\'s voice at a fixed moment).', src: 'cambridge-o-level-urdu-language-3247-paper-2-prose-essay-revision-notes' },
      { n: 104, f: 'Rules for a 3247 empathic Prose answer', b: 'Fix the moment, stay faithful to the text with no invented events, find a voice that suits the character, reflect rather than summarise, embed phrases from the text, and stay in the first person throughout.', src: 'cambridge-o-level-urdu-language-3247-paper-2-prose-essay-revision-notes' },
      { n: 105, f: 'Prose terms: راوی، طنز، مزاح، عروج', b: 'راوی is the narrator, طنز satire or irony, مزاح humour, and عروج the climax where tension peaks. In an answer, say how each technique creates its effect instead of only naming it.', src: 'cambridge-o-level-urdu-language-3247-paper-2-prose-essay-revision-notes' },
    ]),

    // 3 3248 Second Language Urdu -- Paper 1 Reading and Writing
    ...sub('sl-paper-1-reading-writing-3248', 'exercise-1-short-answer-questions-3248', '1', [
      { n: 201, f: '3248 Paper 1: length, marks and shape?', b: '1 hour 45 minutes, 50 marks, five sequential exercises. Paper 1 is 50% of the qualification; Paper 2 Grammar, Writing and Translation is the other 50%.' },
      { n: 202, f: 'The five exercises of 3248 Paper 1 and their marks', b: '1 short-answer questions 8; 2 multiple matching 9; 3 note-making 9; 4 summary 10; 5 writing exercise 14. Total 50.' },
      { n: 203, f: '3248 Exercise 1 (8 marks): task?', b: 'Skim or gist-read a short functional text and answer short-answer questions with words or short phrases.' },
      { n: 204, f: 'Reading and Writing balance on 3248 Paper 1?', b: 'Reading carries roughly 60% of the marks and Writing roughly 40%. Paper 2 is almost entirely Writing, so the emphasis is reversed.' },
      { n: 205, f: 'How long should a 3248 Exercise 1 answer be?', b: 'A single word or short phrase, never a whole copied sentence. Keep any condition (وردی میں طلبہ, not just طلبہ) and give the unit with a number (تین دن).', src: 'cambridge-o-level-urdu-language-3248-exercise-1-short-answer-questions-revision-notes' },
    ]),
    ...sub('sl-paper-1-reading-writing-3248', 'exercise-2-multiple-matching-3248', '2', [
      { n: 201, f: '3248 Exercise 2 (9 marks): task?', b: 'Multiple matching: match sentences to paragraphs. Match on meaning, since a shared word can appear in two paragraphs with different ideas.' },
      { n: 202, f: 'Six-step method for 3248 Exercise 2 multiple matching', b: 'Read all paragraphs first and note each one\'s topic. Take one sentence, find the paragraph with that idea by meaning, test every part of the sentence, eliminate if letters are used once, and return to doubtful sentences last.', src: 'cambridge-o-level-urdu-language-3248-exercise-2-multiple-matching-revision-notes' },
      { n: 203, f: 'How do sentences paraphrase paragraphs in Exercise 2?', b: 'A specific detail becomes a general one, a cause becomes a category, an exact number becomes an approximation, and a story becomes a summary. Match on meaning, not on repeated words.', src: 'cambridge-o-level-urdu-language-3248-exercise-2-multiple-matching-revision-notes' },
      { n: 204, f: 'Clue words in Exercise 2: صرف، اب تک، مگر / لیکن، پہلے ... اب', b: 'صرف signals a limit, اب تک the total so far, مگر / لیکن a contrast whose second part is often the point, and پہلے ... اب a change over time.', src: 'cambridge-o-level-urdu-language-3248-exercise-2-multiple-matching-revision-notes' },
      { n: 205, f: 'Typical Exercise 2 traps', b: 'The same word in two paragraphs, two paragraphs sharing a feeling, a number matching the wrong paragraph, a sentence with two ideas (both must match), and reusing a letter the rubric allows only once.', src: 'cambridge-o-level-urdu-language-3248-exercise-2-multiple-matching-revision-notes' },
    ]),
    ...sub('sl-paper-1-reading-writing-3248', 'exercise-3-note-making-3248', '3', [
      { n: 201, f: '3248 Exercise 3 (9 marks): task?', b: 'Read a longer text and make brief notes under the headings supplied. Use short phrases, not copied sentences.' },
      { n: 202, f: 'What makes a good note in 3248 Exercise 3?', b: 'Brief (three to eight words), single (one point per line), specific, meaningful without the text, and placed under the heading it answers.', src: 'cambridge-o-level-urdu-language-3248-exercise-3-note-making-revision-notes' },
      { n: 203, f: 'Urdu note style: turn بازار کا خرچ کم ہوا ہے into a note', b: 'خرچ میں کمی. Notes use noun phrases, often with میں کمی or میں اضافہ, instead of full sentences. Brackets may hold supporting examples.', src: 'cambridge-o-level-urdu-language-3248-exercise-3-note-making-revision-notes' },
      { n: 204, f: 'Heading-mapping routine for Exercise 3', b: 'Read the headings first, then the whole text once. On a second reading mark each relevant detail with a margin letter, remove overlaps so each point sits under one heading, and match the number of printed lines.', src: 'cambridge-o-level-urdu-language-3248-exercise-3-note-making-revision-notes' },
      { n: 205, f: 'How do Exercise 3 and Exercise 4 connect?', b: 'Both use the same text. The notes give most of the summary\'s content, so read the Exercise 4 question before finishing Exercise 3 and make sure the notes under the named aspect are complete.', src: 'cambridge-o-level-urdu-language-3248-exercise-3-note-making-revision-notes' },
    ]),
    ...sub('sl-paper-1-reading-writing-3248', 'exercise-4-summary-3248', '4', [
      { n: 201, f: '3248 Exercise 4 (10 marks): task and word limit?', b: 'A summary of up to 100 words on the Exercise 3 text, in your own words. Going over the limit wastes time for no extra credit.' },
      { n: 202, f: 'Eight-step method for the 3248 Exercise 4 summary', b: 'Underline the aspect, find points (use your notes), choose the main ones, order them logically, rewrite in your own words, link with connectives, count to 100 words or fewer, then check grammar and spelling.', src: 'cambridge-o-level-urdu-language-3248-exercise-4-summary-revision-notes' },
      { n: 203, f: 'Aspect words in Exercise 4: مشکلات، فوائد، اقدامات، وجوہات، نتائج، مشورے', b: 'Difficulties, benefits, actions, causes, results and advice. Include each one of the asked type briefly, and balance two aspects if the question names two.', src: 'cambridge-o-level-urdu-language-3248-exercise-4-summary-revision-notes' },
      { n: 204, f: 'Own-words toolkit for a summary', b: 'Use a synonym, change the verb, change the sentence structure, combine two sentences, or turn a list into a general word. Keep names, numbers and technical terms unchanged.', src: 'cambridge-o-level-urdu-language-3248-exercise-4-summary-revision-notes' },
      { n: 205, f: 'What to leave out of the Exercise 4 summary', b: 'Examples and anecdotes, quotations, repeated points, background not asked for, your own opinion and anything not in the text. Write linked sentences in neutral third person, not a list of notes.', src: 'cambridge-o-level-urdu-language-3248-exercise-4-summary-revision-notes' },
    ]),
    ...sub('sl-paper-1-reading-writing-3248', 'exercise-5-writing-exercise-3248', '5', [
      { n: 201, f: '3248 Exercise 5 (14 marks): task and length?', b: 'A functional piece of about 150 words from a prompt that specifies purpose, format and audience. It carries the most marks on the paper.' },
      { n: 202, f: 'Which 3248 objective names register and audience?', b: 'W5: use appropriate register and style or format for the given purpose and audience. W4 covers control of punctuation and spelling.' },
      { n: 203, f: 'Register for a formal letter versus a message to a friend', b: 'Formal letter, report or article: آپ throughout and neutral style. Message to a friend: تم is acceptable. Check the brief and keep one level throughout.' },
      { n: 204, f: 'When is the ergative نے required? Example.', b: 'With a transitive verb in the simple past: اس نے خط لکھا (he/she wrote a letter). The verb agrees with the object, not the subject: میں نے کتاب پڑھی.' },
      { n: 205, f: 'Gender agreement: میرا بھائی، میری بہن، اچھا لڑکا، اچھی لڑکی', b: 'Possessives and adjectives agree with the noun they describe, and so does the verb: میرا بھائی آیا، میری بہن آئی.' },
    ]),

    // 4 3248 Second Language Urdu -- Paper 2 Grammar, Writing and Translation
    ...sub('sl-paper-2-grammar-writing-translation-3248', 'exercise-1-sentence-transformation-3248', '1', [
      { n: 301, f: '3248 Paper 2: length, marks, choice?', b: '1 hour 30 minutes, 50 marks, 50% of the qualification. All four exercises are compulsory. Exercises 1-3 are set and answered in Urdu; Exercise 4 is set in English and answered in Urdu.' },
      { n: 302, f: 'The four exercises of 3248 Paper 2 and their marks', b: '1 sentence transformation 5; 2 multiple-choice cloze 10; 3 extended writing 20; 4 translation 15. Exercises 3 and 4 carry 35 of the 50 marks.' },
      { n: 303, f: 'Exercise 1 (5 marks): what must a transformation preserve?', b: 'The original meaning exactly, while you change the required structure such as tense, voice or sentence type. Each sentence is worth a mark, with no partial credit cushion.' },
      { n: 304, f: 'Transform the tense: وہ کھانا کھاتا ہے', b: 'Simple past: اس نے کھانا کھایا (note نے and the verb agreeing with the object). Future: وہ کھانا کھائے گا. Question: کیا وہ کھانا کھاتا ہے؟ Negative: وہ کھانا نہیں کھاتا.' },
      { n: 305, f: 'Change to the passive: استاد نے سبق پڑھایا', b: 'سبق پڑھایا گیا۔ The object becomes the subject, the participle takes گیا agreeing with it (masculine singular), and the doer استاد نے can be dropped.', src: 'cambridge-o-level-urdu-language-3248-exercise-1-sentence-transformation-revision-notes' },
    ]),
    ...sub('sl-paper-2-grammar-writing-translation-3248', 'exercise-2-multiple-choice-cloze-passage-3248', '2', [
      { n: 301, f: 'Exercise 2 (10 marks): which grammar points does the cloze test?', b: 'Verb conjugation, subject-verb agreement, comparatives, superlatives, parts of speech, nouns, prepositions, postpositions, articles and context-appropriate vocabulary.' },
      { n: 302, f: 'Why can a grammatically possible cloze option still be wrong?', b: 'It may fit the gap in isolation but not the passage. Always read the whole sentence around the gap before you choose.' },
      { n: 303, f: 'Comparative and superlative: علی احمد سے لمبا ہے', b: 'سے means than: Ali is taller than Ahmad. Superlative uses سب سے: سب سے لمبا لڑکا (the tallest boy), سب سے بڑا شہر (the biggest city).' },
      { n: 304, f: 'Why لڑکی نے خط لکھا but لڑکے نے چائے پی?', b: 'With نے and an object without کو, the verb agrees with the object: خط is masculine, so لکھا; چائے is feminine, so پی. If the object takes کو, the verb is masculine singular.', src: 'cambridge-o-level-urdu-language-3248-exercise-2-multiple-choice-cloze-revision-notes' },
      { n: 305, f: 'ایک، کوئی and کچھ in place of English articles', b: 'Urdu has no word for the. ایک is one particular, unnamed thing: ایک آدمی آیا. کوئی is any or some, often in questions and negatives: کوئی نہیں آیا. کچھ is some, with quantities and plurals: کچھ پانی.', src: 'cambridge-o-level-urdu-language-3248-exercise-2-multiple-choice-cloze-revision-notes' },
    ]),
    ...sub('sl-paper-2-grammar-writing-translation-3248', 'exercise-3-extended-writing-exercise-3248', '3', [
      { n: 301, f: 'Exercise 3 (20 marks): task and length?', b: 'Extended writing of about 200 words in continuous prose, for a purpose, format and audience set on the paper. Ignoring them caps marks whatever the accuracy.' },
      { n: 302, f: 'Which purposes should you prepare for Exercise 3?', b: 'Narrative, descriptive, persuasive and informational, because the one set varies by series. Prepare vocabulary and structures for each, not just one.' },
      { n: 303, f: 'PFA in 3248 Paper 2 Exercise 3', b: 'Purpose (why you write), format (letter, article, blog, report, review, speech) and audience (who reads it). Underline all three first, since the response must suit them.', src: 'cambridge-o-level-urdu-language-3248-exercise-3-extended-writing-exercise-revision-notes' },
      { n: 304, f: 'Paragraph map for about 200 words in Exercise 3', b: 'Opening 20 to 30 words, each prompt 40 to 60 words, closing 20 to 30 words. Tick every prompt off a five-minute plan so none is missed.', src: 'cambridge-o-level-urdu-language-3248-exercise-3-extended-writing-exercise-revision-notes' },
      { n: 305, f: 'Which pronoun and closing for a friend, and for a teacher, in Exercise 3?', b: 'Friend: تم, opening پیارے دوست, closing تمھارا دوست. Teacher or principal: آپ, opening محترم or محترمہ, closing آپ کا مخلص. Never switch between تم and آپ in one piece.', src: 'cambridge-o-level-urdu-language-3248-exercise-3-extended-writing-exercise-revision-notes' },
    ]),
    ...sub('sl-paper-2-grammar-writing-translation-3248', 'exercise-4-translation-3248', '4', [
      { n: 301, f: 'Exercise 4 (15 marks): task and the main trap?', b: 'Translate an English passage of about 150 words into natural Urdu. Word-for-word translation that sounds unnatural is marked below an accurate version that reads well.' },
      { n: 302, f: 'Translate: The book is on the table. / She wrote a letter to her brother.', b: 'کتاب میز پر ہے۔ / اس نے اپنے بھائی کو خط لکھا۔\nThe verb goes last, English prepositions become postpositions, and نے is needed with the transitive past.' },
      { n: 303, f: 'Where do candidates lose most translation marks?', b: 'On structure more than vocabulary: keeping English word order, missing gender and number agreement, and translating idioms word for word. Reread your Urdu as a standalone sentence.' },
      { n: 304, f: 'Translate naturally: I am feeling cold. / I have a headache.', b: 'مجھے سردی لگ رہی ہے۔ / میرے سر میں درد ہے۔\nNatural Urdu often uses مجھے ... لگ رہی ہے where English says I feel or I have; a literal version loses marks.', src: 'cambridge-o-level-urdu-language-3248-exercise-4-translation-revision-notes' },
      { n: 305, f: 'How do you translate an English idiom such as over the moon?', b: 'Translate the meaning, not the words: over the moon becomes بے حد خوش, and a piece of cake becomes بہت آسان کام.', src: 'cambridge-o-level-urdu-language-3248-exercise-4-translation-revision-notes' },
    ]),
  ],
};
