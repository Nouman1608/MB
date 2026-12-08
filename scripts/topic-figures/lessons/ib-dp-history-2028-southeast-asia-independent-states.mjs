import { table } from './_ib-wh-helpers.mjs';

export const slug = "ib-dp-history-2028-southeast-asia-independent-states";
export const figures = [{
  name: "01-five-paths",
  after: "## Post-war methods used to achieve independence",
  alt: "Table: Paths to independence in Southeast Asia. Indonesia: Colonial ruler, Netherlands; Main method, Armed and diplomatic struggle; Independence, Proclaimed 1945; recognised 1949. Vietnam: Colonial ruler, France; Main method, War led by the Viet Minh; Independence, Declared 1945; Geneva 1954. Burma: Colonial ruler, Britain; Main method, Negotiation after mass mobilisation; Independence, 4 January 1948. Philippines: Colonial ruler, United States; Main method, Negotiated transfer; Independence, 4 July 1946. Malaya: Colonial ruler, Britain; Main method, Negotiation by moderate parties; Independence, 31 August 1957.",
  caption: "Some states fought for independence; others negotiated it.",
  svg: table(
    "Paths to independence in Southeast Asia",
    "Five states compared",
    ["State","Colonial ruler","Main method","Independence"],
    [["Indonesia","Netherlands","Armed and diplomatic struggle","Proclaimed 1945; recognised 1949"],["Vietnam","France","War led by the Viet Minh","Declared 1945; Geneva 1954"],["Burma","Britain","Negotiation after mass mobilisation","4 January 1948"],["Philippines","United States","Negotiated transfer","4 July 1946"],["Malaya","Britain","Negotiation by moderate parties","31 August 1957"]],
    {"widths":[180,185,260,215]},
  ),
}];
