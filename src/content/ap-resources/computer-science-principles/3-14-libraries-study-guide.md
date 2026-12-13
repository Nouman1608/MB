---
resourceId: "mb-ap-csp-3.14-study-guide"
title: "Libraries: Study Guide (Computer Science Principles 3.14)"
description: "What software libraries, APIs and documentation are, how to predict results from an API description, why documented conditions matter, and how to choose existing code. Two worked examples."
course: "computer-science-principles"
unit: 3
topics: ["3.14"]
resourceType: "study-guide"
prerequisites:
  - "Calling procedures (Topic 3.12)"
  - "Developing procedures (Topic 3.13)"
prerequisiteResources: ["mb-ap-csp-3.13-study-guide"]
learningObjectives:
  - "Explain what a library and an API are and why documentation is needed"
  - "Predict the result of calling a library procedure from its documentation"
  - "Use documented conditions to guard a call"
  - "Select appropriate libraries or existing code segments for a task"
skills: ["2"]
studyMinutes: 40
difficulty: "core"
calculator: "not-permitted"
calculatorNote: "No calculator is allowed on the exam, and none is needed here. Code is written in Marlbridge's rendering of the exam reference notation."
related: ["mb-ap-csp-3.14-revision-notes", "mb-ap-csp-3.14-practice", "mb-ap-csp-3.14-checklist"]
next: "mb-ap-csp-3.14-practice"
framework: { schoolYear: "2026-27", examSeries: "May 2027" }
sources: ["ced-computer-science-principles", "page-computer-science-principles"]
keyPoints:
  - "A software library contains procedures that can be used to create new programs."
  - "An API specifies how the procedures in a library behave and can be used; documentation is needed to understand them."
  - "Existing code may come from internal sources (your own earlier code) or external ones (libraries)."
  - "Libraries simplify the creation of complex programs and reduce development time and testing."
  - "You still test your use of a library, and must respect the conditions stated in its documentation."
faqs:
  - question: "What is the difference between a library and an API?"
    answer: "A library is a collection of procedures. An API is the specification of how those procedures behave and how to use them."
  - question: "Why do I need documentation for a library?"
    answer: "You usually cannot see the library code, so documentation is the only way to know what each procedure does, what arguments it needs and what it returns."
  - question: "Can code I wrote earlier count as a library?"
    answer: "Existing code segments can come from internal sources such as your own previously written code as well as external libraries."
  - question: "Do I still need to test code that uses a library?"
    answer: "Yes. You should test your own use, including boundary cases and any conditions the documentation states."
version: "1.0"
publishedDate: 2026-11-08
updatedDate: 2026-11-08
author: "marlbridge-academic-team"
editorialStatus: "reviewed"
reviewer: "Harris Khan"
reviewedDate: 2026-11-08
---

Nobody writes every part of a program from scratch. A mapping app does not invent the maths for distances, a game does not build its own sound engine, and a school project does not write its own code for reading a date. Programmers use **libraries**: collections of procedures that other people have already written and tested. This topic explains what a library and an API are, why documentation is essential, and how to choose and use existing code sensibly. The skill is practical: given a description of what a library procedure does, you must be able to use it correctly and predict what it returns.

**Notation.** The exam uses its own pseudocode, not a real programming language. The code in this pack is Marlbridge's rendering of that reference notation, not a copy of the official sheet: `←` is assignment, `=` tests equality, lists start at index 1, `DISPLAY` shows a value, and braces mark blocks. Use the Exam Reference Sheet from your teacher for the official wording.

## Libraries, APIs and documentation

A **software library** contains procedures that may be used in creating new programs. Libraries simplify the task of creating complex programs: you call a ready-made procedure instead of building and testing it yourself.

Existing code can come from **internal or external sources**: a library supplied with the language or written by someone else (external), or code you or your team wrote earlier (internal, "previously written code"). Using it saves time and benefits from testing that has already been done.

