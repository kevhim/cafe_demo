// Coffee Spill Component
// Creates and animates the organic liquid SVG spill linked to scroll progress.
// Automatically controls both the SVG spill circle and the contrast-layer's clip-path.

(function() {
  let spillSVG;
  let spillCircle;
  let scrollTriggerInstance;

  function initSpill() {
    // Remove existing if any
    const existing = document.getElementById('coffee-spill-svg-container');
    if (existing) existing.remove();

    const w = window.innerWidth;
    const h = window.innerHeight;
    const isMobile = w <= 768;

    // Center of the coffee cup spout/center:
    // Desktop: left: 8% + 80px cup radius, top: 50%
    // Mobile: left: 50%, top: 18%
    const cx = isMobile ? w * 0.5 : w * 0.08 + 80;
    const cy = isMobile ? h * 0.18 : h * 0.5;

    // Define the full page coverage radius
    const maxRadius = Math.hypot(w, h) * 1.15;

    const spillHTML = `
      <div id="coffee-spill-svg-container" class="coffee-spill-container">
        <svg class="coffee-spill-svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
          <circle id="spill-circle" cx="${cx}" cy="${cy}" r="0" fill="#3b2214" filter="url(#coffee-liquid-filter)" />
        </svg>
      </div>
    `;

    const menuSection = document.getElementById('menu');
    if (menuSection) {
      menuSection.insertAdjacentHTML('afterbegin', spillHTML);
    }

    spillSVG = document.querySelector('.coffee-spill-svg');
    spillCircle = document.getElementById('spill-circle');

    setupScrollTrigger(cx, cy, maxRadius);
  }

  function setupScrollTrigger(cx, cy, maxRadius) {
    if (scrollTriggerInstance) {
      scrollTriggerInstance.kill();
    }

    // GSAP ScrollTrigger to pin the section and animate spill progress
    scrollTriggerInstance = ScrollTrigger.create({
      trigger: '#menu',
      start: 'top top',
      end: '+=150%', // Pin for 1.5 viewports of scroll
      pin: true,
      scrub: 1.2, // Silky smooth slow trailing catch-up
      invalidateOnRefresh: true,
      onUpdate: self => {
        if (!spillCircle) return;
        const progress = self.progress;
        const currentR = progress * maxRadius;
        
        // 1. Update SVG spill circle radius
        gsap.set(spillCircle, { attr: { r: currentR } });
        
        // 2. Update CSS clip-path of the contrast-layer using relative coordinates
        const contrastLayer = document.querySelector('.contrast-layer');
        if (contrastLayer) {
          const rect = contrastLayer.getBoundingClientRect();
          const relativeX = cx - rect.left;
          const relativeY = cy - rect.top;
          contrastLayer.style.clipPath = `circle(${currentR}px at ${relativeX}px ${relativeY}px)`;
        }
      }
    });
  }

  // Initial load
  window.addEventListener('DOMContentLoaded', () => {
    initSpill();
  });

  // Handle resizing dynamically
  window.addEventListener('resize', () => {
    initSpill();
  });

  // Export clean cleanup method for Phase 4
  window.cleanupCoffeeSpill = function() {
    if (scrollTriggerInstance) {
      scrollTriggerInstance.kill();
      scrollTriggerInstance = null;
    }
    const container = document.getElementById('coffee-spill-svg-container');
    if (container) container.remove();
  };
})();
