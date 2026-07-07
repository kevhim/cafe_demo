// Dynamically renders the Brew Book spreads based on menu-data.js
document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("brew-book-container");
  if (!container || typeof menuData === "undefined") return;

  const romanNumerals = ["I", "II", "III", "IV"];

  // Helper: Generates the HTML for an Intro/Cover Left-Page
  function getIntroHTML(data, index) {
    return `
      <div class="page-content intro-layout">
        <div class="category-num">Category ${romanNumerals[index]}</div>
        <h2 class="category-title">${data.category}</h2>
        <div class="category-subtitle">${data.subtitle}</div>
        <div class="divider-ornament"></div>
        <p class="category-desc">${data.description}</p>
        <div class="page-footer">Cafe Slow — Chapter ${romanNumerals[index]}</div>
      </div>
    `;
  }

  // Helper: Generates the HTML for a Menu Items List Right-Page
  function getMenuHTML(data) {
    const itemsHTML = data.items.map(item => `
      <div class="menu-item">
        <div class="menu-item-row">
          <span class="menu-item-name">${item.name}</span>
          <span class="menu-item-price">${item.price}</span>
        </div>
        <p class="menu-item-desc">${item.description}</p>
      </div>
    `).join("");

    return `
      <div class="page-content menu-layout">
        <div class="menu-header">${data.category} Selection</div>
        <div class="menu-items-list">
          ${itemsHTML}
        </div>
        <div class="page-footer">Cafe Slow Menu</div>
      </div>
    `;
  }

  // Clear container
  container.innerHTML = "";

  // 1. Static Left Page (Espresso Cover)
  const espressoLeft = document.createElement("div");
  espressoLeft.className = "book-page static-left";
  espressoLeft.id = "page-espresso-left";
  espressoLeft.innerHTML = getIntroHTML(menuData[0], 0);
  container.appendChild(espressoLeft);

  // 2. Spine
  const spine = document.createElement("div");
  spine.className = "book-spine";
  container.appendChild(spine);

  // 3. Flippable Page 1 (Espresso Items [Front] / Filter Cover [Back])
  const flip1 = document.createElement("div");
  flip1.className = "book-page flippable";
  flip1.id = "flip-page-1";
  flip1.innerHTML = `
    <div class="page-face page-front" id="page-espresso-right">
      ${getMenuHTML(menuData[0])}
      <div class="page-shadow-overlay"></div>
    </div>
    <div class="page-face page-back" id="page-filter-left">
      ${getIntroHTML(menuData[1], 1)}
      <div class="page-shadow-overlay"></div>
    </div>
  `;
  container.appendChild(flip1);

  // 4. Flippable Page 2 (Filter Items [Front] / Cold Brew Cover [Back])
  const flip2 = document.createElement("div");
  flip2.className = "book-page flippable";
  flip2.id = "flip-page-2";
  flip2.innerHTML = `
    <div class="page-face page-front" id="page-filter-right">
      ${getMenuHTML(menuData[1])}
      <div class="page-shadow-overlay"></div>
    </div>
    <div class="page-face page-back" id="page-coldbrew-left">
      ${getIntroHTML(menuData[2], 2)}
      <div class="page-shadow-overlay"></div>
    </div>
  `;
  container.appendChild(flip2);

  // 5. Flippable Page 3 (Cold Brew Items [Front] / Food Cover [Back])
  const flip3 = document.createElement("div");
  flip3.className = "book-page flippable";
  flip3.id = "flip-page-3";
  flip3.innerHTML = `
    <div class="page-face page-front" id="page-coldbrew-right">
      ${getMenuHTML(menuData[2])}
      <div class="page-shadow-overlay"></div>
    </div>
    <div class="page-face page-back" id="page-food-left">
      ${getIntroHTML(menuData[3], 3)}
      <div class="page-shadow-overlay"></div>
    </div>
  `;
  container.appendChild(flip3);

  // 6. Static Right Page (Food Items)
  const foodRight = document.createElement("div");
  foodRight.className = "book-page static-right";
  foodRight.id = "page-food-right";
  foodRight.innerHTML = getMenuHTML(menuData[3]);
  container.appendChild(foodRight);
});
