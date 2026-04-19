export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: "men" | "women" | "unisex";
  badge?: "NEW" | "SALE" | "BESTSELLER" | "LIMITED";
  images: string[]; // [0] = front, [1] = back/hover
  sizes: string[];
  colors: string[];
  description: string;
  details: string[];
  inStock: boolean;
}

export const products: Product[] = [
  {
    id: "1",
    slug: "premium-silk-shirt-women",
    name: "Premium Silk Shirt",
    price: 8999,
    category: "women",
    badge: "NEW",
    images: [
      "https://images.unsplash.com/photo-1598550874175-4d0fe4a2c90d?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1598550880863-450c352907cc?q=80&w=1200&auto=format&fit=crop",
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: ["#FFFFFF", "#F5F5DC", "#2C2C2C"],
    description: "A timeless essential reimagined in 100% mulberry silk. Features a relaxed fit and mother-of-pearl buttons.",
    details: ["100% Mulberry Silk", "Relaxed fit", "Mother-of-pearl buttons", "Dry clean only"],
    inStock: true,
  },
  {
    id: "2",
    slug: "modern-tailored-blazer-men",
    name: "Modern Tailored Blazer",
    price: 14999,
    originalPrice: 18999,
    category: "men",
    badge: "SALE",
    images: [
      "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1594932224010-75f4300e4703?q=80&w=1200&auto=format&fit=crop",
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["#0F0E0C", "#2C3E50"],
    description: "Expertly cut from Italian wool blend, this blazer offers a sharp silhouette for the modern professional.",
    details: ["Italian Wool Blend", "Slim fit", "Internal pockets", "Sustainably sourced"],
    inStock: true,
  },
  {
    id: "3",
    slug: "cashmere-wrap-coat-women",
    name: "Cashmere Wrap Coat",
    price: 24999,
    category: "women",
    badge: "LIMITED",
    images: [
      "https://images.unsplash.com/photo-1539533377285-33dfd186a49a?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1544441893-675973e31d85?q=80&w=1200&auto=format&fit=crop",
    ],
    sizes: ["S", "M", "L"],
    colors: ["#C4A882", "#0F0E0C"],
    description: "The epitome of winter luxury. Hand-stitched cashmere wrap coat with a removable belt.",
    details: ["100% Cashmere", "Hand-stitched seams", "Detachable belt", "Oversized collar"],
    inStock: true,
  },
  {
    id: "4",
    slug: "organic-cotton-tee-unisex",
    name: "Essential Organic Tee",
    price: 1999,
    category: "unisex",
    badge: "BESTSELLER",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1200&auto=format&fit=crop",
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["#FFFFFF", "#0F0E0C", "#8A8580"],
    description: "Ultra-soft 100% organic cotton tee with a perfect drape. An everyday luxury staple.",
    details: ["100% Organic Cotton", "GOTS Certified", "Pre-shrunk", "Responsibly made in India"],
    inStock: true,
  },
  {
    id: "5",
    slug: "linen-trousers-men",
    name: "Relaxed Linen Trousers",
    price: 5499,
    category: "men",
    badge: "NEW",
    images: [
      "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1594932224010-75f4300e4703?q=80&w=1200&auto=format&fit=crop",
    ],
    sizes: ["30", "32", "34", "36"],
    colors: ["#F2EFE8", "#C4A882"],
    description: "Breathable European linen trousers with a natural texture. Perfect for warm-weather elegance.",
    details: ["100% European Linen", "Elasticated waistband", "Side pockets", "Breathable fabric"],
    inStock: true,
  },
  {
    id: "6",
    slug: "pleated-midi-skirt-women",
    name: "Pleated Midi Skirt",
    price: 6499,
    category: "women",
    badge: "NEW",
    images: [
      "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?q=80&w=1200&auto=format&fit=crop",
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: ["#A8893E", "#0F0E0C"],
    description: "A shimmering sunray-pleat skirt that moves beautifully with every step.",
    details: ["Satin finish", "Elasticated waist", "Midi length", "Sunray pleats"],
    inStock: true,
  },
  {
    id: "7",
    slug: "merino-wool-sweater-men",
    name: "Merino V-Neck Sweater",
    price: 7999,
    category: "men",
    badge: "BESTSELLER",
    images: [
      "https://images.unsplash.com/photo-1614676466644-f823dc50a16d?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=1200&auto=format&fit=crop",
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["#2C3E50", "#0F0E0C", "#8A8580"],
    description: "Fine-gauge merino wool sweater that offers warmth without bulk. Exceptionally soft and versatile.",
    details: ["100% Merino Wool", "Temperature regulating", "Ribbed cuffs", "Lightweight knit"],
    inStock: true,
  },
  {
    id: "8",
    slug: "leather-chelsea-boots-unisex",
    name: "Classic Chelsea Boots",
    price: 12999,
    category: "unisex",
    badge: "LIMITED",
    images: [
      "https://images.unsplash.com/photo-1520633593348-47a85a300a62?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?q=80&w=1200&auto=format&fit=crop",
    ],
    sizes: ["6", "7", "8", "9", "10", "11"],
    colors: ["#0F0E0C", "#483C32"],
    description: "Handcrafted Italian leather boots with a durable Goodyear welt construction.",
    details: ["Full-grain Leather", "Goodyear Welted", "Durable Vibram Sole", "Padded insole"],
    inStock: true,
  },
  {
    id: "9",
    slug: "silk-scarf-accessories",
    name: "Botanical Silk Scarf",
    price: 3499,
    category: "women",
    badge: "NEW",
    images: [
      "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1584305323473-d6744122f4b1?q=80&w=1200&auto=format&fit=crop",
    ],
    sizes: ["One Size"],
    colors: ["#C8A96E", "#5B7FA6"],
    description: "Hand-rolled silk scarf featuring an exclusive botanical print inspired by the archives.",
    details: ["100% Silk Twill", "Hand-rolled edges", "90x90cm", "Exclusive print"],
    inStock: true,
  },
  {
    id: "10",
    slug: "denim-jacket-unisex",
    name: "Vintage Wash Denim Jacket",
    price: 6999,
    category: "unisex",
    badge: "SALE",
    originalPrice: 8999,
    images: [
      "https://images.unsplash.com/photo-1527000529692-91710204d6a0?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=1200&auto=format&fit=crop",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["#5B7FA6", "#0F0E0C"],
    description: "Heavyweight 14oz selvedge denim jacket with a authentic vintage wash and copper hardware.",
    details: ["14oz Selvedge Denim", "Copper hardware", "Twice washed", "Relaxed boxy fit"],
    inStock: true,
  },
];
