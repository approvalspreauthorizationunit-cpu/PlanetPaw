export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice: number | null;
  image: string;
  badge: string | null;
  description: string;
  sustainability: string;
  rating: number;
  reviews: number;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Beeswax Wrap Set (3 Pack)",
    category: "kitchen",
    price: 14.99,
    originalPrice: 19.99,
    image: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=500&q=80",
    badge: "Best Seller",
    description: "Reusable, biodegradable food wraps made from organic cotton infused with beeswax, tree resin, and jojoba oil. Simply use the warmth of your hands to mold them around food or bowls. Wash with cool water and reuse for up to a year.",
    sustainability: "Saves ~520ft of plastic wrap annually",
    rating: 4.8,
    reviews: 142
  },
  {
    id: 2,
    name: "Bamboo Toothbrush (4 Pack)",
    category: "personal-care",
    price: 9.99,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1559590196-8bcea7d45cc6?w=500&q=80",
    badge: "Eco Pick",
    description: "BPA-free bristles on a 100% biodegradable bamboo handle. Dentist-approved soft bristles for gentle, effective cleaning. Each handle is naturally antimicrobial and compostable.",
    sustainability: "Each brush keeps 1 plastic toothbrush out of landfill",
    rating: 4.9,
    reviews: 287
  },
  {
    id: 3,
    name: "Silicone Food Storage Bags (5 Pack)",
    category: "kitchen",
    price: 24.99,
    originalPrice: 29.99,
    image: "https://images.unsplash.com/photo-1610348725531-843dff563e2c?w=500&q=80",
    badge: "New",
    description: "Reusable, leakproof silicone bags in 5 sizes. Freezer safe, dishwasher safe, microwave safe. Airtight seal keeps food fresh longer and replaces thousands of single-use ziplock bags over their lifetime.",
    sustainability: "Replaces 1,000+ ziplock bags over its lifetime",
    rating: 4.7,
    reviews: 98
  },
  {
    id: 4,
    name: "Biodegradable Dog Poop Bags (120 Count)",
    category: "pet",
    price: 12.99,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=500&q=80",
    badge: "Pet Fave",
    description: "Plant-based, certified compostable dog waste bags. Thick, leakproof, and extra-large for all breeds. Fully breaks down in 90 days under composting conditions — 500x faster than conventional plastic bags.",
    sustainability: "Breaks down 500x faster than plastic bags",
    rating: 4.6,
    reviews: 215
  },
  {
    id: 5,
    name: "Stainless Steel Water Bottle 32oz",
    category: "essentials",
    price: 27.99,
    originalPrice: 34.99,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&q=80",
    badge: "Best Seller",
    description: "Triple-wall vacuum insulation keeps drinks cold for 24 hours and hot for 12 hours. Food-grade 18/8 stainless steel, BPA-free lid, leak-proof. Backed by a lifetime guarantee.",
    sustainability: "Prevents 156 plastic bottles from landfill per year",
    rating: 4.9,
    reviews: 431
  },
  {
    id: 6,
    name: "Natural Shampoo Bar (2 Pack)",
    category: "personal-care",
    price: 16.99,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&q=80",
    badge: null,
    description: "Sulfate-free, paraben-free, 100% vegan shampoo bars. Each bar lasts 80+ washes — equivalent to 2–3 bottles of liquid shampoo. Zero plastic packaging, cold-process made.",
    sustainability: "Eliminates 4–6 plastic shampoo bottles per year",
    rating: 4.5,
    reviews: 76
  },
  {
    id: 7,
    name: "Bamboo Utensil Set",
    category: "kitchen",
    price: 18.99,
    originalPrice: 22.99,
    image: "https://images.unsplash.com/photo-1584346133934-a3afd6dc4a53?w=500&q=80",
    badge: "Eco Pick",
    description: "7-piece set including spatula, spoon, fork, knife, chopsticks, stir stick, and a travel carrying pouch. Made from organic Moso bamboo — naturally antibacterial, heat resistant to 200°C.",
    sustainability: "Replaces single-use plastic cutlery for a lifetime",
    rating: 4.7,
    reviews: 163
  },
  {
    id: 8,
    name: "Organic Cotton Tote Bag (3 Pack)",
    category: "essentials",
    price: 19.99,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=500&q=80",
    badge: null,
    description: "Heavy-duty, machine washable tote bags with 50lb+ capacity. Made from 100% GOTS-certified organic cotton. Natural undyed fabric. Long reinforced handles.",
    sustainability: "Replaces 700+ plastic bags over its lifetime",
    rating: 4.8,
    reviews: 324
  },
  {
    id: 9,
    name: "Eco Pet Toy Bundle",
    category: "pet",
    price: 21.99,
    originalPrice: 26.99,
    image: "https://images.unsplash.com/photo-1601758003122-53c40e686a19?w=500&q=80",
    badge: "New",
    description: "3-toy bundle made entirely from natural hemp rope, organic cotton stuffing, and recycled fabric. No synthetic dyes, no plastic squeakers. Safe for dogs and cats of all sizes.",
    sustainability: "100% natural materials — zero synthetic fibers or microplastics",
    rating: 4.4,
    reviews: 52
  },
  {
    id: 10,
    name: "Reusable Makeup Remover Pads (16 Pack)",
    category: "personal-care",
    price: 13.99,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=500&q=80",
    badge: "Best Seller",
    description: "Ultra-soft bamboo and organic cotton blend pads. Washable 500+ times. Comes with a mesh laundry bag for easy washing. Removes all makeup including waterproof mascara.",
    sustainability: "Replaces 1,825+ single-use cotton rounds per year",
    rating: 4.8,
    reviews: 198
  },
  {
    id: 11,
    name: "Bamboo Dog Bowl Set",
    category: "pet",
    price: 22.99,
    originalPrice: 28.99,
    image: "https://images.unsplash.com/photo-1574144611937-0df059b5ef3e?w=500&q=80",
    badge: null,
    description: "Food and water bowl set made from bamboo fiber composite. Naturally antibacterial, dishwasher safe, non-slip base. Available in small and large sizes. Fully compostable at end of life.",
    sustainability: "100% plastic-free and fully compostable",
    rating: 4.6,
    reviews: 87
  },
  {
    id: 12,
    name: "Stainless Steel Straw Set (8 Pack)",
    category: "essentials",
    price: 11.99,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80",
    badge: "Eco Pick",
    description: "8 straws in 4 sizes (standard, wide, bent, smoothie) + 2 cleaning brushes + a travel carrying pouch. Food-grade 18/8 stainless steel. Reusable for life.",
    sustainability: "Prevents 584+ plastic straws from the ocean per year",
    rating: 4.7,
    reviews: 256
  }
];