An **application program interface (API)** is a *specification* of how the procedures in a library behave and how they can be used. It describes each procedure's name, its parameters, what it returns, and any conditions that must hold. **Documentation** for an API or library is necessary to understand the behaviours it provides and how to use them. You cannot safely call a procedure whose behaviour you have not read: you do not see its code, only its description.

Notice how this follows from procedural abstraction (Topic 3.13). The library author hides *how* each procedure works; the API tells you *what* it does. Your program depends only on that promise.

## An example API: NumberKit

The exam will describe any library it uses. To practise, here is a **fictional** library, **NumberKit**, invented by Marlbridge for this guide. Its documentation is:

| Procedure | Parameters | Returns | Conditions |
|---|---|---|---|
| `clamp(value, low, high)` | three numbers | `low` if `value < low`; `high` if `value > high`; otherwise `value` | `low ≤ high` |
| `largest(aList)` | a list of numbers | the largest value in the list | list is not empty |
| `average(aList)` | a list of numbers | the mean of the values | list is not empty |
| `repeatText(text, times)` | a string and a whole number | the string joined to itself `times` times | `times ≥ 1` |

<figure>
<svg viewBox="0 0 670 130" role="img" aria-labelledby="f314-t f314-d" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="14">
<title id="f314-t">Your program, the API and the library</title>
<desc id="f314-d">Three boxes joined by arrows. Box 1: your program calls clamp of value, 0 and 10. Box 2: the API documentation, which states what clamp does and the conditions. Box 3: the library code, hidden from you, which runs and returns a value to your program. The arrows show that your program relies on the documentation, not on the hidden code.</desc>
<rect x="0" y="0" width="670" height="130" fill="#ffffff"/>
<defs><marker id="f314-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#1d2b44"/></marker></defs>
<rect x="20" y="25" width="190" height="80" rx="8" fill="#eef3fb" stroke="#1d2b44" stroke-width="2"/><text x="115.0" y="62.0" text-anchor="middle" font-size="14" font-weight="normal" fill="#1d2b44">Your program</text><text x="115.0" y="79.0" text-anchor="middle" font-size="14" font-weight="normal" fill="#1d2b44">calls clamp(15, 0, 10)</text><line x1="210" y1="65.0" x2="237" y2="65.0" stroke="#1d2b44" stroke-width="2" marker-end="url(#f314-a)"/><text x="225.0" y="18" text-anchor="middle" font-size="11" font-weight="normal" fill="#1d2b44">read</text><rect x="240" y="25" width="190" height="80" rx="8" fill="#eef3fb" stroke="#1d2b44" stroke-width="2"/><text x="335.0" y="54.0" text-anchor="middle" font-size="14" font-weight="normal" fill="#1d2b44">API documentation</text><text x="335.0" y="71.0" text-anchor="middle" font-size="14" font-weight="normal" fill="#1d2b44">says what clamp does</text><text x="335.0" y="88.0" text-anchor="middle" font-size="14" font-weight="normal" fill="#1d2b44">and its conditions</text><line x1="430" y1="65.0" x2="457" y2="65.0" stroke="#1d2b44" stroke-width="2" marker-end="url(#f314-a)"/><text x="445.0" y="18" text-anchor="middle" font-size="11" font-weight="normal" fill="#1d2b44">is implemented by</text><rect x="460" y="25" width="190" height="80" rx="8" fill="#eef3fb" stroke="#1d2b44" stroke-width="2"/><text x="555.0" y="54.0" text-anchor="middle" font-size="14" font-weight="normal" fill="#1d2b44">Library code</text><text x="555.0" y="71.0" text-anchor="middle" font-size="14" font-weight="normal" fill="#1d2b44">(hidden) runs and</text><text x="555.0" y="88.0" text-anchor="middle" font-size="14" font-weight="normal" fill="#1d2b44">returns 10</text>
</svg>
<figcaption>Figure 1. Your program calls a library procedure through its API. You rely on the documented behaviour; the code inside stays hidden.</figcaption>
</figure>

