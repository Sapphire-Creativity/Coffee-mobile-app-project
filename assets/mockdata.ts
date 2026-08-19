export type Category = {
  id: string;
  label: string;
};

export const categories: Category[] = [
  { id: "all", label: "All Coffee" },
  { id: "machiato", label: "Machiato" },
  { id: "latte", label: "Latte" },
  { id: "americano", label: "Americano" },
  { id: "cappuccino", label: "Cappuccino" },
];

export type Size = {
  id: string;
  label: string;
  priceMultiplier: number;
};

export const sizes: Size[] = [
  { id: "S", label: "Small (8oz)", priceMultiplier: 1.0 },
  { id: "M", label: "Medium (12oz)", priceMultiplier: 1.3 },
  { id: "L", label: "Large (16oz)", priceMultiplier: 1.6 },
];

export type Addon = {
  id: string;
  name: string;
  icon: string;
};

export const addons: Addon[] = [
  { id: "addon-1", name: "Extra Shot", icon: "☕" },
  { id: "addon-2", name: "Whipped Cream", icon: "🍦" },
  { id: "addon-3", name: "Caramel Drizzle", icon: "🍯" },
  { id: "addon-4", name: "Vanilla Syrup", icon: "🌿" },
  { id: "addon-5", name: "Hazelnut Syrup", icon: "🥜" },
  { id: "addon-6", name: "Cinnamon Powder", icon: "✨" },
  { id: "addon-7", name: "Chocolate Drizzle", icon: "🍫" },
  { id: "addon-8", name: "Oat Milk", icon: "🥛" },
  { id: "addon-9", name: "Almond Milk", icon: "🌰" },
  { id: "addon-10", name: "Soy Milk", icon: "🫘" },
  { id: "addon-11", name: "Coconut Milk", icon: "🥥" },
  { id: "addon-12", name: "Protein Powder", icon: "💪" },
];
export type MilkOption = {
  id: string;
  name: string;
};

export const milkOptions: MilkOption[] = [
  { id: "whole", name: "Whole Milk" },
  { id: "skim", name: "Skim Milk" },
  { id: "oat", name: "Oat Milk" },
  { id: "almond", name: "Almond Milk" },
  { id: "soy", name: "Soy Milk" },
  { id: "coconut", name: "Coconut Milk" },
];

export type Temperature = {
  id: string;
  label: string;
};

export const temperatures: Temperature[] = [
  { id: "hot", label: "Hot" },
  { id: "iced", label: "Iced" },
  { id: "extra-hot", label: "Extra Hot" },
  { id: "warm", label: "Warm" },
];

export type CoffeeItem = {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  price: number; // Small size price
  rating: number;
  reviewCount: number;
  categoryId: string;
  image: string;
  isPopular: boolean;
  isNew: boolean;
  calories: {
    S: number;
    M: number;
    L: number;
  };
  caffeine: {
    S: string;
    M: string;
    L: string;
  };
  prepTime: string;
  availableAddons: string[]; // IDs of addons available for this item
  tags: string[];
};

