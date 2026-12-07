import { table } from './_ib-wh-helpers.mjs';

export const slug = "ib-dp-history-2028-concepts";
export const figures = [{
  name: "01-four-concepts",
  after: "## Why concepts matter in this course",
  alt: "Table: The four historical concepts. Cause and consequence: Definition, The interplay of multiple reasons for, and results of, events; Historian's question, Why did it happen, and what resulted? Continuity and change: Definition, Societies becoming different and keeping similarity across time and place; Historian's question, What changed and what stayed the same? Perspectives: Definition, Diverse points of view from and about the past; Historian's question, Who has a view on these events? Significance: Definition, Value judgements about people and events; Historian's question, Which stories should be told?",
  caption: "Match the wording of a question to the concept it is testing.",
  svg: table(
    "The four historical concepts",
    "Short definitions and the question each one asks",
    ["Concept","Definition","Historian's question"],
    [["Cause and consequence","The interplay of multiple reasons for, and results of, events","Why did it happen, and what resulted?"],["Continuity and change","Societies becoming different and keeping similarity across time and place","What changed and what stayed the same?"],["Perspectives","Diverse points of view from and about the past","Who has a view on these events?"],["Significance","Value judgements about people and events","Which stories should be told?"]],
    {"widths":[210,345,285]},
  ),
}];
