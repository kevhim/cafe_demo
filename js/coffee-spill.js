// Coffee Spill Component
// Creates and animates the organic liquid SVG spill linked to scroll progress.

(function() {
  let spillSVG;
  let spillCircle;
  let maskCircle;
  let scrollTriggerInstance;

  function initSpill() {
    // Remove existing if any
    const existing = document.getElementById('coffee-spill-svg-container');
    if (existing) existing.remove();

    const w = window.innerWidth;
    const h = window.innerHeight;

    // Center of the coffee cup spout/center (approx left: 8% + 80px cup radius, top: 50%)
    const cx = w * 0.08 + 80;
    const cy = h * 0.5;

    // Define the full page coverage radius
    const maxRadius = Math.hypot(w, h) * 1.15;

    const spillHTML = `
      <div id="coffee-spill-svg-container" class="coffee-spill-container">
        <svg class="coffee-spill-svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
          <defs>
            <filter id="coffee-liquid-filter" x="-20%" y="-20%" width="140%" height="140%">
              <!-- Turbulence creates organic noise patterns -->
              <feTurbulence type="fractalNoise" baseFrequency="0.007" numOctaves="4" result="noise" />
              <!-- DisplacementMap deforms the circle outline into liquid ripples -->
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="90" xChannelSelector="R" yChannelSelector="G" />
            </filter>
            
            <!-- Global SVG Mask used for text contrast reaction -->
            <mask id="coffee-spill-mask" maskUnits="userSpaceOnUse">
              <rect width="${w}" height="${h}" fill="black" />
              <circle id="mask-circle" cx="${cx}" cy="${cy}" r="0" fill="white" filter="url(#coffee-liquid-filter)" />
            </mask>
          </defs>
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
    maskCircle = document.getElementById('mask-circle');

    setupScrollTrigger(maxRadius);
  }

  function setupScrollTrigger(maxRadius) {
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
        if (!spillCircle || !maskCircle) return;
        const progress = self.progress;
        const currentR = progress * maxRadius;
        gsap.set([spillCircle, maskCircle], { attr: { r: currentR } });

        // Select and update all text contrast layers
        const contrastLayers = document.querySelectorAll('.contrast-layer');
        if (progress <= 0.005) {
          gsap.set(contrastLayers, { opacity: 0, visibility: 'hidden' });
        } else {
          gsap.set(contrastLayers, { opacity: 1, visibility: 'visible' });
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
