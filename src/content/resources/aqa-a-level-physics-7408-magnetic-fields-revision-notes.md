---
title: "AQA A-Level Physics (7408): Magnetic fields -- Revision Notes"
resourceType: "revision-notes"
subject: "physics"
level: ["a-levels"]
topic: "Fields and their consequences"
boards: ["aqa"]
qualifications: ["a-level"]
syllabusCodes: ["7408"]
syllabusSeries: "For first teaching 2015"
order: 7.5
syllabusTopics:
  - qualification: "a-level"
    topic: "fields-and-their-consequences"
    subtopic: "magnetic-fields-aqa-alevel"
description: "Condensed AQA A-Level Physics 7408 magnetic fields notes: F = BIl, F = BQv, flux linkage, induction, rms values, oscilloscopes, transformers and a self-test."
author: "marlbridge-academic-team"
reviewer: "hassan"
reviewStatus: "reviewed"
reviewedDate: 2026-11-18
reviewNote: "2026-11-18: credited to hassan (accountable teacher, D-379)."
publishedDate: 2026-11-18
featured: false
---

Condensed notes for sub-section 3.7.5 Magnetic fields of the AQA AS and A-level Physics specification (7407/7408, AS and A-level exams June 2016 onwards). It is A-level only and assessed in Paper 2. Worked examples are in the [magnetic fields study guide](/resources/aqa-a-level-physics-7408-magnetic-fields/); test yourself with the [magnetic fields practice questions](/resources/aqa-a-level-physics-7408-magnetic-fields-practice/). Section 3.7 as a whole is in the [Fields and their consequences revision notes](/resources/aqa-a-level-physics-fields-and-their-consequences-revision-notes/).

## Equations

| Equation | Meaning | Units |
|---|---|---|
| F = BIl | force on current, B ⊥ I | N |
| F = BQv | force on moving charge, B ⊥ v | N |
| r = mv/BQ | radius of circular path | m |
| f = BQ/2πm | orbital (cyclotron) frequency | Hz |
| Φ = BA | flux, B normal to A | Wb |
| NΦ = BAN cos θ | flux linkage, θ between B and the normal | Wb turns |
| ε = NΔΦ/Δt | Faraday's law | V |
| ε = Blv | straight conductor moving ⊥ B | V |
| ε = BANω sin ωt | rotating coil | V |
| V_rms = V₀/√2; I_rms = I₀/√2 | sinusoidal ac | V; A |
| Nₛ/Nₚ = Vₛ/Vₚ | ideal transformer | — |
| efficiency = IₛVₛ/IₚVₚ | transformer efficiency | — |
| P_loss = I²R | transmission loss | W |

## 3.7.5.1–3.7.5.2 Forces: recall

- **Left-hand rule**: First finger Field, seCond finger Current (conventional), thuMb Motion.
- **Tesla**: B giving 1 N on 1 m of wire carrying 1 A perpendicular to the field.
- No force if current is parallel to B.
- **Required practical 10**: magnet on top pan balance, fixed wire; F = Δm g; vary I (and l, B) and plot F against I, gradient Bl.
- Electrons: point the second finger **opposite** to their motion.
- BQv is perpendicular to v → no work → constant speed → circular path.
- Faster particle → larger radius, **same period**.
- **Cyclotron**: two hollow semicircular electrodes in a uniform B; fixed-frequency alternating p.d. accelerates particles at each gap crossing; they spiral outwards.

<figure class="topic-figure">
  <img src="https://img.marlbridge.com/aqa-a-level-physics-7408-magnetic-fields--01-circular-path-in-field.webp" width="900" height="620" alt="A positively charged particle moves anticlockwise on a circular path in a uniform magnetic field that points into the page, shown by crosses. At the bottom of the circle its velocity v points right and the force F points up towards the centre. The force is perpendicular to the velocity, so the speed is constant. The radius is r = mv/BQ." loading="lazy">
  <figcaption>A magnetic force perpendicular to the velocity does no work, so a charged particle keeps a constant speed and moves in a circle of radius r = mv/BQ.</figcaption>
</figure>

## 3.7.5.3 Flux and flux linkage: recall

- Φ = BA when B is normal to A; flux linkage = NΦ.
- Coil normal parallel to B (θ = 0): maximum linkage BAN.
- Coil plane parallel to B (θ = 90°): zero linkage.
- **Required practical 11**: search coil + oscilloscope in an alternating field; induced peak emf ∝ flux linkage ∝ cos θ.

