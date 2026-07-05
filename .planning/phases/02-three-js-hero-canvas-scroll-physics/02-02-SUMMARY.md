# Phase 2: Three.js Hero Canvas & Scroll Physics — Summary

## Plans Executed

### Plan 02-01: Canvas Setup, Letter Wrapping & Particle Collisions ✅
- Dynamically split `.hero-title` letters into `<span class="letter">` elements using JS at runtime
- Created `#hero-canvas` (WebGL, alpha: true, absolute-positioned behind hero text)
- Initialized `THREE.OrthographicCamera` 1:1 mapped to pixel dimensions
- Set up `THREE.BufferGeometry` + `THREE.Points` with up to 1500 particles
- Coffee ground color palette: Espresso (`#2a221f`), Dark Brown (`#5c4033`), Medium Roast (`#3e302a`), Terracotta (`#c08a7c`)
- Physics loop: gravity (`vy -= 0.08`), horizontal drift (`vx *= 0.98`), per-letter bounding box collision (using `getBoundingClientRect()`)
- Particles that land on letter tops halt with `landed = true`
- Resize handler resets particles and updates camera bounds

### Plan 02-02: Scroll Lock, Gesture Interception & Threshold Unlock ✅
- Called `lenis.stop()` immediately on init to hard-lock page scroll
- `wheel` event listener intercepts scroll gestures and spawns coffee grounds proportional to scroll velocity (capped 12/event)
- `touchmove` listener prevents iOS/Android bounce and spawns particles from swipe gesture delta
- `onParticleLand()` callback counts landed particles, unlocks scroll with `lenis.start()` once 300 particles accumulate
- Removed Plan 1 test auto-spawn from tick loop
- Scroll indicator fades out via GSAP when scroll unlocks

## Key Decisions
- **OrthographicCamera** chosen over PerspectiveCamera to allow direct 1:1 pixel coordinate mapping with DOM
- **CPU-side physics** (no GPU compute) for max cross-platform compatibility on mobile
- **No visual progress cue** (user decision): scroll indicator remains subtle and fades, no bar or counter displayed
- **`lenis.stop()` / `lenis.start()`** used for precise control over Lenis scroll rather than `overflow: hidden` hacks

## Artifacts
- `index.html` — Three.js canvas, letter wrapping, particle physics, scroll lock
- `index.css` — `#hero` relative positioning, `#hero-canvas` absolute overlay, `.letter` inline-block

## Status: ✅ Complete — awaiting human verification
