// Text Contrast Reaction Component
// Automatically duplicates entire text containers and clips them using the spill SVG mask.
// Resolves local coordinate mapping errors by keeping the mask container-relative.

(function() {
  function initTextContrast() {
    // 1. Duplicate #menu .content-wrapper
    const menuContent = document.querySelector('#menu .content-wrapper');
    if (menuContent && !menuContent.classList.contains('original-layer')) {
      menuContent.classList.add('original-layer');
      
      const menuClone = menuContent.cloneNode(true);
      menuClone.classList.remove('original-layer');
      menuClone.classList.add('contrast-layer');
      
      // Clean up duplicate IDs
      menuClone.removeAttribute('id');
      menuClone.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
      
      // Append clone to the #menu section so it overlays perfectly inside the grid
      menuContent.parentNode.appendChild(menuClone);
    }

    // 2. Duplicate .nav-header (fixed nav links & logo)
    const navHeader = document.querySelector('.nav-header');
    if (navHeader && !navHeader.classList.contains('original-layer')) {
      navHeader.classList.add('original-layer');
      
      const navClone = navHeader.cloneNode(true);
      navClone.classList.remove('original-layer');
      navClone.classList.add('contrast-layer');
      
      // Clean up duplicate IDs
      navClone.removeAttribute('id');
      navClone.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
      
      // Append clone to body so it stays fixed and overlays perfectly
      navHeader.parentNode.appendChild(navClone);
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
