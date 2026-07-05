# Phase 2 Plan 01 — Three.js Canvas, Letter Wrapping & Particle Collisions

## Status: ✅ Complete

## What Was Built

### Task 1: Dynamic letter wrapping
- `.hero-title` text content split into individual `<span class="letter">` elements at DOMContentLoaded
- Spaces wrapped in `<span class="space">&nbsp;</span>` for correct layout
- Letter styling retained via `.letter { display: inline-block }` in index.css

### Task 2: Three.js Orthographic renderer
- `#hero-canvas` canvas created and appended to body as a fixed full-screen overlay (z-index: 0)
- `THREE.WebGLRenderer` initialized with `alpha: true`, `antialias: false`
- `THREE.OrthographicCamera` configured with pixel-space (0→W, 0→H) bounds for 1:1 DOM mapping
- Window resize handler updates camera bounds, renderer size, resets particles

### Task 3: Coffee ground particle physics
- `THREE.BufferGeometry` holds up to 2000 particles with dynamic position attributes
- Coffee color palette: warm browns, golden tan, terracotta (visible on espresso background)
- `requestAnimationFrame` tick applies gravity (`vy -= 0.07`), horizontal air drag (`vx *= 0.99`)
- Letter bounding boxes calculated via `getBoundingClientRect()` converted to orthographic space
- Collision detection: particle halts (`landed = true`) when it crosses the top edge of a letter box
- Auto-drizzle: 60 particles spawned on startup to preview the effect before user interaction

## Key Decisions
- **Fixed canvas on body** (not inside `#hero`) so it stays truly full-screen and pixel-aligned during initial scroll lock
- **OrthographicCamera** with direct pixel mapping eliminates coordinate transformation complexity
- **Warm visible colors** chosen over the spec's dark espresso colors which were invisible against the dark background

## Artifacts
- `index.html` — letter wrapping, canvas init, particle physics
- `index.css` — `#hero-canvas` fixed positioning, `.letter` inline-block
