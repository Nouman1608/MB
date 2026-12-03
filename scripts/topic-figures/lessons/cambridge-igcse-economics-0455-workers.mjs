// Figure for Cambridge IGCSE Economics 0455: workers.
import { labourMarketFig } from './_cambridge-igcse-economics-diagrams.mjs';

export const slug = "cambridge-igcse-economics-0455-workers";

export const figures = [
  { name: "01-labour-market", after: "## 3.3.2 Wage determination", svg: labourMarketFig(),
    alt: "Labour market diagram with wage rate on the vertical axis and quantity of labour on the horizontal axis. Demand D slopes down and supply S slopes up, crossing at wage W and quantity Q. A rise in demand shifts D right to D1, raising the wage to W1 and employment to Q1.",
    caption: "A rise in demand for labour raises both the wage and employment." },
];
