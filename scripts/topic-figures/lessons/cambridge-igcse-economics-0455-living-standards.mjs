// Figure for Cambridge IGCSE Economics 0455: living standards.
import { livingFig } from './_cambridge-igcse-economics-flows.mjs';

export const slug = "cambridge-igcse-economics-0455-living-standards";

export const figures = [
  { name: "01-two-indicators", after: "## 5.1.1 The Human Development Index", svg: livingFig(),
    alt: "Left: three steps to real GDP per head: nominal GDP is output at current prices; real GDP is nominal GDP divided by the price index times 100; real GDP per head is real GDP divided by population. Right: the three components of the Human Development Index, which runs from 0 to 1: health measured by life expectancy at birth, education measured by mean and expected years of schooling, and income measured by gross national income per head adjusted for price differences.",
    caption: "Real GDP per head and the Human Development Index are the two named indicators of living standards." },
];