## 3.7.5.4 Induction: recall

- An emf is induced whenever flux linkage **changes** (moving magnet, moving coil, changing current nearby).
- **Faraday**: emf = rate of change of flux linkage.
- **Lenz**: induced current opposes the change causing it (conservation of energy).
- Rotating coil: emf maximum when the coil plane is **parallel** to B (linkage zero but changing fastest).
- Faster rotation → larger peak emf and higher frequency.
- emf is the gradient of the NΦ–t graph (with a minus sign for direction).

## 3.7.5.5 Alternating current: recall

| Quantity | Relation to peak V₀ |
|---|---|
| rms | V₀/√2 |
| peak-to-peak | 2V₀ |
| UK mains | 230 V rms, 325 V peak, 651 V peak-to-peak |

- rms = steady d.c. value giving the same mean power in a resistor.
- **Oscilloscope**: voltage = divisions × Y-gain (V div⁻¹); time = divisions × time base (s div⁻¹); f = 1/T.
- d.c. input shifts the trace; ac with time base off gives a vertical line of length V_pp.

## 3.7.5.6 Transformers: recall

- Alternating primary current → changing flux in core → emf induced in secondary.
- Step-up: Nₛ > Nₚ; step-down: Nₛ < Nₚ.
- Works only with **changing** current (ac), not steady d.c.

| Loss | Reduction |
|---|---|
| Eddy currents heating the core | laminated core with insulated layers |
| Resistance of windings | thick, low-resistance wire |
| Magnetising and demagnetising core | soft iron core |
| Flux leakage | coils wound together on one core |

- **Transmission**: for fixed P, higher V → lower I → much lower I²R loss (loss ∝ 1/V²).

## Key terms

| Term | Meaning |
|---|---|
| Magnetic flux density | Force per unit current per unit length on a perpendicular wire |
| Magnetic flux | Φ = BA, with B normal to A |
| Flux linkage | NΦ for a coil of N turns |
| Weber | Unit of flux, 1 T m² |
| Faraday's law | Induced emf equals rate of change of flux linkage |
| Lenz's law | Induced current opposes the change producing it |
| rms value | Equivalent steady value delivering the same power |
| Eddy currents | Induced currents circulating in a conductor such as a core |

## Exam traps

- Measure θ from the **normal**, not from the plane of the coil.
- Peak emf when flux linkage is **zero**, not maximum.
- Convert rpm to rad s⁻¹ for ω.
- Use the cable resistance and current for the loss, not the transmission voltage.
- An "average emf" uses the total change in flux linkage over the total time.
- Electrons deflect the opposite way to protons in the same field.

## Self-test

**1.** Define the tesla.
**2.** A 0.20 m wire carries 4.0 A at right angles to a 0.15 T field. Find F.
**3.** Why does a magnetic field not change a charged particle's speed?
**4.** How does the radius change if a particle's speed doubles?
**5.** State Faraday's law.
**6.** State Lenz's law.
**7.** A 100-turn coil of area 0.010 m² is in 0.50 T, normal along B. Find the flux linkage.
**8.** That flux linkage falls to zero in 0.25 s. Find the average emf.
**9.** Mains peak voltage for 230 V rms?
**10.** Why are transformer cores laminated?
**11.** A transformer steps 230 V down to 11.5 V with 1000 primary turns. Find Nₛ.
**12.** By what factor does transmission loss fall if the voltage is increased tenfold at the same power?

## Self-test answers

**1.** The flux density producing a force of 1 N on 1 m of wire carrying 1 A at right angles to the field.
**2.** F = 0.15 × 4.0 × 0.20 = 0.12 N.
**3.** The force is perpendicular to the velocity, so no work is done on the particle.
**4.** It doubles (r = mv/BQ).
**5.** Induced emf equals the rate of change of flux linkage.
**6.** The induced current flows in a direction that opposes the change producing it.
**7.** NΦ = 0.50 × 0.010 × 100 = 0.50 Wb turns.
**8.** 0.50/0.25 = 2.0 V.
**9.** 230√2 = 325 V.
**10.** To reduce eddy currents and the heating they cause.
**11.** Nₛ = 1000 × 11.5/230 = 50.
**12.** 100.

## Official syllabus

AQA AS and A-level Physics specification (7407/7408), AS and A-level exams June 2016 onwards: section 3.7.5 Magnetic fields (A-level only).
