import { table } from './_ib-wh-helpers.mjs';

export const slug = "ib-dp-history-2028-middle-east-conflict";
export const figures = [{
  name: "01-peace-attempts",
  after: "## 6. Attempts to reach a peaceful settlement",
  alt: "Table: Peace attempts compared. Egypt-Israel, 1979: Outcome, Treaty; Sinai returned; Why it succeeded or failed, Carter's mediation; Sadat and Begin; a bilateral deal that left the Palestinian issue open. Oslo, 1993: Outcome, Mutual recognition; interim self-rule; Why it succeeded or failed, Final status issues left for later; settlements, violence, Rabin's murder. Camp David, 2000: Outcome, No agreement; Why it succeeded or failed, Jerusalem, refugees, borders; blame disputed. Arab Peace Initiative, 2002: Outcome, Offer of normal relations for withdrawal; Why it succeeded or failed, Not accepted by Israel; limited follow-up.",
  caption: "Compare what each attempt achieved and what it left unresolved.",
  svg: table(
    "Peace attempts compared",
    "1979 to 2002",
    ["Attempt","Outcome","Why it succeeded or failed"],
    [["Egypt-Israel, 1979","Treaty; Sinai returned","Carter's mediation; Sadat and Begin; a bilateral deal that left the Palestinian issue open"],["Oslo, 1993","Mutual recognition; interim self-rule","Final status issues left for later; settlements, violence, Rabin's murder"],["Camp David, 2000","No agreement","Jerusalem, refugees, borders; blame disputed"],["Arab Peace Initiative, 2002","Offer of normal relations for withdrawal","Not accepted by Israel; limited follow-up"]],
    {"widths":[210,250,380]},
  ),
}];