## Worked example 1: predicting results from documentation

Use only the NumberKit documentation above. Find what this program displays.

```text
DISPLAY(clamp(15, 0, 10))
DISPLAY(clamp(-3, 0, 10))
DISPLAY(clamp(7, 0, 10))
DISPLAY(clamp(largest([4, 17, 9]) - 10, 0, 5))
```

Output: `10 0 7 5`

| Call | Working from the documentation | Returns |
|---|---|---|
| `clamp(15, 0, 10)` | 15 > high (10), so return `high` | 10 |
| `clamp(-3, 0, 10)` | −3 < low (0), so return `low` | 0 |
| `clamp(7, 0, 10)` | between low and high, so return `value` | 7 |
| `clamp(largest([4, 17, 9]) - 10, 0, 5)` | `largest` returns 17; the argument is 17 − 10 = 7; 7 > high (5), so return `high` | 5 |

**Check.** The last line shows that a call can be an argument to another call; the inner one runs first. Never assume more than the documentation promises: it does not say that `clamp` changes the original variable, so it returns a *new* value that you must store if you need it.

**A real use: keeping a value in range.** A volume control must stay between 0 and 10 whatever the user presses:

```text
level ← 9
step ← 3
level ← clamp(level + step, 0, 10)
DISPLAY(level)
```

Output: `10`

Without the library you would write the two-IF logic yourself and test it. With `clamp` the intent is clear in one line.

## Worked example 2: reading the conditions in the documentation

The table says `average(aList)` needs a **non-empty list**. A program collects test marks and must show the class average. Some days no one sits the test, so the list is empty. If the program called `average([])` it would break the documented condition, and the behaviour would be undefined (it could crash). A careful programmer protects the call:

```text
marks ← [8, 6, 10, 4]
IF(LENGTH(marks) > 0)
{
  DISPLAY(average(marks))
}
ELSE
{
  DISPLAY("no marks")
}
```

Output: `7`

```text
marks ← []
IF(LENGTH(marks) > 0)
{
  DISPLAY(average(marks))
}
ELSE
{
  DISPLAY("no marks")
}
```

Output: `no marks`

**Step 1.** With four marks, `LENGTH(marks)` is 4, so the condition is true and `average` returns (8 + 6 + 10 + 4) / 4 = 28 / 4 = 7.

**Step 2.** With an empty list, `LENGTH(marks)` is 0, the condition is false and the message is displayed. The library procedure is never called with a list it cannot handle.

**Step 3. Decide whether to use the library or write your own.** Consider:

| Question | Using `average` | Writing your own loop |
|---|---|---|
| Time to develop | One line | Several lines |
| Testing needed | Only your use of it | Whole procedure |
| Risk | Must respect the conditions | Must write correct code |
| Readability | Clear name | Needs reading the loop |

For a routine task like an average, the library wins on time and clarity. If no library did exactly what you need, you would write your own procedure (Topic 3.13), or combine library procedures with your own code.

## Choosing an appropriate library

When you need to add a feature, ask:

1. **Does a library already do this?** Dates, graphics, sound, statistics and file handling are all well served.
2. **Does its API fit?** Check the parameters, the return value and the conditions.
3. **Can I trust and maintain it?** Prefer widely used libraries with clear documentation. Check any usage terms, which you will meet again under legal and ethical concerns.
4. **Is it more than I need?** Pulling in a very large library for one tiny task can be wasteful.

Using libraries also changes how you test: you must still test **your use** of the library, including boundary cases and the documented conditions, even though you do not test the library's internal code.

## Common misconceptions

- **"I need to see a library's code to use it."** You need its documentation. The code is hidden behind the API.
- **"A library procedure always works for any input."** Documentation lists conditions (such as a non-empty list). Breaking them can cause errors.
- **"An API is a program."** An API is a *specification* of how to use a library's procedures.
- **"Using a library means my program needs no testing."** You must still test your use of it.
- **"Existing code can only come from other people."** It can also be your own earlier code.
- **"Libraries make programs faster by definition."** They make development faster and often more reliable; speed of running depends on the code.


