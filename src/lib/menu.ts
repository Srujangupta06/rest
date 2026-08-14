import type { MenuCategory, MenuItem } from "@/types";

export const menuCategories: MenuCategory[] = [
  {
    id: "starters",
    name: "Starters",
    image:
      "https://images.unsplash.com/photo-1606756790138-261d2b21cd75?auto=format&fit=crop&w=400&q=80",
    items: [
      {
        id: "kelp-butter-bread",
        name: "Kelp butter bread",
        description: "Warm loaf, cultured butter, toasted nori.",
        price: 12,
        featured: true,
        image:
          "https://images.unsplash.com/photo-1606756790138-261d2b21cd75?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "chilled-oysters",
        name: "Chilled oysters",
        description: "Half dozen, mignonette, lemon.",
        price: 24,
        image:
          "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "crispy-calamari",
        name: "Crispy calamari",
        description: "Lemon aioli, chili salt, pickled chili.",
        price: 16,
        image:
          "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "burrata-plate",
        name: "Burrata & peach",
        description: "Ripe stone fruit, basil oil, grilled sourdough.",
        price: 18,
        image:
          "https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "chili-edamame",
        name: "Chili edamame",
        description: "Sea salt, toasted sesame, aleppo pepper.",
        price: 10,
        image:
          "https://images.unsplash.com/photo-1564834724105-918b27c6c4a3?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "tuna-crudo",
        name: "Tuna crudo",
        description: "Citrus, olive oil, fennel, cracked pepper.",
        price: 22,
        image:
          "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "roasted-cauliflower",
        name: "Roasted cauliflower",
        description: "Tahini, pomegranate, mint, chili crunch.",
        price: 14,
        image:
          "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "chicken-wings",
        name: "Charred wings",
        description: "Tamarind glaze, scallion, toasted sesame.",
        price: 15,
        image:
          "https://images.unsplash.com/photo-1608039755401-742074f047fb?auto=format&fit=crop&w=1200&q=80",
      },
    ],
  },
  {
    id: "mains",
    name: "Mains",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&q=80",
    items: [
      {
        id: "cedar-salmon",
        name: "Cedar plank salmon",
        description: "Charred citrus, fennel pollen, new potatoes.",
        price: 36,
        featured: true,
        image:
          "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "dry-aged-ribeye",
        name: "Dry-aged ribeye",
        description: "Wood fire, bone marrow butter, grilled alliums.",
        price: 58,
        featured: true,
        image:
          "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "mushroom-risotto",
        name: "Forest mushroom risotto",
        description: "Fir tip oil, aged parmesan, cracked pepper.",
        price: 28,
        featured: true,
        image:
          "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=1200&q=80",
      },
    ],
  },
  {
    id: "desserts",
    name: "Desserts",
    image:
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=400&q=80",
    items: [
      {
        id: "honey-panna-cotta",
        name: "Honey panna cotta",
        description: "Local honey, huckleberry, toasted oats.",
        price: 14,
        featured: true,
        image:
          "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "dark-chocolate-tart",
        name: "Dark chocolate tart",
        description: "Sea salt, olive oil, cacao nib.",
        price: 13,
        image:
          "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "citrus-olive-oil-cake",
        name: "Citrus olive oil cake",
        description: "Yogurt cream, candied peel.",
        price: 12,
        image:
          "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1200&q=80",
      },
    ],
  },
  {
    id: "drinks",
    name: "Drinks",
    image:
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=400&q=80",
    items: [
      {
        id: "pine-spritz",
        name: "Pine spritz",
        description: "Douglas fir cordial, sparkling wine, grapefruit.",
        price: 14,
        image:
          "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "house-negroni",
        name: "House negroni",
        description: "Gin, bitter orange, smoked ice.",
        price: 16,
        image:
          "https://images.unsplash.com/photo-1514361892635-6b07e31e75f9?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "ginger-shandy",
        name: "Ginger shandy",
        description: "Pale ale, fresh ginger, lime.",
        price: 12,
        image:
          "https://images.unsplash.com/photo-1437418746444-43831d48d8b1?auto=format&fit=crop&w=1200&q=80",
      },
    ],
  },
  {
    id: "biryani",
    name: "Biryani",
    image:
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=400&q=80",
    items: [
      {
        id: "saffron-biryani",
        name: "Saffron chicken biryani",
        description: "Basmati, slow-cooked masala, fried onions, mint.",
        price: 22,
        featured: true,
        image:
          "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1200&q=80",
      },
    ],
  },
  {
    id: "roti",
    name: "Roti",
    image:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=400&q=80",
    items: [
      {
        id: "tandoor-roti",
        name: "Tandoor roti",
        description: "Whole wheat, blistered in the tandoor, ghee.",
        price: 6,
        image:
          "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1200&q=80",
      },
    ],
  },
  {
    id: "seafood",
    name: "Seafood",
    image:
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=400&q=80",
    items: [
      {
        id: "grilled-prawns",
        name: "Grilled prawns",
        description: "Chili-lime butter, charred lemon, sea salt.",
        price: 32,
        featured: true,
        image:
          "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80",
      },
    ],
  },
  {
    id: "grill",
    name: "Grill",
    image:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=400&q=80",
    items: [
      {
        id: "charred-skewers",
        name: "Charred lamb skewers",
        description: "Yogurt marinade, sumac onions, herb salad.",
        price: 26,
        featured: true,
        image:
          "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=80",
      },
    ],
  },
  {
    id: "vegetarian",
    name: "Vegetarian",
    image:
      "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=400&q=80",
    items: [
      {
        id: "seasonal-thali",
        name: "Seasonal vegetable thali",
        description: "Dal, greens, pickle, rice, and a changing curry.",
        price: 18,
        image:
          "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1200&q=80",
      },
    ],
  },
  {
    id: "salads",
    name: "Salads",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80",
    items: [
      {
        id: "citrus-greens",
        name: "Citrus greens",
        description: "Bitter leaves, orange, toasted seeds, olive oil.",
        price: 14,
        image:
          "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=80",
      },
    ],
  },
  {
    id: "soups",
    name: "Soups",
    image:
      "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=400&q=80",
    items: [
      {
        id: "tomato-rasam",
        name: "Tomato rasam",
        description: "Tamarind, cracked pepper, curry leaf.",
        price: 10,
        image:
          "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=1200&q=80",
      },
    ],
  },
];

export function getFeaturedItems(limit = 8): MenuItem[] {
  return menuCategories
    .flatMap((category) => category.items)
    .filter((item) => item.featured)
    .slice(0, limit);
}

export function getItemsByCategory(categoryId: string): MenuItem[] {
  return (
    menuCategories.find((category) => category.id === categoryId)?.items ?? []
  );
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  }).format(price);
}
