// Text Contrast Reaction Component
// Automatically duplicates text blocks and clips them using the spill SVG mask.

(function() {
  function initTextContrast() {
    // Select all elements that need to react to the spill
    // This includes menu headers, details, price and fixed nav header items
    const elementsToContrast = [
      '.nav-header .logo',
      '.nav-header .nav-link',
      '#menu .section-title',
      '#menu .section-subtitle-menu',
      '#menu .menu-item-title',
      '#menu .menu-item-desc',
      '#menu .menu-item-price'
    ];

    elementsToContrast.forEach(selector => {
      document.querySelectorAll(selector).forEach(el => {
        // Prevent duplicate wrapping
        if (el.parentElement.classList.contains('contrast-text-wrapper')) return;

        const wrapper = document.createElement('span');
        wrapper.className = 'contrast-text-wrapper';
        
        // Match inline/block formatting of original element
        const displayMode = window.getComputedStyle(el).display;
        wrapper.style.display = (displayMode === 'inline' || displayMode === 'inline-block') ? 'inline-block' : 'block';
        wrapper.style.position = 'relative';

        // Insert wrapper before original element, then move original element inside
        el.parentNode.insertBefore(wrapper, el);
        wrapper.appendChild(el);

        el.classList.add('original-text');

        // Create duplicate copy for the contrast layer
        const clone = el.cloneNode(true);
        clone.classList.remove('original-text');
        clone.classList.add('contrast-text');
        
        // Remove ID to prevent duplicates
        clone.removeAttribute('id');

        // Apply contrast styling
        clone.style.position = 'absolute';
        clone.style.top = '0';
        clone.style.left = '0';
        clone.style.width = '100%';
        clone.style.height = '100%';
        clone.style.margin = '0';
        clone.style.padding = window.getComputedStyle(el).padding;
        clone.style.pointerEvents = 'none';
        clone.style.zIndex = '2';

        // Set colors explicitly
        if (el.classList.contains('menu-item-price')) {
          clone.style.color = '#ebdcd3'; // Stand out caramel tone for prices
        } else if (el.classList.contains('nav-link') || el.classList.contains('logo')) {
          clone.style.color = '#fdfbf7'; // White for header links
        } else {
          clone.style.color = '#fdfbf7'; // Warm cream/white for standard text
        }

        // Apply SVG mask using standard and webkit prefixes
        clone.style.mask = 'url(#coffee-spill-mask)';
        clone.style.webkitMask = 'url(#coffee-spill-mask)';

        wrapper.appendChild(clone);
      });
    });
  }

  window.addEventListener('DOMContentLoaded', () => {
    // Delay slightly to ensure layout is complete and styles are computed
    setTimeout(initTextContrast, 100);
  });

  // Export cleanup method for Phase 4 reset
  window.cleanupTextContrast = function() {
    document.querySelectorAll('.contrast-text-wrapper').forEach(wrapper => {
      const original = wrapper.querySelector('.original-text');
      if (original) {
        original.classList.remove('original-text');
        original.style.position = '';
        original.style.top = '';
        original.style.left = '';
        original.style.width = '';
        original.style.height = '';
        // Move original out of wrapper
        wrapper.parentNode.insertBefore(original, wrapper);
      }
      wrapper.remove();
    });
  };
})();
