---
title: "AQA A-Level Chemistry (7405): Rate equations"
seoTitle: "AQA A-Level Chemistry Rate Equation and Arrhenius Guide"
resourceType: "study-guides"
subject: "chemistry"
level: ["a-levels"]
topic: "Rate equations"
boards: ["aqa"]
qualifications: ["a-level"]
syllabusCodes: ["7405"]
syllabusSeries: "For teaching from September 2015"
stage: "A"
order: 9.1
syllabusTopics:
  - qualification: "a-level"
    topic: "rate-equations-7405"
    subtopic: "rate-equations-subtopic-7405"
description: "A study guide to AQA 7405 section 3.1.9.1: the rate equation, orders and the rate constant, calculations with units, the effect of temperature on k and the Arrhenius equation."
author: "marlbridge-academic-team"
reviewer: "nouman-ahmed"
reviewStatus: "reviewed"
reviewedDate: 2026-12-13
reviewNote: "2026-12-13: credited to nouman-ahmed (accountable teacher, D-379)."
publishedDate: 2026-12-13
featured: false
---

This guide teaches section **3.1.9.1 Rate equations** of the AQA A-level Chemistry specification (7405), for teaching from September 2015. It is A-level only content, examined on Paper 2 (and Paper 3). The subtopic is about the rate equation itself: what its parts mean, how to calculate with it, and how the rate constant k changes with temperature through the Arrhenius equation. How a rate equation is found from experiments is the next subtopic, covered in the [Determination of rate equation study guide](/resources/aqa-a-level-chemistry-7405-determination-of-rate-equation/). The [Rate equations study guide](/resources/aqa-a-level-chemistry-rate-equations/) covers the whole topic. Questions are in the [Rate equations practice questions](/resources/aqa-a-level-chemistry-7405-rate-equations-practice/).

## What the specification asks

| Content and skills | What you must be able to do |
|---|---|
| Rate = k[A]ᵐ[B]ⁿ, where m and n are orders and k is the rate constant | Identify orders and k in a given rate equation |
| Orders are restricted to 0, 1 and 2 | Work with zero, first and second orders |
| Define order of reaction and rate constant | Give precise definitions |
| Perform calculations using the rate equation | Find rate, k or a concentration, with units |
| Explain the qualitative effect of temperature on k | Link to the energy of collisions |
| Perform calculations using k = Ae^(−Ea/RT) | Find k, Ea, A or T |
| Use ln k = −Ea/RT + ln A with experimental data | Plot ln k against 1/T; slope = −Ea/R |
| Zero-order reaction from a concentration–time graph | Find k from the gradient |

The Arrhenius equations and the gas constant R are given in the exam when needed. Use R = 8.31 J K⁻¹ mol⁻¹.

## The rate equation

For a reaction A + B → products, the rate equation has the form

Rate = k[A]ᵐ[B]ⁿ

- **[A]** and **[B]** are concentrations in mol dm⁻³.
- **m** is the **order of reaction with respect to A**: the power to which the concentration of A is raised in the rate equation.
- **n** is the order with respect to B.
- The **overall order** is m + n.
- **k** is the **rate constant**: the constant of proportionality that links the rate to the concentration terms in the rate equation. Its value is fixed at a given temperature.

The orders are found by experiment. They are **not** the coefficients in the balanced equation.

### What each order means

| Order with respect to A | Effect of doubling [A] on rate | Reason |
|---|---|---|
| 0 | No change | [A]⁰ = 1, so A does not affect the rate |
| 1 | Doubles | Rate ∝ [A] |
| 2 | Increases by a factor of 4 | Rate ∝ [A]², and 2² = 4 |

A species with order zero is often left out of the written rate equation. For rate = k[A]²[B]⁰ you may write rate = k[A]².

## Calculations with the rate equation

There are three common calculations. In each one, rearrange first, then substitute.

### Worked example 1: finding the rate

Rate = k[C][D]². At a fixed temperature, k = 1.8 × 10⁻² mol⁻² dm⁶ s⁻¹. Calculate the rate when [C] = 0.40 mol dm⁻³ and [D] = 0.15 mol dm⁻³.

```
Rate = k[C][D]²
     = 1.8 × 10⁻² × 0.40 × (0.15)²
     = 1.8 × 10⁻² × 0.40 × 0.0225
     = 1.62 × 10⁻⁴ mol dm⁻³ s⁻¹
```

Rate is about **1.6 × 10⁻⁴ mol dm⁻³ s⁻¹** (2 significant figures, as in the data). Square [D] before multiplying.

