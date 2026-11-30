---
title: "IB Diploma Programme Physics (DP Physics): C.5 Doppler effect"
resourceType: "study-guides"
subject: "physics"
level: ["ib"]
topic: "Topic C – Wave behaviour"
boards: ["ib"]
qualifications: ["ib-dp"]
syllabusCodes: ["DP Physics"]
syllabusSeries: "First assessment 2025"
order: 3.5
syllabusTopics:
  - qualification: "ib-dp"
    topic: "ib-dp-physics-topic-c"
    subtopic: "ib-dp-physics-c-5"
description: "Study guide to IB DP Physics C.5 Doppler effect: wavefront diagrams, why source and observer differ, light shifts and spectral lines, and HL sound formulas."
author: "marlbridge-academic-team"
reviewer: "iftikhar-azeemi"
reviewStatus: "reviewed"
reviewedDate: 2026-11-18
reviewNote: "2026-11-18: credited to iftikhar-azeemi (accountable teacher, D-379). 2026-11-24: markdown section headings retitled so they read apart from the page blocks (audit P17)."
publishedDate: 2026-11-18
featured: false
---

This guide covers sub-topic C.5, Doppler effect, in theme C (Wave behaviour) of the IB *Physics guide* (first assessment 2025). The nature of the effect, wavefront diagrams, the light-wave relationship Δf/f = Δλ/λ ≈ v/c and spectral-line shifts are for SL and HL. The formulas for sound and other mechanical waves with a moving source or a moving observer are additional higher level (HL only), and are marked below.

The [travelling waves and Doppler effect study guide](/resources/ib-dp-physics-travelling-waves-and-the-doppler-effect/) states each formula with one example. This page explains where the formulas come from, why a moving source and a moving observer give different results for sound, how to handle two-reading problems, and how spectral data reveal orbital motion. Use the [C.5 revision notes](/resources/ib-dp-physics-c-5-revision-notes/) for recall and the [C.5 practice questions](/resources/ib-dp-physics-c-5-practice/) to test yourself. The wave quantities used here are taught in the [C.2 Wave model study guide](/resources/ib-dp-physics-c-2/).

## What this sub-topic covers

| Part | What you must be able to do | Tier |
|---|---|---|
| C.5 | Describe the nature of the Doppler effect for sound and electromagnetic waves | SL and HL |
| C.5 | Represent the Doppler effect with wavefront diagrams for a moving source or a moving observer | SL and HL |
| C.5 | Use Δf/f = Δλ/λ ≈ v/c for light from a moving source or observer | SL and HL |
| C.5 | Use spectral-line shifts to find the velocity of stars and galaxies | SL and HL |
| C.5 | Use f′ = f v/(v ± us) and f′ = f(v ± uo)/v for sound and other mechanical waves | HL only |

## The effect in one sentence

The **Doppler effect** is the change in observed frequency (and wavelength) of a wave when there is relative motion between the source and the observer. Approach gives a higher frequency; separation gives a lower one. Only the component of velocity **along the line joining source and observer** matters.

## Wavefront diagrams: where the change comes from

Draw wavefronts as circles, each one emitted one period T after the last.

**Stationary source, stationary observer.** Concentric circles, spaced λ apart; the observer receives f wavefronts per second.

**Moving source.** Each circle is centred on the point where the source was when it emitted it. In one period the wave travels vT, but the source moves usT in the same direction. So, ahead of the source:

λ′ = vT − usT = (v − us)/f

and behind it λ′ = (v + us)/f. The wave speed in the medium is still v, so the observed frequency ahead is

f′ = v/λ′ = f v/(v − us)

That is where the HL formula comes from. The source has changed the **wavelength in the medium**.

**Moving observer.** The source is still, so the circles stay concentric and λ is unchanged. An observer moving towards the source at uo meets wavefronts at a relative speed v + uo, so

f′ = (v + uo)/λ = f(v + uo)/v

The **wavelength is not changed**; the observer simply meets wavefronts more often.

