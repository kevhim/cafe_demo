// Text Contrast Reaction Component
// Automatically duplicates the manifesto container to create a stacked contrast layer
// positioned absolutely over the original text layer.

(function() {
  function initTextContrast() {
    const menuContent = document.querySelector('#menu .content-wrapper');
    if (menuContent && !menuContent.classList.contains('original-layer')) {
      menuContent.classList.add('original-layer');
      
      const container = menuContent.querySelector('.manifesto-container');
      if (container) {
        const clone = container.cloneNode(true);
        clone.classList.add('contrast-layer');
        
        // Clean up duplicate IDs if any
        clone.removeAttribute('id');
        clone.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
        
        // Append clone to the content-wrapper (#manifesto-wrapper) so it positions relative to it
        menuContent.appendChild(clone);
      }
    }
  }

  // Initial load
  window.addEventListener('DOMContentLoaded', () => {
    // Small timeout to allow basic layout initialization
    setTimeout(initTextContrast, 50);
  });

  // Export cleanup method for Phase 4 reset
  window.cleanupTextContrast = function() {
    document.querySelectorAll('.contrast-layer').forEach(el => el.remove());
    document.querySelectorAll('.original-layer').forEach(el => el.classList.remove('original-layer'));
  };
})();