### Worked example 2: finding k

A reaction is first order in E and the rate equation is Rate = k[E]. When [E] = 0.012 mol dm⁻³, the rate is 3.6 × 10⁻⁵ mol dm⁻³ s⁻¹.

```
k = Rate ÷ [E]
  = 3.6 × 10⁻⁵ ÷ 0.012
  = 3.0 × 10⁻³
units: (mol dm⁻³ s⁻¹) ÷ (mol dm⁻³) = s⁻¹
```

k = **3.0 × 10⁻³ s⁻¹**.

### Worked example 3: finding a concentration

Rate = k[F]², with k = 0.25 mol⁻¹ dm³ s⁻¹. What concentration of F gives a rate of 4.0 × 10⁻⁴ mol dm⁻³ s⁻¹?

```
[F]² = Rate ÷ k = 4.0 × 10⁻⁴ ÷ 0.25 = 1.6 × 10⁻³
[F]  = √(1.6 × 10⁻³) = 0.040 mol dm⁻³
```

Remember to take the square root at the end for a second-order reactant.

### Worked example 4: a scale factor

Rate = k[G]²[H]. [G] is increased by a factor of 1.5 and [H] is halved, at constant temperature.

Factor = 1.5² × 0.5 = 2.25 × 0.5 = **1.125**. The rate rises by about 13%.

## Units of the rate constant

The units of k depend on the overall order. Use this method every time:

1. Write k = Rate ÷ (concentration terms).
2. Replace rate by mol dm⁻³ s⁻¹ and each concentration by mol dm⁻³.
3. Cancel, and write the result with negative powers.

| Overall order | Example rate equation | Units of k |
|---|---|---|
| 0 | Rate = k | mol dm⁻³ s⁻¹ |
| 1 | Rate = k[A] | s⁻¹ |
| 2 | Rate = k[A]² or k[A][B] | mol⁻¹ dm³ s⁻¹ |
| 3 | Rate = k[A]²[B] | mol⁻² dm⁶ s⁻¹ |
| 4 | Rate = k[A]²[B]² | mol⁻³ dm⁹ s⁻¹ |

Each extra order adds mol⁻¹ dm³ to the units. Write units in a consistent order (mol, dm, s) so that they are easy to check.

## Zero order and the gradient of a graph

For a zero-order reaction, Rate = k. The rate does not change as the reactant is used up, so a concentration–time graph is a **straight line** and **k = −gradient**.

### Worked example 5

The concentration of reactant J falls in a straight line from 0.075 mol dm⁻³ at t = 0 to 0.030 mol dm⁻³ at t = 300 s.

```
gradient = (0.030 − 0.075) ÷ (300 − 0) = −0.045 ÷ 300 = −1.5 × 10⁻⁴ mol dm⁻³ s⁻¹
k = −gradient = 1.5 × 10⁻⁴ mol dm⁻³ s⁻¹
```

## Temperature and the rate constant

A rate equation shows the effect of concentration. Temperature acts through **k**.

- **Increasing the temperature increases k.** The rate therefore increases even if the concentrations stay the same.
- At a higher temperature, molecules have more kinetic energy. A much larger fraction of collisions have energy at or above the **activation energy, Ea**, so more collisions lead to reaction per unit time.
- A small rise in temperature gives a large rise in k, because the fraction of molecules with energy at or above Ea increases sharply.
- A larger Ea makes k more sensitive to temperature.

## The Arrhenius equation

k = Ae^(−Ea/RT)

- **A** is the Arrhenius constant. It has the same units as k.
- **Ea** is the activation energy in **J mol⁻¹** (convert from kJ mol⁻¹ by multiplying by 1000).
- **T** is the temperature in **kelvin** (add 273 to a temperature in °C).
- **R** = 8.31 J K⁻¹ mol⁻¹.

Calculate the exponent −Ea/RT first, then use the eˣ key.

### Worked example 6: calculating k

A first-order reaction has A = 2.5 × 10¹³ s⁻¹ and Ea = 105 kJ mol⁻¹. Calculate k at 350 K.

```
Ea = 105 × 1000 = 105 000 J mol⁻¹
Ea/RT = 105 000 ÷ (8.31 × 350) = 36.10
k = 2.5 × 10¹³ × e^(−36.10) = 5.2 × 10⁻³ s⁻¹
```

### Worked example 7: calculating Ea

At 400 K, k = 4.2 × 10⁻³ s⁻¹ and A = 1.5 × 10¹² s⁻¹. Calculate Ea.

