const menuData = [
  {
    category: "Espresso",
    subtitle: "Purity & Pressure",
    description: "Espresso extraction is an art of tension. High pressure, fine grinds, and absolute precision yield a concentrated elixir that forms the foundation of our milk-based creations.",
    items: [
      {
        name: "Rosemary Charcoal Latte",
        price: "$6.50",
        description: "Double shot espresso, steamed oat milk, rosemary-infused activated charcoal syrup."
      },
      {
        name: "Sea Salt Espresso Tonic",
        price: "$6.25",
        description: "Espresso pulled over chilled premium tonic water, sea salt tincture, orange twist."
      },
      {
        name: "Classic Double Espresso",
        price: "$4.00",
        description: "House blend espresso, complex body with notes of dark chocolate and toasted almond."
      },
      {
        name: "Macchiato",
        price: "$4.50",
        description: "Double shot espresso marked with a dollop of velvety microfoam."
      }
    ]
  },
  {
    category: "Filter",
    subtitle: "Patience & Clarity",
    description: "Filter coffee is the celebration of origin. By brewing slowly through a paper filter, we allow the complex acidity, floral notes, and natural sweetness of each bean to shine clean.",
    items: [
      {
        name: "Single-Origin Pour Over",
        price: "$6.00",
        description: "Rotating single origin beans, brewed slow via V60. Bright acidity with citrus and floral notes."
      },
      {
        name: "Lavender Cloud Matcha",
        price: "$7.00",
        description: "Ceremonial grade Uji matcha, steamed coconut milk, topped with cold lavender cream foam."
      },
      {
        name: "Hibiscus Rose Infusion",
        price: "$5.50",
        description: "Dried hibiscus petals, organic red rose buds, wild honey. Caffeine-free botanical tea."
      },
      {
        name: "Slow Steeped Earl Grey",
        price: "$4.75",
        description: "Premium black tea leaves infused with cold-pressed Italian bergamot oil."
      }
    ]
  },
  {
    category: "Cold Brew",
    subtitle: "Time & Temperature",
    description: "By replacing heat with time, we extract a rich, low-acid coffee that highlights deep chocolatey, nutty, and molasses notes. Patience bottled.",
    items: [
      {
        name: "Kyoto Slow-Drip Cold Brew",
        price: "$6.50",
        description: "12-hour slow iced drip extraction. Intensely smooth, aromatic, with a whiskey-like finish."
      },
      {
        name: "Maple Smoked Cold Brew",
        price: "$6.75",
        description: "Cold brew infused with applewood smoke and pure organic maple syrup."
      },
      {
        name: "Nitro Cold Brew",
        price: "$7.00",
        description: "Slow-steeped cold brew charged with pure nitrogen for a rich, creamy head."
      }
    ]
  },
  {
    category: "Food",
    subtitle: "Flour & Butter",
    description: "Baked daily in small batches. We collaborate with local artisanal bakeries to source organic, slow-fermented pastries that complement our coffee program.",
    items: [
      {
        name: "Cardamom Pistachio Croissant",
        price: "$5.75",
        description: "Twice-baked flaky pastry filled with pistachio frangipane and cardamom sugar glaze."
      },
      {
        name: "Tahini Chocolate Chip Cookie",
        price: "$4.50",
        description: "Soft-baked cookie with toasted sesame tahini paste and 70% dark chocolate chunks."
      },
      {
        name: "Avocado Sourdough Toast",
        price: "$8.50",
        description: "Toasted organic sourdough, crushed avocado, heirloom tomatoes, microgreens, chili flakes."
      },
      {
        name: "Almond Frangipane Tart",
        price: "$6.00",
        description: "Crisp pastry shell, sweet almond cream, seasonal stone fruits, toasted almond flakes."
      }
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = menuData;
}
