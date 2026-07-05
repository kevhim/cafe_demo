# Phase 1: Project Setup & Global Layout - Research

## 1. Domain Overview
This phase sets up the foundations of the Cafe Slow single-page landing page application. It scaffolds the entry point `index.html` and centralizes styling within `index.css`. The primary objective is to implement a robust and high-performing runtime stack of CDNs (Three.js, GSAP, ScrollTrigger, Lenis) and to configure the global layout including the fixed difference-blend navigation header.

---

## 2. Dependency Map (CDN Integration)
To maintain top performance on desktop and mobile, we will load lightweight, cached production bundles from a reliable CDN (like jsDelivr or cdnjs). We pin the versions to prevent runtime regressions.

| Library | CDN URL | Purpose |
| :--- | :--- | :--- |
| **Three.js** | `https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js` | Physics-based particle rendering on the landing canvas. |
| **GSAP** | `https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js` | Core animation library for timeline and scroll transitions. |
| **ScrollTrigger** | `https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js` | GSAP plugin to trigger animations and track scroll positions. |
| **Lenis** | `https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js` | Custom smooth scroll container configuration. |

### Integration / Script Loading
- We link the `index.css` file using a `<link rel="stylesheet">` tag in the `<head>` of `index.html`.
- All CDN scripts will be loaded at the bottom of the `<body>` using standard `<script>` tags, followed by the main application initialization script `app.js` (or inline script tag depending on plan complexity).

---

## 3. CSS Architecture & Design System Tokens
To implement D-01, the styles live in `index.css`. The color palette uses Curated HSL colors to ensure visual harmony.

### Color Tokens
```css
:root {
  --color-cream: hsl(30, 40%, 95%);       /* #FAF6F0 */
  --color-espresso: hsl(20, 25%, 12%);    /* #221A15 */
  --color-terracotta: hsl(15, 60%, 45%);  /* #B84D2E */
  --color-charcoal: hsl(0, 0%, 15%);      /* #262626 */
  --color-sage: hsl(90, 15%, 45%);        /* #6A7B5F */

  --font-heading: 'Outfit', sans-serif;
  --font-body: 'Inter', sans-serif;
}
```

### Typography Loading
We load fonts dynamically via Google Fonts in the `<head>`:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Outfit:wght@300;400;600;700&display=swap" rel="stylesheet">
```

---

## 4. Lenis Smooth Scroll Tuning (Custom Slow)
To fulfill D-02 (custom slow scroll), we initialize Lenis with custom easing parameters.

```javascript
const lenis = new Lenis({
  duration: 1.8,                  // Slower duration for long, relaxing deceleration
  easing: (t) => 1 - Math.pow(1 - t, 4), // Quartic ease-out curve for heavy feel
  smoothWheel: true,
  smoothTouch: false,             // Mobile touch devices use native scroll inertia
});

// GSAP ScrollTrigger & Lenis Synchronization
lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);
```

### Custom Smooth Scroll Links (D-03)
When navigation links are clicked, we prevent default jump behavior and interpolate the scroll position using `lenis.scrollTo()`:
```javascript
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    if (targetSection) {
      lenis.scrollTo(targetSection, {
        duration: 2.0,
        easing: (t) => 1 - Math.pow(1 - t, 4)
      });
    }
  });
});
```

---

## 5. Difference Blend Navigation Layout
The navigation header uses `mix-blend-mode: difference` so elements invert colors dynamically as they slide over content panels (D-03).

### HTML Structure
```html
<header class="nav-header">
  <div class="logo">CAFE SLOW</div>
  <nav class="nav-menu">
    <a href="#hero" class="nav-link">Home</a>
    <a href="#menu" class="nav-link">Menu</a>
    <a href="#ambience" class="nav-link">Ambience</a>
    <a href="#philosophy" class="nav-link">Philosophy</a>
    <a href="#contact" class="nav-link">Contact</a>
  </nav>
</header>
```

### CSS Requirements
- The `.nav-header` must have `position: fixed; z-index: 1000; pointer-events: none;` so it floats above everything.
- Nested interactive elements (`.logo` and `.nav-link`) must have `pointer-events: auto;` to be clickable.
- For `mix-blend-mode: difference` to work effectively, the text elements must be pure white (`color: #fff;` or `hsl(0, 0%, 100%)`). When passing over a cream background (light), the text turns black. When passing over an espresso background (dark), the text stays white.

---

## 6. Verification Strategy & Mobile Layout Constraints
- **Responsiveness**: The navigation must collapse or use a toggle menu on narrow viewports (mobile devices).
- **Z-Index Layering**: The Three.js canvas in Phase 2 should reside at `z-index: 1`, content panels at `z-index: 10`, and navigation header at `z-index: 1000`.
- **Preloading Performance**: Include `<link rel="preload" href="index.css" as="style">` in the head of the page to minimize load overhead.
