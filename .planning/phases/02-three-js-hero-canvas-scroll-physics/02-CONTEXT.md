# Phase 02: Three.js Hero Canvas & Scroll Physics - Context

**Gathered:** 2026-07-05
**Status:** Ready for planning

<domain>
## Phase Boundary

Build a Three.js canvas in the Hero section, simulate organic falling coffee ground particles, map collision bounding boxes for the brand name "CAFE SLOW" letters, and implement the scroll lock-to-unlock mechanism.

</domain>

<decisions>
## Implementation Decisions

### Particle Aesthetics & Color
- **D-01:** Particles are styled as coffee grounds (small, granular, granular-looking particles).
- **D-02:** Particles use a single uniform color: Espresso Brown (`#2a221f`), matching the brand's primary color token.

### Collision Mapping
- **D-03:** Use **Option A (Bounding Boxes)** for text collisions. We will calculate and map 2D bounding boxes for each of the 8 letters in "CAFE SLOW" in the Hero header.
- **D-04:** Collision bounding boxes must dynamically update/re-calculate on window resize events to maintain perfect alignment with the DOM letters.

### Scroll Locking & Release Behavior
- **D-05:** Page scrolling is initially locked on the Hero section. Scrolling (mousewheel or touch swipe) accelerates/generates falling coffee ground particles.
- **D-06:** Once the particle accumulation on the letter bounding boxes reaches a predefined threshold (e.g., target particle count landed), the page scroll lock is released.
- **D-07:** Once scrolling is unlocked and the user scrolls down, the Three.js canvas moves naturally up and out of the viewport with the Hero section (particles remain in place on the Hero page).
- **D-08:** No visual progress bar, progress text, or text instruction changes are displayed during the locked phase. The scroll indicator is unchanged.

### the agent's Discretion
- Exact gravity, wind, and particle drag coefficients.
- Exact particle generation rate per scroll tick.
- Target particle threshold count to trigger scroll release.
- Precise alignment and margin padding of letter bounding boxes.

</decisions>

<canonical_refs>
## Canonical References

### Requirements
- `.planning/REQUIREMENTS.md` §Hero & Three.js Interaction (Page 1) — Defines requirements HERO-01 through HERO-06.

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `lenis`: The global Lenis scroll instance in `index.html` is used to programmatically lock and unlock page scrolling (e.g., via `lenis.stop()` and `lenis.start()`).

### Integration Points
- `index.html`: Canvas element should be injected into the `#hero` section container.
- `index.css`: Styles for the Three.js canvas container inside `#hero`.

</code_context>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope.

</deferred>

---

*Phase: 02-three-js-hero-canvas-scroll-physics*
*Context gathered: 2026-07-05*
