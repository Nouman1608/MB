import { table } from './_ib-wh-helpers.mjs';

export const slug = "ib-dp-history-2028-mexican-revolution";
export const figures = [{
  name: "01-leaders",
  after: "## Impact of revolutionary leaders",
  alt: "Table: Leaders of the Mexican Revolution. Madero: Role, Started revolt; president 1911; Limits, No land reform; kept old army; murdered 1913. Huerta: Role, Military dictator, 1913 to 1914; Limits, United opponents against him. Villa: Role, Division of the North; Chihuahua; Limits, No national programme; lost at Celaya. Zapata: Role, Plan of Ayala; Morelos; village lands; Limits, Regional; killed 1919. Carranza: Role, Plan of Guadalupe; 1917 Constitution; Limits, Cautious on reform; killed 1920. Obregón: Role, Military victor; president 1920 to 1924; Limits, Modest land reform.",
  caption: "Weigh each leader by both contribution and limits.",
  svg: table(
    "Leaders of the Mexican Revolution",
    "What each did and where each fell short",
    ["Leader","Role","Limits"],
    [["Madero","Started revolt; president 1911","No land reform; kept old army; murdered 1913"],["Huerta","Military dictator, 1913 to 1914","United opponents against him"],["Villa","Division of the North; Chihuahua","No national programme; lost at Celaya"],["Zapata","Plan of Ayala; Morelos; village lands","Regional; killed 1919"],["Carranza","Plan of Guadalupe; 1917 Constitution","Cautious on reform; killed 1920"],["Obregón","Military victor; president 1920 to 1924","Modest land reform"]],
    {"widths":[170,345,325]},
  ),
}];