Take natural logs of k = Ae^(−Ea/RT): ln k = ln A − Ea/RT, so Ea = −RT ln(k/A).

```
k/A = 4.2 × 10⁻³ ÷ 1.5 × 10¹² = 2.8 × 10⁻¹⁵
ln(k/A) = −33.51
Ea = −8.31 × 400 × (−33.51) = 1.11 × 10⁵ J mol⁻¹ = 111 kJ mol⁻¹
```

### Worked example 8: calculating a temperature

For the reaction in worked example 6, find the temperature at which k = 1.0 × 10⁻² s⁻¹.

```
T = Ea ÷ (R × ln(A/k))
ln(A/k) = ln(2.5 × 10¹³ ÷ 1.0 × 10⁻²) = 35.46
T = 105 000 ÷ (8.31 × 35.46) = 356 K
```

Only 6 K above 350 K, k has nearly doubled. This shows how sensitive k is to temperature.

## The straight-line form: finding Ea from data

Taking logs gives

ln k = −Ea/RT + ln A

Compare with y = mx + c:

| y = mx + c | Arrhenius form |
|---|---|
| y | ln k |
| x | 1/T |
| m (gradient) | −Ea/R |
| c (intercept) | ln A |

So a plot of **ln k against 1/T** is a straight line with **slope −Ea/R**.

### Worked example 9

The rate constant of a second-order reaction was measured at four temperatures.

| T / K | k / mol⁻¹ dm³ s⁻¹ | 1/T / K⁻¹ | ln k |
|---|---|---|---|
| 290 | 6.71 | 3.448 × 10⁻³ | 1.904 |
| 310 | 24.3 | 3.226 × 10⁻³ | 3.189 |
| 330 | 75.1 | 3.030 × 10⁻³ | 4.318 |
| 350 | 204 | 2.857 × 10⁻³ | 5.319 |

**Step 1.** Plot ln k (y-axis) against 1/T (x-axis) and draw the best-fit straight line.

**Step 2.** Take the gradient using two points far apart on the line:

```
gradient = (5.319 − 1.904) ÷ (2.857 × 10⁻³ − 3.448 × 10⁻³)
         = 3.415 ÷ (−5.91 × 10⁻⁴)
         = −5.78 × 10³ K
```

**Step 3.** Ea = −gradient × R = 5.78 × 10³ × 8.31 = 4.80 × 10⁴ J mol⁻¹ = **48.0 kJ mol⁻¹**.

**Step 4 (if asked for A).** ln A = ln k + Ea/RT, using a point on the line:

```
ln A = 1.904 + (48 000 × 3.448 × 10⁻³ ÷ 8.31) = 1.904 + 19.92 = 21.82
A = e^21.82 = 3.0 × 10⁹ mol⁻¹ dm³ s⁻¹
```

The 1/T axis is often labelled in units of 10⁻³ K⁻¹. Include that factor when you work out the gradient.

## Common mistakes

- Using the coefficients in the balanced equation as orders.
- Forgetting to square a second-order concentration, or to take the square root when finding it.
- Giving k without units, or with units for the wrong overall order.
- Using Ea in kJ mol⁻¹ or T in °C in the Arrhenius equation.
- Dropping the minus sign in the exponent, which gives a huge k.
- Saying the gradient of the ln k plot is Ea. It is −Ea/R.
- Saying that temperature changes the orders. It changes k.
- Saying that a higher temperature increases Ea. Ea is a property of the reaction pathway.

## Exam technique for the command words

- **Define** order or rate constant: use the words "power" and "rate equation" for order, and "constant of proportionality" for k.
- **Calculate**: rearrange first, show substitution, then give the answer with units and sensible significant figures.
- **Deduce** the units of k: show the cancelling of units.
- **Explain** the effect of temperature on k: refer to energy and to the fraction of collisions at or above Ea.
- **Use the data** to find Ea: plot, take the gradient from the line (not from table rows unless they lie on it), and multiply by −R.

## Frequently asked questions

**Does a catalyst change k?**
Yes. A catalyst provides a route with a lower activation energy, so k is larger at the same temperature. The orders may also change, because the mechanism is different.

**Why must T be in kelvin?**
The Arrhenius equation is derived with absolute temperature. A temperature in °C can be zero or negative, which makes Ea/RT meaningless.

**Does the value of A change with temperature?**
At this level, A is treated as a constant for a given reaction.

## Official syllabus

AQA, *AS and A-level Chemistry* specification (7404/7405), for AS and A-level exams June 2016 onwards: section 3.1.9.1 Rate equations.
