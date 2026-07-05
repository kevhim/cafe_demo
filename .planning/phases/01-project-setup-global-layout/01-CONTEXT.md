# Phase 1: Project Setup & Global Layout - Context

**Gathered:** 2026-07-05
**Status:** Ready for planning

<domain>
## Phase Boundary

This phase scaffolds the core web landing page infrastructure:
- Setting up the HTML5 boilerplate structure in `index.html` and importing all required CDNs (Three.js, GSAP, ScrollTrigger, Lenis).
- Establishing a separate, clean `index.css` file for styling, defining the HSL color palette tokens.
- Initializing the Lenis smooth scroll container.
- Implementing the fixed top `.nav-header` with a responsive design and `mix-blend-mode: difference` for section color inversion.

</domain>

<decisions>
## Implementation Decisions

### Styling & CSS Organization
- **D-01:** Implement styling in a separate `index.css` file to keep structural HTML and CSS rules modular, preloading the stylesheet to optimize page load speeds and prevent FOUC on mobile (Android/iOS).

### Scroll Physics (Feel & Easing)
- **D-02:** Configure the Lenis smooth scroll instance with custom settings for a heavy, slow deceleration, creating an intentional slow-scroll interaction pattern that matches the "Cafe Slow" theme.

### Navigation Jumps
- **D-03:** Bind navigation link click handlers to smooth GSAP/Lenis scroll transitions instead of standard browser page jumps, giving users a fluid, continuous transition through the page sections.

### Agent's Discretion
- The exact deceleration curve parameters (e.g., easing, lerp speed, duration) are left to the developer to fine-tune so they look outstanding on desktop and mobile.
- Responsive breakpoints and touch interaction settings for Lenis on iOS/Android.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Concept & Styling Backup
- `cafe_slow_backup.md` — Original design system, section structure, color codes, and animation notes.

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `cafe_slow_backup.md` (§2 Theme Palettes): Provides HSL color tokens and typography font families.
- `cafe_slow_backup.md` (§3.1 Global Header): Describes the header HTML element selectors and standard diff blending rules.

### Established Patterns
- Single page scrolling timeline with alternating light/dark panels.

### Integration Points
- `index.html` will contain the main wrapper `#scroll-container` and `#hero` section which will host the Three.js Canvas in Phase 2.

</code_context>

<specifics>
## Specific Ideas

- Navigation link items should invert dynamically over sections: light text on dark background, dark text on light background.

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope.

</deferred>

---

*Phase: 01-Project Setup & Global Layout*
*Context gathered: 2026-07-05*
