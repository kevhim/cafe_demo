# Phase 02: Three.js Hero Canvas & Scroll Physics - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-07-05
**Phase:** 02-three-js-hero-canvas-scroll-physics
**Areas discussed:** Particle Aesthetics, Collision Mapping, Scroll Locking & Release Behavior

---

## Particle Aesthetics

| Option | Description | Selected |
|--------|-------------|----------|
| Coffee grounds (Granular) | Espresso brown color, tiny granular particles | ✓ |
| Loose tea leaves (Flat quads) | Asymmetrical leaf-shaped flakes, multiple warm colors | |

**User's choice:** Coffee grounds, espresso brown color
**Notes:** Decided to align particle design with standard roasted coffee ground style, using the Espresso brand color token.

---

## Collision Mapping

| Option | Description | Selected |
|--------|-------------|----------|
| Option A (Bounding Boxes) | Align rectangular bounds for each letter; highly performant and responsive | ✓ |
| Option B (Canvas Pixel Mask) | Samples text transparency map; pixel-perfect but high GPU overhead | |

**User's choice:** Option A
**Notes:** Recommended to meet mobile Safari and Android rendering performance targets.

---

## Scroll Locking & Release Behavior

| Option | Description | Selected |
|--------|-------------|----------|
| Locked scroll + progress ring | Scroll lock with extra visual instructions/progress UI indicators | |
| Locked scroll + natural scrolling | Scroll lock releases on threshold; canvas scrolls out of viewport naturally; no visual cues | ✓ |

**User's choice:** Natural scrolling on release, particles remain in place on the Hero section, no visual cues
**Notes:** Decided against any progress bar or instructions. Page scrolls naturally once unlocked, and the Three.js canvas scrolls along with the page content.

---

## the agent's Discretion

- Physics tuning (gravity, particle size distribution, drag, wind/mouse-repulsion).
- Exact target flake count to unlock scroll.

## Deferred Ideas

- None.

---

*Phase: 02-three-js-hero-canvas-scroll-physics*
*Discussion log generated: 2026-07-05*
