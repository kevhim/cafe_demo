# Cafe Slow - Project Context Summary

This file summarizes the current state, architecture, design decisions, and implementation details for the **Cafe Slow** interactive website as of July 5, 2026.

---

## 1. Coffee Beans Physics Canvas (Hero Section)

### Core Mechanics
- **Delayed Spawn on Scroll**: No coffee beans are visible on page load. Spawning is initiated only when the user performs their first scroll attempt (wheel movement or touch swipe).
- **Batch Spawning**: The first scroll attempt spawns 40 beans. Subsequent scrolls spawn batches of 15 beans up to a limit of 150.
- **Scroll Lock**: Page scroll is locked (via Lenis scroller) until all 150 beans are spawned and have settled onto the surface.
- **Tabletop Simulation**: Beans are simulated in Three.js as 3D meshes (based on a high-fidelity coffee bean model) dropping onto a flat tabletop plane matching the camera perspective.
- **Stable State on Scroll**: Once the 150 beans settle on the table, scroll is unlocked. When the user scrolls down, the beans remain stationary on the tabletop surface.
- **Pointer Repulsion**: Moving the mouse over the settled beans repels them organically within a radius of 1.2 units.

### Key Files
- `index.html`: Contains the Three.js scene setup, physics engine loop, pointer raycasting, and Lenis lock/unlock triggers.
- `index.css`: Styles the canvas element (`#threejs-canvas`) to cover the entire first page viewport.

---

## 2. Page Transition: Coffee Cup Slide-In

### Core Mechanics
- **Vector Cup Design**: Created a custom vector-art coffee cup (complete with saucer, plate highlights, and latte art) using pure SVGs.
- **GSAP Trigger**: The cup slides in from off-screen left and settles at the middle-left of the viewport when the `#menu` section enters view.
- **Easing**: Uses an elastic overshoot ease (`back.out(1.1)`) for premium, organic movement.

### Key Files
- `js/coffee-cup.js`: Houses the SVG cup HTML template injection and the GSAP Slide-In timeline.
- `css/coffee-transition.css`: Handles positioning (`position: absolute`) and sizing of the cup container.

---

## 3. Scroll-Linked Coffee Spill & Displacement

### Core Mechanics
- **Organic Liquid Outline**: The coffee spill is rendered as an SVG `<circle>` warped via an SVG turbulence and displacement filter (`feTurbulence` and `feDisplacementMap`).
- **Lagging Catch-up (Scrub)**: The spill radius is scrub-linked to scroll progress with a scrub value of `1.2`. This creates a smooth lagging catch-up.
- **Full Screen Coverage**: At 100% progress, the circle radius expands to cover the entire viewport.

### Key Files
- `js/coffee-spill.js`: Creates the visible spill element inside `#menu` and animates its radius dynamically in sync with the mask.
- `css/coffee-transition.css`: Manages the liquid layout layer and background color matching.

---

## 4. Dual-Layer Progressive Text Inversion (Masking)

### Core Mechanics
- **Container-Level Duplication**: Instead of wrapping individual words/letters (which caused coordinate shifts), the entire `#menu .content-wrapper` and the fixed `.nav-header` are cloned.
- **Grid Stacking**: The original container (dark text) and cloned container (light cream text) are overlapped perfectly using CSS Grid.
- **Root-level SVG Mask Compilation**: The SVG mask (`#coffee-spill-mask`) is defined globally at the root of the `<body>` in `index.html`. This forces the browser to compile the mask on initial load, preventing unmasked white text from flashing or rendering on-screen before the scroll.
- **No visibility-hiding hacks**: The mask natively manages the contrast layer's clipping from a radius of 0 upwards, eliminating repainting bugs.

### Key Files
- `js/text-contrast.js`: Handles DOM cloning and class assignments for original/contrast layers.
- `css/coffee-transition.css`: Configures the grid overlap, stacking context, and mask references (`mask: url(#coffee-spill-mask)`).
- `index.html`: Contains the global SVG mask definition container directly under the `<body>` tag.

---

## 5. Startup Experience

### Core Mechanics
- **Force Scroll to Top**: To ensure the user experience begins at the hero canvas, `history.scrollRestoration` is set to `manual` and both window and Lenis are scrolled to `0` instantly on load.
- **Minimalist Layout**: Removed all textual scroll indicators ("Scroll to Explore", "Scroll to Pour") for a clean interface.

---

## 6. Stacking Context (z-index)
- `z-index: -9999`: Hidden root mask compilation SVG.
- `z-index: -1`: Three.js Canvas.
- `z-index: 1`: Spill SVG container and Original Text layer.
- `z-index: 3`: Contrast Text layer (white text masked by spill).
- `z-index: 10`: Sliding coffee cup container.
- `z-index: 1000`: Original fixed navigation header.
- `z-index: 1001`: Contrast fixed navigation header.
