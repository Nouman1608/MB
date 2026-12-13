/**
 * D-444 -- flashcards for OxfordAQA International AS and A-level Computer
 * Science 9645 (2024 onwards).
 *
 * All 16 topics itemise subtopics (3.1.1 to 3.16.3) in syllabus-topics.ts, so
 * every card is keyed `<subtopic number>-<n>` (e.g. 3.2.3-1), in one block
 * per subtopic. Topics 1 and 3-16 were first written as whole-topic cards
 * (`<topic number>-<n>`) and re-filed on 20 Nov 2026 when the syllabus record
 * gained its subtopics; `idMigration` below moves browser progress saved
 * before then onto the new ids. Ids are permanent: add a new card with the
 * next unused n, never renumber.
 *
 * Not tiered (AS covers topics 1-8, the full A-level all 16; that staging is
 * not a tier). Written from Marlbridge's own 9645 revision notes and study
 * guides, which use Python as the example language. Code is written in words
 * where the card's plain-text rules forbid the symbol (Haskell's back-quoted
 * div and mod).
 *
 *   src: '...'  The card restates that revision-notes page (found with
 *               scripts/flashcard-candidates.mjs 9645); origin 'revision-notes'.
 *
 * Plain text only (see types.ts).
 */
import type { Flashcard, FlashcardDeck } from './types.ts';

interface Spec { n: number; f: string; b: string; u?: true; src?: string }

const card = (topic: string, subtopic: string | undefined, id: string, { f, b, u, src }: Spec): Flashcard => ({
  id,
  topic,
  ...(subtopic ? { subtopic } : {}),
  front: f,
  back: b,
  ...(u ? { tier: 'upper' as const } : {}),
  origin: src ? 'revision-notes' as const : 'authored' as const,
  ...(src ? { source: src } : {}),
});

const sub = (topic: string, subtopic: string, number: string, specs: Spec[]): Flashcard[] =>
  specs.map((s) => card(topic, subtopic, `${number}-${s.n}`, s));

const T2 = 'fundamental-data-structures';
const PROC = 'a-computer-science-procedural-revision-notes';
const ARR = 'oxfordaqa-a-level-computer-science-arrays-lists-revision-notes';
const DT = 'oxfordaqa-a-level-computer-science-9645-data-types-revision-notes';
const NB = 'oxfordaqa-a-level-computer-science-9645-number-bases-revision-notes';
const GFX = 'oxfordaqa-a-level-computer-science-9645-representing-graphics-revision-notes';
const ERR = 'oxfordaqa-a-level-computer-science-9645-error-detection-correction-revision-notes';
const GATES = 'oxfordaqa-a-level-computer-science-9645-logic-gates-revision-notes';
const BOOL = 'oxfordaqa-a-level-computer-science-9645-boolean-algebra-revision-notes';
const ADDP = 'oxfordaqa-a-level-computer-science-9645-additional-programming-revision-notes';
const TCP = 'oxfordaqa-a-level-computer-science-9645-tcp-ip-revision-notes';
const CYB = 'oxfordaqa-a-level-computer-science-9645-cyber-security-revision-notes';

