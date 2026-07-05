# Phase 1: Project Setup & Global Layout - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-07-05
**Phase:** 01-Project Setup & Global Layout
**Areas discussed:** CSS Organization, Scroll Feel / Easing, Navigation Jumps

---

## CSS Organization

| Option | Description | Selected |
| :--- | :--- | :--- |
| Inline styles | Keep all styles in index.html for fast loading and self-contained builds | |
| Separate index.css | Modular stylesheet linked externally | ✓ |

**User's choice:** Separate index.css
**Notes:** User emphasized that mobile performance on Android/iOS is important alongside high visual appeal. Preloading the stylesheet will be used to optimize delivery.

---

## Scroll Feel / Easing

| Option | Description | Selected |
| :--- | :--- | :--- |
| Standard smooth scroll | Default Lenis scrolling responsiveness | |
| Custom slow | Heavy deceleration curve matching the slow living theme | ✓ |

**User's choice:** Custom slow
**Notes:** Decouples navigation pacing to establish a calmer, slower user interaction pattern.

---

## Navigation Jumps

| Option | Description | Selected |
| :--- | :--- | :--- |
| Standard jumps | Let browser handle hash anchor jumps immediately | |
| Smooth GSAP scroll | Interpolated smooth scrolling to section positions on click | ✓ |

**User's choice:** Smooth GSAP scroll (chosen by agent discretion)
**Notes:** Keeps the visual progression consistent with Lenis smooth scrolling.

---

## the agent's Discretion

- Easing equation/duration parameters for custom scroll feel.
- Mobile viewport adjustments and responsive touch layout setups.

---

## Deferred Ideas

None.
