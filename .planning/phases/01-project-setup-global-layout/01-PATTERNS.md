# Phase 1: Project Setup & Global Layout - Patterns

> **Codebase patterns and analogs mapped for implementation guidance.**

---

## 1. File Roles & Data Flows

| File Path | Role | Data Flow |
| :--- | :--- | :--- |
| `index.html` | Entry point & structural layout | Mounts the DOM hierarchy, loads libraries via CDN, and imports styles/scripts. |
| `index.css` | Styling stylesheet & design tokens | Declares CSS custom properties, typography resets, layout sizes, and fixed header blend-modes. |

---

## 2. Code Excerpts & Analogs

The codebase currently starts from an empty boilerplate. However, `cafe_slow_backup.md` outlines the original concept layout, colors, and styling rules which serve as the design system reference.

### Design System Color Tokens (Analog: `cafe_slow_backup.md` §2)
```css
:root {
  /* Color Palette (derived from backup HEX values converted to HSL/HEX) */
  --bg-cream: #fdfbf7;
  --text-cream: #2a221f;
  --accent-cream: #8fa89b;

  --bg-espresso: #2a221f;
  --text-espresso: #fdfbf7;
  --accent-espresso: #c08a7c;

  --bg-terracotta: #c08a7c;
  --bg-charcoal: #1a1a1a;
  --bg-sage: #8fa89b;

  /* Fonts */
  --font-heading: 'Outfit', sans-serif;
  --font-body: 'Inter', sans-serif;
}
```

### Global Header Structure & Blending (Analog: `cafe_slow_backup.md` §3.1)
The fixed header must invert colors dynamically across sections.
```html
<!-- index.html structure -->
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

```css
/* index.css blending styles */
.nav-header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 2rem 4rem;
  z-index: 1000;
  pointer-events: none; /* Let clicks pass through to background */
}

.nav-header .logo,
.nav-header .nav-link {
  pointer-events: auto; /* Re-enable pointer events for interactive elements */
  color: #ffffff; /* Must be white for difference mix-blend-mode to invert correctly */
  mix-blend-mode: difference;
  text-decoration: none;
  font-family: var(--font-heading);
  font-weight: 600;
  transition: opacity 0.3s ease;
}
```

---

## 3. Integration Checkpoints
- The `#scroll-container` will house all standard page sections (e.g. `#hero`, `#menu`, `#ambience`, `#philosophy`, `#contact`).
- Lenis must target the standard body scrolling container but synchronizes with GSAP's ScrollTrigger plugin globally.
