// Coffee Cup Component
// Creates and animates a top-down view of a premium ceramic coffee cup on the Menu page.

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
        <circle cx="98" cy="98" r="46" fill="#d09a8c" />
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

  // Phase 1 Animation: Slide in from left on route/scroll transition into Menu
  // Triggered via ScrollTrigger when Menu panel enters the viewport
  window.addEventListener('DOMContentLoaded', () => {
    const cupContainer = document.getElementById('coffee-cup-container');
    if (!cupContainer) return;

    // Set initial position off-screen
    gsap.set(cupContainer, { x: '-100vw', rotation: -135 });

    // Animate when the menu section reaches top/center
    gsap.to(cupContainer, {
      x: 0,
      rotation: 0,
      duration: 1.4,
      ease: 'back.out(1.1)',
      scrollTrigger: {
        trigger: '#menu',
        start: 'top 80%',
        toggleActions: 'play none none none',
        once: true
      }
    });

    // Slide off-screen to the left as we scroll to the next section
    gsap.to(cupContainer, {
      x: '-60vw',
      rotation: -45,
      scrollTrigger: {
        trigger: '#menu',
        start: 'bottom 90%',
        end: 'bottom 20%',
        scrub: true
      }
    });
  });
})();
