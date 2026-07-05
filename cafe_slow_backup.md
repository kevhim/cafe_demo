# Cafe Slow — Original Concept & Architecture Backup

This file preserves the original design ideas, content, structure, and animation architecture of the **Cafe Slow** landing page prior to starting fresh.

---

## 1. Core Concept & Branding
* **Brand Name:** Cafe Slow
* **Tagline:** Crafted Coffee, Curated Spaces
* **Mission:** A sanctuary for digital nomads, dreamers, and slow-living enthusiasts.
* **Typography:**
  * **Headings:** `'Playfair Display'`, Georgia, serif (Outfit-light/Outfit-semibold weights).
  * **Body:** `'Outfit'`, -apple-system, BlinkMacSystemFont, sans-serif.

---

## 2. Design System & Theme Palettes
The theme utilizes dynamic background and text color transitions driven by GSAP scroll triggers:

| Palette Name | Background Color | Text Color | Accent Color | Vibe / Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **Cream** | `#fdfbf7` | `#2a221f` | `#8fa89b` | Light/fresh hero state |
| **Espresso** | `#2a221f` | `#fdfbf7` | `#c08a7c` | Dark menu / pouring state |
| **Terracotta** | `#c08a7c` | `#fdfbf7` | `#2a221f` | Warm ambience / steam state |
| **Deep Charcoal** | `#1a1a1a` | `#f5ede0` | `#d4af37` | Cozy storytelling / flip card state |
| **Sage Green** | `#8fa89b` | `#fdfbf7` | `#2a221f` | Calm table-wipe / location state |

---

## 3. Page Structure & Sections
The page is organized as a smooth-scrolled timeline alternating standard content sections with interactive pinned transitional panels:

1. **Global Header (`.nav-header`):** Fixed top nav with `mix-blend-mode: difference` ensuring the logo/links automatically invert color depending on the background section color.
2. **Section 1: Hero (`#hero`):** Minimalist greeting, headline, tagline, and custom animated scroll prompt line.
3. **Transition 1: Pour & Spill (`#trans-pour-spill`):**
   * Pinned transition zone.
   * A profile cup SVG tilts $-70^\circ$, drawing a stream down.
   * A coffee spill clip-path expands using a circular SVG turbulence displacement filter (`#liquid-spill-filter`).
   * Reveals a dark espresso background and the menu intro.
4. **Section 2: Menu (`#menu`):** Two-column grid featuring high-concept culinary items:
   * *Rosemary Charcoal Latte* ($6.50)
   * *Lavender Cloud Matcha* ($7.00)
   * *Cardamom Pistachio Croissant* ($5.75)
   * *Sea Salt Espresso Tonic* ($6.25)
   * *Tahini Chocolate Chip Cookie* ($4.50)
   * *Hibiscus Rose Infusion* ($5.50)
5. **Transition 2: Steam Rise & Dissolve (`#trans-steam-dissolve`):**
   * Pinned transition zone.
   * Top-view coffee cup SVG at the bottom, which generates 3 animated rising SVG steam paths (using `stroke-dashoffset` draw-in).
   * Blurs and dissolves the menu section while fading in the soft terracotta Ambience preview.
6. **Section 3: Ambience (`#ambience`):** Japandi-style layout showcasing spatial design values and a gallery image wrapper containing `assets/cafe_interior.png`.
7. **Transition 3: Page Turn / Flip (`#trans-page-flip`):**
   * Pinned transition zone.
   * A 3D-perspective card container flips $-180^\circ$ on the Y-axis.
   * Front face shows spatial teaser; back face shows philosophy teaser.
   * Card scales up to cover the full screen, blending into the next section.
8. **Section 4: Story (`#story`):** Dark charcoal section focusing on the philosophy of slow living.
9. **Transition 4: Table Wipe (`#trans-table-wipe`):**
   * Pinned transition zone.
   * A diagonal cloth wiper sweeps across the screen while a clip-path polygon expands to reveal a sage green grid background.
   * Table props drop in dynamically: Ceramic plate (bounces), fork and knife (slide in from sides), cup (slides in), pot plant (scales up).
10. **Section 5: Location / Contact (`#location`):** Details on location, hours, contact email/phone, and a footer credits bar.

---

## 4. Libraries & Animation Engine
* **Lenis:** Smooth inertial scrolling integration with mousewheel/touch sync.
* **GSAP:** Timeline orchestrator for the page.
* **ScrollTrigger:** Pins each transition panel in place, scrubbing the timelines as the user scrolls.