export const DECK_OXFORDAQA_A_LEVEL_COMPUTER_SCIENCE: FlashcardDeck = {
  boardSlug: 'oxfordaqa',
  qualificationSlug: 'a-level',
  subjectSlug: 'computer-science',
  // D-484: recorded on the owner's word (16 Nov 2026), accountable teacher for this course.
  deckReview: { reviewerSlug: 'harris-khan', reviewedOn: '2026-11-16' },
  syllabusCode: '9645',
  syllabusSeries: '2024-onwards',
  author: 'marlbridge-academic-team',
  updated: '2026-12-13',
  idMigration: {
    id: '9645-subtopics-2026-11-20',
    before: '2026-11-20',
    map: {
      '1-1': '3.1.2-1', '1-2': '3.1.2-2', '1-3': '3.1.2-3', '1-4': '3.1.2-4', '1-5': '3.1.2-5', '1-6': '3.1.2-6', '1-7': '3.1.2-7', '1-8': '3.1.2-8', '1-9': '3.1.2-9',
      '3.2.1-1': '3.2.1-1', '3.2.1-2': '3.2.1-2', '3.2.1-3': '3.2.1-3', '3.2.1-4': '3.2.1-4',
      '3.2.2-1': '3.2.2-1', '3.2.2-2': '3.2.2-2', '3.2.2-3': '3.2.2-3',
      '3.2.3-1': '3.2.3-1', '3.2.3-2': '3.2.3-2', '3.2.3-3': '3.2.3-3', '3.2.3-4': '3.2.3-4',
      '3.2.4-1': '3.2.4-1', '3.2.4-2': '3.2.4-2', '3.2.4-3': '3.2.4-3', '3.2.4-4': '3.2.4-4',
      '3-1': '3.3.1-1', '3-2': '3.3.1-2', '3-3': '3.3.2-1', '3-4': '3.3.3-1', '3-5': '3.3.4-1', '3-6': '3.3.4-2', '3-7': '3.3.4-3', '3-8': '3.3.4-4',
      '4-1': '3.4.1-1', '4-2': '3.4.1-2', '4-3': '3.4.2-1', '4-4': '3.4.2-2', '4-5': '3.4.2-3', '4-6': '3.4.2-4', '4-7': '3.4.1-3', '4-8': '3.4.1-4',
      '5-1': '3.5.3-1', '5-2': '3.5.2-1', '5-3': '3.5.3-2', '5-4': '3.5.3-3', '5-5': '3.5.3-4', '5-6': '3.5.3-5', '5-7': '3.5.3-6', '5-8': '3.5.6-1', '5-9': '3.5.7-1', '5-10': '3.5.4-1',
      '6-1': '3.6.1-1', '6-2': '3.6.2-1', '6-3': '3.6.2-2', '6-4': '3.6.2-3', '6-5': '3.6.3-1', '6-6': '3.6.3-2', '6-7': '3.6.3-3', '6-8': '3.6.3-4', '6-9': '3.6.3-5',
      '7-1': '3.7.1-1', '7-2': '3.7.1-2', '7-3': '3.7.1-3', '7-4': '3.7.1-4', '7-5': '3.7.2-1', '7-6': '3.7.3-1', '7-7': '3.7.4-1', '7-8': '3.7.4-2', '7-9': '3.7.5-1',
      '8-1': '3.8.1-1', '8-2': '3.8.1-2', '8-3': '3.8.1-3', '8-4': '3.8.1-4', '8-5': '3.8.2-1', '8-6': '3.8.2-2', '8-7': '3.8.2-3', '8-8': '3.8.2-4', '8-9': '3.8.2-5',
      '9-1': '3.9.1-1', '9-2': '3.9.1-2', '9-3': '3.9.2-1', '9-4': '3.9.3-1', '9-5': '3.9.3-2', '9-6': '3.9.2-2', '9-7': '3.9.2-3', '9-8': '3.9.1-3',
      '10-1': '3.10.1-1', '10-2': '3.10.1-2', '10-3': '3.10.2-1', '10-4': '3.10.2-2', '10-5': '3.10.3-1', '10-6': '3.10.3-2', '10-7': '3.10.3-3', '10-8': '3.10.4-1', '10-9': '3.10.5-1',
      '11-1': '3.11.1-1', '11-2': '3.11.1-2', '11-3': '3.11.1-3', '11-4': '3.11.1-4', '11-5': '3.11.2-1', '11-6': '3.11.2-2', '11-7': '3.11.2-3', '11-8': '3.11.1-5',
      '12-1': '3.12.1-1', '12-2': '3.12.1-2', '12-3': '3.12.1-3', '12-4': '3.12.2-1', '12-5': '3.12.2-2', '12-6': '3.12.3-1', '12-7': '3.12.2-3', '12-8': '3.12.2-4', '12-9': '3.12.1-4',
      '13-1': '3.13.1-1', '13-2': '3.13.1-2', '13-3': '3.13.2-1', '13-4': '3.13.2-2', '13-5': '3.13.2-3', '13-6': '3.13.3-1', '13-7': '3.13.3-2', '13-8': '3.13.5-1', '13-9': '3.13.5-2', '13-10': '3.13.4-1',
      '14-1': '3.14.1-1', '14-2': '3.14.1-2', '14-3': '3.14.1-3', '14-4': '3.14.2-1', '14-5': '3.14.2-2', '14-6': '3.14.2-3', '14-7': '3.14.2-4', '14-8': '3.14.3-1',
      '15-1': '3.15.1-1', '15-2': '3.15.1-2', '15-3': '3.15.1-3', '15-4': '3.15.1-4', '15-5': '3.15.1-5', '15-6': '3.15.1-6', '15-7': '3.15.1-7', '15-8': '3.15.1-8', '15-9': '3.15.2-1',
      '16-1': '3.16.1-1', '16-2': '3.16.1-2', '16-3': '3.16.2-1', '16-4': '3.16.2-2', '16-5': '3.16.2-3', '16-6': '3.16.2-4', '16-7': '3.16.2-5', '16-8': '3.16.3-1',
    },
  },
  cards: [
    // 1 Procedural programming
    // 3.1.1 Data types
    ...sub('procedural-programming', 'data-types-oxfordaqa-alevel-cs', '3.1.1', [
      { n: 1, f: 'Name the six data types in the specification', b: 'Integer, real (float), Boolean, character, string and date/time.', src: DT },
      { n: 2, f: 'Why store a phone number as a string, not an integer?', b: 'It has a leading zero that an integer would drop, and no arithmetic is done on it. Ask three questions: is there arithmetic, a fractional part, or formatting that matters?', src: DT },
      { n: 3, f: 'What do 7 / 2, 7 // 2 and 7 % 2 give in Python?', b: '7 / 2 = 3.5 (real division, a float). 7 // 2 = 3 (integer division). 7 % 2 = 1 (the remainder, a MOD).', src: DT },
      { n: 4, f: 'Why is "9" < "12" False when both are strings?', b: 'Strings compare character by character. The code for "9" (57) is greater than the code for "1" (49), so "9" is the larger string. Convert with int() to compare as numbers.', src: DT },
      { n: 5, f: 'Truncation vs rounding: what do int(3.99) and round(3.99) give?', b: 'Truncation drops the fractional part, so int(3.99) = 3. Rounding goes to the nearest whole number, so round(3.99) = 4.', src: DT },
      { n: 6, f: 'Why should you not test two floats for equality?', b: 'Floats are stored with limited precision: 0.1 + 0.2 gives 0.30000000000000004 in Python. Compare the difference with a tolerance instead of using ==.', src: DT },
    ]),
    // 3.1.2 Programming concepts
    ...sub('procedural-programming', 'programming-concepts-oxfordaqa-alevel-cs', '3.1.2', [
      { n: 1, f: 'Procedure vs function', b: 'A procedure carries out a task and returns nothing. A function returns a value.' },
      { n: 2, f: 'Parameter vs argument', b: 'Parameters appear in the subroutine definition. Arguments are the actual values passed when it is called.' },
      { n: 3, f: 'Passing by value vs by reference', b: 'By value: a copy is passed, so the original is unaffected. By reference: the address is passed, so the original can be changed.', src: PROC },
      { n: 4, f: 'Why prefer local variables and passing by value?', b: 'They prevent side effects, where one subroutine unintentionally alters data another depends on, and make each subroutine independently testable.' },
      { n: 5, f: 'What does a recursive subroutine need?', b: 'A base case that stops the recursion, and a general (recursive) case that moves towards the base case.' },
      { n: 6, f: 'Why can deep recursion cause a stack overflow?', b: 'Each unfinished call is held on the call stack with its own local variables and return address. Too many calls, or no base case, fill the stack.' },
      { n: 7, f: 'Recursion vs iteration', b: 'Recursion is more elegant for tree and divide-and-conquer problems, but uses more memory and is usually slower because of stack overhead. Any recursive algorithm can be rewritten iteratively.' },
      { n: 8, f: 'Syntax vs logic vs runtime errors', b: 'Syntax: breaks the language rules, so the program will not run. Logic: it runs but gives the wrong output, the hardest to find. Runtime: it fails during execution, e.g. division by zero.' },
      { n: 9, f: 'White box vs black box testing', b: 'White box testing tests every path through the code. Black box testing checks inputs against expected outputs without knowledge of the code. Regression testing re-runs earlier tests after a change.' },
    ]),

    // 2 Fundamental data structures
    ...sub(T2, 'arrays-and-lists-oxfordaqa-alevel-cs', '3.2.1', [
      { n: 1, f: 'Static vs dynamic data structures', b: 'Static: fixed size at creation, giving fast, predictable indexed access, but wasting memory if oversized or failing if undersized. Dynamic: grows and shrinks while the program runs, at the cost of resizing overhead.', src: ARR },
      { n: 2, f: 'Is a Python list static or dynamic?', b: 'Dynamic: it grows and shrinks as the program runs. Python has no built-in array type; the array module and numpy provide arrays.', src: ARR },
      { n: 3, f: 'Would you use a static or dynamic structure for a year of daily temperatures, and for game high scores?', b: 'Temperatures: static, because the count (365 or 366) is known and fixed. High scores: dynamic, because the count is unknown and growing.' },
      { n: 4, f: 'What is a two-dimensional array or list of lists?', b: 'A structure indexed by two coordinates, usually row and column, used for tabular or grid data. E.g. seating[2][5] is row index 2, seat index 5. Exam questions use no more than two dimensions.' },
      { n: 5, f: 'May a 9645 programming exam answer use a Python list where the question says array?', b: 'Yes. Either lists or arrays may be used to solve a problem unless the question states which must be used, so an array question does not require the array module or numpy.', src: 'oxfordaqa-a-level-computer-science-arrays-lists-revision-notes' },
    ]),
    ...sub(T2, 'records-oxfordaqa-alevel-cs', '3.2.2', [
      { n: 1, f: 'What is a record?', b: 'A data structure holding fields of different data types about one entity, handled as a single item, e.g. a student with a name (string), age (integer) and fees paid (Boolean).' },
      { n: 2, f: 'Record vs array', b: 'A record groups fields of different types about one entity, accessed by field name. An array holds items of the same type, accessed by index.' },
      { n: 3, f: 'How can a record be stored in Python?', b: 'Python has no record type, so a class (or data class) with one attribute per field is commonly used, or a dictionary with one key per field. A list of records holds many entities.' },
      { n: 4, f: 'Field vs record type', b: 'A field is one named data item within a record, with its own data type. A record type is the definition, or template, listing the fields and their types; each record is built from it.', src: 'oxfordaqa-a-level-computer-science-9645-records-revision-notes' },
      { n: 5, f: 'Parallel arrays vs an array of records', b: 'Parallel arrays are separate arrays linked only by matching index, which is fragile: sorting or deleting in one breaks the link. An array of records models a table, keeping each entity\'s fields together in one record per row.', src: 'oxfordaqa-a-level-computer-science-9645-records-revision-notes' },
    ]),
    ...sub(T2, 'queues-oxfordaqa-alevel-cs', '3.2.3', [
      { n: 1, f: 'What is a queue?', b: 'A first in, first out (FIFO) structure: items are added (enqueued) at the rear and removed (dequeued) from the front.' },
      { n: 2, f: 'Give three uses of queues', b: 'Print spooling, process scheduling, keyboard and data buffers, and breadth-first search.' },
      { n: 3, f: 'Linear vs circular queue in a one-dimensional array', b: 'In a linear queue the front moves along as items leave, so space at the start is wasted. In a circular queue the rear pointer wraps round to the start, reusing freed space.' },
      { n: 4, f: 'Which tests and pointers does an array-based queue need?', b: 'Front and rear pointers (and usually a count). Test for empty before dequeuing and for full before enqueuing.' },
      { n: 5, f: 'How do the pointers of a circular queue wrap round?', b: 'With MOD: rear = (rear + 1) MOD size when enqueuing and front = (front + 1) MOD size when dequeuing, so a pointer at the last index moves back to index 0.', src: 'oxfordaqa-a-level-computer-science-9645-queues-revision-notes' },
    ]),
    ...sub(T2, 'stacks-oxfordaqa-alevel-cs', '3.2.4', [
      { n: 1, f: 'What is a stack?', b: 'A last in, first out (LIFO) structure: items are pushed onto and popped off the top.' },
      { n: 2, f: 'Push vs pop vs peek', b: 'Push adds an item to the top. Pop removes and returns the top item. Peek returns the top item without removing it.' },
      { n: 3, f: 'Give three uses of stacks', b: 'The call stack for subroutines, undo in an application, evaluating expressions, and depth-first search.' },
      { n: 4, f: 'Stack overflow vs stack underflow', b: 'Overflow: trying to push onto a full stack. Underflow: trying to pop from an empty stack. Check full before pushing and empty before popping.' },
      { n: 5, f: 'What is a stack frame?', b: 'The data pushed onto the call stack when a subroutine is called: its return address, parameters and local variables. The frame is popped when the subroutine returns.', src: 'oxfordaqa-a-level-computer-science-9645-stacks-revision-notes' },
    ]),

    // 3 Program design
    // 3.3.1 Structured approach to programming
    ...sub('program-design-9645', 'structured-approach-to-programming-oxfordaqa-alevel-cs', '3.3.1', [
      { n: 1, f: 'What is the structured approach to program design?', b: 'Designing and building a program from separate modules, passing data by parameters and return values, and using local (or block scope) variables.' },
      { n: 2, f: 'Hierarchy chart vs structure chart', b: 'Both show the modules and which module calls which. Only a structure chart also shows the data passed between modules: parameters down, return values up.' },
      { n: 3, f: 'Why pass data by parameters and return values instead of using global variables?', b: "A module that uses a global variable depends on hidden state, so another module can change it unexpectedly. Parameters and return values make each module's inputs and output explicit, and the module easier to test alone.", src: 'oxfordaqa-a-level-computer-science-9645-structured-approach-programming-revision-notes' },
      { n: 4, f: 'Give two advantages of a structured program, each with a reason', b: 'Easier to test, because each module can be run alone with chosen inputs. Easier to maintain, because a change is made in one place and local variables stop side effects in other modules.', src: 'oxfordaqa-a-level-computer-science-9645-structured-approach-programming-revision-notes' },
      { n: 5, f: 'What does it mean for a variable to be local, or block scoped?', b: 'A local variable exists only while its subroutine runs and can be used only inside it. A block scoped variable exists only inside the loop or selection block where it is declared (C# and VB.Net).', src: 'oxfordaqa-a-level-computer-science-9645-structured-approach-programming-revision-notes' },
    ]),
    // 3.3.2 Abstraction and decomposition
    ...sub('program-design-9645', 'abstraction-and-decomposition-oxfordaqa-alevel-cs', '3.3.2', [
      { n: 1, f: 'Abstraction vs decomposition', b: 'Abstraction removes unnecessary detail ("what can I leave out?"). Decomposition breaks a problem into sub-problems, each doing an identifiable task ("what smaller jobs is this made of?").' },
      { n: 2, f: 'How is decomposition achieved in a program?', b: 'By using subroutines. Each sub-problem becomes a named subroutine that carries out one identifiable task, which can be tested alone and may itself be split into smaller subroutines.', src: 'oxfordaqa-a-level-computer-science-9645-abstraction-decomposition-revision-notes' },
      { n: 3, f: 'A student is modelled for a library system and for a timetable. Why do the abstractions differ?', b: 'A detail is unnecessary only in relation to the purpose. The library model keeps name, ID and loans; the timetable model keeps name, subjects and year. Height and hobbies are removed from both.', src: 'oxfordaqa-a-level-computer-science-9645-abstraction-decomposition-revision-notes' },
      { n: 4, f: 'Why is calling sqrt(x) an example of abstraction?', b: 'You use the subroutine through its name and parameter without knowing how it works inside. This is procedural abstraction: the detail of the code is hidden from the programmer who calls it.', src: 'oxfordaqa-a-level-computer-science-9645-abstraction-decomposition-revision-notes' },
      { n: 5, f: 'Car park fee: 2.00 pounds for 60 minutes, then 1.50 pounds per further hour or part hour. What is the fee for 145 minutes?', b: 'The further time is 85 minutes, which is 2 part hours. So the fee is 2.00 + 2 × 1.50 = 5.00 pounds. Each rule can be written as its own sub-problem.', src: 'oxfordaqa-a-level-computer-science-9645-abstraction-decomposition-revision-notes' },
    ]),
    // 3.3.3 Following and writing algorithms
    ...sub('program-design-9645', 'following-and-writing-algorithms-oxfordaqa-alevel-cs', '3.3.3', [
      { n: 1, f: 'What is an algorithm?', b: 'A sequence of steps that can be followed to complete a task and that always terminates.' },
      { n: 2, f: 'Why is n ← 10; WHILE n <> 0: n ← n - 3 not an algorithm?', b: 'It never terminates. The values 10, 7, 4, 1, −2 step over 0, so the condition n <> 0 is always true. An algorithm must finish after a finite number of steps for every valid input.', src: 'oxfordaqa-a-level-computer-science-9645-following-writing-algorithms-revision-notes' },
      { n: 3, f: 'What do 47 DIV 5 and 47 MOD 5 give?', b: 'DIV is integer division, giving the quotient only: 47 DIV 5 = 9. MOD gives the remainder after integer division: 47 MOD 5 = 2. In Python these are // and %.', src: 'oxfordaqa-a-level-computer-science-9645-following-writing-algorithms-revision-notes' },
      { n: 4, f: 'Trace the greatest common divisor algorithm for a = 84, b = 36 (b ← a MOD b each pass)', b: 'Pass 1: a = 36, b = 12. Pass 2: a = 12, b = 0. The loop stops because b is 0 and 12 is returned. It terminates because b shrinks on every pass.', src: 'oxfordaqa-a-level-computer-science-9645-following-writing-algorithms-revision-notes' },
      { n: 5, f: 'Must you write pseudocode in the exam, and what stays the same when converting it to Python?', b: 'You must understand pseudocode but are not expected to write it. When converting to a high-level language, keep the structure and the order of the statements and change only the syntax.', src: 'oxfordaqa-a-level-computer-science-9645-following-writing-algorithms-revision-notes' },
    ]),
    // 3.3.4 Aspects of software development
    ...sub('program-design-9645', 'aspects-of-software-development-oxfordaqa-alevel-cs', '3.3.4', [
      { n: 1, f: 'What is the critical path in software development?', b: 'The part of a solution that everything else depends on. Implementation may be iterative, solving the critical path first.' },
      { n: 2, f: 'Normal, boundary and erroneous test data', b: 'Normal: typical valid data that should be accepted. Boundary: values at the edges of the valid range and just outside them. Erroneous: data that should be rejected.' },
      { n: 3, f: 'Name the five aspects of software development', b: 'Analysis, design, implementation, testing and evaluation.' },
      { n: 4, f: 'Name three criteria for evaluating a system', b: 'Correctness, efficiency and maintainability.' },
      { n: 5, f: 'Prototype vs agile approach in analysis', b: 'A prototype is a rough working model used to clarify requirements or design. An agile approach uses short development cycles with frequent user contact and regular working releases.', src: 'oxfordaqa-a-level-computer-science-9645-aspects-software-development-revision-notes' },
    ]),

    // 4 Searching and sorting algorithms
    // 3.4.1 Searching algorithms
    ...sub('searching-and-sorting-algorithms', 'searching-algorithms-oxfordaqa-alevel-cs', '3.4.1', [
      { n: 1, f: 'Linear search vs binary search', b: 'Linear checks each item in turn from the start; the list can be in any order. Binary repeatedly checks the middle item of an ordered list and discards the half that cannot hold the target.' },
      { n: 2, f: 'How do worst-case comparisons grow for linear and binary search?', b: 'Linear: in step with the list length. Binary: by just one each time the list length doubles.' },
      { n: 3, f: 'Give the best and worst Big O for linear search, binary search and bubble sort', b: 'Linear search O(1) best, O(n) worst. Binary search O(1) best, O(log n) worst. Bubble sort O(n) best, O(n²) worst. Merge sort is O(n log n). (Big O is International A-level only.)' },
      { n: 4, f: 'Definite vs indefinite iteration', b: 'Definite iteration runs a fixed number of times (FOR). Indefinite iteration runs until a condition is met (WHILE).' },
      { n: 5, f: 'How are low, high and mid updated in a binary search?', b: 'mid is the middle of the range low to high. If the item at mid is less than the target, low = mid + 1; if greater, high = mid − 1. Stop when found, or return -1 when low passes high.', src: 'oxfordaqa-a-level-computer-science-9645-searching-algorithms-revision-notes' },
    ]),
    // 3.4.2 Sorting algorithms
    ...sub('searching-and-sorting-algorithms', 'sorting-algorithms-oxfordaqa-alevel-cs', '3.4.2', [
      { n: 1, f: 'How does a bubble sort work?', b: 'It repeatedly compares adjacent pairs and swaps any in the wrong order. One sweep through the list is a pass.' },
      { n: 2, f: 'What are the two improvements to the basic bubble sort?', b: 'Check one fewer item on each pass (the end is already sorted), and stop after a pass with no swaps.' },
      { n: 3, f: 'How does merge sort work?', b: 'Split the list into single-item lists, then repeatedly merge sorted lists in pairs until one list remains.' },
      { n: 4, f: 'Bubble sort vs merge sort: time and memory', b: 'Bubble sort is slow on large unsorted lists but sorts in place with one temporary variable and stops early on a nearly sorted list. Merge sort is much faster on large lists but needs extra memory for the sub-lists.' },
      { n: 5, f: 'Why does bubble sort\'s time depend on how sorted the list is at the start?', b: 'With the stop-when-no-swaps improvement, an already sorted list needs only one pass, while a list in reverse order needs the maximum number of passes and swaps.', src: 'oxfordaqa-a-level-computer-science-9645-sorting-algorithms-revision-notes' },
    ]),

    // 5 Representing data
    // 3.5.1 Number bases
    ...sub('representing-data', 'number-bases-oxfordaqa-alevel-cs', '3.5.1', [
      { n: 1, f: 'How do you convert binary 10010110 to decimal?', b: 'Add the column values where there is a 1: 128 + 16 + 4 + 2 = 150.', src: NB },
      { n: 2, f: 'How do you convert decimal 77 to binary by division?', b: 'Divide by 2 repeatedly, noting each remainder, and read the remainders from last to first: 1001101, which is 01001101 in 8 bits.', src: NB },
      { n: 3, f: 'Convert binary 10101101 to hexadecimal', b: 'Group into fours from the right: 1010 and 1101, which are A and D. So 10101101 is AD in hex, which is 173 in decimal.', src: NB },
      { n: 4, f: 'Convert hexadecimal C3 to decimal', b: 'Multiply each digit by its column value: C = 12, so 12 × 16 + 3 = 195. The letters A to F stand for 10 to 15.', src: NB },
      { n: 5, f: 'Why is hexadecimal used to write binary values?', b: 'One hex digit is exactly four bits (a nibble), so conversion is direct, and a byte is just two hex digits. It is shorter and less error-prone for people to read and copy.', src: NB },
      { n: 6, f: 'How do you convert decimal 219 to hexadecimal by division?', b: 'Divide by 16: 219 ÷ 16 = 13 remainder 11. Remainders read upwards give the digits D (13) and B (11), so 219 is DB.', src: NB },
    ]),
    // 3.5.2 Units of information
    ...sub('representing-data', 'units-of-information-oxfordaqa-alevel-cs', '3.5.2', [
      { n: 1, f: 'Binary vs decimal prefixes', b: 'Binary: Ki = 2¹⁰, Mi = 2²⁰, Gi = 2³⁰, Ti = 2⁴⁰. Decimal: k = 10³, M = 10⁶, G = 10⁹, T = 10¹².' },
      { n: 2, f: 'What are a bit and a byte, and how many values can n bits represent?', b: 'A bit is a binary digit, the fundamental unit of information. A byte is a group of 8 bits. n bits give 2ⁿ different patterns, so each extra bit doubles the number of values.', src: 'oxfordaqa-a-level-computer-science-9645-units-of-information-revision-notes' },
      { n: 3, f: 'How many bits are needed to represent 300 different values?', b: 'Find the smallest n with 2ⁿ ≥ 300. 2⁸ = 256 is too few and 2⁹ = 512 is enough, so 9 bits are needed.', src: 'oxfordaqa-a-level-computer-science-9645-units-of-information-revision-notes' },
      { n: 4, f: 'Convert 6 MiB to KiB, and explain the direction of the conversion', b: '6 × 1,024 = 6,144 KiB. Going to a smaller unit gives a bigger number, so multiply by 1,024. Going to a larger unit gives a smaller number, so divide.', src: 'oxfordaqa-a-level-computer-science-9645-units-of-information-revision-notes' },
      { n: 5, f: 'Why does a 40 GB drive show only about 37.3 GiB in an operating system?', b: 'The label uses decimal GB (40 × 10⁹ bytes) but the system reports binary GiB (2³⁰ bytes). 40,000,000,000 ÷ 1,073,741,824 is about 37.3 GiB.', src: 'oxfordaqa-a-level-computer-science-9645-units-of-information-revision-notes' },
    ]),
    // 3.5.3 The binary number system
    ...sub('representing-data', 'the-binary-number-system-oxfordaqa-alevel-cs', '3.5.3', [
      { n: 1, f: 'What range can n bits represent unsigned and in two\'s complement?', b: 'Unsigned: 0 to 2ⁿ − 1. Two\'s complement: −2ⁿ⁻¹ to +2ⁿ⁻¹ − 1. For 8 bits: 0 to 255, or −128 to +127.' },
      { n: 2, f: 'How do you subtract using two\'s complement?', b: 'a − b = a + (the two\'s complement of b). Ignore any carry out of the leftmost bit.' },
      { n: 3, f: 'What are the mantissa and exponent of a floating point number?', b: 'The mantissa holds the significant digits; the exponent is the power of 2 the mantissa is multiplied by. Value = mantissa × 2^exponent.' },
      { n: 4, f: 'Why normalise a floating point number?', b: 'Each value then has one unique representation, and no mantissa bits are wasted on leading 0s (or 1s), so precision is as high as the format allows.' },
      { n: 5, f: 'Overflow vs underflow', b: 'Overflow: a result too large to be represented in the available bits. Underflow: a result so close to zero that its closest representation is zero.' },
      { n: 6, f: 'Absolute vs relative error', b: 'Absolute error: the stored value minus the true value, ignoring sign. Relative error: the absolute error divided by the true value.' },
    ]),
    // 3.5.4 Representing characters
    ...sub('representing-data', 'representing-characters-oxfordaqa-alevel-cs', '3.5.4', [
      { n: 1, f: 'Where do the ASCII codes for digits, upper-case and lower-case letters start?', b: 'Digits from 48, upper-case letters from 65 and lower-case letters from 97. ASCII is a 7-bit code with 128 characters.' },
      { n: 2, f: 'Why was Unicode introduced?', b: 'ASCII has only 128 codes, so it cannot represent accented letters, other alphabets, many symbols or emoji, and local 8-bit sets conflicted. Unicode gives every character one unique code, so many languages can mix in one document.', src: 'oxfordaqa-a-level-computer-science-9645-representing-characters-revision-notes' },
      { n: 3, f: 'What are the key features of UTF-8?', b: 'UTF-8 is the most widely used Unicode encoding. It is variable length (8, 16, 24 or 32 bits per character) and backwards compatible with ASCII: codes 0 to 127 are the same characters.', src: 'oxfordaqa-a-level-computer-science-9645-representing-characters-revision-notes' },
      { n: 4, f: 'What is the difference between the character 8 and the number 8?', b: "The number 8 is pure binary 1000. The character 8 has ASCII code 56 (0111000 in 7 bits). To get a digit character's value, subtract 48 from its code.", src: 'oxfordaqa-a-level-computer-science-9645-representing-characters-revision-notes' },
      { n: 5, f: 'Given that a = 97, what is the code of k, and how do lower-case codes relate to upper-case?', b: "k is 10 places after a, so its code is 97 + 10 = 107. A lower-case letter's code is 32 more than its upper-case letter's code, e.g. f (102) and F (70).", src: 'oxfordaqa-a-level-computer-science-9645-representing-characters-revision-notes' },
    ]),
    // 3.5.5 Representing graphics
    ...sub('representing-data', 'representing-graphics-oxfordaqa-alevel-cs', '3.5.5', [
      { n: 1, f: 'What is the formula for the storage of a bitmap, excluding metadata?', b: 'Storage in bits = width in pixels × height in pixels × colour depth. Divide by 8 for bytes.', src: GFX },
      { n: 2, f: 'A bitmap is 200 pixels wide, 100 high, with 8-bit colour. How many bytes does it need?', b: '200 × 100 × 8 = 160 000 bits. Dividing by 8 gives 20 000 bytes, excluding metadata.', src: GFX },
      { n: 3, f: 'How many colours can a colour depth of n bits represent?', b: '2ⁿ colours. 4 bits gives 16, 8 bits gives 256 and 24 bits gives 16 777 216.', src: GFX },
      { n: 4, f: 'What metadata does a bitmap need, and why?', b: 'Width, height and colour depth. They let software interpret the stream of pixel data: where each row ends and how many bits make up one pixel.', src: GFX },
      { n: 5, f: 'How does a vector graphic store an image?', b: 'As a list of objects (line, rectangle, circle and so on). Each object has properties such as x and y coordinates, outline colour, line width and fill colour.', src: GFX },
      { n: 6, f: 'Compare bitmap and vector graphics when enlarged, and say what each suits', b: 'A bitmap becomes blocky when enlarged and suits photographs. A vector graphic is redrawn at the new size so stays sharp, and suits logos, diagrams and maps.', src: GFX },
    ]),
    // 3.5.6 Representing sound
    ...sub('representing-data', 'representing-sound-oxfordaqa-alevel-cs', '3.5.6', [
      { n: 1, f: 'What does the Nyquist theorem say?', b: 'The sampling rate must be at least twice the highest frequency in the signal.' },
      { n: 2, f: 'What do an ADC and a DAC do, and when is each used?', b: 'An ADC measures an analogue signal at regular intervals and outputs binary numbers; it is used in recording. A DAC turns binary numbers back into an analogue signal; it is used in playback.', src: 'oxfordaqa-a-level-computer-science-9645-representing-sound-revision-notes' },
      { n: 3, f: 'How do you calculate sound file size, and what is it for 44,100 Hz, 16 bits, 10 seconds?', b: 'Size in bits = rate (Hz) × resolution × seconds. 44,100 × 16 × 10 = 7,056,000 bits. Divide by 8 for bytes: 882,000 bytes.', src: 'oxfordaqa-a-level-computer-science-9645-representing-sound-revision-notes' },
      { n: 4, f: 'What do a higher sampling rate and a higher sample resolution each improve?', b: 'A higher sampling rate follows the wave more closely and captures higher frequencies. A higher resolution measures each amplitude more precisely (2 to the power of the resolution in levels). Both increase file size.', src: 'oxfordaqa-a-level-computer-science-9645-representing-sound-revision-notes' },
      { n: 5, f: 'What is the minimum sampling rate for a sound with a highest frequency of 18,000 Hz, and what if the rate is lower?', b: 'By Nyquist, 2 × 18,000 = 36,000 Hz. If the rate is lower, high frequencies are not captured and playback sounds wrong, with high frequencies appearing as lower ones.', src: 'oxfordaqa-a-level-computer-science-9645-representing-sound-revision-notes' },
    ]),
    // 3.5.7 Basic encryption methods
    ...sub('representing-data', 'basic-encryption-methods-oxfordaqa-alevel-cs', '3.5.7', [
      { n: 1, f: 'Perfect security vs computational security', b: 'Perfect security (e.g. the Vernam cipher): nothing can be learned about the plaintext from the ciphertext. Computationally secure: cracking it takes an unfeasible time or has a very low chance of success.' },
      { n: 2, f: 'Encrypt ZEBRA with a Caesar cipher using key 5', b: 'Shift each letter 5 places along the alphabet, wrapping from Z to A: Z becomes E, E becomes J, B becomes G, R becomes W, A becomes F. The ciphertext is EJGWF.', src: 'oxfordaqa-a-level-computer-science-9645-basic-encryption-methods-revision-notes' },
      { n: 3, f: 'Why is the Caesar cipher easily cracked?', b: "There are only 25 possible keys, so all can be tried. Letter frequencies in the ciphertext match the plaintext (frequency analysis), and once one letter's shift is found it is known for all letters.", src: 'oxfordaqa-a-level-computer-science-9645-basic-encryption-methods-revision-notes' },
      { n: 4, f: 'What four conditions give the Vernam cipher perfect security?', b: 'The key must be completely random, at least as long as the plaintext, used only once, and known only to the sender and receiver. Encryption is plaintext XOR key.', src: 'oxfordaqa-a-level-computer-science-9645-basic-encryption-methods-revision-notes' },
      { n: 5, f: 'Symmetric vs asymmetric ciphers, and the key exchange problem', b: 'Symmetric: one key encrypts and decrypts, so sharing it securely is the key exchange problem. Asymmetric: two related keys are used, so the encryption key can be public and the problem is avoided.', src: 'oxfordaqa-a-level-computer-science-9645-basic-encryption-methods-revision-notes' },
    ]),

    // 3.5.8 Error detection and correction
    ...sub('representing-data', 'error-detection-and-correction-oxfordaqa-alevel-cs', '3.5.8', [
      { n: 1, f: 'What is the even parity bit for the data 0101101?', b: 'The data has four 1s, which is already an even number, so the even parity bit is 0. With odd parity the bit would be 1.', src: ERR },
      { n: 2, f: 'The byte 11010110 arrives using even parity. Is an error detected?', b: 'Yes. The byte has five 1s, which is odd, so at least one bit has been corrupted.', src: ERR },
      { n: 3, f: 'What are the limits of a parity bit?', b: 'It detects any single-bit error (any odd number of errors) but misses an even number of flipped bits, and cannot show which bit is wrong, so it cannot correct.', src: ERR },
      { n: 4, f: 'Encode 0110 with majority voting using three copies of each bit, then decode 110011100111', b: 'Encoded: 000111111000. Decoding 110011100111 in groups of three: 110, 011, 100, 111 give majority bits 1, 1, 0, 1, so the data is 1101.', src: ERR },
      { n: 5, f: 'What is the cost and the weakness of majority voting?', b: 'It corrects one error in each group of three, but it sends 200% extra data (a 40-bit message becomes 120 bits). Two errors in one group give a wrong bit without warning.', src: ERR },
      { n: 6, f: 'How does a checksum work? Find the sum mod 256 for the bytes 12, 45, 200 and 17', b: 'The sender calculates a value from the data and sends it with the data; the receiver recalculates and compares. Here 12 + 45 + 200 + 17 = 274, and 274 mod 256 = 18.', src: ERR },
    ]),

    // 6 Computer systems
    // 3.6.1 Hardware and software
    ...sub('computer-systems-9645', 'hardware-and-software-oxfordaqa-alevel-cs', '3.6.1', [
      { n: 1, f: 'Hardware vs software', b: 'Hardware is the electronic components of a computer system. Software is the sequences of instructions executed using the hardware.' },
      { n: 2, f: 'Why does hardware need software, and software need hardware?', b: 'Without instructions the processor has nothing to do. Instructions only take effect when hardware executes them. A stored program does not work until the processor executes it, and the same hardware does many jobs with different software.', src: 'oxfordaqa-a-level-computer-science-9645-hardware-and-software-revision-notes' },
      { n: 3, f: 'Classify a printer driver, a graphics card and a photograph file', b: 'A printer driver is software (instructions). A graphics card is hardware (an electronic component). A photograph file is data, which is neither: software processes it. Ask: is it a component, or instructions to be executed?', src: 'oxfordaqa-a-level-computer-science-9645-hardware-and-software-revision-notes' },
      { n: 4, f: 'What are the layers of a computer system?', b: 'Users, then application software, then system software (operating system, utilities, libraries, translators), then hardware. Each layer uses the services of the layer below, so a user never deals with the hardware directly.', src: 'oxfordaqa-a-level-computer-science-9645-hardware-and-software-revision-notes' },
      { n: 5, f: 'Firmware vs driver', b: "Firmware is software stored in a chip within a hardware device, such as a printer's control program. A driver is software that lets the operating system control a device. Both are software, not hardware.", src: 'oxfordaqa-a-level-computer-science-9645-hardware-and-software-revision-notes' },
    ]),
    // 3.6.2 Software
    ...sub('computer-systems-9645', 'software-oxfordaqa-alevel-cs', '3.6.2', [
      { n: 1, f: 'Name the four types of system software on the 9645 specification', b: 'Operating system, utility programs, libraries and translators.' },
      { n: 2, f: 'What are libraries?', b: 'Collections of pre-written, tested subroutines that programs call, so code is not rewritten and errors are reduced.' },
      { n: 3, f: 'Name four functions of an operating system', b: 'Scheduling (which process uses the processor next), memory allocation, I/O device management through device drivers, and interrupt handling.' },
      { n: 4, f: 'System software vs application software', b: 'System software manages the computer and supports other programs, e.g. an operating system, a virus checker or a compiler. Application software carries out a task for its own sake, e.g. a word processor, web browser or game.', src: 'oxfordaqa-a-level-computer-science-9645-software-revision-notes' },
      { n: 5, f: 'What are utility programs? Give two examples', b: 'System programs that add functionality to help manage a computer system, such as a virus checker or a compression program. They are system software, not part of a user task.', src: 'oxfordaqa-a-level-computer-science-9645-software-revision-notes' },
    ]),
    // 3.6.3 Programming languages and translation software
    ...sub('computer-systems-9645', 'programming-languages-and-translation-software-oxfordaqa-alevel-cs', '3.6.3', [
      { n: 1, f: 'Low-level vs high-level languages: advantages', b: 'Low-level: direct control of hardware and registers; can be fast and use little memory. High-level: quicker to write, easier to read, debug and maintain, portable, with libraries available.' },
      { n: 2, f: 'What is an imperative high-level language?', b: 'A high-level language in which the commands describe the process to be followed to carry out a task.' },
      { n: 3, f: 'Compiler vs interpreter', b: 'A compiler translates the whole program once, before execution, producing object code that runs fast without the source. An interpreter translates and executes one statement at a time on every run, producing no object code.' },
      { n: 4, f: 'How is intermediate (byte) code run?', b: 'A virtual machine interprets it, or a just-in-time (JIT) compiler converts it into machine code for the computer it is running on.' },
      { n: 5, f: 'Source code vs object code', b: 'Source code is the program as written in a high-level or assembly language; it is not directly executable. Object (executable) code is machine code output by a compiler or assembler.' },
    ]),

    // 7 Computer organisation and architecture
    // 3.7.1 Internal hardware components of a computer
    ...sub('computer-organisation-and-architecture', 'internal-hardware-components-of-a-computer-oxfordaqa-alevel-cs', '3.7.1', [
      { n: 1, f: 'What do the address, data and control buses carry?', b: 'Address bus: addresses, one way out of the processor. Data bus: data and instructions, two ways. Control bus: timing and command signals such as read, write, clock and interrupt.' },
      { n: 2, f: 'How much memory can 22 address lines address with 1 byte per location?', b: '2²² = 4,194,304 bytes = 4 MiB.' },
      { n: 3, f: 'What is the stored program concept?', b: 'The program sits in main memory as machine code, and the processor fetches and executes those instructions one at a time, in order.' },
      { n: 4, f: 'Von Neumann vs Harvard architecture', b: 'Von Neumann: shared memory and buses for instructions and data; simpler and cheaper, for general-purpose machines. Harvard: separate instruction and data memories and buses, accessed at once; used in embedded systems.' },
      { n: 5, f: 'What does an I/O controller do?', b: 'It sits between a peripheral and the buses, managing the device and holding data until it is ready. A device asks for the processor\'s attention by setting an interrupt request on the control bus.', src: 'oxfordaqa-a-level-computer-science-9645-internal-hardware-components-computer-revision-notes' },
    ]),
    // 3.7.2 The processor and its components
    ...sub('computer-organisation-and-architecture', 'the-processor-and-its-components-oxfordaqa-alevel-cs', '3.7.2', [
      { n: 1, f: 'What do the PC, CIR, MAR, MBR and SR hold?', b: 'PC: address of the next instruction. CIR: instruction being decoded or executed. MAR: address for the next memory read or write. MBR: value going to or from memory. SR: condition flags and interrupt-enable state.' },
      { n: 2, f: 'Give the job of the ALU, the control unit, the clock and the general-purpose registers', b: 'ALU: arithmetic and logical operations, including comparisons. Control unit: decodes instructions and sends control signals. Clock: pulses that synchronise the steps. General-purpose registers: hold values being worked on, avoiding slow memory trips.', src: 'oxfordaqa-a-level-computer-science-9645-processor-its-components-revision-notes' },
      { n: 3, f: 'Is clock speed the number of instructions executed per second?', b: 'No. Clock speed is clock pulses (cycles) per second, in hertz, where 1 GHz is 10⁹ pulses per second. One cycle lasts 1 ÷ frequency, so 2.5 GHz gives 0.4 ns.', src: 'oxfordaqa-a-level-computer-science-9645-processor-its-components-revision-notes' },
      { n: 4, f: 'Explain how CMP R0, #10 followed by BLT small works when R0 = 7', b: 'The ALU compares 7 with 10 and the outcome (less than) is recorded as flags in the status register. BLT reads the status register, the condition is met, so the address of small is copied into the PC.', src: 'oxfordaqa-a-level-computer-science-9645-processor-its-components-revision-notes' },
      { n: 5, f: 'Which registers connect to the address bus and the data bus, and what does the CIR feed?', b: 'The MAR holds the address and is linked to the address bus. The MBR holds the data or instruction and is linked to the data bus. The CIR holds the instruction being executed and feeds the control unit.', src: 'oxfordaqa-a-level-computer-science-9645-processor-its-components-revision-notes' },
    ]),
    // 3.7.3 The Fetch-Execute cycle and interrupts
    ...sub('computer-organisation-and-architecture', 'the-fetch-execute-cycle-and-interrupts-oxfordaqa-alevel-cs', '3.7.3', [
      { n: 1, f: 'Describe the fetch stage of the fetch-execute cycle', b: 'The PC is copied to the MAR; the instruction at that address is read into the MBR; the PC is incremented; the MBR is copied to the CIR.' },
      { n: 2, f: 'Which buses are used in the fetch stage?', b: 'The address from the MAR goes out on the address bus, a read signal is sent on the control bus, and the contents of that memory location return on the data bus into the MBR.', src: 'oxfordaqa-a-level-computer-science-9645-fetch-execute-cycle-interrupts-revision-notes' },
      { n: 3, f: 'When does the processor check for an interrupt, and what does it do first?', b: "It finishes the current Fetch-Execute cycle and checks for an interrupt at the end of it. If one is pending, it saves the volatile environment on the stack, then loads the PC with the ISR's address.", src: 'oxfordaqa-a-level-computer-science-9645-fetch-execute-cycle-interrupts-revision-notes' },
      { n: 4, f: 'What is the volatile environment, and why must it be saved?', b: 'The program counter, status register, stack pointer and any other registers the ISR might alter. Without the saved PC the processor could not resume the program, and the other values could be corrupted by the ISR.', src: 'oxfordaqa-a-level-computer-science-9645-fetch-execute-cycle-interrupts-revision-notes' },
      { n: 5, f: 'Program at 500 to 504; interrupt noticed after 502; ISR at 900 to 902. What is the order of execution and the saved PC?', b: 'Order: 500, 501, 502, 900, 901, 902, 503, 504. The saved PC value is 503, because the PC already pointed at the next instruction when the interrupt was noticed.', src: 'oxfordaqa-a-level-computer-science-9645-fetch-execute-cycle-interrupts-revision-notes' },
    ]),
    // 3.7.4 Factors affecting processor performance
    ...sub('computer-organisation-and-architecture', 'factors-affecting-processor-performance-oxfordaqa-alevel-cs', '3.7.4', [
      { n: 1, f: 'Name six factors that affect processor performance', b: 'Number of cores, cache size, clock speed, word length, address bus width and data bus width.' },
      { n: 2, f: 'What is the cycle time of a 1.25 GHz clock?', b: 'Cycle time = 1 ÷ frequency = 1 ÷ (1.25 × 10⁹) s = 0.8 ns.' },
      { n: 3, f: 'How do multiple cores improve performance, and what limits the gain?', b: 'Several instruction streams run at once, so shareable work finishes sooner. Software must be written to use the cores, and sequential steps cannot be shared: a 10 s task with 2 s sequential still takes 4 s on 4 cores.', src: 'oxfordaqa-a-level-computer-science-9645-factors-affecting-processor-performance-revision-notes' },
      { n: 4, f: 'How does a larger cache improve performance?', b: 'More of the needed instructions and data are held close to the processor, so more accesses are cache hits and there are fewer slow trips to main memory. A miss means main memory must be read.', src: 'oxfordaqa-a-level-computer-science-9645-factors-affecting-processor-performance-revision-notes' },
      { n: 5, f: 'Address bus width vs data bus width: what does each change?', b: 'Address bus width sets how many locations can be addressed (2 to the power of the lines, so 32 lines give 4 GiB) but does not speed access. Data bus width sets the bits moved per transfer, so a wider bus needs fewer transfers.', src: 'oxfordaqa-a-level-computer-science-9645-factors-affecting-processor-performance-revision-notes' },
      { n: 6, f: 'How does a longer word length help performance?', b: 'The processor handles more bits as one unit, so larger numbers are handled in one operation. The largest unsigned value is 65,535 with 16 bits and 4,294,967,295 with 32 bits. There is little gain for programs using small values.', src: 'oxfordaqa-a-level-computer-science-9645-factors-affecting-processor-performance-revision-notes' },
    ]),
    // 3.7.5 Secondary storage
    ...sub('computer-organisation-and-architecture', 'secondary-storage-oxfordaqa-alevel-cs', '3.7.5', [
      { n: 1, f: 'How do a hard disk and an SSD store data?', b: 'Hard disk: spinning magnetic platters in tracks and sectors, read and written by a head on a moving arm. SSD: NAND flash cells trap charge, with no moving parts; erased in whole blocks with limited write cycles.' },
      { n: 2, f: 'Why is secondary storage needed, and how does it differ from main memory?', b: 'It keeps programs and files long term. It is non-volatile, larger and cheaper per byte but slower, and the processor cannot read it directly: data is copied to main memory first. Main memory is volatile.', src: 'oxfordaqa-a-level-computer-science-9645-secondary-storage-revision-notes' },
      { n: 3, f: 'What are seek time and rotational latency on a hard disk?', b: 'Seek time is the time for the head to move to the correct track. Rotational latency is the time for the wanted sector to rotate under the head, on average half a revolution: about 4.17 ms at 7,200 rpm.', src: 'oxfordaqa-a-level-computer-science-9645-secondary-storage-revision-notes' },
      { n: 4, f: 'Compare a hard disk and an SSD', b: 'An SSD is faster, silent, uses less power and is more robust because it has no moving parts, but costs more per GB. A hard disk is cheaper per GB, suiting bulk storage and backups.', src: 'oxfordaqa-a-level-computer-science-9645-secondary-storage-revision-notes' },
      { n: 5, f: 'Give two advantages and two disadvantages of cloud storage compared with local storage', b: 'Advantages: reachable from any device with Internet access, capacity is easy to increase, and the provider usually handles backups. Disadvantages: cannot be reached without the Internet, speed limited by bandwidth, recurring fee, and privacy depends on the provider.', src: 'oxfordaqa-a-level-computer-science-9645-secondary-storage-revision-notes' },
    ]),

    // 3.7.6 Logic gates
    ...sub('computer-organisation-and-architecture', 'logic-gates-oxfordaqa-alevel-cs', '3.7.6', [
      { n: 1, f: 'What is the rule for an XOR gate, and how does it differ from OR?', b: 'XOR outputs 1 when the inputs differ and 0 when they are the same. OR outputs 1 unless both inputs are 0, so for inputs 1 and 1, OR gives 1 but XOR gives 0.', src: GATES },
      { n: 2, f: 'When do NAND and NOR output 1?', b: 'NAND is the opposite of AND: it outputs 0 only when both inputs are 1. NOR is the opposite of OR: it outputs 1 only when both inputs are 0.', src: GATES },
      { n: 3, f: 'What are the outputs of a half-adder?', b: 'Sum S = A XOR B and carry C = A AND B. It adds two bits and has no carry in. For A = 1 and B = 1, S = 0 and C = 1.', src: GATES },
      { n: 4, f: 'What is a full-adder made of, and what are its outputs?', b: 'Two half-adders and an OR gate, with inputs A, B and a carry in Cin. S = (A XOR B) XOR Cin and Cout = (A AND B) OR (Cin AND (A XOR B)). Check: the number of 1s in = S + 2 × Cout.', src: GATES },
      { n: 5, f: 'Trace a full-adder for A = 0, B = 1 and Cin = 1', b: 'A XOR B = 1, so S = 1 XOR 1 = 0. A AND B = 0 and Cin AND 1 = 1, so Cout = 0 OR 1 = 1. Check: two 1s in, and 0 + 2 × 1 = 2.', src: GATES },
      { n: 6, f: 'When does the output Q of a D-type flip-flop change?', b: 'Only at the rising clock edge, when Q takes the value of D at that moment. Between edges Q ignores D, which is why the flip-flop is a one-bit memory unit.', src: GATES },
    ]),
    // 3.7.7 Boolean algebra
    ...sub('computer-organisation-and-architecture', 'boolean-algebra-oxfordaqa-alevel-cs', '3.7.7', [
      { n: 1, f: 'State De Morgan\'s two laws', b: 'NOT (A OR B) = (NOT A) AND (NOT B), and NOT (A AND B) = (NOT A) OR (NOT B). Break the bar and change the operator.', src: BOOL },
      { n: 2, f: 'What is the order of precedence of NOT, AND and OR in Boolean expressions?', b: 'NOT first, then AND, then OR; brackets change the order. So A OR B AND C means A OR (B AND C).', src: BOOL },
      { n: 3, f: 'Simplify (A AND B) OR (A AND NOT B)', b: 'Factorise: A AND (B OR NOT B) = A AND 1 = A. The identity used is B OR NOT B = 1.', src: BOOL },
      { n: 4, f: 'Simplify A OR (A AND B), and A OR ((NOT A) AND B)', b: 'Absorption: A OR (A AND B) = A. The listed identity gives A OR ((NOT A) AND B) = A OR B.', src: BOOL },
      { n: 5, f: 'Simplify NOT (A AND NOT B)', b: 'De Morgan gives (NOT A) OR (NOT NOT B). The double negation cancels, so the result is (NOT A) OR B.', src: BOOL },
      { n: 6, f: 'How can NOT and AND be built from NAND gates alone?', b: 'NOT A = A NAND A. A AND B = (A NAND B) NAND (A NAND B). OR can be built too, so NAND is a universal gate.', src: BOOL },
    ]),

    // 8 Machine code and assembly language
    // 3.8.1 Instruction format
    ...sub('machine-code-and-assembly-language', 'instruction-format-oxfordaqa-alevel-cs', '3.8.1', [
      { n: 1, f: 'Opcode vs operand', b: 'The opcode says which operation to perform. The operand is the data it works on: a value, a memory address or a register.' },
      { n: 2, f: 'Why is machine code processor specific?', b: 'It is written for one processor\'s instruction set (all the instructions it can carry out), so it is not generally usable on another processor type.' },
      { n: 3, f: 'Immediate vs direct vs indirect addressing', b: 'Immediate: the operand is the value itself (MOV R0, #12). Direct: the operand is the address or register holding the value (LDR R0, 12). Indirect: a register holds the memory address (LDR R0, [R4]).' },
      { n: 4, f: 'R4 holds 70 and location 70 holds 5. What do LDR R0, [R4] and MOV R0, R4 put in R0?', b: 'LDR R0, [R4] puts 5 in R0 (indirect). MOV R0, R4 puts 70 in R0.' },
      { n: 5, f: 'Machine code vs assembly language', b: 'Machine code is instructions written as binary patterns. Assembly language writes the same instructions as mnemonics, short readable names for opcodes such as ADD and LDR.', src: 'oxfordaqa-a-level-computer-science-9645-instruction-format-revision-notes' },
    ]),
    // 3.8.2 Assembly language programming
    ...sub('machine-code-and-assembly-language', 'assembly-language-programming-oxfordaqa-alevel-cs', '3.8.2', [
      { n: 1, f: 'LDR vs STR', b: 'LDR loads a value from memory into a register. STR stores a value from a register into memory.' },
      { n: 2, f: 'What do ORR, EOR and MVN do?', b: 'ORR is bitwise OR; EOR is bitwise XOR (exclusive OR); MVN is bitwise NOT.' },
      { n: 3, f: 'How do you clear, set and toggle chosen bits?', b: 'Clear: AND with 0s in those positions. Set: ORR with 1s in those positions. Toggle: EOR with 1s in those positions.' },
      { n: 4, f: 'What do LSL and LSR do to a value?', b: 'LSL Rd, Rn, #n shifts left n places, multiplying by 2ⁿ. LSR shifts right n places, dividing by 2ⁿ and losing the remainder. Zeros come in; bits falling off are lost.' },
      { n: 5, f: 'How does CMP work with a conditional branch?', b: 'CMP Rn, operand2 compares the two and sets up the following branch, such as BEQ, BNE, BGT or BLT, whose condition reads "Rn compared with operand2".' },
    ]),

    // 9 Object-oriented and additional programming
    // 3.9.1 Classes, objects and instantiation
    ...sub('object-oriented-and-additional-programming', 'classes-objects-and-instantiation-oxfordaqa-alevel-cs', '3.9.1', [
      { n: 1, f: 'Class vs object', b: 'A class defines the attributes and methods common to a type of object; it is written once. An object is one instance of a class, with its own attribute values.' },
      { n: 2, f: 'What are instantiation and a constructor?', b: 'Instantiation is creating an object from a class. The constructor is called on instantiation and initialises the object to a given state.' },
      { n: 3, f: 'Why use the object-oriented paradigm?', b: 'It models problems as interacting objects, protects data behind methods, lets subclasses reuse tested code, and lets each class be built and tested separately.' },
      { n: 4, f: 'Attribute vs method', b: 'An attribute (property) is a named item of data held by an object. A method is a subroutine in a class that works on the object\'s data.', src: 'oxfordaqa-a-level-computer-science-9645-classes-objects-instantiation-revision-notes' },
      { n: 5, f: 'What does self refer to in a Python method?', b: 'self is the first parameter of a method and refers to the object being worked on, so self.colour means the colour attribute of this particular object.', src: 'oxfordaqa-a-level-computer-science-9645-classes-objects-instantiation-revision-notes' },
    ]),
    // 3.9.2 Encapsulation
    ...sub('object-oriented-and-additional-programming', 'encapsulation-oxfordaqa-alevel-cs', '3.9.2', [
      { n: 1, f: 'What is encapsulation?', b: 'Hiding how a class works and how it represents data from other classes, usually by making attributes private and accessing them through methods.' },
      { n: 2, f: 'Public, private and protected access modifiers', b: 'Public (+): accessible from anywhere. Private (−): the class only. Protected (#): the class and its subclasses.' },
      { n: 3, f: 'How are private and protected members written in Python?', b: 'Private: a double underscore prefix, which triggers name mangling. Protected: a single underscore prefix, which is a convention only.' },
      { n: 4, f: 'Getter vs setter methods', b: 'A getter is a public method that returns the value of an attribute. A setter is a public method that sets an attribute, usually after validating the new value, so data cannot become invalid.', src: 'oxfordaqa-a-level-computer-science-9645-encapsulation-revision-notes' },
      { n: 5, f: 'Give three benefits of encapsulation', b: 'It protects data, because a setter checks values; it hides detail, because other classes use only the public methods; and it allows change, because a class\'s inside can be rewritten without changing the code that uses it.', src: 'oxfordaqa-a-level-computer-science-9645-encapsulation-revision-notes' },
    ]),
    // 3.9.3 Relationships between classes
    ...sub('object-oriented-and-additional-programming', 'relationships-between-classes-oxfordaqa-alevel-cs', '3.9.3', [
      { n: 1, f: 'What are inheritance and overriding?', b: 'Inheritance: one class is a more specialised version of an existing class. Overriding: a base-class method is redefined in a subclass so subclass objects behave differently.' },
      { n: 2, f: 'Inheritance vs association', b: '"Is a more specialised kind of" means inheritance. "Uses" or "has a link to" means association, which is much weaker. A Ward is associated with its Patients; it is not a kind of Patient.' },
      { n: 3, f: 'Public, protected and private members: who can use each in a subclass and in other classes?', b: 'Public: the subclass and other classes. Protected: the subclass but not other classes. Private: neither the subclass nor other classes. Protected lets subclasses use base-class members while hiding them from the rest.', src: 'oxfordaqa-a-level-computer-science-9645-relationships-between-classes-revision-notes' },
      { n: 4, f: 'A Teacher subclass overrides monthly_pay from Staff. What does super().__init__(name, base_pay) do, and what does the override change?', b: 'super().__init__ sets up the inherited attributes through the base class constructor. The overriding method redefines monthly_pay, so a Teacher object uses its own version, e.g. adding 200 to the base pay, giving 2600 for a base pay of 2400.', src: 'oxfordaqa-a-level-computer-science-9645-relationships-between-classes-revision-notes' },
      { n: 5, f: 'How is association written in code, and what is the effect of sharing an object?', b: 'One object holds references to others, e.g. a Team with a players list. The same Player object can be referred to from several places, so a change to the player is seen by every object that refers to it.', src: 'oxfordaqa-a-level-computer-science-9645-relationships-between-classes-revision-notes' },
    ]),

    // 3.9.4 Additional programming
    ...sub('object-oriented-and-additional-programming', 'additional-programming-oxfordaqa-alevel-cs', '3.9.4', [
      { n: 1, f: 'What do the file modes "r", "w" and "a" do?', b: '"r" reads from the start (an error if the file is missing). "w" writes and erases the existing contents. "a" adds to the end. Both "w" and "a" create the file if it is missing.', src: ADDP },
      { n: 2, f: 'How do you read a file of whole numbers, one per line, and total them?', b: 'Open it with "with open(name, mode) as f", loop over the lines, and add int(line.strip()) to a total. strip removes the newline; everything read is a string until you convert it.', src: ADDP },
      { n: 3, f: 'How do you write a list of numbers to a text file, one per line?', b: 'Open with "w" and write str(item) followed by a newline character for each item. write does not add a newline, and only strings can be written.', src: ADDP },
      { n: 4, f: 'In a recursive factorial subroutine, which part is the base case?', b: 'The case that returns without calling itself: if n ≤ 1 return 1. The recursive case returns n × factorial(n − 1). factorial(4) = 24.', src: ADDP },
      { n: 5, f: 'Trace sum_digits(4821), which adds the digits of a number recursively', b: 'Calls go down: 4821, 482, 48, 4 (base case, returns 4). Returns come back up: 8 + 4 = 12, then 2 + 12 = 14, then 1 + 14 = 15.', src: ADDP },
      { n: 6, f: 'Trace gcd(48, 18), where gcd(a, b) calls gcd(b, a MOD b) until b is 0', b: 'gcd(48, 18) calls gcd(18, 12), then gcd(12, 6), then gcd(6, 0). That is the base case and returns 6, so the answer is 6.', src: ADDP },
    ]),

    // 10 Advanced data structures
    // 3.10.1 Graphs
    ...sub('advanced-data-structures', 'graphs-oxfordaqa-alevel-cs', '3.10.1', [
      { n: 1, f: 'Directed vs undirected vs weighted graphs', b: 'Undirected: edges work both ways. Directed: each edge points one way. Weighted: each edge has a value such as distance, time or cost.' },
      { n: 2, f: 'When is an adjacency matrix better than an adjacency list?', b: 'Matrix: when the graph is dense, or edges are often added, removed or tested. List: when the graph is sparse (few edges relative to vertices), as it stores only each vertex\'s neighbours.' },
      { n: 3, f: 'How do adjacency matrices represent unweighted, weighted, undirected and directed graphs?', b: 'An n × n table. Unweighted: 1 for an edge, 0 for none. Weighted: the weight, with a marker such as ∞ for no edge. Undirected: symmetric. Directed: row is from, column is to, usually not symmetric.', src: 'oxfordaqa-a-level-computer-science-9645-graphs-revision-notes' },
      { n: 4, f: 'Directed weighted edges P→Q (4), P→R (2), Q→S (5), R→Q (1), R→S (8). What is the cheapest route P to S?', b: 'P→R→Q→S costs 2 + 1 + 5 = 8, which is less than P→Q→S at 4 + 5 = 9 and P→R→S at 2 + 8 = 10. The cost of a path is the sum of its weights.', src: 'oxfordaqa-a-level-computer-science-9645-graphs-revision-notes' },
      { n: 5, f: 'A graph has 1,000 vertices and 2,000 undirected edges. Compare the space for a matrix and a list', b: 'The matrix needs 1,000 × 1,000 = 1,000,000 cells. The adjacency list needs about n + 2e = 5,000 entries. The graph is sparse, so a list is far more economical.', src: 'oxfordaqa-a-level-computer-science-9645-graphs-revision-notes' },
    ]),
    // 3.10.2 Trees
    ...sub('advanced-data-structures', 'trees-oxfordaqa-alevel-cs', '3.10.2', [
      { n: 1, f: 'What is a tree, and what is a rooted tree?', b: 'A tree is a connected, undirected graph with no cycles; it does not need a root. A rooted tree has one vertex designated as the root, giving parent-child relationships.' },
      { n: 2, f: 'What is a binary search tree?', b: 'A binary tree (each node has at most two children) in which, at every node, smaller values are in the left subtree and larger values in the right subtree.' },
      { n: 3, f: 'How many edges does a tree with n vertices have, and what else is true of every tree?', b: 'n − 1 edges, with exactly one path between any two vertices. Removing an edge disconnects a tree and adding one makes a cycle, so a connected graph with n vertices and n edges is not a tree.', src: 'oxfordaqa-a-level-computer-science-9645-trees-revision-notes' },
      { n: 4, f: 'How do you insert into and search a binary search tree, and how fast is it?', b: 'Start at the root, go left if the value is smaller and right if larger, until found or an empty place is reached (insert there). A balanced tree needs about log₂ n comparisons, but values inserted in order form a chain, as slow as a list.', src: 'oxfordaqa-a-level-computer-science-9645-trees-revision-notes' },
      { n: 5, f: 'A tree has root 40, left child 25, and 45 as the right child of 25. Is it a valid BST?', b: 'No. 45 is in the left subtree of 40 but is larger than 40. Checking a node only against its own children is not enough: every value in the left subtree must be smaller and every value in the right subtree larger.', src: 'oxfordaqa-a-level-computer-science-9645-trees-revision-notes' },
    ]),
    // 3.10.3 Hash tables
    ...sub('advanced-data-structures', 'hash-tables-oxfordaqa-alevel-cs', '3.10.3', [
      { n: 1, f: 'What makes a good hash function?', b: 'It spreads records evenly across the table and is quick to compute. Using key MOD size keeps the result in the range 0 to size − 1.' },
      { n: 2, f: 'What is a collision, and how does rehashing deal with it?', b: 'A collision is when two keys produce the same hash. Rehashing (the specification\'s method) stores the second record in the next available position.' },
      { n: 3, f: 'Hash table vs array searched by key', b: 'A hash table calculates a record\'s position from its key, so no search is needed and inserting needs no shifting; but it needs spare space and records are not in key order. An array can be kept in order but must be searched.' },
      { n: 4, f: 'Hash the key cat into a 7-slot table by summing character codes', b: '99 + 97 + 116 = 312, and 312 MOD 7 = 4, so cat goes in slot 4. A weakness of summing codes: anagrams such as tea, eat and ate share a total and collide.', src: 'oxfordaqa-a-level-computer-science-9645-hash-tables-revision-notes' },
      { n: 5, f: 'Why must a hash function always give the same result for the same key?', b: 'So the record can be found again: a look-up recalculates the hash of the key and goes straight to that slot, checking the following slots if rehashing moved the record.', src: 'oxfordaqa-a-level-computer-science-9645-hash-tables-revision-notes' },
    ]),
    // 3.10.4 Priority Queues
    ...sub('advanced-data-structures', 'priority-queues-oxfordaqa-alevel-cs', '3.10.4', [
      { n: 1, f: 'What is a priority queue?', b: 'A queue in which each item has a priority: items are removed in priority order, and items of equal priority leave in arrival order. Used in Dijkstra\'s algorithm and job scheduling.' },
      { n: 2, f: 'How does a priority queue differ from an ordinary queue when removing items?', b: 'An ordinary queue removes the oldest item. A priority queue removes the item with the highest priority, and among equal priorities the oldest of them first.', src: 'oxfordaqa-a-level-computer-science-9645-priority-queues-revision-notes' },
      { n: 3, f: 'Compare the ordered-array and unordered-array designs of a priority queue', b: 'Ordered: enqueue finds the place, shifts items right and inserts, while dequeue takes index 0. Unordered: enqueue adds at the next free place, while dequeue scans for the highest priority. Choose by whether adding or removing is more frequent.', src: 'oxfordaqa-a-level-computer-science-9645-priority-queues-revision-notes' },
      { n: 4, f: 'How do you test an array-based priority queue for empty and full?', b: 'Empty when count is 0 and full when count equals the capacity (the array length). Test before each operation: refuse a dequeue from an empty queue and an enqueue into a full one.', src: 'oxfordaqa-a-level-computer-science-9645-priority-queues-revision-notes' },
      { n: 5, f: 'Give situations in which a priority queue is appropriate', b: "Operating system scheduling (urgent processes first), emergency triage (most serious patient first), a print queue with urgent jobs, interrupt handling, and Dijkstra's algorithm, where the next vertex has the smallest distance so far.", src: 'oxfordaqa-a-level-computer-science-9645-priority-queues-revision-notes' },
    ]),
    // 3.10.5 Dictionaries
    ...sub('advanced-data-structures', 'dictionaries-oxfordaqa-alevel-cs', '3.10.5', [
      { n: 1, f: 'What is a dictionary?', b: 'A collection of key-value pairs in which each value is accessed by its key, e.g. a look-up table.' },
      { n: 2, f: 'What is the difference between d["z"] and d.get("z") in Python when the key is missing?', b: 'd["z"] raises a KeyError. d.get("z") returns None, or a default if one is given, e.g. d.get("z", 0) returns 0. get is the safe way to read a key that may be absent.', src: 'oxfordaqa-a-level-computer-science-9645-dictionaries-revision-notes' },
      { n: 3, f: 'Must keys be unique in a dictionary, and what does "a" in d test?', b: 'Keys must be unique; assigning to an existing key replaces its value, and different keys may share a value. The in operator tests keys, not values.', src: 'oxfordaqa-a-level-computer-science-9645-dictionaries-revision-notes' },
      { n: 4, f: 'What does counts[ch] = counts.get(ch, 0) + 1 give when looping over "banana"?', b: "The dictionary {'b': 1, 'a': 3, 'n': 2}. Each new letter starts at 0 through get's default and is then increased by 1 every time it appears.", src: 'oxfordaqa-a-level-computer-science-9645-dictionaries-revision-notes' },
      { n: 5, f: 'When should you use a dictionary rather than a list?', b: 'When items are found by a meaningful key such as a word, a code or a sparse number, or when you need to test whether a key exists. Use a list when items are found by position or must keep an order.', src: 'oxfordaqa-a-level-computer-science-9645-dictionaries-revision-notes' },
    ]),

    // 11 Advanced algorithms
    // 3.11.1 Graph algorithms
    ...sub('advanced-algorithms', 'graph-algorithms-oxfordaqa-alevel-cs', '3.11.1', [
      { n: 1, f: 'Breadth-first vs depth-first search', b: 'BFS visits vertices layer by layer outwards using a queue, and finds the fewest-edge path in an unweighted graph. DFS follows one branch as far as possible then backtracks, using a stack or recursion, e.g. to navigate a maze.' },
      { n: 2, f: 'What does Dijkstra\'s algorithm find?', b: 'The shortest (lowest total weight) route from one vertex to all others in a weighted graph. At each step the unvisited vertex with the smallest total distance is picked and its distance becomes final.' },
      { n: 3, f: 'Why is BFS not used for shortest routes in a weighted graph?', b: 'BFS counts edges and ignores weights, so a route with fewer edges can still cost more.' },
      { n: 4, f: 'Give two applications of Dijkstra\'s algorithm', b: 'Satellite navigation and route planners, and routing data across networks (link-state protocols such as OSPF).' },
      { n: 5, f: 'In code, how do the loop versions of BFS and DFS differ?', b: 'BFS removes from the front of the collection (a queue, e.g. popleft), while DFS removes from the end (a stack, e.g. pop).' },
    ]),
    // 3.11.2 Tree algorithms
    ...sub('advanced-algorithms', 'tree-algorithms-oxfordaqa-alevel-cs', '3.11.2', [
      { n: 1, f: 'Pre-order, in-order and post-order traversal', b: 'Pre-order: node, left, right. In-order: left, node, right. Post-order: left, right, node.' },
      { n: 2, f: 'What is each binary tree traversal used for?', b: 'Pre-order: copying a tree; prefix expressions. In-order: outputting a BST in ascending order. Post-order: postfix expressions; emptying a tree.' },
      { n: 3, f: 'What is an expression tree?', b: 'A binary tree with operators at the internal nodes and operands at the leaves. Pre-order gives prefix notation and post-order gives postfix; neither needs brackets.' },
      { n: 4, f: 'What is the binary search tree property?', b: 'At every node, values in the left subtree are smaller than the node and values in the right subtree are larger. New values are inserted by following this rule down from the root.', src: 'oxfordaqa-a-level-computer-science-9645-tree-algorithms-revision-notes' },
      { n: 5, f: 'Which item is output first and last in each traversal?', b: 'Pre-order: first the root, last the last leaf on the right. In-order: first the leftmost node, last the rightmost node. Post-order: first the leftmost leaf, last the root.', src: 'oxfordaqa-a-level-computer-science-9645-tree-algorithms-revision-notes' },
    ]),

    // 12 Functional programming
    // 3.12.1 The functional programming paradigm
    ...sub('functional-programming', 'the-functional-programming-paradigm-oxfordaqa-alevel-cs', '3.12.1', [
      { n: 1, f: 'What do f: A → B, the domain and the co-domain mean?', b: 'f takes arguments of type A and returns results of type B. The domain (A) is the set inputs come from; the co-domain (B) is the set outputs come from, though not every member has to be output.' },
      { n: 2, f: 'What is a first-class object?', b: 'A value that may appear in expressions, be assigned to a variable, be passed as an argument and be returned from a function call. In functional languages, functions are first-class objects.' },
      { n: 3, f: 'What is function composition g ∘ f?', b: 'It combines f: A → B and g: B → C into one function of type A → C, with f applied first. The co-domain of f must match the domain of g.' },
      { n: 4, f: 'Name the number sets ℕ, ℤ, ℚ and ℝ', b: 'ℕ: natural numbers 0, 1, 2, ... (zero included). ℤ: integers. ℚ: rational numbers p/q with integers p and q. ℝ: real numbers, including π and √2.' },
      { n: 5, f: 'What is function application, and what is the type of a function with several arguments?', b: 'Function application is giving a function particular inputs, e.g. add 3 4. With several arguments the domain is a Cartesian product, so add has type ℤ × ℤ → ℤ.', src: 'oxfordaqa-a-level-computer-science-9645-functional-programming-paradigm-revision-notes' },
    ]),
    // 3.12.2 Writing functional programs
    ...sub('functional-programming', 'writing-functional-programs-oxfordaqa-alevel-cs', '3.12.2', [
      { n: 1, f: 'What is a higher-order function?', b: 'A function that takes a function as an argument, returns a function, or both, e.g. map, filter and fold.' },
      { n: 2, f: 'What do map, filter and fold do?', b: 'map applies a function to every element of a list. filter keeps the elements for which a condition is true. fold (foldl or foldr) combines the elements into one value, starting from a given value.' },
      { n: 3, f: 'How does Haskell choose which equation of a function to use?', b: 'By pattern matching: it tries the equations from top to bottom and uses the first pattern that fits, such as 0, [], a name, (x:xs) for any non-empty list or [x] for a one-item list.' },
      { n: 4, f: 'How is a function applied in Haskell, and how is whole-number division written?', b: 'Arguments follow the name with spaces and no brackets or commas, e.g. name 7 2. div and mod are written between back-quotes: 17 div 5 = 3 and 17 mod 5 = 2.' },
      { n: 5, f: 'What is a section in Haskell?', b: 'An operator with one argument supplied in brackets, such as (* 3), used as a function. For example, map (* 3) [1, 2, 3] gives [3, 6, 9].', src: 'oxfordaqa-a-level-computer-science-9645-writing-functional-programs-revision-notes' },
    ]),
    // 3.12.3 Lists in functional programming
    ...sub('functional-programming', 'lists-in-functional-programming-oxfordaqa-alevel-cs', '3.12.3', [
      { n: 1, f: 'What do head, tail and null return for the list [5, 2]?', b: 'head gives 5 (the first element). tail gives [2] (the rest, always a list). null gives False (the list is not empty).' },
      { n: 2, f: 'When do you use : and when ++ in Haskell?', b: ': joins an item to the front of a list, so 0 : [1,2] is [0,1,2]. ++ joins two lists, so [1,2] ++ [3] is [1,2,3]. To add an item at the end, wrap it in a list first.', src: 'oxfordaqa-a-level-computer-science-9645-lists-in-functional-programming-revision-notes' },
      { n: 3, f: 'What is the tail of [9], and what happens with head [] or tail []?', b: 'The tail of [9] is [] because a tail is always a list, even with one item or none. head [] and tail [] have no valid result, so test with null first.', src: 'oxfordaqa-a-level-computer-science-9645-lists-in-functional-programming-revision-notes' },
      { n: 4, f: 'What does the pattern (x:xs) mean in a recursive list function?', b: 'x names the head and xs names the tail. The function has a base case for the empty list [] (or [x]) and a recursive case on xs, which is shorter, so the recursion finishes. The brackets are required.', src: 'oxfordaqa-a-level-computer-science-9645-lists-in-functional-programming-revision-notes' },
      { n: 5, f: 'Given total [] = 0 and total (x:xs) = x + total xs, what is total [8, 3, 2]?', b: 'It evaluates as 8 + (3 + (2 + 0)) = 13. Each call adds the head to the total of the tail until the empty list returns the base case 0.', src: 'oxfordaqa-a-level-computer-science-9645-lists-in-functional-programming-revision-notes' },
    ]),

    // 13 Theory of computation
    // 3.13.1 Finite state machines (FSMs)
    ...sub('theory-of-computation-9645', 'finite-state-machines-fsms-oxfordaqa-alevel-cs', '3.13.1', [
      { n: 1, f: 'What is a finite state machine?', b: 'A machine with a fixed number of states that changes state as it reads each input symbol. Without output, the input is accepted if it ends in an accepting state.' },
      { n: 2, f: 'What is a Mealy machine?', b: 'An FSM with output, in which each output is produced on a transition; arcs are labelled input / output.' },
      { n: 3, f: 'An FSM accepts strings ending in ab, with S2 accepting. Is aabb accepted?', b: 'No. The path is S0, S1, S1, S2, S0. It visits S2 on the way but finishes in S0. Only the last state matters: a string is accepted if the machine ends in an accepting state.', src: 'oxfordaqa-a-level-computer-science-9645-finite-state-machines-revision-notes' },
      { n: 4, f: 'A Mealy machine outputs 1 when a 1 directly follows another 1. What is the output for the input 0110111?', b: 'The output is 0010011. The output string is always the same length as the input, and the state path has one more entry than the input has symbols.', src: 'oxfordaqa-a-level-computer-science-9645-finite-state-machines-revision-notes' },
      { n: 5, f: 'An FSM has S0 (start and accepting) and S1, and each input 1 switches state. Which of 1001, 111 and the empty string are accepted?', b: 'The machine accepts an even number of 1s. 1001 ends in S0 and is accepted, 111 ends in S1 and is rejected, and the empty string is accepted because S0 is both the start and an accepting state.', src: 'oxfordaqa-a-level-computer-science-9645-finite-state-machines-revision-notes' },
    ]),
    // 3.13.2 Regular expressions and regular languages
    ...sub('theory-of-computation-9645', 'regular-expressions-and-regular-languages-oxfordaqa-alevel-cs', '3.13.2', [
      { n: 1, f: 'What do *, +, ? and | mean in a regular expression?', b: '* means 0 or more repetitions; + means 1 or more; ? means 0 or 1 (optional); | means alternation (or). Brackets group a regular expression.' },
      { n: 2, f: 'Does k(o|i)+t match kt, kot and koit?', b: 'It matches kot and koit, but not kt, because + needs at least one o or i.' },
      { n: 3, f: 'What is a regular language?', b: 'A language that can be represented by a regular expression (equivalently, accepted by an FSM).' },
      { n: 4, f: 'What does a character class such as [CH] or [A-Z] match?', b: 'Exactly one character from the set or range in the square brackets. [CH]at matches Cat and Hat but not Bat or CHat; [A-Z] matches any single capital letter.', src: 'oxfordaqa-a-level-computer-science-9645-regular-expressions-regular-languages-revision-notes' },
      { n: 5, f: 'How are regular expressions and FSMs related?', b: 'For every regular expression there is an FSM that accepts exactly the strings it matches, and the language of an FSM can be written as a regular expression. You may be asked to convert either way.', src: 'oxfordaqa-a-level-computer-science-9645-regular-expressions-regular-languages-revision-notes' },
    ]),
    // 3.13.3 Turing machines
    ...sub('theory-of-computation-9645', 'turing-machines-oxfordaqa-alevel-cs', '3.13.3', [
      { n: 1, f: 'What are the parts of a Turing machine?', b: 'A finite set of states (one start state; halting states have no outgoing transitions), a finite alphabet, a tape infinite in one direction divided into squares, and a read-write head that moves one square at a time.' },
      { n: 2, f: 'What is a universal Turing machine, and why is it important?', b: 'A Turing machine that can simulate any other, with the other machine\'s description and input stored on its tape. It shows one machine can run any program held as data, and Turing machines define what is computable.' },
      { n: 3, f: 'Interpret δ(S0, 1) = (S0, 1, R) and show how it appears in a state transition diagram', b: 'In state S0 reading 1, write 1, move right and stay in S0. In a diagram it is one arc from S0 to S0 labelled 1 / 1, R. One rule is one arc, and the two forms are equivalent.', src: 'oxfordaqa-a-level-computer-science-9645-turing-machines-revision-notes' },
      { n: 4, f: 'With δ(S0, 1) = (S0, 1, R) and δ(S0, blank) = (SH, 1, R), what does the machine do to the input 111?', b: 'It moves right over each 1, leaving it unchanged, then writes a 1 on the first blank and halts. The tape becomes 1111 in 4 steps: a unary increment.', src: 'oxfordaqa-a-level-computer-science-9645-turing-machines-revision-notes' },
      { n: 5, f: 'A Turing machine has δ(S0,0) = (S0,1,R), δ(S0,1) = (S0,0,R) and δ(S0,blank) = (SH,blank,R). What does it do to 1011?', b: 'It flips every bit, turning 1011 into 0100, then halts on the blank. It takes 5 steps, one for each symbol plus one for the blank.', src: 'oxfordaqa-a-level-computer-science-9645-turing-machines-revision-notes' },
    ]),
    // 3.13.4 Backus-Naur Form (BNF) and syntax diagrams
    ...sub('theory-of-computation-9645', 'backus-naur-form-bnf-and-syntax-diagrams-oxfordaqa-alevel-cs', '3.13.4', [
      { n: 1, f: 'What is BNF used for?', b: 'Backus-Naur form is a notation of production rules for defining the syntax of a language.' },
      { n: 2, f: 'In BNF, what do ::=, | and angle brackets mean, and what are terminals?', b: '::= means is defined as, | separates alternatives, and ⟨name⟩ in angle brackets is a non-terminal standing for a set of strings. Terminals are the symbols that appear in the final string.', src: 'oxfordaqa-a-level-computer-science-9645-backus-naur-form-syntax-diagrams-revision-notes' },
      { n: 3, f: 'With ⟨hour⟩ ::= 0⟨digit⟩ | 1⟨digit⟩ | 2⟨low⟩ and ⟨low⟩ ::= 0 | 1 | 2 | 3, why are 24:00 and 7:30 invalid?', b: '24:00 is invalid because after 2 the rule allows only 0 to 3 in the hour. 7:30 is invalid because the hour rule needs two digits. Split the string into the parts the rules name and test each.', src: 'oxfordaqa-a-level-computer-science-9645-backus-naur-form-syntax-diagrams-revision-notes' },
      { n: 4, f: 'How does BNF express repetition, e.g. an unsigned integer?', b: "By recursion: ⟨unsigned⟩ ::= ⟨digit⟩ | ⟨digit⟩⟨unsigned⟩. The alternative that does not use the rule's own name is the base case, and the alternative that does is the recursive case.", src: 'oxfordaqa-a-level-computer-science-9645-backus-naur-form-syntax-diagrams-revision-notes' },
      { n: 5, f: 'Why can BNF describe some languages that regular expressions cannot?', b: 'Recursive rules can match nested or balanced structure, such as palindromes, strings with equal numbers of certain characters, and brackets nested to any depth. Regular expressions cannot count or match nesting.', src: 'oxfordaqa-a-level-computer-science-9645-backus-naur-form-syntax-diagrams-revision-notes' },
      { n: 6, f: 'How are BNF features shown in a syntax diagram?', b: 'Terminals are rounded boxes and non-terminals rectangular boxes. Alternatives are separate routes, items in sequence are boxes along a route, and recursion is a loop back. A string is valid if a route from entry to exit uses its symbols in order.', src: 'oxfordaqa-a-level-computer-science-9645-backus-naur-form-syntax-diagrams-revision-notes' },
    ]),
    // 3.13.5 Classification of algorithms
    ...sub('theory-of-computation-9645', 'classification-of-algorithms-oxfordaqa-alevel-cs', '3.13.5', [
      { n: 1, f: 'Tractable vs intractable problems', b: 'A tractable problem has a polynomial (or less) time solution. An intractable problem has no polynomial time solution, so heuristics may be used to find an acceptable answer.' },
      { n: 2, f: 'What is the halting problem?', b: 'The unsolvable problem of determining, without running it, whether a program will eventually stop for a given input. It shows some problems cannot be solved by any algorithm.' },
      { n: 3, f: 'What does doubling n do to an O(1), O(log n), O(n), O(n²) and O(2ⁿ) algorithm?', b: 'O(1): nothing. O(log n): adds one step. O(n): doubles the time. O(n²): multiplies it by 4. O(2ⁿ): squares the time.', src: 'oxfordaqa-a-level-computer-science-9645-classification-of-algorithms-revision-notes' },
      { n: 4, f: 'Give the best and worst cases of bubble sort and merge sort, with the worst-case comparisons of a bubble sort on 8 items', b: 'Bubble sort: O(n) best (stop-early flag, sorted list), O(n²) worst, n(n − 1)/2 = 28 comparisons for n = 8. Merge sort: O(n log n) in both best and worst cases.', src: 'oxfordaqa-a-level-computer-science-9645-classification-of-algorithms-revision-notes' },
      { n: 5, f: 'Why is visiting k shops by checking every order intractable, and what does a heuristic do?', b: 'There are k! routes (10! = 3,628,800), which grows faster than any polynomial. A heuristic uses rules or knowledge about the problem domain to find an approximate, non-optimal solution in acceptable time.', src: 'oxfordaqa-a-level-computer-science-9645-classification-of-algorithms-revision-notes' },
    ]),

    // 14 Networking and cyber security
    // 3.14.1 Communications
    ...sub('networking-and-cyber-security', 'communications-oxfordaqa-alevel-cs', '3.14.1', [
      { n: 1, f: 'Synchronous vs asynchronous transmission', b: 'Synchronous: a continuous data stream with sender and receiver clocks kept in step by a timing signal. Asynchronous: characters sent individually, framed by start and stop bits.' },
      { n: 2, f: 'Baud rate vs bit rate', b: 'Baud rate is the number of signal changes per second. Bit rate is the number of bits transmitted per second; it can be higher than the baud rate if each signal change carries more than one bit.' },
      { n: 3, f: 'Why is serial transmission better than parallel over long distances?', b: 'There is no skew between bits, no crosstalk between neighbouring wires, and the cable is cheaper with fewer conductors.' },
      { n: 4, f: 'What do start and stop bits do in asynchronous transmission?', b: 'There is no shared clock, so each byte is framed: the start bit tells the receiver a byte is arriving and lets it synchronise its timing, and the stop bit marks the end of the byte.', src: 'oxfordaqa-a-level-computer-science-9645-communications-revision-notes' },
      { n: 5, f: 'Bandwidth vs latency', b: 'Bandwidth is the range of frequencies a channel can carry; it sets the capacity, and bit rate is directly proportional to it. Latency is the delay between sending data and its arrival.', src: 'oxfordaqa-a-level-computer-science-9645-communications-revision-notes' },
    ]),
    // 3.14.2 Networking
    ...sub('networking-and-cyber-security', 'networking-oxfordaqa-alevel-cs', '3.14.2', [
      { n: 1, f: 'Peer-to-peer vs client-server networks', b: 'Peer-to-peer: all computers equal; cheap with no dedicated server, but no central control. Client-server: servers provide services that clients request; central backups, security and user management, but server cost and a single point of failure.' },
      { n: 2, f: 'Thin client vs thick client', b: 'Thin client: processing and storage mostly on the server; cheap terminals, but a fast, reliable network is essential. Thick client: processing and storage on the local machine; lighter network load, but each machine is maintained separately.' },
      { n: 3, f: 'How does CSMA/CA with RTS/CTS work?', b: 'The sender transmits a Request to Send to the access point, which broadcasts Clear to Send; all other stations stay quiet while the data frame is sent and acknowledged. It solves the hidden-node problem.' },
      { n: 4, f: 'How can a wireless network be secured?', b: 'Use WPA2 encryption, disable SSID broadcast, and use a MAC address allow list.' },
      { n: 5, f: 'How does CSMA/CD work on a wired network?', b: 'A host listens until the medium is idle, then transmits. If it detects a collision it stops, sends a jam signal, and each host waits a random time before trying again.', src: 'oxfordaqa-a-level-computer-science-9645-networking-revision-notes' },
    ]),
    // 3.14.3 The Internet
    ...sub('networking-and-cyber-security', 'the-internet-oxfordaqa-alevel-cs', '3.14.3', [
      { n: 1, f: 'What does a packet contain, and what does time to live do?', b: 'Source and destination addresses, sequence number, time to live, payload and error detection data. TTL is reduced by 1 at each router and the packet is discarded at 0.' },
      { n: 2, f: 'Describe packet switching in four steps', b: 'Split the message into numbered packets and send each separately. Routers forward each one, so packets may take different routes and arrive out of order. The receiver reorders them by sequence number and asks for missing packets.', src: 'oxfordaqa-a-level-computer-science-9645-internet-revision-notes' },
      { n: 3, f: 'How does a router decide where to send a packet?', b: "It holds a routing table giving the next hop for each group of destinations and reads the packet's destination address. Each router decides locally without knowing the whole route, and tables are updated to avoid failed or busy links.", src: 'oxfordaqa-a-level-computer-science-9645-internet-revision-notes' },
      { n: 4, f: 'Split https://www.library.example.org/books/fiction.html into protocol, FQDN, domain name and path', b: 'Protocol: https. FQDN: www.library.example.org. Domain name: example.org. Path: /books/fiction.html. Domain names are hierarchical, read right to left: top-level domain org, then example, then subdomain library, then host www.', src: 'oxfordaqa-a-level-computer-science-9645-internet-revision-notes' },
      { n: 5, f: 'Put the steps of a DNS look-up in order', b: "The browser checks its cache, then asks the local DNS server. That asks a root server, which points to the top-level domain server, then to the domain's own server, which returns the IP address. The local server caches it.", src: 'oxfordaqa-a-level-computer-science-9645-internet-revision-notes' },
      { n: 6, f: 'What do Internet registries do, and why are they needed?', b: 'They allocate blocks of IP addresses and register domain names, and keep the records DNS relies on. They are needed because every address and name must be unique.', src: 'oxfordaqa-a-level-computer-science-9645-internet-revision-notes' },
    ]),

    // 3.14.4 The Transmission Control Protocol/Internet Protocol
    ...sub('networking-and-cyber-security', 'the-transmission-control-protocol-internet-protocol-oxfordaqa-alevel-cs', '3.14.4', [
      { n: 1, f: 'Name the four layers of the TCP/IP stack, top to bottom, and the job of each', b: 'Application: protocols such as HTTP and SMTP. Transport: splits data into segments and uses ports. Internet: sends packets between networks by IP address. Link: sends frames on the local network by MAC address.', src: TCP },
      { n: 2, f: 'What is a socket?', b: 'An IP address combined with a port number, such as 203.0.113.8:443. It identifies one end of a connection, so one computer can hold many connections at once.', src: TCP },
      { n: 3, f: 'Which addresses stay the same and which change as a packet crosses the Internet?', b: 'IP addresses stay the same end to end. MAC addresses change at each hop, because they are used for delivery on the local network only.', src: TCP },
      { n: 4, f: 'SMTP, POP3 and IMAP: what does each do?', b: 'SMTP sends email. POP3 retrieves it, usually downloading it and removing it from the server. IMAP retrieves it but leaves messages on the server, so every device has the same view.', src: TCP },
      { n: 5, f: 'Find the network identifier of 192.168.14.77 with subnet mask 255.255.255.192', b: 'AND each octet with the mask: 77 AND 192 = 64, so the network identifier is 192.168.14.64. The mask leaves 6 host bits, so 2⁶ − 2 = 62 usable hosts.', src: TCP },
      { n: 6, f: 'What is the purpose of DHCP, and what are its four steps?', b: 'It gives a device an IP address and network settings automatically. The device broadcasts discover, the server sends an offer, the device sends a request, and the server sends an acknowledgement; the address is leased.', src: TCP },
      { n: 7, f: 'IPv4 vs IPv6: how long is each address, and why was IPv6 introduced?', b: 'IPv4 uses 32 bits (four decimal numbers); IPv6 uses 128 bits (eight groups of four hex digits). IPv6 was introduced because IPv4 addresses ran out as more devices connected.', src: TCP },
    ]),
    // 3.14.5 Cyber security
    ...sub('networking-and-cyber-security', 'cyber-security-oxfordaqa-alevel-cs', '3.14.5', [
      { n: 1, f: 'Name the three firewall techniques and what each checks', b: 'Packet filtering judges each packet alone from its address, port and protocol. A proxy server makes requests on the client\'s behalf and hides internal addresses. Stateful inspection tracks connections and allows only packets that fit one.', src: CYB },
      { n: 2, f: 'Symmetric vs asymmetric encryption', b: 'Symmetric: one shared secret key; fast, but the key must be shared securely. Asymmetric: a public and private key pair; slower, but no secret key has to be shared.', src: CYB },
      { n: 3, f: 'Which key encrypts a secret message to Sam, and which key signs a message?', b: 'Encrypt with Sam\'s public key; only Sam\'s private key can decrypt. To sign, encrypt the hash with your own private key; anyone can check it with your public key.', src: CYB },
      { n: 4, f: 'How does a digital signature prove origin and integrity?', b: 'The sender hashes the message and encrypts the hash with their private key. The receiver decrypts it with the public key, hashes the message and compares. A match shows the sender is genuine and the message is unchanged.', src: CYB },
      { n: 5, f: 'What does a digital certificate contain, and who signs it?', b: 'The owner\'s name or domain, their public key, validity dates and the CA\'s signature. A certificate authority checks the owner\'s identity, then signs the certificate to link the public key to that identity.', src: CYB },
      { n: 6, f: 'Virus vs worm vs trojan', b: 'Virus: attaches to a file and spreads when it is run or shared. Worm: a standalone program that copies itself across networks without user action. Trojan: disguised as legitimate software and installed by the user; it does not self-replicate.', src: CYB },
      { n: 7, f: 'How does HTTPS use both kinds of encryption (key exchange)?', b: 'Asymmetric encryption is used to exchange a symmetric key securely. The faster symmetric key then encrypts the data for the rest of the session.', src: CYB },
    ]),

    // 15 Databases
    // 3.15.1 Relational databases
    ...sub('databases-9645', 'relational-databases-oxfordaqa-alevel-cs', '3.15.1', [
      { n: 1, f: 'What is a relational database?', b: 'Data held in separate tables, one per entity type, linked by common key fields.' },
      { n: 2, f: 'Primary key, composite primary key and foreign key', b: 'Primary key: attribute(s) that uniquely identify each record. Composite key: two or more attributes combined. Foreign key: a field matching another table\'s primary key, linking the two tables.' },
      { n: 3, f: 'How is a many-to-many relationship resolved?', b: 'By adding a link entity between the two, giving two one-to-many relationships, e.g. Climber and Route linked by Ascent.' },
      { n: 4, f: 'Why normalise a database?', b: 'Every fact is stored in one place, so redundant copies disappear, data stays consistent, less storage is used, and update, insertion and deletion problems are avoided.' },
      { n: 5, f: 'Give the SQL patterns for UPDATE, INSERT and DELETE', b: 'UPDATE table SET field = value WHERE condition\nINSERT INTO table (f1, f2) VALUES (v1, v2)\nDELETE FROM table WHERE condition' },
      { n: 6, f: 'What does GROUP BY do in SQL?', b: 'It groups rows that share a value so an aggregate function such as COUNT, SUM or AVG gives one result per group, e.g. SELECT field, COUNT(*) FROM table GROUP BY field.' },
      { n: 7, f: 'What is the lost update problem?', b: 'Two clients read the same record and both change it; the second save overwrites the first, so one update is lost.' },
      { n: 8, f: 'How does record locking preserve integrity?', b: 'The record is locked while one client updates it, so no other client can update it until the lock is released.' },
    ]),
    // 3.15.2 Big data
    ...sub('databases-9645', 'big-data-oxfordaqa-alevel-cs', '3.15.2', [
      { n: 1, f: 'What do volume and velocity mean for Big Data?', b: 'Volume: too much data to fit on a single server. Velocity: data arrives as a stream and responses are needed in milliseconds to seconds.' },
      { n: 2, f: 'What is variety in Big Data, and why is lack of structure a problem?', b: 'Variety means data in many forms: structured and unstructured, text, photos, video and sensor data together. Lack of structure makes analysis much harder, and relational databases are not appropriate because they need row-and-column data.', src: 'oxfordaqa-a-level-computer-science-9645-big-data-revision-notes' },
      { n: 3, f: 'Why does functional programming suit distributed processing of Big Data?', b: "Immutable data means machines cannot interfere with each other's data. Statelessness means any machine can run a function and the same input gives the same output. Higher-order functions combine results from different servers.", src: 'oxfordaqa-a-level-computer-science-9645-big-data-revision-notes' },
      { n: 4, f: 'How does map-reduce work?', b: 'A function is mapped over the data on each server at the same time, giving partial results. The reduce step then combines the partial results with a fold function, e.g. adding partial word counts to get the totals.', src: 'oxfordaqa-a-level-computer-science-9645-big-data-revision-notes' },
      { n: 5, f: 'What are the fact-based model and a graph schema?', b: 'The fact-based model stores data as facts, each recording one piece of information. A graph schema shows the structure: ovals for nodes (entities), rectangles on dashed lines for properties, and labelled solid lines for edges (relationships).', src: 'oxfordaqa-a-level-computer-science-9645-big-data-revision-notes' },
    ]),

    // 16 Artificial intelligence
    // 3.16.1 Applications of artificial intelligence
    ...sub('artificial-intelligence-9645', 'applications-of-artificial-intelligence-oxfordaqa-alevel-cs', '3.16.1', [
      { n: 1, f: 'When is a system often called artificially intelligent?', b: 'There is no one accepted definition. A system is often called AI if it solves a complex problem using a method like a human\'s, or one at least as good as a human\'s, on problems once thought to need human intelligence.' },
      { n: 2, f: 'Narrow AI vs generally intelligent AI', b: 'Narrow AI works in one field and is what exists and is widely used today. Generally intelligent AI would learn and reason across any field; it is an area of research only.' },
      { n: 3, f: 'Name the four AI application areas in the specification and what the system does in each', b: 'Generative AI creates new content. Search and recommendation systems rank results and suggest items. Strategic game systems choose moves. Medical diagnosis systems flag possible disease from learned patterns.', src: 'oxfordaqa-a-level-computer-science-9645-applications-of-artificial-intelligence-revision-notes' },
      { n: 4, f: 'Why can tic-tac-toe be solved by searching every position but chess cannot?', b: 'Tic-tac-toe has only 255,168 possible complete games, so it can be searched in full. Chess is far too large, so programs use heuristics or trained networks to judge positions.', src: 'oxfordaqa-a-level-computer-science-9645-applications-of-artificial-intelligence-revision-notes' },
      { n: 5, f: 'In AI diagnosis, what are false positives and false negatives, and why can accuracy mislead?', b: 'A false positive is a healthy case wrongly flagged as ill; a false negative is an ill case wrongly cleared. If only 5% are ill, answering healthy for everyone scores 95% accuracy yet finds no ill patients.', src: 'oxfordaqa-a-level-computer-science-9645-applications-of-artificial-intelligence-revision-notes' },
    ]),
    // 3.16.2 Creating artificially intelligent systems
    ...sub('artificial-intelligence-9645', 'creating-artificially-intelligent-systems-oxfordaqa-alevel-cs', '3.16.2', [
      { n: 1, f: 'What is a neural network?', b: 'A network of nodes connected in a similar way to neurons in the brain. Each node takes weighted inputs and produces an output, in input, hidden and output layers.' },
      { n: 2, f: 'What is backpropagation?', b: 'A training method in which the output error is passed backwards through the network and the weights are adjusted to reduce it.' },
      { n: 3, f: 'Deep learning vs machine learning', b: 'Machine learning is a type of AI whose performance improves based on experience. Deep learning uses neural networks with several hidden layers, allowing more complex problems to be solved.' },
      { n: 4, f: 'A node gets inputs 0.6, 0.2 and 0.9 on weights 0.5, −1.5 and 0.8. What is the weighted sum?', b: '0.30 − 0.30 + 0.72 = 0.72. With a threshold of 0.7 the node outputs 1.' },
      { n: 5, f: 'How does bias arise in an AI system?', b: 'From the training data: if a group is under-represented, or the historical decisions in the data were unfair. Careful selection of data and testing each group separately reduce the risk.' },
    ]),
    // 3.16.3 Benefits and risks of artificial intelligence
    ...sub('artificial-intelligence-9645', 'benefits-and-risks-of-artificial-intelligence-oxfordaqa-alevel-cs', '3.16.3', [
      { n: 1, f: 'Give three benefits and three risks of AI', b: 'Benefits: more consistent decisions; very large data sets analysed quickly; continuous availability; lower cost. Risks: job losses; bias; false information from bad training data; plagiarism; surveillance.' },
      { n: 2, f: 'Why can AI show bias in decision making?', b: 'Biased or unrepresentative training data, e.g. on gender or race, is copied into the decisions. If hiring data shows 50% of men but 20% of women hired, a system trained on it repeats the gap.', src: 'oxfordaqa-a-level-computer-science-9645-benefits-risks-of-artificial-intelligence-revision-notes' },
      { n: 3, f: 'Why can AI produce false information?', b: 'It may be trained on incorrect data, and its output follows learned patterns rather than checked facts. Even a 2% error rate on 50,000 answers a day gives 1,000 wrong answers a day.', src: 'oxfordaqa-a-level-computer-science-9645-benefits-risks-of-artificial-intelligence-revision-notes' },
      { n: 4, f: 'How can AI affect jobs and society?', b: 'It does tasks people used to do, so fewer staff are needed, causing unemployment and a need to retrain. If AI handles 60% of calls, the work of 120 of 200 call-centre staff is no longer needed.', src: 'oxfordaqa-a-level-computer-science-9645-benefits-risks-of-artificial-intelligence-revision-notes' },
      { n: 5, f: 'How are an AI benefit and its linked risk connected?', b: 'Learning from large data sets gives accurate and consistent decisions, but biased or wrong data is then repeated consistently. Each benefit in an answer should be weighed with a risk and a reason.', src: 'oxfordaqa-a-level-computer-science-9645-benefits-risks-of-artificial-intelligence-revision-notes' },
    ]),
  ],
};
