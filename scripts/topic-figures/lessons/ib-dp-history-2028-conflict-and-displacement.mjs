import { table } from './_ib-wh-helpers.mjs';

export const slug = "ib-dp-history-2028-conflict-and-displacement";
export const figures = [{
  name: "01-two-cases",
  after: "## Inquiry question 3: How was displacement experienced by different groups?",
  alt: "Table: Two cases of mass displacement. Cause: Europe, 1945 to 1960, End of a world war; Indochina, 1975 to 1990, End of a long war and communist takeover. Scale: Europe, 1945 to 1960, Millions; Indochina, 1975 to 1990, Over a million resettled, many more displaced. Main agencies: Europe, 1945 to 1960, UNRRA, IRO, then UNHCR; Indochina, 1975 to 1990, UNHCR, with national governments. Route: Europe, 1945 to 1960, Mainly by land; Indochina, 1975 to 1990, By land and by sea (boat people). Solutions: Europe, 1945 to 1960, Repatriation, resettlement; Indochina, 1975 to 1990, Camps, resettlement, Orderly Departure Program. Long-term effect: Europe, 1945 to 1960, Shaped post-war refugee law; Indochina, 1975 to 1990, Tested international burden-sharing.",
  caption: "The same headings show what the two cases share and where they differ.",
  svg: table(
    "Two cases of mass displacement",
    "Post-war Europe and Indochina compared",
    ["Point","Europe, 1945 to 1960","Indochina, 1975 to 1990"],
    [["Cause","End of a world war","End of a long war and communist takeover"],["Scale","Millions","Over a million resettled, many more displaced"],["Main agencies","UNRRA, IRO, then UNHCR","UNHCR, with national governments"],["Route","Mainly by land","By land and by sea (boat people)"],["Solutions","Repatriation, resettlement","Camps, resettlement, Orderly Departure Program"],["Long-term effect","Shaped post-war refugee law","Tested international burden-sharing"]],
    {"widths":[190,310,340]},
  ),
}];
