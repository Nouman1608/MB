import { table } from './_ib-wh-helpers.mjs';

export const slug = "ib-dp-history-2028-independence-of-india";
export const figures = [{
  name: "01-methods",
  after: "## Methods used to achieve independence",
  alt: "Table: Methods used to win Indian independence. Non-cooperation: When or example, 1920 to 1922; What happened, Mass involvement; ended after Chauri Chaura. Civil disobedience: When or example, 1930 to 1934; What happened, Salt March; jail for tens of thousands; Gandhi–Irwin Pact. Constitutional: When or example, 1937 elections, ministries; What happened, Congress ministries; resigned in 1939. Quit India: When or example, 1942; What happened, Leaders jailed; widespread unrest; harsh repression. Negotiation: When or example, 1946 to 1947; What happened, Cabinet Mission; Mountbatten plan.",
  caption: "Different methods were used at different stages, with different results.",
  svg: table(
    "Methods used to win Indian independence",
    "Each method, when it was used and what happened",
    ["Method","When or example","What happened"],
    [["Non-cooperation","1920 to 1922","Mass involvement; ended after Chauri Chaura"],["Civil disobedience","1930 to 1934","Salt March; jail for tens of thousands; Gandhi–Irwin Pact"],["Constitutional","1937 elections, ministries","Congress ministries; resigned in 1939"],["Quit India","1942","Leaders jailed; widespread unrest; harsh repression"],["Negotiation","1946 to 1947","Cabinet Mission; Mountbatten plan"]],
    {"widths":[220,230,390]},
  ),
}];
