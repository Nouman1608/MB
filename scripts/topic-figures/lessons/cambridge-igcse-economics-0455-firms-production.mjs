// Figure for Cambridge IGCSE Economics 0455: firms production.
import { productionFig } from './_cambridge-igcse-economics-flows.mjs';

export const slug = "cambridge-igcse-economics-0455-firms-production";

export const figures = [
  { name: "01-production-and-productivity", after: "## 3.6.3 Production and productivity", svg: productionFig(),
    alt: "A two-by-two grid of production rising or falling against productivity rising or falling, with a typical cause in each cell: better technology or training, more workers hired each producing less, machines replacing some workers, and lower demand with idle workers kept on. A side box defines production, productivity, labour productivity and capital productivity.",
    caption: "Production can rise while productivity falls, and the other way round." },
];
