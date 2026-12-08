import { table } from './_ib-wh-helpers.mjs';

export const slug = "ib-dp-history-2028-social-movements-americas";
export const figures = [{
  name: "01-extent-of-change",
  after: "## Extent of change achieved",
  alt: "Table: Civil rights: how far did things change? Courts: Achievement, Brown v. Board of Education (1954); Limit, Slow implementation. Legislation: Achievement, Civil Rights Act (1964); Voting Rights Act (1965); Fair Housing Act (1968); Limit, Enforcement and resistance. Social and cultural: Achievement, End of legal segregation; Black Arts; pride; Limit, De facto segregation; riots (1965 to 1967). Economic: Achievement, Growth of Black middle class; Limit, Poverty and wealth gaps.",
  caption: "Weigh each achievement against its limit before judging the extent of change.",
  svg: table(
    "Civil rights: how far did things change?",
    "Achievements and limits",
    ["Area","Achievement","Limit"],
    [["Courts","Brown v. Board of Education (1954)","Slow implementation"],["Legislation","Civil Rights Act (1964); Voting Rights Act (1965); Fair Housing Act (1968)","Enforcement and resistance"],["Social and cultural","End of legal segregation; Black Arts; pride","De facto segregation; riots (1965 to 1967)"],["Economic","Growth of Black middle class","Poverty and wealth gaps"]],
    {"widths":[190,345,305]},
  ),
}];
