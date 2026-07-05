# Requirements: Cafe Slow

**Defined:** 2026-07-05
**Core Value:** Create an outstanding, highly interactive, and visually stunning first impression using Three.js and custom scroll-driven physics to slow the user down and emphasize the brand's philosophy.

## v1 Requirements

### Global Layout & Navigation

- [ ] **GLOB-01**: Fixed header navigation menu with "CAFE SLOW" logo and section links.
- [ ] **GLOB-02**: Navigation links use `mix-blend-mode: difference` to automatically invert link colors against light and dark background sections.
- [ ] **GLOB-03**: Smooth inertial scroll integration using Lenis, synced with GSAP ScrollTrigger.

### Hero & Three.js Interaction (Page 1)

- [ ] **HERO-01**: Hero section displays the brand name "CAFE SLOW" in a minimalist layout.
- [ ] **HERO-02**: A background/overlay Three.js Canvas simulates organic brown coffee/tea flakes falling under simulated gravity.
- [ ] **HERO-03**: Falling flakes physically collide and accumulate on the Y-boundaries corresponding to the letters of the "CAFE SLOW" text.
- [ ] **HERO-04**: Page scrolling is initially locked on the Hero section; mousewheel/touch scroll input accelerates flake generation rather than scrolling the page.
- [ ] **HERO-05**: Scroll unlocks once the flake accumulation on the text reaches a predefined threshold, allowing the user to scroll to the next page.
- [ ] **HERO-06**: Provide a clear configuration checkpoint in the code to easily switch between rendering styles or particle physics settings.

### Content Sections

- [ ] **MENU-01**: Menu section ("The Culinary Canvas") displaying the 6 high-concept items in a two-column responsive grid.
- [ ] **AMBI-01**: Ambience section ("Designed for Slow Living") with copy and a JAPANDI style interior image.
- [ ] **PHIL-01**: Philosophy section ("Crafting Slow Moments") focusing on the cozy, slow-living ethos.
- [ ] **LOC-01**: Location section ("Find Your Corner") with details card containing address, hours, contact information, and footer copyright.

### Transitional Animations

- [ ] **TRAN-01**: Hero &rarr; Menu transition: Coffee cup SVGs tilt and pour coffee down, triggering a spill clip-path expansion with SVG fractal noise filter.
- [ ] **TRAN-02**: Menu &rarr; Ambience transition: A top-down coffee cup at the bottom draws and rises SVG steam wisps, dissolving the menu section into terracotta ambience.
- [ ] **TRAN-03**: Ambience &rarr; Philosophy transition: A 3D-perspective card flips $180^\circ$ on the Y-axis and scales to fill the viewport.
- [ ] **TRAN-04**: Philosophy &rarr; Location transition: A diagonal cloth sweep wipes the screen clean, dropping animated table props (Plate, Cup, Fork, Knife, Plant).

## v2 Requirements

### Interactive Features

- **INT-01**: Interactive 3D cup model in Menu page where users can drag/rotate it.
- **INT-02**: Particle steam rising dynamically based on mouse hover coordinates.

## Out of Scope

| Feature | Reason |
| :--- | :--- |
| Server-side Reservation System | Out of scope for static presentation focus |
| Full 3D Room Exploration | Too high performance overhead, focus is on text-collision particle effects |
| Single Page Router | Defer to v2 if page count grows; keep as scrolled layout for now |

## Traceability

| Requirement | Phase | Status |
| :--- | :--- | :--- |
| GLOB-01 | Phase 1 | Pending |
| GLOB-02 | Phase 1 | Pending |
| GLOB-03 | Phase 1 | Pending |
| HERO-01 | Phase 2 | Pending |
| HERO-02 | Phase 2 | Pending |
| HERO-03 | Phase 2 | Pending |
| HERO-04 | Phase 2 | Pending |
| HERO-05 | Phase 2 | Pending |
| HERO-06 | Phase 2 | Pending |
| MENU-01 | Phase 3 | Pending |
| AMBI-01 | Phase 3 | Pending |
| PHIL-01 | Phase 3 | Pending |
| LOC-01 | Phase 3 | Pending |
| TRAN-01 | Phase 4 | Pending |
| TRAN-02 | Phase 4 | Pending |
| TRAN-03 | Phase 4 | Pending |
| TRAN-04 | Phase 4 | Pending |

**Coverage:**
- v1 requirements: 17 total
- Mapped to phases: 17
- Unmapped: 0 ✓

---
*Requirements defined: 2026-07-05*
*Last updated: 2026-07-05 after start-over requirements definition*
