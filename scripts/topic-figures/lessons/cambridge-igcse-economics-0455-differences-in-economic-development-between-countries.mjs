// Figure for Cambridge IGCSE Economics 0455: differences in economic development between countries.
import { developmentFig } from './_cambridge-igcse-economics-flows.mjs';

export const slug = "cambridge-igcse-economics-0455-differences-in-economic-development-between-countries";

export const figures = [
  { name: "01-cycle-and-chain", after: "## How the factors connect", svg: developmentFig(),
    alt: "Cycle of four boxes: low income leads to low saving, then low investment, then low productivity, which leads back to low income. Below is a second chain: low income, little tax revenue, few schools and clinics, poor skills and health, low productivity.",
    caption: "Low income can trap a country in a cycle of low saving, investment and productivity." },
];
