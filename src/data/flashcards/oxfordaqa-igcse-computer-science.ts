/**
 * D-444 -- flashcards for OxfordAQA International GCSE Computer Science 9210
 * (for teaching from September 2017, exams from May/June 2019).
 *
 * Every topic that lists subtopics in the syllabus record (topics 1 to 4 and
 * 6 to 8; 3.1.1 to 3.8.2) is keyed by subtopic, so its cards use
 * `<subtopic number>-<n>`. Topic 5 (Computer networks) lists none, so its
 * cards sit on the topic (topicOnly helper, ids `<topic number>-<n>`).
 * On 20 Nov 2026 the cards on topics 1, 3, 4, 6, 7 and 8 were re-filed under
 * their subtopics and `idMigration` below moves saved progress onto the new
 * ids. Ids are permanent (browser progress is keyed by them): add a new card
 * with the next unused n, never renumber.
 *
 *   src: '...'  The card restates that revision-notes page (found with
 *               scripts/flashcard-candidates.mjs 9210); origin 'revision-notes'.
 *
 * Pseudocode follows the form on Marlbridge's own 9210 pages (← for
 * assignment; every block closed: ENDIF, ENDFOR, ENDWHILE). HTML elements are
 * named in words, not written as tags, because card text is plain text. Not
 * tiered. Plain text only (see types.ts).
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

const topicOnly = (topic: string, number: string, specs: Spec[]): Flashcard[] =>
  specs.map(({ n, f, b, src }) => ({
    id: `${number}-${n}`,
    topic,
    front: f,
    back: b,
    origin: src ? 'revision-notes' as const : 'authored' as const,
    ...(src ? { source: src } : {}),
  }));

const ALG = 'igcse-oxfordaqa-computer-science-algorithms-revision-notes';

const T2 = 'programming-9210';

export const DECK_OXFORDAQA_IGCSE_COMPUTER_SCIENCE: FlashcardDeck = {
  boardSlug: 'oxfordaqa',
  qualificationSlug: 'igcse',
  subjectSlug: 'computer-science',
  // D-484: recorded on the owner's word (16 Nov 2026), accountable teacher for this course.
  deckReview: { reviewerSlug: 'harris-khan', reviewedOn: '2026-11-16' },
  syllabusCode: '9210',
  syllabusSeries: 'For teaching from September 2017, exams from May/June 2019',
  author: 'marlbridge-academic-team',
  updated: '2026-12-13',
  idMigration: {
    id: '9210-subtopics-2026-11-20',
    before: '2026-11-20',
    map: {
      '1-1': '3.1.1-1', '1-2': '3.1.1-2', '1-3': '3.1.1-3', '1-4': '3.1.1-4', '1-5': '3.1.1-5',
      '1-6': '3.1.3-1', '1-7': '3.1.4-1', '1-8': '3.1.4-2', '1-9': '3.1.1-6', '3.2.1-1': '3.2.1-1',
      '3.2.1-2': '3.2.1-2', '3.2.1-3': '3.2.1-3', '3.2.2-1': '3.2.2-1', '3.2.2-2': '3.2.2-2', '3.2.2-3': '3.2.2-3',
      '3.2.2-4': '3.2.2-4', '3.2.2-5': '3.2.2-5', '3.2.3-1': '3.2.3-1', '3.2.3-2': '3.2.3-2', '3.2.3-3': '3.2.3-3',
      '3.2.4-1': '3.2.4-1', '3.2.4-2': '3.2.4-2', '3.2.4-3': '3.2.4-3', '3.2.5-1': '3.2.5-1', '3.2.5-2': '3.2.5-2',
      '3.2.5-3': '3.2.5-3', '3.2.6-1': '3.2.6-1', '3.2.6-2': '3.2.6-2', '3.2.6-3': '3.2.6-3', '3.2.6-4': '3.2.6-4',
      '3.2.7-1': '3.2.7-1', '3.2.7-2': '3.2.7-2', '3.2.7-3': '3.2.7-3', '3.2.8-1': '3.2.8-1', '3.2.8-2': '3.2.8-2',
      '3.2.8-3': '3.2.8-3', '3.2.8-4': '3.2.8-4', '3.2.9-1': '3.2.9-1', '3.2.9-2': '3.2.9-2', '3.2.9-3': '3.2.9-3',
      '3.2.10-1': '3.2.10-1', '3.2.10-2': '3.2.10-2', '3.2.10-3': '3.2.10-3', '3.2.10-4': '3.2.10-4', '3.2.10-5': '3.2.10-5',
      '3.2.11-1': '3.2.11-1', '3.2.11-2': '3.2.11-2', '3.2.11-3': '3.2.11-3', '3.2.12-1': '3.2.12-1', '3.2.12-2': '3.2.12-2',
      '3.2.12-3': '3.2.12-3', '3.2.12-4': '3.2.12-4', '3.2.13-1': '3.2.13-1', '3.2.13-2': '3.2.13-2', '3.2.13-3': '3.2.13-3',
      '3.2.13-4': '3.2.13-4', '3-1': '3.3.1-1', '3-2': '3.3.2-1', '3-3': '3.3.1-2', '3-4': '3.3.3-1',
      '3-6': '3.3.4-1', '3-7': '3.3.5-1', '3-8': '3.3.6-1', '3-9': '3.3.7-1', '3-11': '3.3.8-1',
      '3-12': '3.3.8-2', '3-13': '3.3.8-3', '3-14': '3.3.8-4', '3-15': '3.3.2-2', '4-1': '3.4.4-1',
      '4-2': '3.4.4-2', '4-3': '3.4.4-3', '4-4': '3.4.4-4', '4-5': '3.4.4-5', '4-6': '3.4.4-6',
      '4-7': '3.4.4-7', '4-8': '3.4.4-8', '4-9': '3.4.3-1', '4-10': '3.4.2-1', '5-1': '5-1',
      '5-2': '5-2', '5-3': '5-3', '5-4': '5-4', '5-5': '5-5', '5-6': '5-6',
      '5-7': '5-7', '5-8': '5-8', '6-1': '3.6.1-1', '6-2': '3.6.1-2', '6-3': '3.6.1-3',
      '6-4': '3.6.1-4', '6-5': '3.6.1-5', '6-6': '3.6.2-1', '6-7': '3.6.2-2', '6-8': '3.6.1-6',
      '6-9': '3.6.2-3', '7-1': '3.7.1-1', '7-2': '3.7.1-2', '7-3': '3.7.1-3', '7-4': '3.7.1-4',
      '7-5': '3.7.3-1', '7-6': '3.7.3-2', '7-7': '3.7.3-3', '7-8': '3.7.3-4', '8-1': '3.8.1-1',
      '8-2': '3.8.2-1', '8-3': '3.8.2-2', '8-4': '3.8.2-3', '8-5': '3.8.2-4', '8-6': '3.8.2-5',
      '8-7': '3.8.2-6', '8-10': '3.8.2-7', '8-11': '3.8.2-8', '8-12': '3.8.2-9', '8-13': '3.8.1-2',
    },
  },
  cards: [
    // 1 Algorithms
    ...sub('algorithms-9210', 'representing-algorithms-9210', '3.1.1', [
      { n: 1, f: 'What is an algorithm?', b: 'A sequence of steps that solves a problem or completes a task. It must be unambiguous, finite and produce a result. A program is one implementation of an algorithm in a particular language.' },
      { n: 2, f: 'What is decomposition?', b: 'Breaking a problem into smaller, manageable sub-problems.', src: ALG },
      { n: 3, f: 'What is abstraction?', b: 'Removing unnecessary detail to focus on what matters, e.g. an underground map keeps the connections but drops real distances.', src: ALG },
      { n: 4, f: 'What is algorithmic thinking?', b: 'Devising the sequence of steps that solves the problem.', src: ALG },
      { n: 5, f: 'What do the four main flowchart symbols mean?', b: 'Oval/rounded: start and stop.\nParallelogram: input and output.\nRectangle: process.\nDiamond: decision, with two labelled exits, Yes and No.' },
      { n: 6, f: 'What is a trace table used for?', b: 'Recording the value of each variable (one column each) as an algorithm runs line by line, to work out its output and find logic errors.' },
    ]),
    ...sub('algorithms-9210', 'efficiency-of-algorithms-9210', '3.1.2', [
      { n: 1, f: 'What does time efficiency mean for an algorithm?', b: 'How few steps (comparisons, assignments, loop passes) it needs to reach the answer. It is counted in steps, not seconds, because seconds depend on the computer. Only time efficiency is examined.', src: 'oxfordaqa-igcse-computer-science-9210-efficiency-of-algorithms-revision-notes' },
      { n: 2, f: 'Why is a better algorithm not the same as a faster computer?', b: 'A faster computer does the same number of steps more quickly. A better algorithm needs fewer steps for the same result.', src: 'oxfordaqa-igcse-computer-science-9210-efficiency-of-algorithms-revision-notes' },
      { n: 3, f: 'Linear search vs binary search: steps for 1,000 items', b: 'A linear search may need up to 1,000 comparisons. A binary search halves the sorted list each time and needs at most 10. Binary search only works if the list is sorted.', src: 'oxfordaqa-igcse-computer-science-9210-efficiency-of-algorithms-revision-notes' },
      { n: 4, f: 'Searching for a value not in a sorted list of 1,000,000 items: steps needed?', b: 'Linear search: 1,000,000 steps. Binary search: at most 20. The gap is small for small lists and huge for large lists, so efficiency matters most with large amounts of data.', src: 'oxfordaqa-igcse-computer-science-9210-efficiency-of-algorithms-revision-notes' },
      { n: 5, f: 'What is early exit, and how does it improve efficiency?', b: 'Stopping as soon as the answer is known instead of finishing all the data. For example, a prime test stops at the first divisor found, and a bubble sort stops when a pass makes no swaps.', src: 'oxfordaqa-igcse-computer-science-9210-efficiency-of-algorithms-revision-notes' },
      { n: 6, f: 'Efficient prime test: how can the number of divisions be reduced?', b: 'Stop at the first divisor found, and only test divisors up to the square root of n. For 97 this reduces the tests from 95 to 8.', src: 'oxfordaqa-igcse-computer-science-9210-efficiency-of-algorithms-revision-notes' },
      { n: 7, f: 'Where to look for inefficiency in an algorithm', b: 'Work repeated that gives the same result, a loop that continues after the answer is found, testing more items than necessary, and treating sorted data as if unsorted.', src: 'oxfordaqa-igcse-computer-science-9210-efficiency-of-algorithms-revision-notes' },
      { n: 8, f: 'How to write a good answer comparing two algorithms', b: 'Name both algorithms, state how each works, give a number of steps for a stated amount of data, then conclude which is more efficient and mention any condition, such as the list being sorted.', src: 'oxfordaqa-igcse-computer-science-9210-efficiency-of-algorithms-revision-notes' },
    ]),
    ...sub('algorithms-9210', 'searching-algorithms-9210', '3.1.3', [
      { n: 1, f: 'What is the difference between a linear search and a binary search?', b: 'Linear: checks each item in turn; works on data in any order; slow on large sets.\nBinary: compares the middle item and discards half each time; the data must be sorted; much faster.' },
      { n: 2, f: 'Binary search: what happens when data[mid] is less than the target?', b: 'The target must be in the upper half, so the lower half is discarded: low ← mid + 1. If data[mid] is greater than the target, high ← mid − 1.', src: 'oxfordaqa-igcse-computer-science-9210-searching-algorithms-revision-notes' },
      { n: 3, f: 'When does an iterative binary search stop?', b: 'When the middle item equals the target (found), or when low becomes greater than high, meaning the range is empty and the item is not in the list.', src: 'oxfordaqa-igcse-computer-science-9210-searching-algorithms-revision-notes' },
      { n: 4, f: 'Best and worst case comparisons for a linear search of n items', b: 'Best case 1 comparison (target is first). Worst case n comparisons (target is last or absent).', src: 'oxfordaqa-igcse-computer-science-9210-searching-algorithms-revision-notes' },
      { n: 5, f: 'How many comparisons does a binary search need at most for 1,000 items, compared with a linear search?', b: 'About 10 comparisons for binary search, because each one halves the list. A linear search could need 1,000.', src: 'oxfordaqa-igcse-computer-science-9210-searching-algorithms-revision-notes' },
    ]),
    ...sub('algorithms-9210', 'sorting-algorithms-9210', '3.1.4', [
      { n: 1, f: 'How does a bubble sort work?', b: 'Repeatedly compare adjacent pairs and swap them if out of order. After each pass the largest remaining item has moved to the end. Stop when a pass makes no swaps.' },
      { n: 2, f: 'How does a merge sort work?', b: 'Divide the list in half repeatedly until each part holds one item, then merge the parts back together in order. Faster than bubble sort on large lists but more complex.' },
      { n: 3, f: 'Why does a bubble sort need a final pass with no swaps?', b: 'A pass with no swaps confirms the list is in order. The outer loop is indefinite, controlled by a swapped flag reset to False at the start of every pass.', src: 'oxfordaqa-igcse-computer-science-9210-sorting-algorithms-revision-notes' },
      { n: 4, f: 'Which loops does the 9210 bubble sort use?', b: 'Two nested loops: an outer indefinite loop that tests whether any swaps were made, and an inner definite FOR loop over the adjacent pairs.', src: 'oxfordaqa-igcse-computer-science-9210-sorting-algorithms-revision-notes' },
      { n: 5, f: 'How are two sorted lists merged in a merge sort?', b: 'Compare the first item of each list, take the smaller, and repeat. When one list runs out, add the rest of the other. A list of one item is already sorted.', src: 'oxfordaqa-igcse-computer-science-9210-sorting-algorithms-revision-notes' },
    ]),

    // 2 Programming
    ...sub(T2, 'data-types-9210', '3.2.1', [
      { n: 1, f: 'What are the integer and real data types?', b: 'Integer: whole numbers.\nReal: numbers with a fractional part (some languages call this float).' },
      { n: 2, f: 'What are the Boolean, character and string data types?', b: 'Boolean: True or False.\nCharacter: a single character.\nString: a sequence of characters.' },
      { n: 3, f: 'Which data type would you use for a phone number, and why?', b: 'String: it may start with 0 or contain + or spaces, and no arithmetic is done on it.' },
      { n: 4, f: 'Which data type for: the average mark of a class, whether a book is on loan, a multiple-choice answer such as C?', b: 'Average mark: real, because division usually gives a fractional part.\nOn loan: Boolean, because there are only two states.\nMultiple-choice answer: character, because it is one symbol.', src: 'oxfordaqa-igcse-computer-science-9210-data-types-revision-notes' },
      { n: 5, f: 'What does a data type define?', b: 'What kind of value is held, which operations can be done on it, and how it is stored in binary. Exams use the general names, so real rather than float.', src: 'oxfordaqa-igcse-computer-science-9210-data-types-revision-notes' },
    ]),
    ...sub(T2, 'programming-concepts-9210', '3.2.2', [
      { n: 1, f: 'What is the difference between a variable and a constant?', b: 'A variable’s value can change while the program runs. A constant’s value is set once and cannot change.' },
      { n: 2, f: 'What are the three basic programming constructs?', b: 'Sequence (instructions in order), selection (IF … THEN … ELSE) and iteration (repetition).' },
      { n: 3, f: 'What is the difference between WHILE and REPEAT … UNTIL loops?', b: 'WHILE tests its condition before the loop body, so the body may run zero times. REPEAT … UNTIL tests after, so the body always runs at least once.' },
      { n: 4, f: 'When should you use a FOR loop?', b: 'When the number of repetitions is known in advance (count-controlled iteration), e.g. FOR i ← 1 TO 10 … ENDFOR.' },
      { n: 5, f: 'What is nesting?', b: 'Placing one construct inside another, such as an IF inside a FOR loop or one loop inside another.' },
    ]),
    ...sub(T2, 'arithmetic-operations-9210', '3.2.3', [
      { n: 1, f: 'What is the difference between real division and integer division?', b: 'Real division gives the exact result: 11 ÷ 2 = 5.5.\nInteger division gives only the whole-number part: 11 DIV 2 = 5.' },
      { n: 2, f: 'What does the modulus (MOD) operation give?', b: 'The remainder after integer division: 11 MOD 2 = 1. Useful for testing whether a number is even (n MOD 2 = 0).' },
      { n: 3, f: 'Name the basic arithmetic operations used in programs.', b: 'Addition, subtraction, multiplication, real division, integer division, modulus, and rounding or truncation.' },
      { n: 4, f: 'Evaluate 135 DIV 60 and 135 MOD 60. What is this pattern used for?', b: '135 DIV 60 = 2 and 135 MOD 60 = 15, which turns 135 minutes into 2 hours 15 minutes. Check: (a DIV b) × b + (a MOD b) = a, and 2 × 60 + 15 = 135.', src: 'oxfordaqa-igcse-computer-science-9210-arithmetic-operations-revision-notes' },
      { n: 5, f: 'Evaluate 10 − 6 / 2 and (10 − 6) / 2', b: '10 − 6 / 2 = 7, because division is done before subtraction. (10 − 6) / 2 = 2, because brackets come first. This is why an average needs brackets: (a + b + c) / 3.', src: 'oxfordaqa-igcse-computer-science-9210-arithmetic-operations-revision-notes' },
    ]),
    ...sub(T2, 'relational-operations-9210', '3.2.4', [
      { n: 1, f: 'What are the relational operators?', b: 'Equal to, not equal to, less than, greater than, less than or equal to, greater than or equal to (=, ≠, <, >, ≤, ≥).' },
      { n: 2, f: 'What type of value does a relational operation produce?', b: 'A Boolean: True or False. For example, 7 > 3 is True.' },
      { n: 3, f: 'What is the difference between < 50 and ≤ 50 in a condition?', b: '< 50 is False when the value is exactly 50; ≤ 50 is True for 50. Getting this wrong causes off-by-one errors at boundaries.' },
      { n: 4, f: 'Which relational operator matches “at least”, “at most” and “exceeds”?', b: 'At least (minimum of, no less than): ≥.\nAt most (maximum of, no more than, up to): ≤.\nExceeds (more than, over): >.', src: 'oxfordaqa-igcse-computer-science-9210-relational-operations-revision-notes' },
      { n: 5, f: 'What is the opposite of a < b, and why does it matter for loops?', b: 'The opposite of a < b is a ≥ b. So WHILE x < 10 stops at the same point as REPEAT … UNTIL x ≥ 10, which is how one loop type is converted into the other.', src: 'oxfordaqa-igcse-computer-science-9210-relational-operations-revision-notes' },
    ]),
    ...sub(T2, 'boolean-operations-9210', '3.2.5', [
      { n: 1, f: 'When is A AND B true, and when is A OR B true?', b: 'A AND B: only when both are true.\nA OR B: when at least one is true.' },
      { n: 2, f: 'What does NOT do?', b: 'It reverses a Boolean value: NOT True is False.' },
      { n: 3, f: 'Write a condition that is true when Score is at least 50 and Lives is more than 0.', b: 'Score ≥ 50 AND Lives > 0' },
      { n: 4, f: 'In what order are NOT, AND and OR evaluated? Evaluate a OR b AND c when a is True and b and c are False.', b: 'NOT first, then AND, then OR. So a OR b AND c means a OR (b AND c) = True OR False = True. Use brackets whenever AND and OR are mixed.', src: 'oxfordaqa-igcse-computer-science-9210-boolean-operations-revision-notes' },
      { n: 5, f: 'Write a condition that is true when x is outside the range low to high', b: 'x < low OR x > high. The inclusive inside-range test is the opposite: x ≥ low AND x ≤ high.', src: 'oxfordaqa-igcse-computer-science-9210-boolean-operations-revision-notes' },
    ]),
    ...sub(T2, 'data-structures-9210', '3.2.6', [
      { n: 1, f: 'What is an array?', b: 'A data structure that holds a fixed number of items of the same data type under one name, each reached by its index.' },
      { n: 2, f: 'What is a two-dimensional array?', b: 'An array arranged as a table of rows and columns; each item is reached with two indices, such as scores[2][3].' },
      { n: 3, f: 'What is a record?', b: 'A data structure that groups related fields, which can be of different data types, about one item, such as a student’s name, age and form.' },
      { n: 4, f: 'Why use an array instead of many separate variables?', b: 'One name holds all the values, so a loop can process every item, and the code is shorter and easier to change.' },
      { n: 5, f: 'An array has length n. What are its first and last indexes in the specification’s pseudocode?', b: 'Indexes start at 0, so they run from 0 to n − 1. LEN(a) gives n, so a loop over every element is FOR i ← 0 TO LEN(a) − 1.', src: 'oxfordaqa-igcse-computer-science-9210-data-structures-revision-notes' },
    ]),
    ...sub(T2, 'input-output-and-file-handling-9210', '3.2.7', [
      { n: 1, f: 'Why do programs read from and write to files?', b: 'Data in variables is lost when the program ends. A file stores data permanently so it can be used next time the program runs.' },
      { n: 2, f: 'What are the steps to read data from a text file?', b: 'Open the file for reading, read the data (often line by line in a loop until the end of the file), then close the file.' },
      { n: 3, f: 'What is the difference between writing and appending to a file?', b: 'Writing replaces any existing contents of the file. Appending adds the new data to the end, keeping what is already there.' },
      { n: 4, f: 'Why should a program close a file when it has finished with it?', b: 'Closing makes sure all the data is saved to storage, and it releases the file so other programs, or later parts of the same program, can open it.', src: 'oxfordaqa-igcse-computer-science-9210-input-output-and-file-handling-revision-notes' },
      { n: 5, f: 'Why does a file-reading loop test for the end of the file before each read?', b: 'WHILE NOT END_OF_FILE(file) checks before reading, so an empty file gives zero reads and the program never tries to read past the last line.', src: 'oxfordaqa-igcse-computer-science-9210-input-output-and-file-handling-revision-notes' },
    ]),
    ...sub(T2, 'string-handling-operations-9210', '3.2.8', [
      { n: 1, f: 'What is concatenation?', b: 'Joining two or more strings together end to end, e.g. "Pass" and "word" give "Password".' },
      { n: 2, f: 'What is a substring?', b: 'Part of a string taken from a start position for a given length, e.g. the first three characters of "London" are "Lon".' },
      { n: 3, f: 'Name common string handling operations.', b: 'Finding the length, finding the position of a character, extracting a substring, concatenation, and converting between characters and their character codes or between strings and numbers.' },
      { n: 4, f: 'Why might you convert a string to an integer?', b: 'Input is often read as a string; it must be converted to a number before arithmetic can be done on it.' },
      { n: 5, f: 'What is CHAR_TO_CODE("C") − CHAR_TO_CODE("A"), and how do lower-case codes relate to upper case?', b: 'The answer is 2, because character codes run in sequence (A = 65, C = 67). A lower-case letter’s code is 32 more than its upper-case letter’s, e.g. a = 97.', src: 'oxfordaqa-igcse-computer-science-9210-string-handling-operations-revision-notes' },
    ]),
    ...sub(T2, 'random-number-generation-9210', '3.2.9', [
      { n: 1, f: 'What is random number generation used for in programs?', b: 'Games (dice rolls, shuffling), simulations, and picking test data or quiz questions at random.' },
      { n: 2, f: 'How would you simulate rolling a six-sided die?', b: 'Generate a random integer between 1 and 6 inclusive, using the language’s random number function.' },
      { n: 3, f: 'Why are computer-generated random numbers called pseudo-random?', b: 'They are produced by an algorithm from a starting value (seed), so they only appear random; the same seed gives the same sequence.' },
      { n: 4, f: 'Which call picks a random element from an array called items?', b: 'items[RANDOM_INT(0, LEN(items) − 1)]. RANDOM_INT includes both limits, and the indexes run from 0 to LEN(items) − 1.', src: 'oxfordaqa-igcse-computer-science-9210-random-number-generation-revision-notes' },
      { n: 5, f: 'In a guessing game, where is the target number generated, and where is a new dice roll each turn generated?', b: 'The target, which must stay the same during the game, is generated once before the loop. A dice roll that changes every turn is generated inside the loop.', src: 'oxfordaqa-igcse-computer-science-9210-random-number-generation-revision-notes' },
    ]),
    ...sub(T2, 'subroutines-procedures-and-functions-9210', '3.2.10', [
      { n: 1, f: 'What is a subroutine?', b: 'A named block of code that performs a specific task and can be called from elsewhere in the program.' },
      { n: 2, f: 'What is the difference between a procedure and a function?', b: 'A function returns a value to the code that called it. A procedure carries out a task but does not return a value.' },
      { n: 3, f: 'What are parameters?', b: 'Values passed into a subroutine when it is called, so the same subroutine can work on different data.' },
      { n: 4, f: 'What is the difference between a local and a global variable?', b: 'A local variable is declared inside a subroutine and only exists there. A global variable can be used anywhere in the program.' },
      { n: 5, f: 'What are the advantages of using subroutines?', b: 'Code is reused rather than repeated, programs are easier to read, test and maintain, and different programmers can work on different subroutines.' },
    ]),
    ...sub(T2, 'structured-programming-9210', '3.2.11', [
      { n: 1, f: 'What is structured programming?', b: 'Designing a program as a set of modules (subroutines) using only sequence, selection and iteration, with clear interfaces (parameters and return values).' },
      { n: 2, f: 'What are the advantages of the structured approach?', b: 'Modules are easier to understand, test and debug on their own, can be reused, and make the program easier to maintain.' },
      { n: 3, f: 'Why does good code use meaningful identifiers, indentation and comments?', b: 'They make the code easier for other people (and the author later) to read, understand and maintain.' },
      { n: 4, f: 'What does a subroutine’s interface document?', b: 'Its name, purpose, parameters (order, type and meaning) and return value (type and meaning). A programmer should be able to use the module from its interface alone, without reading its code.', src: 'oxfordaqa-igcse-computer-science-9210-structured-programming-revision-notes' },
      { n: 5, f: 'Why use local variables rather than global variables inside subroutines?', b: 'A local variable exists only while its subroutine runs, and only that subroutine can change it. Other modules cannot cause unintended effects, and the same name can be reused safely elsewhere.', src: 'oxfordaqa-igcse-computer-science-9210-structured-programming-revision-notes' },
    ]),
    ...sub(T2, 'robust-and-secure-programming-9210', '3.2.12', [
      { n: 1, f: 'What is data validation? Give three checks.', b: 'Checking that input is sensible and allowed before it is used. Examples: range check, length check, presence check, type check, format check.' },
      { n: 2, f: 'What is authentication in a program?', b: 'Checking that a user is who they claim to be, for example by asking for a username and password.' },
      { n: 3, f: 'What are normal, boundary and erroneous test data?', b: 'Normal: typical valid data, should be accepted.\nBoundary: on and just either side of the limits.\nErroneous: invalid data, should be rejected.' },
      { n: 4, f: 'What is the difference between a syntax error and a logic error?', b: 'Syntax error: breaks the rules of the language, so the program will not run.\nLogic error: the program runs but produces the wrong output.' },
      { n: 5, f: 'Good practice in a simple username-and-password authentication routine', b: 'Compare both the username and the password, allow retries but limit the number of attempts, end the loop on success or when the attempts run out, and give a general error message such as “username or password incorrect”.', src: 'oxfordaqa-igcse-computer-science-9210-robust-and-secure-programming-revision-notes' },
    ]),
    ...sub(T2, 'classification-of-programming-languages-and-translators-9210', '3.2.13', [
      { n: 1, f: 'What is the difference between high-level and low-level languages?', b: 'High-level: English-like, easier to write and debug, portable between processors.\nLow-level (machine code and assembly): close to the hardware, processor-specific, give direct control and can be very efficient.' },
      { n: 2, f: 'What is machine code?', b: 'Instructions in binary that the processor can execute directly.' },
      { n: 3, f: 'What is the difference between a compiler and an interpreter?', b: 'A compiler translates the whole program into machine code before it runs, producing an executable file. An interpreter translates and runs the program one line at a time, each time it runs.' },
      { n: 4, f: 'What does an assembler do?', b: 'Translates assembly language (mnemonics such as ADD and LDA) into machine code.' },
      { n: 5, f: 'How does assembly language differ from machine code?', b: 'Machine code is binary and is executed directly by the processor. Assembly language uses mnemonics such as ADD and STORE and must be translated by an assembler, one instruction to one machine code instruction. Both are low-level and processor-specific.', src: 'oxfordaqa-igcse-computer-science-9210-classification-of-programming-languages-revision-notes' },
    ]),

    // 3 Data representation
    ...sub('data-representation-9210', 'number-bases-9210', '3.3.1', [
      { n: 1, f: 'Why do computers use binary?', b: 'Their circuits are made of switches (transistors) with two states, on and off, which represent 1 and 0.' },
      { n: 2, f: 'Why is hexadecimal used?', b: 'It is a shorter way of writing binary that is easier for people to read and less error-prone; each hex digit stands for four bits.' },
      { n: 3, f: 'The bit pattern 0100 0001: what can it mean?', b: 'It has no meaning by itself. As an integer it is 65; as an ASCII character it is A; it could also be an image pixel value or a sound sample. The file format tells the computer how to interpret it.', src: 'oxfordaqa-igcse-computer-science-9210-number-bases-revision-notes' },
      { n: 4, f: 'Values of the hexadecimal digits A to F', b: 'A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.', src: 'oxfordaqa-igcse-computer-science-9210-number-bases-revision-notes' },
      { n: 5, f: 'How many different patterns can n bits make, and how many for 8 bits?', b: '2ⁿ patterns. 4 bits give 16; 8 bits give 256 (the values 0 to 255).', src: 'oxfordaqa-igcse-computer-science-9210-number-bases-revision-notes' },
    ]),
    ...sub('data-representation-9210', 'converting-between-number-bases-9210', '3.3.2', [
      { n: 1, f: 'How do you convert binary 1011 0110 to hexadecimal?', b: 'Split into groups of four bits: 1011 = B and 0110 = 6, so B6.' },
      { n: 2, f: 'What range of values must you convert between bases in 9210?', b: 'Decimal 0 to 255, which is binary 0000 0000 to 1111 1111 and hexadecimal 00 to FF.' },
      { n: 3, f: 'Convert decimal 150 to binary', b: '128 + 16 + 4 + 2 = 150, so 1001 0110. Check by repeated division by 2 and reading the remainders from the bottom up.', src: 'oxfordaqa-igcse-computer-science-9210-converting-between-number-bases-revision-notes' },
      { n: 4, f: 'Convert hexadecimal A7 to decimal', b: 'A = 10, so 10 × 16 + 7 = 167.', src: 'oxfordaqa-igcse-computer-science-9210-converting-between-number-bases-revision-notes' },
      { n: 5, f: 'Convert decimal 237 to hexadecimal', b: '237 ÷ 16 = 14 remainder 13, so the digits are E and D: ED.', src: 'oxfordaqa-igcse-computer-science-9210-converting-between-number-bases-revision-notes' },
    ]),
    ...sub('data-representation-9210', 'units-of-information-9210', '3.3.3', [
      { n: 1, f: 'What are the units of storage from bit to gigabyte?', b: 'A bit (b) is a 0 or 1; a byte (B) is 8 bits. 9210 uses decimal prefixes: 1 kB = 1,000 bytes, 1 MB = 1,000 kB, 1 GB = 1,000 MB, 1 TB = 1,000 GB.' },
      { n: 2, f: 'Difference between b and B', b: 'A lower-case b is a bit (a single 0 or 1); an upper-case B is a byte (8 bits). Bytes to bits: × 8. Bits to bytes: ÷ 8.', src: 'oxfordaqa-igcse-computer-science-9210-units-of-information-revision-notes' },
      { n: 3, f: 'Going down or up the unit ladder (B, kB, MB, GB, TB): multiply or divide?', b: 'To a smaller unit, multiply by 1,000 per step; to a bigger unit, divide by 1,000 per step. A bigger unit gives a smaller number. Example: 3.5 MB = 3,500 kB.', src: 'oxfordaqa-igcse-computer-science-9210-units-of-information-revision-notes' },
      { n: 4, f: 'How many 5 MB photographs fit on a 16 GB card?', b: 'Convert to the same unit: 16 GB = 16,000 MB. 16,000 ÷ 5 = 3,200 photographs. Round down to a whole number.', src: 'oxfordaqa-igcse-computer-science-9210-units-of-information-revision-notes' },
      { n: 5, f: 'Convert 12 kB to bits', b: '12 kB = 12,000 bytes. 12,000 × 8 = 96,000 bits.', src: 'oxfordaqa-igcse-computer-science-9210-units-of-information-revision-notes' },
    ]),
    ...sub('data-representation-9210', 'binary-arithmetic-9210', '3.3.4', [
      { n: 1, f: 'What does a binary shift do?', b: 'A left shift by one place multiplies a number by 2; a right shift by one place divides it by 2 (any remainder is lost).' },
      { n: 2, f: 'The four cases of binary addition in a column', b: '0 + 0 = 0, 0 + 1 = 1, 1 + 1 = 0 carry 1, and 1 + 1 + 1 (with a carry in) = 1 carry 1. Work from the right to the left.', src: 'oxfordaqa-igcse-computer-science-9210-binary-arithmetic-revision-notes' },
      { n: 3, f: 'Add 0100 1101 and 0101 0101', b: '1010 0010. Check: 77 + 85 = 162 = 128 + 32 + 2.', src: 'oxfordaqa-igcse-computer-science-9210-binary-arithmetic-revision-notes' },
      { n: 4, f: 'Shift 0010 0011 (35) left by 3 places. Why is the answer not 280?', b: 'The result is 0001 1000 (24). The leading 1 is shifted off the left end and lost, and empty places are filled with 0, so the answer stays within 8 bits.', src: 'oxfordaqa-igcse-computer-science-9210-binary-arithmetic-revision-notes' },
      { n: 5, f: 'Shift 0001 0101 (21) right by 2 places', b: '0000 0101 (5). A right shift by 2 divides by 4 and keeps only the whole-number part; the remainder is lost, so 5.25 becomes 5.', src: 'oxfordaqa-igcse-computer-science-9210-binary-arithmetic-revision-notes' },
    ]),
    ...sub('data-representation-9210', 'character-encoding-9210', '3.3.5', [
      { n: 1, f: 'What is a character set? Compare ASCII and Unicode.', b: 'A set of characters with a binary code for each. 7-bit ASCII has 128 codes (English). Unicode represents many alphabets and special symbols, a far greater range, and uses the same codes as ASCII up to 127.' },
      { n: 2, f: 'How many characters can 7-bit ASCII represent, and why?', b: '128 characters (codes 0 to 127), because 2⁷ = 128. Only English letters, digits, punctuation and control codes fit.', src: 'oxfordaqa-igcse-computer-science-9210-character-encoding-revision-notes' },
      { n: 3, f: 'ASCII codes for space, digits, capitals and lower case', b: 'Space 32; digits 0 to 9 are 48 to 57; capitals A to Z are 65 to 90; lower case a to z are 97 to 122. Codes in each group run in sequence.', src: 'oxfordaqa-igcse-computer-science-9210-character-encoding-revision-notes' },
      { n: 4, f: 'Using A = 65, find the code for G and for m', b: 'G is 6 places after A: 65 + 6 = 71. m is 12 places after a (97): 97 + 12 = 109. A lower-case letter is its capital + 32.', src: 'oxfordaqa-igcse-computer-science-9210-character-encoding-revision-notes' },
      { n: 5, f: 'Advantage and disadvantage of Unicode compared with ASCII', b: 'Advantage: many more characters (other alphabets and symbols) in one standard. Disadvantage: more bits per character, so files can be larger.', src: 'oxfordaqa-igcse-computer-science-9210-character-encoding-revision-notes' },
    ]),
    ...sub('data-representation-9210', 'representing-images-9210', '3.3.6', [
      { n: 1, f: 'How do you calculate the file size of a bitmap image?', b: 'Width in pixels × height in pixels × colour depth (bits per pixel) gives the size in bits; divide by 8 for bytes.' },
      { n: 2, f: 'What is a pixel, and what is colour depth?', b: 'A pixel (picture element) is a single point in a graphical image. Colour depth is the number of bits used to represent each pixel; D bits give 2ᴰ colours.', src: 'oxfordaqa-igcse-computer-science-9210-representing-images-revision-notes' },
      { n: 3, f: 'Calculate the size of an 800 × 600 bitmap with 24-bit colour', b: '800 × 600 × 24 = 11,520,000 bits. ÷ 8 = 1,440,000 bytes, which is 1.44 MB.', src: 'oxfordaqa-igcse-computer-science-9210-representing-images-revision-notes' },
      { n: 4, f: 'Effect of more pixels or a higher colour depth on a bitmap', b: 'Both make the file larger: more pixels give more detail, and a higher colour depth gives more colours. Doubling both dimensions makes the file four times as large.', src: 'oxfordaqa-igcse-computer-science-9210-representing-images-revision-notes' },
      { n: 5, f: 'What must a computer know to turn bitmap data back into an image?', b: 'The width and height in pixels (to know where rows end) and the colour depth (how many bits per pixel). Pixel values are stored in order, row by row.', src: 'oxfordaqa-igcse-computer-science-9210-representing-images-revision-notes' },
    ]),
    ...sub('data-representation-9210', 'representing-sound-9210', '3.3.7', [
      { n: 1, f: 'How do you calculate the file size of a sound recording?', b: 'Sample rate (Hz) × sample resolution (bits) × duration (seconds) gives the size in bits.' },
      { n: 2, f: 'Why must sound be converted before a computer can store it?', b: 'Sound is analogue (continuous). It is sampled, measuring amplitude at regular intervals, and each sample is stored as a binary number, giving a digital recording.', src: 'oxfordaqa-igcse-computer-science-9210-representing-sound-revision-notes' },
      { n: 3, f: 'Sampling rate and sample resolution', b: 'Sampling rate: the number of samples taken each second, in hertz. Sample resolution: the number of bits used for each sample. n bits give 2ⁿ amplitude levels.', src: 'oxfordaqa-igcse-computer-science-9210-representing-sound-revision-notes' },
      { n: 4, f: 'Effect of a higher sampling rate or sample resolution', b: 'A closer match to the original wave and better quality, but a larger file. Lower values lose detail and give a smaller file.', src: 'oxfordaqa-igcse-computer-science-9210-representing-sound-revision-notes' },
      { n: 5, f: 'File size of 10 s of sound at 44,100 Hz and 16-bit resolution', b: '44,100 × 16 × 10 = 7,056,000 bits. ÷ 8 = 882,000 bytes, which is 0.882 MB. Convert minutes to seconds first.', src: 'oxfordaqa-igcse-computer-science-9210-representing-sound-revision-notes' },
    ]),
    ...sub('data-representation-9210', 'data-compression-9210', '3.3.8', [
      { n: 1, f: 'How do you build a Huffman tree?', b: 'Count the frequency of each character, then repeatedly join the two items with the lowest totals into a new node holding their sum until one root remains. Label branches 0 and 1; a code is the path from the root.' },
      { n: 2, f: 'How do you calculate the bits needed for Huffman-compressed data?', b: 'Add up frequency × code length for every character. Compare with uncompressed 7-bit ASCII: number of characters × 7.' },
      { n: 3, f: 'Why do frequent characters get short Huffman codes?', b: 'They are joined last, so they sit near the root and need fewer branches (bits), which minimises the total size.' },
      { n: 4, f: 'Write 0000011100000011 in run length encoding', b: '5 0 3 1 6 0 2 1. Each pair is a frequency then the data value (the specification\'s own example).' },
      { n: 5, f: 'Why may data compression be necessary or desirable?', b: 'Compressed files need less storage, are faster to send and use less bandwidth, and cost less to store and transmit. Some data, such as video, would be too large to store or stream without it.', src: 'oxfordaqa-igcse-computer-science-9210-data-compression-revision-notes' },
    ]),

    // 4 Computer systems
    ...sub('computer-systems-9210', 'hardware-and-software-9210', '3.4.1', [
      { n: 1, f: 'Hardware', b: 'The physical components of a computer system, which you can touch, such as the CPU, memory, storage, keyboard and monitor.', src: 'oxfordaqa-igcse-computer-science-9210-hardware-and-software-revision-notes' },
      { n: 2, f: 'Software', b: 'The programs (sets of instructions) that tell the hardware what to do. It is not physical: it is stored as binary data and run by the processor.', src: 'oxfordaqa-igcse-computer-science-9210-hardware-and-software-revision-notes' },
      { n: 3, f: 'Explain how hardware and software depend on each other', b: 'Hardware needs software because the processor needs instructions to carry out. Software needs hardware because instructions must be stored, executed by the processor and the results displayed.', src: 'oxfordaqa-igcse-computer-science-9210-hardware-and-software-revision-notes' },
      { n: 4, f: 'Hardware or software: a solid state drive, a spreadsheet, a speaker, an operating system', b: 'Hardware: solid state drive and speaker. Software: spreadsheet and operating system. A file is data held on hardware, and is neither.', src: 'oxfordaqa-igcse-computer-science-9210-hardware-and-software-revision-notes' },
      { n: 5, f: 'Why does a new program run slowly on an old computer?', b: 'The program needs more processing power or memory than the hardware has, so the processor takes longer to execute the instructions. The software changed but the hardware did not.', src: 'oxfordaqa-igcse-computer-science-9210-hardware-and-software-revision-notes' },
      { n: 6, f: 'Why can two identical laptops behave differently?', b: 'The hardware is the same, but different software is installed, so they carry out different instructions. The same hardware can do many jobs by running different software.', src: 'oxfordaqa-igcse-computer-science-9210-hardware-and-software-revision-notes' },
      { n: 7, f: 'Why can a computer with no operating system not be used?', b: 'The hardware works but there are no instructions to manage the processor, memory and devices, so it cannot start up or run other programs.', src: 'oxfordaqa-igcse-computer-science-9210-hardware-and-software-revision-notes' },
    ]),
    ...sub('computer-systems-9210', 'boolean-logic-9210', '3.4.2', [
      { n: 1, f: 'What do the NOT, AND and OR gates do?', b: 'NOT: inverts its single input.\nAND: output 1 only when both inputs are 1.\nOR: output 1 when at least one input is 1.' },
      { n: 2, f: 'Truth table for AND and OR with two inputs', b: 'AND gives 1 only for 1,1. OR gives 1 for 0,1, for 1,0 and for 1,1; it gives 0 only for 0,0.', src: 'oxfordaqa-igcse-computer-science-9210-boolean-logic-revision-notes' },
      { n: 3, f: 'How many rows does a truth table need for 2 and 3 inputs?', b: '2ⁿ rows: 4 for two inputs and 8 for three. List the inputs in binary order and add a working column for each gate before the last.', src: 'oxfordaqa-igcse-computer-science-9210-boolean-logic-revision-notes' },
      { n: 4, f: 'Order of working in a Boolean expression', b: 'Brackets first, then NOT, then AND, then OR. Always use brackets to be clear.', src: 'oxfordaqa-igcse-computer-science-9210-boolean-logic-revision-notes' },
      { n: 5, f: 'Write an expression: an alarm X sounds when armed (S) and the window (W) or door (D) sensor is on', b: 'X = S · (W + D). “And” gives a dot, “or” gives a plus, “not” gives a bar over the letter.', src: 'oxfordaqa-igcse-computer-science-9210-boolean-logic-revision-notes' },
    ]),
    ...sub('computer-systems-9210', 'software-classification-9210', '3.4.3', [
      { n: 1, f: 'What are the main functions of an operating system?', b: 'Managing memory, files, the processor (so several programs can run), peripherals and security, and providing a user interface.' },
      { n: 2, f: 'System software and application software', b: 'System software manages the computer’s resources and provides a platform for applications. Application software performs end-user tasks. Test: does it serve the user’s task, or look after the computer?', src: 'oxfordaqa-igcse-computer-science-9210-software-classification-revision-notes' },
      { n: 3, f: 'Name the five areas an operating system manages', b: 'Processor, memory, input/output devices, applications and security. Providing a user interface and managing files are other commonly accepted functions.', src: 'oxfordaqa-igcse-computer-science-9210-software-classification-revision-notes' },
      { n: 4, f: 'Describe how an operating system manages memory', b: 'It allocates RAM to a program when it starts, keeps each program’s memory separate so they cannot interfere, and frees the memory when the program closes.', src: 'oxfordaqa-igcse-computer-science-9210-software-classification-revision-notes' },
      { n: 5, f: 'What is a utility program? Give three examples', b: 'System software that carries out maintenance or housekeeping tasks. Examples: anti-virus, backup, defragmenter, file compression, encryption, firewall.', src: 'oxfordaqa-igcse-computer-science-9210-software-classification-revision-notes' },
    ]),
    ...sub('computer-systems-9210', 'systems-architecture-9210', '3.4.4', [
      { n: 1, f: 'What do the ALU and the control unit do?', b: 'ALU: carries out calculations and logical comparisons.\nControl unit: fetches and decodes instructions and directs the other parts of the CPU.' },
      { n: 2, f: 'What are registers and cache?', b: 'Registers: very small, very fast storage locations inside the CPU.\nCache: a small amount of fast memory holding frequently used data and instructions, so the CPU waits less for main memory.' },
      { n: 3, f: 'What is the von Neumann architecture?', b: 'Program instructions and data are both stored in main memory, and the processor fetches both from there.' },
      { n: 4, f: 'What happens in the fetch-decode-execute cycle?', b: 'Fetch: the next instruction (address in the program counter) is copied from memory into the CPU.\nDecode: the control unit works out what it means.\nExecute: it is carried out. The cycle repeats.' },
      { n: 5, f: 'How do clock speed, number of cores and cache size affect CPU performance?', b: 'Higher clock speed: more cycles, so more instructions, per second.\nMore cores: several instructions processed at once, if the program can be split.\nLarger cache: fewer waits for main memory.' },
      { n: 6, f: 'What is the difference between RAM and ROM?', b: 'RAM: volatile, read and write, holds the programs and data in use.\nROM: non-volatile, read only, holds the start-up (boot) instructions.' },
      { n: 7, f: 'Compare magnetic, optical and solid-state storage.', b: 'Magnetic (hard disk): large capacity, cheap per gigabyte, moving parts.\nOptical (CD, DVD, Blu-ray): cheap and portable, low capacity, slower.\nSolid-state (SSD, flash): fast, no moving parts, robust, but more expensive per gigabyte.' },
      { n: 8, f: 'What is an embedded system?', b: 'A computer built into a larger device to do one dedicated task, such as the controller in a washing machine or microwave.' },
    ]),

    // 5 Computer networks
    ...topicOnly('computer-networks', '5', [
      { n: 1, f: 'What is the difference between a LAN and a WAN?', b: 'LAN: covers a small area such as one building, usually with its own hardware.\nWAN: covers a large geographical area, often using communication links owned by others. The internet is the largest WAN.' },
      { n: 2, f: 'What are the advantages of networking computers?', b: 'Sharing files, printers and an internet connection; central back-up and security; and communication between users.' },
      { n: 3, f: 'What is the difference between a star and a bus topology?', b: 'Star: each device connects to a central switch; one cable failing affects only that device.\nBus: all devices share one main cable; cheap, but a break stops the network and collisions increase with traffic.' },
      { n: 4, f: 'What is a network protocol?', b: 'A set of rules that devices follow to communicate, covering the format and the order of messages.' },
      { n: 5, f: 'What are HTTP and HTTPS used for?', b: 'HTTP transfers web pages between a web server and a browser. HTTPS does the same but encrypts the data.' },
      { n: 6, f: 'What are TCP and IP responsible for?', b: 'TCP splits data into packets, checks they all arrive and puts them back in order. IP addresses the packets and routes them across networks.' },
      { n: 7, f: 'What is the difference between an IP address and a MAC address?', b: 'An IP address identifies a device on a network and can change. A MAC address is a unique hardware address fixed into the network interface card.' },
      { n: 8, f: 'What is the difference between wired and wireless connections?', b: 'Wired: faster, more reliable and more secure. Wireless (WiFi): devices can move around and no cables are needed, but signals are affected by distance and walls and can be intercepted.' },
    ]),

    // 6 Cyber security
    ...sub('cyber-security-9210', 'cyber-security-threats-9210', '3.6.1', [
      { n: 1, f: 'What is cyber security?', b: 'The processes, practices and technologies that protect networks, computers, programs and data from attack, damage or unauthorised access.' },
      { n: 2, f: 'What is social engineering? Give two examples.', b: 'Manipulating people into giving away information or access. Examples: phishing (fake emails or sites), blagging (an invented story to persuade someone), shouldering (watching someone type a PIN or password).' },
      { n: 3, f: 'What is malware? Name three types.', b: 'Software written to cause harm or gain unauthorised access. Types: viruses, worms, trojans, spyware and ransomware.' },
      { n: 4, f: 'What is a brute force attack and how can it be prevented?', b: 'Trying every possible password until one works. Prevented by long, complex passwords and by locking an account after several failed attempts.' },
      { n: 5, f: 'What is SQL injection?', b: 'Typing SQL code into a website’s input box so that it runs on the database, to read or change data. Prevented by validating input and using parameterised queries.' },
      { n: 6, f: 'What is penetration testing?', b: 'Authorised, simulated attacks on a system to find its weaknesses before real attackers do.' },
    ]),
    ...sub('cyber-security-9210', 'methods-to-detect-and-prevent-cyber-security-threats-9210', '3.6.2', [
      { n: 1, f: 'How does a firewall protect a network?', b: 'It checks incoming and outgoing traffic against a set of rules and blocks traffic that is not allowed.' },
      { n: 2, f: 'What is encryption?', b: 'Scrambling data using a key so that it cannot be understood if it is intercepted; only someone with the right key can decrypt it.' },
      { n: 3, f: 'Why is two-factor authentication more secure than a password alone?', b: 'The user needs two different kinds of evidence, such as a password and a code sent to their phone, so a stolen password alone is not enough.' },
      { n: 4, f: 'What is a CAPTCHA, and which threats does it stop?', b: 'A test that is easy for a person but hard for a program (bot), such as distorted text or picking images. It stops automated account creation, spam, brute-force login attempts and bulk buying by bots.', src: 'oxfordaqa-igcse-computer-science-9210-methods-to-detect-and-prevent-cyber-security-threats-revision-notes' },
      { n: 5, f: 'Biometric security on a mobile device: one advantage and one disadvantage', b: 'Advantage: there is nothing to remember, and a fingerprint or face is quick to use and hard to share or copy. Disadvantage: false rejections happen (wet fingers, poor light), and a biometric cannot be changed if it is stolen.', src: 'oxfordaqa-igcse-computer-science-9210-methods-to-detect-and-prevent-cyber-security-threats-revision-notes' },
    ]),

    // 7 Relational databases and SQL
    ...sub('relational-databases-and-sql', 'relational-databases-9210', '3.7.1', [
      { n: 1, f: 'What are a table, a record and a field in a database?', b: 'Table: data about one type of thing.\nRecord: one row, all the data about one item.\nField: one column, one item of data about each record.' },
      { n: 2, f: 'What is a primary key?', b: 'A field that uniquely identifies each record in a table, such as StudentID.' },
      { n: 3, f: 'What is a foreign key?', b: 'A field in one table that is the primary key in another table, used to link the two tables.' },
      { n: 4, f: 'Why is a relational database better than one flat file?', b: 'Data is stored once in linked tables, so there is less data redundancy, fewer inconsistencies, and less storage is needed.' },
      { n: 5, f: 'Tables Author(AuthorID, AuthorName) and Book(BookID, Title, AuthorID): identify the primary and foreign keys.', b: 'AuthorID is the primary key of Author, and BookID is the primary key of Book. AuthorID in Book is a foreign key: it links each book to its author.', src: 'oxfordaqa-igcse-computer-science-9210-relational-databases-revision-notes' },
    ]),
    ...sub('relational-databases-and-sql', 'database-design-9210', '3.7.2', [
      { n: 1, f: 'Notation for writing a database table design', b: 'TableName (Field1, Field2, Field3, ...) with the primary key underlined. A foreign key is an ordinary field with the same name as the key it links to. Designs use no more than three tables.', src: 'oxfordaqa-igcse-computer-science-9210-database-design-revision-notes' },
      { n: 2, f: 'Choosing data types: which type for a telephone number, price, quantity and yes/no fact?', b: 'Telephone number: text (it may start with 0 and is not used in arithmetic). Price: real. Quantity: integer. Yes/no fact: Boolean. Dates of birth are better than ages, which go out of date.', src: 'oxfordaqa-igcse-computer-science-9210-database-design-revision-notes' },
      { n: 3, f: 'Which fields have a length?', b: 'Only text fields, with a length long enough for any real value but not wasteful. Typical: surname 30, forename 20, telephone 15, postcode 8. Giving a length to a non-text field is an error.', src: 'oxfordaqa-igcse-computer-science-9210-database-design-revision-notes' },
      { n: 4, f: 'How do you choose a primary key?', b: 'Choose a field whose values are always different. If there is none, add an ID field such as StudentID. Keep it short and unchanging. Names, towns, dates and prices make poor keys because they can repeat.', src: 'oxfordaqa-igcse-computer-science-9210-database-design-revision-notes' },
      { n: 5, f: 'Where does the foreign key go in a one-to-many relationship?', b: 'In the table at the many end. For one coach and many swimmers, Swimmer holds CoachID. A foreign key has the same name and data type as the primary key it links to.', src: 'oxfordaqa-igcse-computer-science-9210-database-design-revision-notes' },
      { n: 6, f: 'How is a many-to-many relationship handled?', b: 'With a third (link) table whose foreign keys connect the other two. Example: Hire (HireID, BikeID, CustomerID, HireDate, NumberOfDays) links Bike and Customer.', src: 'oxfordaqa-igcse-computer-science-9210-database-design-revision-notes' },
      { n: 7, f: 'Steps for designing a relational database from a scenario', b: 'List the tables (no more than three), list the fields, add primary keys, add foreign keys, check that no data is repeated, choose data types and lengths, then write it out with keys underlined.', src: 'oxfordaqa-igcse-computer-science-9210-database-design-revision-notes' },
      { n: 8, f: 'Why is storing a borrower\'s and book\'s details in every loan record a poor design?', b: 'The same facts are repeated in every loan. Better: separate Borrower, Book and Loan tables, with the Loan table holding the BookID and BorrowerID as foreign keys.', src: 'oxfordaqa-igcse-computer-science-9210-database-design-revision-notes' },
    ]),
    ...sub('relational-databases-and-sql', 'structured-query-language-sql-9210', '3.7.3', [
      { n: 1, f: 'What does this SQL do?\nSELECT Name FROM Pupil WHERE Age > 14', b: 'Lists the Name of every pupil older than 14. Retrieval in 9210 uses only SELECT, FROM and WHERE (ORDER BY is not in the specification).' },
      { n: 2, f: 'How do you add a new record in SQL?', b: 'INSERT INTO Pupil VALUES (25, \'Ali\', 15)\nThe 9210 specification requires only the form that gives a value for every field, in field order.' },
      { n: 3, f: 'How do you change and remove records in SQL?', b: 'UPDATE Pupil SET Age = 16 WHERE PupilID = 25\nDELETE FROM Pupil WHERE PupilID = 25\nWithout WHERE, every record would be changed or deleted.' },
      { n: 4, f: 'How do you get data from two linked tables in SQL?', b: 'List both tables and match the foreign key to the primary key, e.g.\nSELECT Pupil.Name, Form.Tutor FROM Pupil, Form WHERE Pupil.FormID = Form.FormID' },
      { n: 5, f: 'Write SQL to list the names of products from supplier 1 with more than 100 in stock', b: 'SELECT ProductName FROM Product WHERE SupplierID = 1 AND Stock > 100;\nAND needs both conditions to be true. Text values go in quotation marks; numbers do not.', src: 'oxfordaqa-igcse-computer-science-9210-structured-query-language-sql-revision-notes' },
    ]),

    // 8 Web page design
    ...sub('web-page-design', 'key-concepts-9210', '3.8.1', [
      { n: 1, f: 'What is the difference between HTML and CSS?', b: 'HTML (hypertext markup language) describes the structure and content of a page. CSS (cascading style sheets) describes how it looks: colours, fonts and layout.' },
      { n: 2, f: 'Server-side vs client-side scripting', b: 'Server-side scripts run on the web server to generate pages dynamically. Client-side scripts run in the browser to add extra functionality to a page.' },
      { n: 3, f: 'Static and dynamic web pages', b: 'Static: a ready-made file that every visitor receives unchanged. Dynamic: generated when requested, so its content can differ between visitors or visits.', src: 'oxfordaqa-igcse-computer-science-9210-key-concepts-revision-notes' },
      { n: 4, f: 'Give one advantage of server-side scripting and one of client-side scripting', b: 'Server-side: more secure, as code and data stay on the server. Client-side: fast response with no wait for the server, and less load on the server.', src: 'oxfordaqa-igcse-computer-science-9210-key-concepts-revision-notes' },
      { n: 5, f: 'Can the user see a server-side script or a client-side script?', b: 'Not a server-side script: the server sends only the finished HTML. The user can see a client-side script, because it is sent to the browser, so it cannot be trusted alone for security.', src: 'oxfordaqa-igcse-computer-science-9210-key-concepts-revision-notes' },
    ]),
    ...sub('web-page-design', 'hypertext-markup-language-html-9210', '3.8.2', [
      { n: 1, f: 'What are the head and body sections of an HTML page for?', b: 'Head: information about the page that is not shown in the main window, such as the title and links to style sheets.\nBody: the content displayed in the browser.' },
      { n: 2, f: 'Which HTML elements are used for headings, paragraphs and lists?', b: 'h1 to h6 for headings (most to least important), p for a paragraph, ul for an unordered list, ol for an ordered list and li for each list item.' },
      { n: 3, f: 'Which HTML elements create a hyperlink and an image, and which attributes do they need?', b: 'a creates a link, with href giving the destination. img inserts an image, with src giving the file and alt giving a text description.' },
      { n: 4, f: 'Why should every image have alt text?', b: 'It is displayed if the image does not load and is read out by screen readers for visually impaired users.' },
      { n: 5, f: 'What are the parts of a CSS rule?', b: 'A selector, which says which elements to style, and a declaration block in curly brackets holding property: value pairs, each ending with a semicolon.' },
      { n: 6, f: 'What is the difference between a type selector and a class selector in CSS?', b: 'Type selector (h1): styles every element of that type.\nClass selector (.price): styles any element with class="price". These are the two selector kinds named in the 9210 specification.' },
      { n: 7, f: 'Which CSS properties does the 9210 specification list?', b: 'background-color, color, text-align, font-family, font-size, font-weight and font-style. A rule is written selector { property : value }.' },
      { n: 8, f: 'Where is CSS placed in 9210 exam questions?', b: 'In an embedded style sheet: a style element inside the page. Exam questions only use embedded style sheets.' },
      { n: 9, f: 'Give three key differences between HTML5 and earlier versions of HTML', b: 'Any three: supports facilities previously needing add-ons; better support for web applications through scripting and new APIs; easier graphics and multimedia with the svg, canvas, audio and video tags; new semantic elements such as header and article.' },
    ]),
  ],
};
