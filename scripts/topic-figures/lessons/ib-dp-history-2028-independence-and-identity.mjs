import { table } from './_ib-wh-helpers.mjs';

export const slug = "ib-dp-history-2028-independence-and-identity";
export const figures = [{
  name: "01-haiti-kenya",
  after: "## Inquiry question 3: How, and with what challenges, was a new identity formed?",
  alt: "Table: Haiti and Kenya compared. Colonial power: Haiti, France; Kenya, Britain. Nature of resistance: Haiti, Slave rebellion and war, ending in independence by arms; Kenya, Guerrilla war plus negotiation and constitutional politics. Independence: Haiti, 1804; Kenya, 1963. Leaders: Haiti, Toussaint, Dessalines; Kenya, Kenyatta. Problems after independence: Haiti, Debt and inequality; Kenya, Land, centralisation, one-party rule.",
  caption: "Compare how independence was won and what remained unresolved.",
  svg: table(
    "Haiti and Kenya compared",
    "Two independence movements",
    ["Point","Haiti","Kenya"],
    [["Colonial power","France","Britain"],["Nature of resistance","Slave rebellion and war, ending in independence by arms","Guerrilla war plus negotiation and constitutional politics"],["Independence","1804","1963"],["Leaders","Toussaint, Dessalines","Kenyatta"],["Problems after independence","Debt and inequality","Land, centralisation, one-party rule"]],
    {"widths":[210,315,315]},
  ),
}];