**Exam point:** for sound, a source moving at 20 m s⁻¹ towards you and you moving at 20 m s⁻¹ towards the source do **not** give the same frequency, because the medium (air) provides a frame of reference. For light there is no medium, so only the relative velocity matters, and for v much less than c the two cases agree.

<figure class="topic-figure">
  <img src="https://img.marlbridge.com/ib-dp-physics-c-5--01-moving-source-wavefronts.webp" width="900" height="782" alt="Wavefront diagram for a source moving to the right. Four circular wavefronts are each centred where the source was when it emitted them, so they bunch up ahead of the source (shorter wavelength, observer A hears a higher frequency) and spread out behind it (longer wavelength, observer B hears a lower frequency)." loading="lazy">
  <figcaption>Ahead of a moving source wavefronts bunch up; behind it they spread out.</figcaption>
</figure>

## Doppler effect for light (SL and HL)

Light always travels at c relative to any observer, so the sound formulas do not apply. For relative speeds much smaller than c:

**Δf/f = Δλ/λ ≈ v/c**

where f and λ are the emitted (rest) values and Δf, Δλ are the shifts.

- Source and observer **separating**: λ increases, f decreases: **redshift**.
- Source and observer **approaching**: λ decreases, f increases: **blueshift**.

**Worked example 1 (blueshift).** The hydrogen line with rest wavelength 656.3 nm is observed at 655.0 nm in the spectrum of a star.

- Δλ = 655.0 − 656.3 = −1.3 nm (shorter, so the star is approaching).
- v = c|Δλ|/λ = 3.00 × 10⁸ × 1.3/656.3 = **5.9 × 10⁵ m s⁻¹** towards us.
- v/c ≈ 0.002, so the approximation is valid.

**Worked example 2 (frequency form).** A spacecraft transmits a radio signal at 8.4 GHz while moving directly away from Earth at 15 km s⁻¹.

- Δf = f v/c = 8.4 × 10⁹ × 1.5 × 10⁴ / 3.00 × 10⁸ = 4.2 × 10⁵ Hz.
- Received frequency = 8.4 × 10⁹ − 4.2 × 10⁵ Hz, a decrease of **0.42 MHz**.
- The fractional shift is tiny (5 × 10⁻⁵), yet easily measured, which is why Doppler tracking can find a spacecraft's speed precisely.

## Spectral lines and the motion of stars and galaxies (SL and HL)

Each element absorbs and emits light at a fixed set of wavelengths (theme E). In the spectrum of a star or galaxy, the **pattern** of lines is recognisable, but the whole pattern is shifted.

1. Identify a known line (for example a hydrogen line).
2. Measure its observed wavelength and compare with the laboratory value.
3. The sign of Δλ gives the direction: longer means receding, shorter means approaching.
4. Δλ/λ gives the speed along the line of sight.

Every line in the pattern shifts by the **same fraction** of its own wavelength, which confirms that the shift is due to motion, not to a different element.

**Worked example 3 (orbital motion).** A line with rest wavelength 500.00 nm in a star's spectrum moves regularly between 499.88 nm and 500.12 nm.

- Maximum Δλ = 0.12 nm either side.
- Maximum line-of-sight speed = 3.00 × 10⁸ × 0.12/500.00 = **7.2 × 10⁴ m s⁻¹**.
- The shift alternates between blue and red, so the star is moving alternately towards and away from us: it is **orbiting** another body, such as an unseen companion star.

Light from distant galaxies is redshifted, showing that they are receding.

<figure class="topic-figure">
  <img src="https://img.marlbridge.com/ib-dp-physics-c-5--02-spectral-line-shift.webp" width="900" height="682" alt="Three visible spectra with dark hydrogen absorption lines. In the laboratory spectrum the lines are at their rest positions. For a star approaching, all lines move towards shorter wavelengths (blueshift); for a star receding they move towards longer wavelengths (redshift). Each line shifts by the same fraction of its wavelength." loading="lazy">
  <figcaption>Approach shifts the whole line pattern to shorter wavelength; recession to longer.</figcaption>
</figure>

