// Menu Details Component
// Handles the interactive details panel (modal) when clicking on a menu item.
// Includes custom SVG illustrations, detailed specs, and handles scroll locking.

(function() {
  // Rich details for each menu item
  const itemDetails = {
    "Rosemary Charcoal Latte": {
      origin: "Sidamo, Ethiopia",
      notes: "Piney Rosemary, Sweet Caramel, Roasted Cacao",
      temp: "92°C",
      method: "Espresso extraction combined with steamed oat milk and house-infused charcoal syrup.",
      illustration: `
        <svg class="detail-illustration" viewBox="0 0 100 100" width="120" height="120">
          <circle cx="50" cy="50" r="45" fill="#fcfaf2" stroke="#ebdccb" stroke-width="1" />
          <circle cx="50" cy="50" r="35" fill="none" stroke="#f4e8db" stroke-width="1" stroke-dasharray="2 2" />
          <path d="M 76 43 C 88 43 88 57 76 57" fill="none" stroke="#2a221f" stroke-width="5" stroke-linecap="round" />
          <circle cx="50" cy="50" r="28" fill="#2a221f" />
          <!-- Latte Art Charcoal details -->
          <circle cx="50" cy="50" r="24" fill="#3b2214" />
          <path d="M 40 45 C 35 52 48 58 55 54 C 62 50 64 42 55 40 C 48 38 42 44 50 47 C 55 50 58 46 54 45" 
                fill="none" stroke="#ebdccb" stroke-width="2.5" stroke-linecap="round" opacity="0.8" />
          <!-- Rosemary Sprig -->
          <path d="M 28 72 L 42 58" fill="none" stroke="#8fa89b" stroke-width="2.5" stroke-linecap="round" />
          <path d="M 33 67 L 31 62 M 37 63 L 34 58 M 38 62 L 43 64" fill="none" stroke="#8fa89b" stroke-width="2" stroke-linecap="round" />
        </svg>
      `
    },
    "Sea Salt Espresso Tonic": {
      origin: "Huila, Colombia",
      notes: "Bright Citrus, Sea Breeze Salinity, Crisp Tonic Sparkle",
      temp: "4°C (Chilled)",
      method: "Espresso shot pulled hot over ice, artisanal tonic water, and a drop of sea salt tincture.",
      illustration: `
        <svg class="detail-illustration" viewBox="0 0 100 100" width="120" height="120">
          <!-- Highball Glass Outline -->
          <path d="M 35 15 L 38 85 C 38 88, 62 88, 62 85 L 65 15 Z" fill="rgba(253, 251, 247, 0.4)" stroke="#ebdccb" stroke-width="1.5" />
          <!-- Tonic Water Layer -->
          <path d="M 36 40 L 38 84 C 38 86, 62 86, 62 84 L 64 40 Z" fill="rgba(240, 248, 255, 0.5)" />
          <!-- Espresso Float Layer -->
          <path d="M 36 28 L 36 40 L 64 40 L 64 28 Z" fill="#3b2214" />
          <path d="M 36 28 C 45 30, 55 26, 64 28" fill="none" stroke="#c08a7c" stroke-width="2.5" />
          <!-- Orange Slice -->
          <path d="M 28 20 C 26 15, 36 10, 40 18 Z" fill="#d4a373" stroke="#ebdccb" stroke-width="1" />
          <!-- Bubbles -->
          <circle cx="45" cy="55" r="1.5" fill="#ffffff" opacity="0.8" />
          <circle cx="55" cy="65" r="1.5" fill="#ffffff" opacity="0.8" />
          <circle cx="42" cy="75" r="1" fill="#ffffff" opacity="0.6" />
          <circle cx="58" cy="50" r="1" fill="#ffffff" opacity="0.6" />
        </svg>
      `
    },
    "Classic Double Espresso": {
      origin: "Minas Gerais, Brazil",
      notes: "Dark Chocolate, Creamy Almond, Toasted Molasses",
      temp: "93°C",
      method: "Double shot extraction under 9 bars of pressure. Rich crema finish.",
      illustration: `
        <svg class="detail-illustration" viewBox="0 0 100 100" width="120" height="120">
          <circle cx="50" cy="50" r="40" fill="#fcfaf2" stroke="#ebdccb" stroke-width="1.5" />
          <path d="M 72 45 C 80 45 80 55 72 55" fill="none" stroke="#ebdccb" stroke-width="4" stroke-linecap="round" />
          <circle cx="50" cy="50" r="28" fill="#4d3227" />
          <circle cx="50" cy="50" r="26" fill="#3b2214" />
          <!-- Swirling crema -->
          <path d="M 42 42 Q 55 35 58 48 T 42 54" fill="none" stroke="#d4a373" stroke-width="2" opacity="0.75" />
          <path d="M 46 48 Q 50 44 54 48" fill="none" stroke="#fbf5eb" stroke-width="1.5" opacity="0.5" />
        </svg>
      `
    },
    "Macchiato": {
      origin: "Antigua, Guatemala",
      notes: "Cocoa Nib, Warm Caramel, Honeyed Microfoam",
      temp: "93°C",
      method: "Double espresso shot marked with a dollop of velvety hot microfoam.",
      illustration: `
        <svg class="detail-illustration" viewBox="0 0 100 100" width="120" height="120">
          <circle cx="50" cy="50" r="40" fill="#fcfaf2" stroke="#ebdccb" stroke-width="1.5" />
          <path d="M 72 45 C 80 45 80 55 72 55" fill="none" stroke="#ebdccb" stroke-width="4" stroke-linecap="round" />
          <circle cx="50" cy="50" r="28" fill="#3b2214" />
          <!-- Foam dot -->
          <circle cx="50" cy="50" r="14" fill="#fdfbf7" opacity="0.9" />
          <circle cx="50" cy="50" r="10" fill="#f4e8db" opacity="0.7" />
        </svg>
      `
    },
    "Single-Origin Pour Over": {
      origin: "Yirgacheffe, Ethiopia",
      notes: "Jasmine Blossom, Lemon Zest, Stone Fruits",
      temp: "94°C",
      method: "Brewed slowly using a ceramic V60 cone and custom paper filters to maximize clarity and highlight origin notes.",
      illustration: `
        <svg class="detail-illustration" viewBox="0 0 100 100" width="120" height="120">
          <!-- V60 Dripper Top View -->
          <circle cx="50" cy="45" r="30" fill="none" stroke="#ebdccb" stroke-width="2" />
          <circle cx="50" cy="45" r="28" fill="#fdfbf7" />
          <!-- Ribs of V60 -->
          <path d="M 50 17 L 50 25 M 50 65 L 50 73 M 22 45 L 30 45 M 70 45 L 78 45 M 30 25 L 36 31 M 70 25 L 64 31 M 30 65 L 36 59 M 70 65 L 64 59" 
                fill="none" stroke="#ebdccb" stroke-width="1.5" stroke-linecap="round" />
          <!-- Coffee bed center -->
          <circle cx="50" cy="45" r="14" fill="#4d3227" />
          <circle cx="50" cy="45" r="11" fill="#3b2214" />
          <!-- Swirl of hot water -->
          <path d="M 45 42 Q 52 38 54 45 T 44 48" fill="none" stroke="#8fa89b" stroke-width="1.5" opacity="0.8" />
        </svg>
      `
    },
    "Lavender Cloud Matcha": {
      origin: "Uji, Kyoto, Japan",
      notes: "Earthy Matcha, Steamed Coconut, Floral Lavender Cream",
      temp: "80°C",
      method: "Ceremonial matcha whisked in a traditional clay bowl, layered over warm coconut milk and topped with cold lavender foam.",
      illustration: `
        <svg class="detail-illustration" viewBox="0 0 100 100" width="120" height="120">
          <!-- Clay Matcha Bowl (Chawan) -->
          <circle cx="50" cy="50" r="36" fill="#36221c" stroke="#231512" stroke-width="1" />
          <!-- Steamed Coconut Milk & Matcha Swirl -->
          <circle cx="50" cy="50" r="32" fill="#586c5c" />
          <circle cx="48" cy="48" r="28" fill="#80a888" opacity="0.9" />
          <!-- Lavender Cream swirls -->
          <path d="M 40 45 C 38 60, 62 60, 60 45 C 58 35, 42 35, 50 48" 
                fill="none" stroke="#c4b8e2" stroke-width="3" stroke-linecap="round" opacity="0.8" />
        </svg>
      `
    },
    "Hibiscus Rose Infusion": {
      origin: "Nile River Valley, Egypt",
      notes: "Tart Dried Hibiscus, Sweet Rose Buds, Wild Honey",
      temp: "95°C",
      method: "Dried hibiscus petals and organic rose buds steeped slow. Served hot or over ice, sweetened with wild honey.",
      illustration: `
        <svg class="detail-illustration" viewBox="0 0 100 100" width="120" height="120">
          <circle cx="50" cy="50" r="38" fill="#fdfbf7" stroke="#ebdccb" stroke-width="1.5" />
          <circle cx="50" cy="50" r="32" fill="#6e1624" />
          <!-- Tea highlights / petals -->
          <path d="M 42 42 C 40 38, 48 35, 48 40 C 48 45, 40 45, 42 42 Z" fill="#c08a7c" opacity="0.6" />
          <path d="M 58 58 C 56 54, 64 51, 64 56 C 64 61, 56 61, 58 58 Z" fill="#c08a7c" opacity="0.6" />
          <path d="M 50 50 Q 40 45 42 55" fill="none" stroke="#ebdccb" stroke-width="1.5" opacity="0.4" />
        </svg>
      `
    },
    "Slow Steeped Earl Grey": {
      origin: "Assam, India",
      notes: "Bergamot Citrus Oil, Bold Malt, Orange Zest",
      temp: "95°C",
      method: "Premium large-leaf black tea leaves slowly steeped and infused with pure Italian bergamot orange essential oils.",
      illustration: `
        <svg class="detail-illustration" viewBox="0 0 100 100" width="120" height="120">
          <circle cx="50" cy="50" r="38" fill="#fdfbf7" stroke="#ebdccb" stroke-width="1.5" />
          <circle cx="50" cy="50" r="32" fill="#4d2416" />
          <!-- Bergamot slice outline -->
          <circle cx="50" cy="50" r="14" fill="none" stroke="#d4a373" stroke-width="1" opacity="0.8" />
          <line x1="50" y1="36" x2="50" y2="64" stroke="#d4a373" stroke-width="0.8" opacity="0.6" />
          <line x1="36" y1="50" x2="64" y2="50" stroke="#d4a373" stroke-width="0.8" opacity="0.6" />
        </svg>
      `
    },
    "Kyoto Slow-Drip Cold Brew": {
      origin: "Sidamo, Ethiopia",
      notes: "Intense Whiskey Aroma, Dark Cocoa Finish, Nutty Molasses",
      temp: "4°C (Iced)",
      method: "Water dripping ice by ice over 12 hours through a vertical tower, creating a crisp, clear extraction with zero bitterness.",
      illustration: `
        <svg class="detail-illustration" viewBox="0 0 100 100" width="120" height="120">
          <!-- Apothecary bottle -->
          <rect x="42" y="16" width="16" height="12" rx="2" fill="none" stroke="#ebdccb" stroke-width="1.5" />
          <rect x="34" y="28" width="32" height="56" rx="8" fill="none" stroke="#ebdccb" stroke-width="1.5" />
          <!-- Dark liquid in bottle -->
          <rect x="36" y="42" width="28" height="40" rx="4" fill="#2a1810" />
          <!-- Label -->
          <rect x="40" y="48" width="20" height="22" fill="#fdfbf7" stroke="#d1c8c0" stroke-width="0.5" />
          <line x1="43" y1="53" x2="57" y2="53" stroke="#8fa89b" stroke-width="1" />
          <line x1="45" y1="59" x2="55" y2="59" stroke="#ebdccb" stroke-width="0.8" />
          <line x1="45" y1="63" x2="55" y2="63" stroke="#ebdccb" stroke-width="0.8" />
        </svg>
      `
    },
    "Maple Smoked Cold Brew": {
      origin: "Huila, Colombia",
      notes: "Applewood Smoke, Organic Maple Syrup, Roasted Pecan",
      temp: "4°C (Iced)",
      method: "Brewed cold over 16 hours, infused with cold applewood smoke and sweetened with rich grade-A Vermont maple syrup.",
      illustration: `
        <svg class="detail-illustration" viewBox="0 0 100 100" width="120" height="120">
          <!-- Glass Jar -->
          <path d="M 38 25 L 42 25 L 42 32 L 34 35 L 34 78 C 34 82, 66 82, 66 78 L 66 35 L 58 32 L 58 25 L 62 25" fill="none" stroke="#ebdccb" stroke-width="1.5" />
          <rect x="36" y="38" width="28" height="40" fill="#2a1810" />
          <!-- Smoke trails inside glass -->
          <path d="M 40 50 Q 45 42 43 36 T 47 28" fill="none" stroke="#ebdccb" stroke-width="1.5" opacity="0.45" stroke-linecap="round" />
          <path d="M 58 55 Q 52 46 54 38 T 51 30" fill="none" stroke="#ebdccb" stroke-width="1.5" opacity="0.45" stroke-linecap="round" />
        </svg>
      `
    },
    "Nitro Cold Brew": {
      origin: "Minas Gerais, Brazil",
      notes: "Creamy Stout-like Texture, Roasted Walnut, Cocoa",
      temp: "4°C (Iced)",
      method: "Slow-steeped cold brew served directly from the tap charged with pure pressurized nitrogen gas.",
      illustration: `
        <svg class="detail-illustration" viewBox="0 0 100 100" width="120" height="120">
          <!-- Pint Glass -->
          <path d="M 36 15 L 40 85 C 40 87, 60 87, 60 85 L 64 15 Z" fill="none" stroke="#ebdccb" stroke-width="1.5" />
          <!-- Nitro Cascade liquid -->
          <path d="M 37.5 25 L 40.5 84 C 40.5 85.5, 59.5 85.5, 59.5 84 L 62.5 25 Z" fill="#221109" />
          <!-- Creamy foam head -->
          <path d="M 36.5 15 L 37.5 25 L 62.5 25 L 63.5 15 Z" fill="#ebdccb" />
          <!-- Cascade effect lines -->
          <path d="M 42 30 L 42 42 M 50 35 L 50 50 M 58 28 L 58 38" fill="none" stroke="#c08a7c" stroke-width="1" opacity="0.4" stroke-linecap="round" />
        </svg>
      `
    },
    "Cardamom Pistachio Croissant": {
      origin: "Baked fresh daily",
      notes: "Flaky Organic Butter Layers, Cardamom Glaze, Roasted Pistachios",
      temp: "Served warm",
      method: "Twice-baked butter croissant loaded with handmade pistachio frangipane and baked until golden crisp.",
      illustration: `
        <svg class="detail-illustration" viewBox="0 0 100 100" width="120" height="120">
          <!-- Stylized Croissant -->
          <path d="M 20 50 C 35 25, 65 25, 80 50 C 70 52, 60 48, 50 52 C 40 48, 30 52, 20 50 Z" fill="#d4a373" stroke="#ebdccb" stroke-width="1.5" />
          <!-- Cardamom/pistachio speckles -->
          <circle cx="45" cy="40" r="1" fill="#8fa89b" />
          <circle cx="55" cy="42" r="1.2" fill="#8fa89b" />
          <circle cx="38" cy="45" r="1" fill="#8fa89b" />
          <circle cx="62" cy="46" r="0.8" fill="#8fa89b" />
          <path d="M 30 40 Q 50 32 70 40" fill="none" stroke="#ffffff" stroke-width="1" opacity="0.5" />
        </svg>
      `
    },
    "Tahini Chocolate Chip Cookie": {
      origin: "Small-batch organic bakery",
      notes: "Nutty Sesame Tahini, 70% Dark Cocoa Chunks, Flaky Maldon Salt",
      temp: "Served warm",
      method: "Soft-baked cookie incorporating stone-ground sesame tahini paste, rich chocolate shards, and finished with sea salt flakes.",
      illustration: `
        <svg class="detail-illustration" viewBox="0 0 100 100" width="120" height="120">
          <!-- Cookie Shape -->
          <path d="M 30 25 C 42 20, 58 20, 70 25 C 80 35, 80 65, 70 75 C 58 80, 42 80, 30 75 C 20 65, 20 35, 30 25 Z" fill="#d4a373" stroke="#ebdccb" stroke-width="1.5" />
          <!-- Chocolate Chips -->
          <path d="M 35 38 L 40 42 L 34 46 Z" fill="#2a1810" />
          <path d="M 58 32 L 64 36 L 56 42 Z" fill="#2a1810" />
          <path d="M 48 55 L 54 59 L 46 64 Z" fill="#2a1810" />
          <path d="M 32 60 L 38 64 L 30 68 Z" fill="#2a1810" />
          <!-- Sesame Seeds -->
          <ellipse cx="44" cy="30" rx="1.5" ry="0.6" fill="#fdfbf7" transform="rotate(25 44 30)" />
          <ellipse cx="62" cy="50" rx="1.5" ry="0.6" fill="#fdfbf7" transform="rotate(-15 62 50)" />
        </svg>
      `
    },
    "Avocado Sourdough Toast": {
      origin: "Freshly prepared in-house",
      notes: "Earthy Avocado mash, Heirloom Tomatoes, Chili Flakes, Microgreens",
      temp: "Freshly prepared",
      method: "Toasted organic 24-hour slow fermented sourdough toast topped with seasoned avocado, organic tomatoes, and microgreens.",
      illustration: `
        <svg class="detail-illustration" viewBox="0 0 100 100" width="120" height="120">
          <!-- Sourdough Slice -->
          <path d="M 25 72 L 25 35 C 25 25, 75 25, 75 35 L 75 72 C 75 76, 25 76, 25 72 Z" fill="#e8d8c8" stroke="#ebdccb" stroke-width="1.5" />
          <path d="M 28 35 C 28 30, 72 30, 72 35" fill="none" stroke="#2a221f" stroke-width="3" opacity="0.6" />
          <!-- Avocado Spread Layer -->
          <path d="M 30 68 L 30 40 C 30 35, 70 35, 70 40 L 70 68 Z" fill="#8fa89b" opacity="0.85" />
          <!-- Tomato circular shapes -->
          <circle cx="42" cy="50" r="8" fill="#c08a7c" />
          <circle cx="58" cy="58" r="8" fill="#c08a7c" />
        </svg>
      `
    },
    "Almond Frangipane Tart": {
      origin: "Fresh baked daily",
      notes: "Crisp Sweet Pastry Shell, Smooth Almond Cream, Seasonal Stone Fruits",
      temp: "Served warm or cool",
      method: "Artisanal sweet tart crust filled with organic almond frangipane paste, topped with fresh plums or peaches and toasted almond flakes.",
      illustration: `
        <svg class="detail-illustration" viewBox="0 0 100 100" width="120" height="120">
          <!-- Tart Top View -->
          <circle cx="50" cy="50" r="38" fill="#e8d8c8" stroke="#ebdccb" stroke-width="1.5" />
          <!-- Fluted edge -->
          <circle cx="50" cy="50" r="35" fill="#d4a373" />
          <!-- Slices of fruit -->
          <path d="M 50 50 L 32 32 C 40 25, 60 25, 68 32 Z" fill="#c08a7c" opacity="0.8" />
          <path d="M 50 50 L 68 68 C 60 75, 40 75, 32 68 Z" fill="#c08a7c" opacity="0.8" />
          <circle cx="50" cy="50" r="28" fill="#ebdccb" opacity="0.4" />
        </svg>
      `
    }
  };

  // Create overlay markup structure and append to document body
  function createDetailPanel() {
    const existing = document.getElementById("brew-detail-panel");
    if (existing) return existing;

    const panelHTML = `
      <div id="brew-detail-panel" class="detail-panel-overlay">
        <div class="detail-panel-card">
          <button class="detail-panel-close" aria-label="Close details">
            <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
          
          <div class="detail-panel-body">
            <div class="illustration-wrapper">
              <!-- Dynamically populated illustration SVG -->
            </div>
            
            <h3 class="detail-title">Item Title</h3>
            <div class="detail-meta">
              <div class="meta-item">
                <span class="meta-label">Origin:</span>
                <span class="meta-val detail-origin">-</span>
              </div>
              <div class="meta-item">
                <span class="meta-label">Temperature:</span>
                <span class="meta-val detail-temp">-</span>
              </div>
            </div>
            
            <div class="detail-divider"></div>
            
            <div class="detail-notes-container">
              <div class="notes-title">Tasting Notes</div>
              <p class="detail-notes">-</p>
            </div>
            
            <div class="detail-method-container">
              <div class="method-title">Crafting Method</div>
              <p class="detail-method">-</p>
            </div>
          </div>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML("beforeend", panelHTML);
    return document.getElementById("brew-detail-panel");
  }

  // Bind click event listeners to menu item titles
  function initMenuDetails() {
    const panel = createDetailPanel();
    const card = panel.querySelector(".detail-panel-card");
    const closeBtn = panel.querySelector(".detail-panel-close");

    // Close animations
    function closePanel() {
      gsap.to(card, {
        y: 50,
        opacity: 0,
        duration: 0.4,
        ease: "power2.inOut"
      });
      gsap.to(panel, {
        opacity: 0,
        duration: 0.4,
        ease: "power2.inOut",
        onComplete: () => {
          panel.style.display = "none";
          // Re-enable Lenis scroll
          if (typeof lenis !== "undefined") {
            lenis.start();
          }
        }
      });
    }

    closeBtn.addEventListener("click", closePanel);
    panel.addEventListener("click", (e) => {
      if (e.target === panel) closePanel();
    });

    // Delegate menu-item click
    document.addEventListener("click", (e) => {
      const titleEl = e.target.closest(".menu-item-name");
      if (!titleEl) return;

      const itemName = titleEl.textContent.trim();
      const details = itemDetails[itemName];
      if (!details) return;

      e.preventDefault();

      // Populate elements
      panel.querySelector(".detail-title").textContent = itemName;
      panel.querySelector(".detail-origin").textContent = details.origin;
      panel.querySelector(".detail-temp").textContent = details.temp;
      panel.querySelector(".detail-notes").textContent = details.notes;
      panel.querySelector(".detail-method").textContent = details.method;
      
      const illusWrapper = panel.querySelector(".illustration-wrapper");
      illusWrapper.innerHTML = details.illustration;

      // Lock Lenis scroll
      if (typeof lenis !== "undefined") {
        lenis.stop();
      }

      // Display panel
      panel.style.display = "flex";
      gsap.killTweensOf([panel, card]);
      
      gsap.fromTo(panel, 
        { opacity: 0 }, 
        { opacity: 1, duration: 0.4, ease: "power2.out" }
      );
      
      gsap.fromTo(card,
        { y: 80, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" }
      );
    });
  }

  // Initial load
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      setTimeout(initMenuDetails, 150);
    });
  } else {
    setTimeout(initMenuDetails, 150);
  }
})();
