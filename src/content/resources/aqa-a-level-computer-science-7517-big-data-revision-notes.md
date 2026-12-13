---
title: "AQA A-Level Computer Science (7517): Big Data -- Revision Notes"
seoTitle: "AQA A-Level Computer Science Big Data Revision Notes"
resourceType: "revision-notes"
subject: "computer-science"
level: ["a-levels"]
topic: "Big Data"
boards: ["aqa"]
qualifications: ["a-level"]
syllabusCodes: ["7517"]
syllabusSeries: "2015-onwards"
order: 11.1
syllabusTopics:
  - qualification: "a-level"
    topic: "big-data"
    subtopic: "big-data-7517"
description: "Condensed AQA 7517 section 4.11.1 recall: volume, velocity and variety, lack of structure, distributed processing, functional programming features, the fact-based model and graph schema."
author: "marlbridge-academic-team"
publishedDate: 2026-12-13
featured: false
---

Condensed recall for **4.11.1 Big Data**, AQA A-Level Computer Science (7517): Big Data is a **catch-all term for data that will not fit the usual containers**, described by **volume, velocity and variety**. Its **lack of structure** is the hardest part. When data will not fit on one server, **processing must be distributed** across several machines, and **functional programming** makes correct, efficient distributed code easier to write. You must also know the **fact-based model** and **graph schema** (nodes, edges and properties). Full explanations are in the [Big Data study guide](/resources/aqa-a-level-computer-science-7517-big-data/); questions are in the [Big Data practice questions](/resources/aqa-a-level-computer-science-7517-big-data-practice/).

## The three Vs

| Property | Meaning in the specification | Example |
|---|---|---|
| **Volume** | Too big to fit into a single server | Years of readings from a national network of fitness trackers |
| **Velocity** | Streaming data; a response is needed in milliseconds to seconds | Card payments checked for fraud as they happen |
| **Variety** | Data in many forms: structured, unstructured, text, multimedia | Order records, customer emails, product photos and call recordings in one system |

- "Big" is **relative**. Size starts to matter when the data **does not fit onto a single server**, because **relational databases do not scale well across multiple machines**.
- Typical continuous sources: **networked sensors, smartphones, video surveillance, mouse clicks**.

### Quick calculation

A fitness app has 2,000,000 users. Each phone sends one reading every 5 seconds, and each reading is 200 bytes.

- Readings per second: 2,000,000 ÷ 5 = **400,000**.
- Data per second: 400,000 × 200 bytes = 80,000,000 bytes = **80 MB**.
- Data per day: 80 MB × 86,400 s = 6,912,000 MB, about **6.9 TB**.
- A 40 TB server would be full in 40 ÷ 6.912, about **5.8 days**.

High velocity quickly creates high volume. Show each step and the unit conversions.

## Lack of structure: the real difficulty

Size gets the attention, but the specification says the **lack of structure** is the most difficult aspect, because:

- **analysing** the data is significantly more difficult (there is no fixed set of fields to query);
- **relational databases are not appropriate**, because they require data to fit a **row-and-column format**.

**Machine learning** techniques are needed to **discern patterns** in the data and **extract useful information**.

## Distributed processing

When data sizes are too big for one server:

1. The data is **split** across many machines.
2. **Processing is distributed**: each machine works on its own share.
3. Partial results are **combined**.

Problems with ordinary (imperative) code in this setting:

- shared variables changed by two machines at once give wrong results;
- the order in which machines finish is unpredictable;
- a machine may fail, so its work must be re-run safely.

**Functional programming is a solution**, because it makes it easier to write **correct** and **efficient distributed** code.

## Functional programming features that help

| Feature | What it means | Why it helps correctness | Why it helps distribution |
|---|---|---|---|
| **Immutable data structures** | A value is never changed after it is created; operations return new values | No value changes unexpectedly, so code is easier to reason about | Many machines can read the same data at once with no clashes or lost updates; copies stay consistent |
| **Statelessness** | No hidden state between calls; output depends only on inputs; no side effects | Same input always gives the same output, so each function can be tested alone | Any machine can run the function, in any order, and a failed task can simply be repeated |
| **Higher-order functions** | Functions that take or return functions, such as map, filter and reduce (fold) | The logic for one item is written once and reused | The system can split the list and apply the same function to each part on a different machine |

### Trace: filter, map and reduce on two machines

Task: count temperature readings above 24 °C.

| Step | Machine 1 data: 18, 25, 31 | Machine 2 data: 22, 35, 19 |
|---|---|---|
| filter (reading > 24) | 25, 31 | 35 |
| map (each reading to 1) | 1, 1 | 1 |
| reduce (add) | 2 | 1 |