export const coffeeItems: CoffeeItem[] = [
  {
    id: "1",
    name: "Caffe Mocha",
    subtitle: "Deep Foam",
    description:
      "Rich espresso combined with our signature chocolate sauce, topped with steamed milk and deep velvety foam. A chocolate lover's dream in every sip.",
    price: 4.53,
    rating: 4.8,
    reviewCount: 234,
    categoryId: "machiato",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400",
    isPopular: true,
    isNew: false,
    calories: { S: 230, M: 310, L: 400 },
    caffeine: { S: "175mg", M: "200mg", L: "260mg" },
    prepTime: "5-7 min",
    availableAddons: [
      "addon-1",
      "addon-2",
      "addon-3",
      "addon-5",
      "addon-6",
      "addon-7",
      "addon-8",
      "addon-9",
      "addon-10",
      "addon-11",
    ],
    tags: ["Chocolate", "Sweet", "Classic"],
  },
  {
    id: "2",
    name: "Flat White",
    subtitle: "Espresso",
    description:
      "Velvety microfoam poured over a double shot of our signature espresso. Smooth, balanced, and intensely satisfying with every sip.",
    price: 3.53,
    rating: 4.8,
    reviewCount: 189,
    categoryId: "latte",
    image: "https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=400",
    isPopular: true,
    isNew: false,
    calories: { S: 120, M: 170, L: 220 },
    caffeine: { S: "150mg", M: "195mg", L: "260mg" },
    prepTime: "4-6 min",
    availableAddons: [
      "addon-1",
      "addon-4",
      "addon-5",
      "addon-6",
      "addon-8",
      "addon-9",
      "addon-10",
      "addon-11",
    ],
    tags: ["Smooth", "Strong", "Minimalist"],
  },
  {
    id: "3",
    name: "Caffe Latte",
    subtitle: "Espresso",
    description:
      "Our classic latte features a perfect harmony of rich espresso and steamed milk, finished with a light layer of foam. Simple, elegant, delicious.",
    price: 3.0,
    rating: 4.7,
    reviewCount: 312,
    categoryId: "latte",
    image: "https://images.unsplash.com/photo-1561047029-3000c68339ca?w=400",
    isPopular: true,
    isNew: false,
    calories: { S: 130, M: 190, L: 250 },
    caffeine: { S: "150mg", M: "195mg", L: "260mg" },
    prepTime: "4-6 min",
    availableAddons: [
      "addon-1",
      "addon-2",
      "addon-3",
      "addon-4",
      "addon-5",
      "addon-6",
      "addon-7",
      "addon-8",
      "addon-9",
      "addon-10",
      "addon-11",
    ],
    tags: ["Classic", "Creamy", "Balanced"],
  },
  {
    id: "4",
    name: "Americano",
    subtitle: "Classic",
    description:
      "Our bold espresso shots combined with hot water create a smooth, rich coffee experience. Perfect for those who appreciate the pure taste of espresso.",
    price: 2.8,
    rating: 4.6,
    reviewCount: 178,
    categoryId: "americano",
    image: "https://images.unsplash.com/photo-1521302080334-4bebac2763a6?w=400",
    isPopular: true,
    isNew: false,
    calories: { S: 10, M: 15, L: 20 },
    caffeine: { S: "150mg", M: "225mg", L: "300mg" },
    prepTime: "3-5 min",
    availableAddons: [
      "addon-1",
      "addon-6",
      "addon-8",
      "addon-9",
      "addon-10",
      "addon-11",
    ],
    tags: ["Bold", "Simple", "Zero Sugar"],
  },
  {
    id: "5",
    name: "Caramel Macchiato",
    subtitle: "Sweet & Creamy",
    description:
      "Freshly steamed milk with vanilla syrup, marked with our signature espresso and finished with a buttery caramel drizzle. Sweet indulgence at its finest.",
    price: 4.99,
    rating: 4.9,
    reviewCount: 456,
    categoryId: "machiato",
    image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=400",
    isPopular: true,
    isNew: false,
    calories: { S: 200, M: 280, L: 360 },
    caffeine: { S: "150mg", M: "195mg", L: "260mg" },
    prepTime: "5-7 min",
    availableAddons: [
      "addon-1",
      "addon-2",
      "addon-3",
      "addon-7",
      "addon-8",
      "addon-9",
      "addon-10",
      "addon-11",
      "addon-12",
    ],
    tags: ["Sweet", "Caramel", "Popular"],
  },
  {
    id: "6",
    name: "Espresso Macchiato",
    subtitle: "Bold Shot",
    description:
      "A traditional Italian favorite - a single or double espresso shot marked with just a dollop of steamed milk foam. Intense, bold, and unapologetically strong.",
    price: 3.25,
    rating: 4.5,
    reviewCount: 145,
    categoryId: "machiato",
    image: "https://images.unsplash.com/photo-1579992357154-faf4bde95b3d?w=400",
    isPopular: false,
    isNew: true,
    calories: { S: 15, M: 25, L: 35 },
    caffeine: { S: "150mg", M: "225mg", L: "300mg" },
    prepTime: "2-4 min",
    availableAddons: [
      "addon-1",
      "addon-6",
      "addon-8",
      "addon-9",
      "addon-10",
      "addon-11",
    ],
    tags: ["Traditional", "Strong", "Italian"],
  },
  {
    id: "7",
    name: "Hazelnut Macchiato",
    subtitle: "Nutty Aroma",
    description:
      "Rich espresso paired with sweet hazelnut syrup, layered with steamed milk and topped with a crosshatch of hazelnut drizzle. A nutty masterpiece.",
    price: 5.25,
    rating: 4.7,
    reviewCount: 198,
    categoryId: "machiato",
    image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=400",
    isPopular: false,
    isNew: false,
    calories: { S: 210, M: 290, L: 380 },
    caffeine: { S: "150mg", M: "195mg", L: "260mg" },
    prepTime: "5-7 min",
    availableAddons: [
      "addon-1",
      "addon-2",
      "addon-5",
      "addon-7",
      "addon-8",
      "addon-9",
      "addon-10",
      "addon-11",
    ],
    tags: ["Nutty", "Sweet", "Premium"],
  },
  {
    id: "8",
    name: "Vanilla Latte",
    subtitle: "Smooth Vanilla",
    description:
      "Our signature latte enhanced with premium Madagascar vanilla syrup. Smooth, sweet, and wonderfully aromatic - comfort in a cup.",
    price: 4.25,
    rating: 4.6,
    reviewCount: 267,
    categoryId: "latte",
    image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=400",
    isPopular: false,
    isNew: false,
    calories: { S: 180, M: 250, L: 320 },
    caffeine: { S: "150mg", M: "195mg", L: "260mg" },
    prepTime: "4-6 min",
    availableAddons: [
      "addon-1",
      "addon-2",
      "addon-3",
      "addon-5",
      "addon-6",
      "addon-7",
      "addon-8",
      "addon-9",
      "addon-10",
      "addon-11",
    ],
    tags: ["Vanilla", "Sweet", "Smooth"],
  },
  {
    id: "9",
    name: "Caramel Latte",
    subtitle: "Rich Caramel",
    description:
      "Freshly pulled espresso meets our buttery caramel sauce and steamed milk. Topped with a golden caramel drizzle for extra indulgence.",
    price: 4.75,
    rating: 4.8,
    reviewCount: 345,
    categoryId: "latte",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400",
    isPopular: true,
    isNew: false,
    calories: { S: 220, M: 300, L: 390 },
    caffeine: { S: "150mg", M: "195mg", L: "260mg" },
    prepTime: "5-7 min",
    availableAddons: [
      "addon-1",
      "addon-2",
      "addon-3",
      "addon-7",
      "addon-8",
      "addon-9",
      "addon-10",
      "addon-11",
      "addon-12",
    ],
    tags: ["Caramel", "Sweet", "Indulgent"],
  },
  {
    id: "10",
    name: "Matcha Latte",
    subtitle: "Green Tea",
    description:
      "Premium Japanese ceremonial grade matcha whisked to perfection with steamed milk. Earthy, vibrant, and packed with antioxidants.",
    price: 5.5,
    rating: 4.4,
    reviewCount: 156,
    categoryId: "latte",
    image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400",
    isPopular: false,
    isNew: true,
    calories: { S: 160, M: 220, L: 290 },
    caffeine: { S: "80mg", M: "120mg", L: "160mg" },
    prepTime: "5-7 min",
    availableAddons: [
      "addon-2",
      "addon-4",
      "addon-5",
      "addon-8",
      "addon-9",
      "addon-10",
      "addon-11",
      "addon-12",
    ],
    tags: ["Green Tea", "Antioxidants", "Vibrant"],
  },
  {
    id: "11",
    name: "Oat Milk Latte",
    subtitle: "Dairy Free",
    description:
      "Our classic latte made with creamy oat milk - the perfect dairy-free alternative. Rich, naturally sweet, and wonderfully frothable for a silky texture.",
    price: 5.25,
    rating: 4.5,
    reviewCount: 189,
    categoryId: "latte",
    image: "https://images.unsplash.com/photo-1551030173-122aabc4649c?w=400",
    isPopular: false,
    isNew: false,
    calories: { S: 140, M: 200, L: 260 },
    caffeine: { S: "150mg", M: "195mg", L: "260mg" },
    prepTime: "4-6 min",
    availableAddons: [
      "addon-1",
      "addon-3",
      "addon-4",
      "addon-5",
      "addon-6",
      "addon-7",
    ],
    tags: ["Dairy-Free", "Vegan", "Creamy"],
  },
  {
    id: "12",
    name: "Iced Americano",
    subtitle: "Cold Brewed",
    description:
      "Our bold espresso shots poured over ice-cold filtered water. Crisp, refreshing, and packed with the energy you need to conquer the day.",
    price: 3.5,
    rating: 4.7,
    reviewCount: 298,
    categoryId: "americano",
    image: "https://images.unsplash.com/photo-1529892485617-25f63cd7b1e9?w=400",
    isPopular: true,
    isNew: false,
    calories: { S: 10, M: 15, L: 20 },
    caffeine: { S: "150mg", M: "225mg", L: "300mg" },
    prepTime: "3-5 min",
    availableAddons: [
      "addon-1",
      "addon-4",
      "addon-5",
      "addon-8",
      "addon-9",
      "addon-10",
      "addon-11",
    ],
    tags: ["Iced", "Refreshing", "Summer"],
  },
  {
    id: "13",
    name: "Long Black",
    subtitle: "Strong Shot",
    description:
      "A double shot of espresso poured over hot water, preserving the beautiful crema. The Australian-New Zealand classic for a richer, more intense coffee.",
    price: 3.25,
    rating: 4.5,
    reviewCount: 134,
    categoryId: "americano",
    image: "https://images.unsplash.com/photo-1559496417-e7f25cb247f3?w=400",
    isPopular: false,
    isNew: false,
    calories: { S: 8, M: 12, L: 16 },
    caffeine: { S: "175mg", M: "260mg", L: "350mg" },
    prepTime: "3-5 min",
    availableAddons: [
      "addon-1",
      "addon-6",
      "addon-8",
      "addon-9",
      "addon-10",
      "addon-11",
    ],
    tags: ["Strong", "Minimal", "Aussie Style"],
  },
  {
    id: "14",
    name: "Red Eye",
    subtitle: "Extra Caffeine",
    description:
      "Not for the faint-hearted! Our drip coffee supercharged with a double shot of espresso. The ultimate energy boost for those who need it most.",
    price: 3.99,
    rating: 4.3,
    reviewCount: 98,
    categoryId: "americano",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400",
    isPopular: false,
    isNew: false,
    calories: { S: 15, M: 20, L: 25 },
    caffeine: { S: "250mg", M: "350mg", L: "450mg" },
    prepTime: "3-5 min",
    availableAddons: ["addon-1", "addon-8", "addon-9", "addon-10", "addon-11"],
    tags: ["Extra Strong", "High Caffeine", "Energy Boost"],
  },
  {
    id: "15",
    name: "Classic Cappuccino",
    subtitle: "Foamy Bliss",
    description:
      "The timeless Italian classic - equal parts espresso, steamed milk, and thick, luxurious foam. Finished with a dusting of cocoa powder for perfection.",
    price: 3.75,
    rating: 4.8,
    reviewCount: 423,
    categoryId: "cappuccino",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400",
    isPopular: true,
    isNew: false,
    calories: { S: 90, M: 130, L: 170 },
    caffeine: { S: "150mg", M: "195mg", L: "260mg" },
    prepTime: "5-7 min",
    availableAddons: [
      "addon-1",
      "addon-2",
      "addon-3",
      "addon-5",
      "addon-6",
      "addon-7",
      "addon-8",
      "addon-9",
      "addon-10",
      "addon-11",
    ],
    tags: ["Classic", "Foamy", "Italian"],
  },
  {
    id: "16",
    name: "Dry Cappuccino",
    subtitle: "Less Milk",
    description:
      "For foam enthusiasts! A cappuccino with less steamed milk and more thick, airy foam. The espresso truly shines through this lighter, drier version.",
    price: 3.75,
    rating: 4.4,
    reviewCount: 87,
    categoryId: "cappuccino",
    image: "https://images.unsplash.com/photo-1534778101976-62847782c213?w=400",
    isPopular: false,
    isNew: false,
    calories: { S: 60, M: 85, L: 110 },
    caffeine: { S: "150mg", M: "195mg", L: "260mg" },
    prepTime: "5-7 min",
    availableAddons: [
      "addon-1",
      "addon-5",
      "addon-6",
      "addon-8",
      "addon-9",
      "addon-10",
      "addon-11",
    ],
    tags: ["Foamy", "Strong", "Light Milk"],
  },
  {
    id: "17",
    name: "Wet Cappuccino",
    subtitle: "Creamy Milk",
    description:
      "A creamier take on the classic - featuring more steamed milk and less foam for a smoother, richer experience. Perfectly balanced comfort.",
    price: 3.75,
    rating: 4.6,
    reviewCount: 156,
    categoryId: "cappuccino",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefda?w=400",
    isPopular: false,
    isNew: false,
    calories: { S: 110, M: 160, L: 210 },
    caffeine: { S: "150mg", M: "195mg", L: "260mg" },
    prepTime: "5-7 min",
    availableAddons: [
      "addon-1",
      "addon-2",
      "addon-3",
      "addon-4",
      "addon-5",
      "addon-6",
      "addon-7",
      "addon-8",
      "addon-9",
      "addon-10",
      "addon-11",
    ],
    tags: ["Creamy", "Smooth", "Balanced"],
  },
  {
    id: "18",
    name: "Iced Cappuccino",
    subtitle: "Cold & Frothy",
    description:
      "A refreshing twist on the classic! Cold milk shaken with ice, topped with a bold espresso shot and cold foam. The perfect summer coffee.",
    price: 4.5,
    rating: 4.5,
    reviewCount: 167,
    categoryId: "cappuccino",
    image: "https://images.unsplash.com/photo-1517701604599-bb29b9fa1044?w=400",
    isPopular: false,
    isNew: true,
    calories: { S: 100, M: 140, L: 190 },
    caffeine: { S: "150mg", M: "195mg", L: "260mg" },
    prepTime: "5-7 min",
    availableAddons: [
      "addon-1",
      "addon-3",
      "addon-4",
      "addon-5",
      "addon-7",
      "addon-8",
      "addon-9",
      "addon-10",
      "addon-11",
      "addon-12",
    ],
    tags: ["Iced", "Summer", "Frothy"],
  },
  {
    id: "19",
    name: "Cinnamon Cappuccino",
    subtitle: "Spiced Delight",
    description:
      "Our classic cappuccino elevated with warm cinnamon syrup and a delicate cinnamon powder dusting. Cozy, aromatic, and perfect for chilly days.",
    price: 4.25,
    rating: 4.7,
    reviewCount: 234,
    categoryId: "cappuccino",
    image: "https://images.unsplash.com/photo-1577968897966-3d4325b36b61?w=400",
    isPopular: false,
    isNew: false,
    calories: { S: 120, M: 170, L: 220 },
    caffeine: { S: "150mg", M: "195mg", L: "260mg" },
    prepTime: "5-7 min",
    availableAddons: [
      "addon-1",
      "addon-2",
      "addon-3",
      "addon-5",
      "addon-6",
      "addon-7",
      "addon-8",
      "addon-9",
      "addon-10",
      "addon-11",
    ],
    tags: ["Spiced", "Cozy", "Aromatic"],
  },
];

// Helper functions for calculating prices and other utilities
export const getPriceForSize = (price: number, sizeId: string): number => {
  const size = sizes.find((s) => s.id === sizeId);
  if (!size) return price;
  return parseFloat((price * size.priceMultiplier).toFixed(2));
};

export const getItemById = (id: string): CoffeeItem | undefined => {
  return coffeeItems.find((item) => item.id === id);
};

export const getAddonsByIds = (addonIds: string[]): Addon[] => {
  return addons.filter((addon) => addonIds.includes(addon.id));
};

export const getItemsByCategory = (categoryId: string): CoffeeItem[] => {
  if (categoryId === "all") return coffeeItems;
  return coffeeItems.filter((item) => item.categoryId === categoryId);
};

export const getPopularItems = (limit = 5): CoffeeItem[] => {
  return coffeeItems
    .filter((item) => item.isPopular)
    .sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount)
    .slice(0, limit);
};

export const getNewItems = (): CoffeeItem[] => {
  return coffeeItems.filter((item) => item.isNew);
};
