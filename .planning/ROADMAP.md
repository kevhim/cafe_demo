# Roadmap: Cafe Slow

## Overview

This roadmap defines the implementation path for the new Cafe Slow interactive landing page. We are building the site from a clean slate to implement a custom physics-based Three.js hero interaction where flakes fall and accumulate on the brand name. The subsequent pages will maintain the curated design elements and smooth scroll transitions from our original concept.

## Phases

- [x] **Phase 1: Project Setup & Global Layout** - Scaffold base HTML, load dependencies, and build the navigation layout.
- [ ] **Phase 2: Three.js Hero Canvas & Scroll Physics** [Planned] - Implement Three.js particle falling, text boundaries collision, and scroll lock-to-unlock mechanism.
- [ ] **Phase 3: Content Sections Porting** - Rebuild and style Menu, Ambience, Philosophy, and Location pages.
- [ ] **Phase 4: Transitional Animations Integration** - Program the 4 complex GSAP-driven scroll transitions (Pour & Spill, Steam Rise, Card Flip, Table Wipe).

---

## Phase Details

### Phase 1: Project Setup & Global Layout
**Goal**: Scaffold empty canvas index.html, import external CDNs, establish Lenis smooth scrolling, and design global difference-blend navigation header.
**Mode**: mvp
**Depends on**: Nothing
**Requirements**: [GLOB-01, GLOB-02, GLOB-03]
**Success Criteria**:
  1. Base HTML boilerplate structure exists with Lenis, GSAP, and Three.js loaded from CDNs.
  2. Fixed navigation header displays the "CAFE SLOW" logo and navigation links.
  3. Navigation elements invert colors using `mix-blend-mode: difference` when crossing background section boundaries.
  4. Smooth scroll container is initialized and active.
**Plans**: 1 plan

Plans:
- [x] 01-01: Set up HTML boilerplate, CDNs, Lenis scroll container, and Nav Header structure.

### Phase 2: Three.js Hero Canvas & Scroll Physics
**Goal**: Build a Three.js canvas in the Hero section, simulate organic falling tea/coffee flakes, detect/project collision boundaries for the brand letters, and lock/unlock scroll based on flake accumulation.
**Mode**: mvp
**Depends on**: Phase 1
**Requirements**: [HERO-01, HERO-02, HERO-03, HERO-04, HERO-05, HERO-06]
**Success Criteria**:
  1. Three.js canvas runs behind/over the Hero text without rendering glitches.
  2. Particles styled as organic brown flakes fall under simulated gravity.
  3. Flakes collide and pile up on Y-coordinates matching the letters of the "CAFE SLOW" brand name.
  4. Scrolling on the Hero page generates new flakes instead of page scrolling.
  5. Scroll lock automatically releases and transitions smoothly once a flake accumulation threshold is hit.
  6. Configuration checkpoint object exists in code for easy styling/physics tweaks.
**Plans**: 2 plans

Plans:
- [ ] 02-01: Implement Three.js canvas, falling flake particle simulation, and collision boundary mapping. [Planned]
- [ ] 02-02: Build the scroll-driven flake generation, scroll-locking mechanism, and threshold transition code. [Planned]

### Phase 3: Content Sections Porting
**Goal**: Port and style Menu, Ambience, Philosophy, and Location content sections from the concept backup, preserving all visual design tokens.
**Mode**: mvp
**Depends on**: Phase 2
**Requirements**: [MENU-01, AMBI-01, PHIL-01, LOC-01]
**Success Criteria**:
  1. The Culinary Canvas menu grid displays all 6 items with proper prices.
  2. Ambience section has the JAPANDI description and details.
  3. Philosophy section and Location section load fully and adapt responsively to mobile/tablet sizes.
**Plans**: 1 plan

Plans:
- [ ] 03-01: Port and style the Menu, Ambience, Philosophy, and Location content markup.

### Phase 4: Transitional Animations Integration
**Goal**: Implement and sync the 4 custom scroll-based transitions (Pour & Spill, Steam Rise, Card Flip, Table Wipe) using GSAP ScrollTrigger.
**Mode**: mvp
**Depends on**: Phase 3
**Requirements**: [TRAN-01, TRAN-02, TRAN-03, TRAN-04]
**Success Criteria**:
  1. Pour & Spill transition executes a tilted cup SVG stream, circular SVG turbulence spill clip-path reveal, and background shifts.
  2. Steam Rise transition draws and rises 3 steam paths and blurs out menu section.
  3. Card Flip transition flips the philosophy card 180 degrees on Y-axis and expands full-screen.
  4. Table Wipe transition sweeps wiper cloth diagonally, clip-paths background, and drops plate, cup, cutlery, and succulent.
**Plans**: 2 plans

Plans:
- [ ] 04-01: Build Hero-to-Menu Pour/Spill and Menu-to-Ambience Steam Rise transitions.
- [ ] 04-02: Build Ambience-to-Philosophy Card Flip and Philosophy-to-Location Table Wipe transitions.

---

## Progress

**Execution Order:**
Phases execute in numeric order: 1 → 2 → 3 → 4

| Phase | Plans Complete | Status | Completed |
| :--- | :--- | :--- | :--- |
| 1. Project Setup & Global Layout | 1/1 | Completed | 2026-07-05 |
| 2. Three.js Hero Canvas & Scroll Physics | 0/2 | Planned | - |
| 3. Content Sections Porting | 0/1 | Not started | - |
| 4. Transitional Animations Integration | 0/2 | Not started | - |