Combine the partial results: 2 + 1 = **3**. Addition gives the same total whichever machine finishes first, and no machine changed shared data.

## Fact-based model

- Data is stored as **facts**; **each fact captures a single piece of information**.
- Each fact is stamped with the **time** it was recorded.
- Facts are **immutable**: never updated or deleted. A change is recorded by **adding a new fact**.
- The full history is kept, so mistakes can be traced and earlier states rebuilt.

**Example.**

| Fact | Recorded |
|---|---|
| Student 208 enrolled on Physics | 2026-09-04 |
| Student 208 withdrew from Physics | 2026-11-20 |
| Student 208 enrolled on Chemistry | 2026-11-21 |

To find the current course, read the facts in time order: the latest relevant fact wins (Chemistry). Nothing was overwritten, so "Was the student on Physics in October?" can still be answered (yes).

**Why it suits Big Data:** facts are small and independent, so they can be spread across machines, and their immutability matches functional programming.

## Graph schema

A **graph schema** captures the **structure of the dataset**.

| Part | Meaning | Music streaming example |
|---|---|---|
| **Node** | An entity | User, Song, Artist |
| **Edge** | A relationship between two nodes | User follows User; User streamed Song; Song performed by Artist |
| **Property** | A piece of information about a node (and, in many designs, an edge) | User: name; Song: title, length; streamed: date and time |

Draw nodes as circles or boxes, edges as labelled arrows, and list the properties beside each node. A graph schema is suited to questions that follow chains of relationships, such as "which artists are streamed by the people this user follows?".

## Key terms

| Term | Definition |
|---|---|
| Big Data | A catch-all term for data that will not fit the usual containers |
| Volume | The data is too big to fit into a single server |
| Velocity | The data streams in and needs a response in milliseconds to seconds |
| Variety | The data comes in many forms: structured, unstructured, text, multimedia |
| Unstructured data | Data with no fixed row-and-column format |
| Distributed processing | Splitting processing across more than one machine |
| Immutable | Cannot be changed after it is created |
| Stateless | Holding no state between calls, so the output depends only on the inputs |
| Higher-order function | A function that takes a function as an argument or returns one |
| Fact | A single piece of information, recorded with a time |
| Node | An entity in a graph schema |
| Edge | A relationship between two nodes |
| Property | A piece of information attached to a node or edge |

## Exam traps

- **Give all three Vs**, each with a meaning, not just "lots of data".
- **Name lack of structure** as the hardest aspect, with both reasons (analysis is harder; relational databases need rows and columns).
- **Relational databases are "not appropriate"**, and they "do not scale well across multiple machines". Do not say they can store no large data.
- **Link each functional feature to distribution**: a bare list of features scores poorly.
- **Facts are added, never overwritten.**
- **Edges are relationships, properties are details.** Do not swap them.
- **Velocity is about speed of arrival and response**, not the total size.

## Self-test

1. What does the term Big Data mean?
2. State the meaning of velocity.
3. Give three forms of data that show variety.
4. Why is lack of structure the most difficult aspect of Big Data?
5. Why is a relational database not appropriate for unstructured data?
6. What must happen to processing when data will not fit on one server?
7. Name the three features of functional programming that help.
8. Why can a stateless function be re-run safely after a machine fails?
9. What is a higher-order function? Give one example.
10. How is a change recorded in a fact-based model?
11. In a graph schema, what is an edge?
12. 500,000 readings arrive per second, each 100 bytes. How many MB arrive per second?

**Answers**

1. A catch-all term for data that will not fit the usual containers.
2. The data streams in continuously and must be responded to in milliseconds to seconds.
3. Any three of: structured records, unstructured text, images, audio, video, multimedia.
4. Analysing it is significantly more difficult, and relational databases are not appropriate because they need data in rows and columns.
5. It needs data to fit a fixed row-and-column format, and it does not scale well across several machines.
6. It must be distributed across more than one machine.
7. Immutable data structures, statelessness, higher-order functions.
8. Its output depends only on its inputs and it has no side effects, so repeating it gives the same result.
9. A function that takes a function as an argument or returns one; for example map, filter or reduce.
10. A new fact is added with its time; the old fact is kept.
11. A relationship between two nodes.
12. 500,000 × 100 = 50,000,000 bytes = 50 MB.

## More resources on this topic

- [Big Data study guide](/resources/aqa-a-level-computer-science-7517-big-data/)
- [Big Data practice questions](/resources/aqa-a-level-computer-science-7517-big-data-practice/)
- [Functional programming paradigm revision notes](/resources/aqa-a-level-computer-science-7517-functional-programming-paradigm-revision-notes/)
