# Walking Skeleton — Cafe Slow

**Phase:** 1
**Generated:** 2026-07-05

## Capability Proven End-to-End

A user can load the Cafe Slow landing page, experience smooth inertial scrolling using the custom heavy deceleration curve, and see the navigation links in the fixed top header dynamically invert colors using CSS difference blend mode.

## Architectural Decisions

| Decision | Choice | Rationale |
|---|---|---|
| Framework | Vanilla HTML5 / ES6 JavaScript | Keeps page size minimal and maximizes rendering performance for the Three.js physics canvas. |
| Styling | Vanilla CSS | Provides complete control over blend modes, layout properties, and GSAP timeline styles without bundler overhead. |
| Third-Party Libraries | External CDN Deliveries (jsDelivr / cdnjs) | Avoids build-step tooling complexity while leveraging global browser caching. |
| Scroll Engine | Lenis (with GSAP ticker sync) | Provides unified, customizable smooth scrolling performance across different browsers and devices. |
| Directory Layout | Flat Root Structure (`index.html`, `index.css`, and local scripts) | Keeps deployment overhead zero and development iteration extremely fast. |

## Stack Touched in Phase 1

- [x] Project scaffold (HTML5 skeleton and linked preloaded `index.css` stylesheet)
- [x] Routing — Section hash anchors (`#hero`, `#menu`, `#ambience`, `#philosophy`, `#contact`) synchronizing with Lenis scrolling
- [x] UI — Responsive navigation header using `mix-blend-mode: difference` for color inversion
- [x] Deployment — Running on local development server with live reload

## Out of Scope (Deferred to Later Slices)

- Three.js canvas setup, flake particle rendering, and scroll-locks (Phase 2)
- Content sections text copy, grids, and galleries (Phase 3)
- Pinned transitional timelines and complex SVG drawing animations (Phase 4)

## Subsequent Slice Plan

Each later phase adds one vertical slice on top of this skeleton:

- Phase 2: Interactive Three.js scroll-physics canvas
- Phase 3: High-concept content sections porting
- Phase 4: Pinned transitional timelines integration (GSAP ScrollTrigger)
