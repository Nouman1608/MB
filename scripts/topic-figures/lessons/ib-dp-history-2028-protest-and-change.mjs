import { table } from './_ib-wh-helpers.mjs';

export const slug = "ib-dp-history-2028-protest-and-change";
export const figures = [{
  name: "01-two-movements",
  after: "## Inquiry question 3: What changes did the protest movement achieve, and with what limitations?",
  alt: "Table: Two protest movements compared. Authority challenged: USA, Laws, institutions and social norms; Tunisia, An authoritarian regime. Form: USA, Organisations, lobbying, protest; Tunisia, Mass street protest, rapid collapse of regime. Role of media: USA, Print, television, magazines; Tunisia, Satellite TV, social media. Main achievements: USA, Legal protections (Title IX, Roe); Tunisia, Regime change and constitution. Limits: USA, Backlash, unratified ERA, exclusion of some women; Tunisia, Economic hardship, terrorism.",
  caption: "Compare target, method, media, achievements and limits.",
  svg: table(
    "Two protest movements compared",
    "Feminism in the USA and revolution in Tunisia",
    ["Point","USA","Tunisia"],
    [["Authority challenged","Laws, institutions and social norms","An authoritarian regime"],["Form","Organisations, lobbying, protest","Mass street protest, rapid collapse of regime"],["Role of media","Print, television, magazines","Satellite TV, social media"],["Main achievements","Legal protections (Title IX, Roe)","Regime change and constitution"],["Limits","Backlash, unratified ERA, exclusion of some women","Economic hardship, terrorism"]],
    {"widths":[200,320,320]},
  ),
}];
