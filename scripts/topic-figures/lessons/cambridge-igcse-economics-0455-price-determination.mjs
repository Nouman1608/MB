// Figure for Cambridge IGCSE Economics 0455: price determination.
import { equilibriumFig } from './_cambridge-igcse-economics-diagrams.mjs';

export const slug = "cambridge-igcse-economics-0455-price-determination";

export const figures = [
  { name: "01-equilibrium-disequilibrium", after: "## 2.5.2 Market disequilibrium", svg: equilibriumFig(),
    alt: "Demand and supply diagram. D slopes down and S slopes up and cross at equilibrium point E with equilibrium price Pe and quantity Qe. At price P1 below Pe, quantity demanded Qd is greater than quantity supplied Qs, giving a shortage. At price P2 above Pe, quantity supplied Qs is greater than quantity demanded Qd, giving a surplus.",
    caption: "Below the equilibrium price there is a shortage; above it there is a surplus; the quantity traded is the smaller of the two." },
];
