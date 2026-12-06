// IB AA 4.13 Bayes: notes' worked mini-example (quiz contestant knows 60%, guesses from four options).
import { C, S, ibfig, t, line, panel, halo, steps, ck, near, key } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-4-13';
const pK = 0.6, pG = 0.4, cK = 1, cG = 0.25;
ck(pK + pG, 1);
const jK = pK * cK, jG = pG * cG; near(jK, 0.6, 1e-12); near(jG, 0.1, 1e-12);
const pC = jK + jG; near(pC, 0.7, 1e-12);
near(jK / pC, 6 / 7, 1e-12);
near(cK / cG, 4, 1e-12);
let o = panel(20, 110, 560, 410, '#ffffff');
const rx = 60, ry = 300, mx = 190, hw = 50, ex = 430, lw = 56;
const K = [mx, 200], G = [mx, 390];
const leaves = [[ex, 200, 'Correct', true], [ex, 340, 'Correct', true], [ex, 440, 'Wrong', false]];
o += line(rx, ry, K[0] - hw, K[1], C.ink, 3) + line(rx, ry, G[0] - hw, G[1], C.ink, 3);
o += line(K[0] + hw, K[1], ex - lw, 200, C.ink, 3) + line(G[0] + hw, G[1], ex - lw, 340, C.ink, 3) + line(G[0] + hw, G[1], ex - lw, 440, C.ink, 3);
o += `<circle cx="${rx}" cy="${ry}" r="6" fill="${C.ink}"/>`;
const nd = (x, y, s) => `<rect x="${x - hw}" y="${y - 20}" width="${2 * hw}" height="40" rx="10" fill="${C.cream}" stroke="${C.ink}" stroke-width="2.5"/>` + t(x, y + 6, s, { size: 17, weight: 700, anchor: 'middle' });
o += nd(...K, 'Knew') + nd(...G, 'Guessed');
leaves.forEach((l) => { o += `<rect x="${l[0] - lw}" y="${l[1] - 20}" width="${2 * lw}" height="40" rx="10" fill="${l[3] ? C.mustard : '#ffffff'}" stroke="${C.ink}" stroke-width="2.5"/>` + t(l[0], l[1] + 6, l[2], { size: 17, weight: 700, anchor: 'middle' }); });
const lab = (x, y, s, col = C.ink) => t(x, y, s, { size: 18, weight: 700, anchor: 'middle', fill: col });
o += t(88, 236, '0.6', { size: 18, weight: 700, anchor: 'end', fill: C.tealDark }) + t(88, 372, '0.4', { size: 18, weight: 700, anchor: 'end', fill: C.tealDark });
o += lab(325, 188, '1', C.rust) + lab(325, 340, '0.25', C.rust) + lab(335, 462, '0.75', C.rust);
o += t(ex + lw + 8, 207, '= 0.6', { size: 17, weight: 700 }) + t(ex + lw + 8, 347, '= 0.1', { size: 17, weight: 700 });
o += key(40, 548, [[C.mustard, 'answered correctly']], { size: 16 });
o += steps(600, 110, 280, 'Bayes on the tree', [
  ['Knew and correct: 0.6 × 1 = 0.6', { size: 15 }], ['Guessed and correct:', { size: 15 }], ['0.4 × 0.25 = 0.1', { size: 15 }],
  ['P(correct) = 0.7', { size: 17, weight: 700 }], ['P(knew | correct)', { size: 16 }], ['= 0.6/0.7 = 6/7', { size: 18, weight: 700, fill: C.rust }],
], { size: 17 }).svg;
export const figures = [ibfig('01-quiz-tree', '## A layout that always works',
  S(580, 'Bayes’ theorem: she answered correctly, did she know it?', o),
  'A tree diagram for a quiz contestant. She knows the answer to 60% of questions and then answers correctly; otherwise she guesses with probability 0.25 of being right. The correct branches give 0.6 and 0.1, so P(correct) = 0.7 and P(knew given correct) = 0.6/0.7 = 6/7.',
  'Quiz tree: knew and correct 0.6, guessed and correct 0.1, so P(knew | correct) = 0.6/0.7 = 6/7.')];