<figure class="topic-figure">
  <img src="https://img.marlbridge.com/ib-dp-physics-c-5--03-orbiting-star-line.webp" width="900" height="592" alt="Graph of observed wavelength against time for a spectral line of rest wavelength 500.00 nanometres, swinging regularly between 499.88 and 500.12 nanometres. The alternating blueshift and redshift shows the star is orbiting another body, with a maximum line-of-sight speed of 7.2 times 10 to the 4 metres per second." loading="lazy">
  <figcaption>A line swinging blue and red either side of rest means the star is orbiting.</figcaption>
</figure>

## HL only: sound and mechanical waves

With v the wave speed relative to the medium, us the source speed and uo the observer speed:

```
Moving source:    f′ = f v/(v ± us)      use −  for approach, +  for recession
Moving observer:  f′ = f (v ± uo)/v      use +  for approach, −  for recession
```

**Sign check:** approaching always gives f′ > f. If your answer is lower for an approaching case, a sign is wrong.

**Worked example 4 (HL, two readings).** A train sounds its horn while passing a stationary listener. The listener hears 560 Hz as it approaches and 480 Hz as it moves away. Use v = 340 m s⁻¹. Find the train's speed and the horn's frequency.

```
Approach:   560 = f × 340/(340 − us)
Recession:  480 = f × 340/(340 + us)
Divide:     560/480 = (340 + us)/(340 − us)
            7(340 − us) = 6(340 + us)
            2380 − 7us = 2040 + 6us
            13us = 340   →   us = 26 m s⁻¹
Then:       f = 560 × (340 − 26.2)/340 = 517 Hz
```

Answer: **us ≈ 26 m s⁻¹, f ≈ 517 Hz**. Dividing the two equations removes f, which is the key step.

**Worked example 5 (HL, moving observer).** A cyclist rides directly away from a stationary siren of 650 Hz at 8.0 m s⁻¹.

- f′ = 650 × (340 − 8.0)/340 = **635 Hz**.
- The wavelength in the air is unchanged at 340/650 = 0.523 m.

<figure class="topic-figure">
  <img src="https://img.marlbridge.com/ib-dp-physics-c-5--04-train-two-readings.webp" width="900" height="612" alt="A train sounding its horn passes a stationary listener, who hears 560 hertz as it approaches and 480 hertz as it recedes. Using v = 340 metres per second and dividing the two Doppler equations gives a train speed of about 26 metres per second and a horn frequency of about 517 hertz." loading="lazy">
  <figcaption>Dividing the approach and recession equations removes f.</figcaption>
</figure>

## Common mistakes

- Saying the **wave speed** changes. For sound, the source changes the wavelength, the observer changes the rate of meeting wavefronts; the speed in the medium stays v.
- Using the total velocity rather than the component along the line of sight.
- Applying the sound formulas to light.
- Using Δλ/λ ≈ v/c when v is not much smaller than c.
- Taking λ in Δλ/λ as the observed value rather than the rest value (it matters little for small shifts, but use the rest value).
- Mixing up redshift (receding) and blueshift (approaching).
- Including both a moving source and a moving observer in one problem; the guide's problems involve one at a time.

## Exam technique

- **Describe** (wavefront diagrams): say where wavefronts are closer together and what that does to λ and f.
- **Explain** the difference between source and observer motion for sound: the source changes λ; the observer changes the rate of meeting wavefronts.
- **Determine** a speed from a spectrum: show Δλ, the ratio, and state the direction.
- **Calculate** (HL): write the formula with the sign chosen, substitute, then sense-check that approach gives a higher frequency.

## More on this topic

- [C.5 revision notes](/resources/ib-dp-physics-c-5-revision-notes/)
- [C.5 practice questions](/resources/ib-dp-physics-c-5-practice/)
- [Atomic structure and spectra study guide](/resources/ib-dp-physics-atomic-structure-rutherford-scattering-spectra-and-the/), for where spectral lines come from

## Official syllabus

Source: *Physics guide*, first assessment 2025, International Baccalaureate Organization (Diploma Programme), theme C Wave behaviour, sub-topic C.5 Doppler effect.
