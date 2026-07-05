# Cafe Slow

## What This Is

A premium landing page for "Cafe Slow", a sanctuary for digital nomads, dreamers, and slow-living enthusiasts. The website features an interactive, physics-based Three.js canvas on the first page that responds to user scroll, followed by standard curated sections (Menu, Ambience, Philosophy, and Location/Contact) that maintain the original design aesthetics.

## Core Value

Create an outstanding, highly interactive, and visually stunning first impression using Three.js and custom scroll-driven physics to slow the user down and emphasize the brand's philosophy.

## Requirements

### Validated

- ✓ Concept and design backup compiled — [cafe_slow_backup.md](file:///c:/Users/Yash%20Sharma/Desktop/w1/cafe_slow_backup.md)

### Active

- [ ] Initialize project configuration and GSD files (`config.json`, `REQUIREMENTS.md`, `ROADMAP.md`, `STATE.md`)
- [ ] Set up the empty canvas `index.html` structure with CDN links for GSAP, ScrollTrigger, Lenis, and Three.js
- [ ] Implement a Three.js canvas on Page 1 simulating organic brown coffee/tea flakes
- [ ] Add physics to the Three.js scene where flakes fall and accumulate on the bounding box/colliders of the "CAFE SLOW" brand name
- [ ] Lock scroll-driven progression until a flake accumulation threshold is met on Page 1, then transition smoothly to subsequent pages
- [ ] Integrate subsequent sections (Menu, Ambience, Philosophy, and Location/Contact) matching the original color schemes and design tokens
- [ ] Sync the entire experience with Lenis smooth scroll and GSAP ScrollTrigger

### Out of Scope

- [ ] Server-side booking system or order processing — keeping v1 static/frontend-only
- [ ] Multi-page architecture — keeping it as a single-page timeline experience
- [ ] Custom 3D meshes for Cafe inventory in v1 — focusing purely on flake physics for Page 1

## Context

- The workspace has been reset to an empty canvas `index.html` to begin building clean.
- Legacy styles and structures are preserved in `cafe_slow_backup.md` for easy porting.
- Three.js is chosen as the library for the interactive particle simulation on the Hero page.

## Constraints

- **Tech Stack**: Vanilla HTML/CSS/JS with external CDN dependencies (GSAP, ScrollTrigger, Lenis, Three.js).
- **Performance**: High frame rate particle simulation (60fps) on both desktop and mobile devices.

## Key Decisions

| Decision | Rationale | Outcome |
| :--- | :--- | :--- |
| Starting from clean canvas | Prevents legacy ScrollTrigger/GSAP collisions during Three.js integration | ✓ Good |
| HTML text with 3D overlay physics | Retains SEO friendliness and screen reader accessibility for "CAFE SLOW" text | — Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-07-05 after initialization*
