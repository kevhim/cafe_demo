// Coffee Cup Component
// Creates and animates a top-down view of a premium ceramic coffee cup on the Menu page.
// Uses a single fully-reversible scrubbed timeline so scrolling back up always restores the cup.

(function() {
  const cupHTML = `
    <div class="coffee-cup-container" id="coffee-cup-container">
      <svg class="coffee-cup-svg" viewBox="0 0 200 200" width="160" height="160">
        <!-- Saucer Shadow -->
        <circle cx="104" cy="104" r="80" fill="rgba(0, 0, 0, 0.08)" />

        <!-- Saucer -->
        <circle cx="100" cy="100" r="80" fill="#fcfaf2" stroke="#ebdccb" stroke-width="2" />
        <circle cx="100" cy="100" r="58" fill="none" stroke="#f4e8db" stroke-width="1.5" stroke-dasharray="4 3" />

        <!-- Cup Shadow -->
        <circle cx="103" cy="103" r="48" fill="rgba(0, 0, 0, 0.06)" />

        <!-- Cup Handle -->
        <path d="M 146 88 C 168 88 168 112 146 112" fill="none" stroke="#c08a7c" stroke-width="10" stroke-linecap="round" />
        <path d="M 146 90 C 162 90 162 110 146 110" fill="none" stroke="#a36b5e" stroke-width="3" stroke-linecap="round" />

        <!-- Cup Body -->
        <circle cx="100" cy="100" r="48" fill="#c08a7c" />
        <circle cx="98"  cy="98"  r="46" fill="#d09a8c" />
        <circle cx="100" cy="100" r="41" fill="#4d3227" />

        <!-- Coffee Liquid (Espresso) -->
        <circle cx="100" cy="100" r="39" fill="#3b2214" />

        <!-- Crema Latte Art Swirls -->
        <path d="M 85 90 C 78 100 92 112 105 105 C 118 98 122 84 105 80 C 92 76 80 88 95 95 C 105 100 110 92 102 90"
              fill="none" stroke="#d4a373" stroke-width="3" stroke-linecap="round" opacity="0.6" />
        <path d="M 90 92 C 85 97 93 103 100 100 C 107 97 108 90 100 88"
              fill="none" stroke="#fbf5eb" stroke-width="2" stroke-linecap="round" opacity="0.4" />

        <!-- Highlight glare -->
        <path d="M 68 75 A 40 40 0 0 1 125 62" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.25" />
      </svg>
    </div>
  `;

  // Inject cup container into the menu section (prevent duplicates)
  const menuSection = document.getElementById('menu');
  if (menuSection && !document.getElementById('coffee-cup-container')) {
    menuSection.insertAdjacentHTML('beforeend', cupHTML);
  }

  window.addEventListener('DOMContentLoaded', () => {
    const cupContainer = document.getElementById('coffee-cup-container');
    if (!cupContainer) return;

    // Begin fully off-screen to the left
    gsap.set(cupContainer, { x: '-100vw', rotation: -135 });

    // ── Single fully-reversible scrubbed timeline ────────────────────────
    // The menu section is pinned for ~150% of the viewport (the coffee-spill
    // ScrollTrigger uses end: '+=150%'). We cover the same span so the cup
    // tracks perfectly with the pin — entering as the section appears and
    // exiting when the spill finishes.
    //
    // Timeline is split into three phases (proportional durations):
    //   0 → 3  : slide in from left
    //   3 → 7  : hold visible while manifesto plays / spill expands
    //   7 → 10 : slide out to the left before unpinning
    //
    // scrub: 1.2 matches the coffee-spill scrub value for consistent pacing.
    // invalidateOnRefresh keeps positions correct after any viewport resize.
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#menu',
        start: 'top bottom',   // as soon as #menu starts entering the viewport
        end: 'bottom top',     // until #menu has fully left the viewport
        scrub: 1.2,
        invalidateOnRefresh: true
      }
    });

    // Phase 1 — entrance
    tl.to(cupContainer, {
      x: 0,
      rotation: 0,
      ease: 'power2.out',
      duration: 3
    });

    // Phase 2 — hold while coffee spills across the manifesto
    tl.to(cupContainer, {
      x: 0,
      rotation: 0,
      duration: 4
    });

    // Phase 3 — exit
    tl.to(cupContainer, {
      x: '-60vw',
      rotation: -35,
      ease: 'power2.in',
      duration: 3
    });
  });
})();
