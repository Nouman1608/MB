// Figure for Cambridge IGCSE Economics 0455: market failure.
import { marketFailureFig } from './_cambridge-igcse-economics-flows.mjs';

export const slug = "cambridge-igcse-economics-0455-market-failure";

export const figures = [
  { name: "01-private-social-and-direction", after: "## 2.10.1 What market failure means", svg: marketFailureFig(),
    alt: "Two equation rows: private cost plus external cost equals social cost, and private benefit plus external benefit equals social benefit. Below are four boxes on the direction of misallocation: demerit goods and goods with external costs are over-consumed, merit goods and goods with external benefits are under-consumed, public goods are not provided, and a monopoly restricts output and charges a high price.",
    caption: "Social cost and benefit equal private plus external, and market failure misallocates resources in a predictable direction." },
];
