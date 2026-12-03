// Figure for Cambridge IGCSE Economics 0455: poverty.
import { povertyFig } from './_cambridge-igcse-economics-flows.mjs';

export const slug = "cambridge-igcse-economics-0455-poverty";

export const figures = [
  { name: "01-absolute-and-relative", after: "## 5.2.1 Two definitions, two different questions", svg: povertyFig(),
    alt: "Schematic bar chart of six households ranked by income with three lines: a fixed absolute poverty line set by the cost of basic necessities, the median income line, and a relative poverty line set at a percentage of median income. Below, two boxes define absolute poverty and relative poverty.",
    caption: "Absolute poverty is judged against basic necessities; relative poverty against median income." },
];