## Worked example 3: combining several library calls

Real programs chain library calls together, so you must be able to evaluate a line that uses two or three of them. Using only the NumberKit table above, find what this segment displays.

```text
scores ← [12, 5, 9, 20]
top ← largest(scores)
mean ← average(scores)
limit ← clamp(top, 0, 15)
DISPLAY(top)
DISPLAY(mean)
DISPLAY(limit)
DISPLAY(repeatText("*", limit / 5))
```

Output: `20 11.5 15 ***`

| Line | Working from the documentation | Value |
|---|---|---|
| `top` | `largest` returns the biggest value in the list | 20 |
| `mean` | (12 + 5 + 9 + 20) / 4 = 46 / 4 | 11.5 |
| `limit` | 20 > high (15), so `clamp` returns `high` | 15 |
| last call | `limit / 5` is 3; `repeatText` joins `"*"` to itself 3 times | `"***"` |

**Step 1.** Check each condition in the table. Both `largest` and `average` need a non-empty list, and `scores` has four values, so those calls are allowed. `repeatText` needs `times ≥ 1`, and 3 qualifies.

**Step 2.** Notice what the program never does: it never needs to know how `largest` searches the list. The result depends only on the documented promise.

**Step 3.** Note that `scores` is unchanged afterwards. None of the documented procedures says it modifies its argument, so you should assume each one only returns a value.

**Check.** If `scores` held only the value 2 and `limit` were 2, then `limit / 5` would be 0.4, which breaks the whole-number rule for `repeatText`. Boundary cases like this are where the documented conditions earn their keep.

## How this is examined

On the exam a library or API is never assumed knowledge. The question describes the procedures it wants you to use, in a table or a few sentences, and then asks you to use them. Expect two kinds of task. In the first you work out what a segment returns, as in the worked examples. In the second you judge a statement about libraries in general: which is a benefit of using one, which describes an API, or why documentation is needed. The first kind rewards careful reading, and the second rewards precise vocabulary.

When a question asks you to explain a benefit, name something specific. "Saves time because the procedure is already written and tested" earns credit, while "makes it easier" is too vague. When it asks what an API is, say that it is a specification of how the procedures behave and how to call them, not the code itself.

Typical traps:

- **Assuming extra behaviour.** If the table does not say a procedure changes your list, it does not. Use only what is written.
- **Ignoring the conditions column.** A question may call a procedure with an input that breaks a condition and ask what the programmer should have done.
- **Mixing up parameters and arguments.** Parameters are the names in the documentation. Arguments are the values you supply in a call.

## Check yourself

1. What does `clamp(4, 5, 9)` return, using the NumberKit table? *Answer: 5, because 4 is below `low`.*
2. Why can a programmer use `average` without seeing its code? *Answer: the API documents its behaviour, so the programmer relies on the specification.*
3. Name one condition from the table that a program must check before a call. *Answer: for example that the list is not empty before calling `largest` or `average`.*
4. Give one reason a team might prefer a library to writing its own code. *Answer: it saves development time and has usually been tested already.*

## Where this leads

Libraries are what make random numbers possible in Topic 3.15, where `RANDOM(a, b)` is a ready-made procedure you call without knowing how it generates values, and simulations in Topic 3.16 depend on such libraries.

Next steps: try the [practice questions](/advanced-course-resources/computer-science-principles/3-14-libraries-practice/), skim the [revision notes](/advanced-course-resources/computer-science-principles/3-14-libraries-revision-notes/) the night before, and tick off the [topic checklist](/advanced-course-resources/computer-science-principles/3-14-libraries-checklist/). The next topic is [Topic 3.15, Random Values](/advanced-course-resources/computer-science-principles/3-15-random-values-study-guide/).
