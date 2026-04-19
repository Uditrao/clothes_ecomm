# 🧥 Clothing Brand — Next.js Frontend Blueprint

> A complete, production-ready frontend blueprint for a luxury clothing brand website built with Next.js 14 (App Router), Tailwind CSS, and Framer Motion. Inspired by the clean, editorial aesthetic of LUXE.

---

## 📁 Project Structure

```
clothing-brand/
├── app/
│   ├── layout.tsx                  # Root layout (Navbar + Footer)
│   ├── page.tsx                    # Homepage
│   ├── men/
│   │   └── page.tsx                # Men's category page
│   ├── women/
│   │   └── page.tsx                # Women's category page
│   ├── new-in/
│   │   └── page.tsx                # New arrivals page
│   ├── sale/
│   │   └── page.tsx                # Sale page
│   ├── product/
│   │   └── [slug]/
│   │       └── page.tsx            # Product detail page (dynamic)
│   ├── cart/
│   │   └── page.tsx                # Cart page
│   ├── wishlist/
│   │   └── page.tsx                # Wishlist page
│   ├── about/
│   │   └── page.tsx                # Brand story page
│   ├── contact/
│   │   └── page.tsx                # Contact page
│   └── globals.css                 # Global styles + CSS variables
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx              # Top navigation bar
│   │   ├── Footer.tsx              # Site footer
│   │   └── AnnouncementBar.tsx     # Top ticker/announcement strip
│   │
│   ├── home/
│   │   ├── HeroSection.tsx         # Full-screen hero with video/image
│   │   ├── CategoryGrid.tsx        # Shop by category (Women/Men/New In)
│   │   ├── FeaturedProducts.tsx    # Product grid with hover effects
│   │   ├── BrandStory.tsx          # Split layout brand narrative
│   │   ├── TrustBadges.tsx         # Free shipping, returns, quality icons
│   │   └── NewsletterSection.tsx   # Email signup section
│   │
│   ├── product/
│   │   ├── ProductCard.tsx         # Reusable product card (hover, badges)
│   │   ├── ProductGrid.tsx         # Responsive grid of ProductCards
│   │   ├── ProductFilters.tsx      # Sidebar/top filter bar
│   │   ├── ProductSortBar.tsx      # Sort dropdown + results count
│   │   ├── SizeSelector.tsx        # Size pills (XS S M L XL)
│   │   ├── ColorSwatch.tsx         # Color dots selector
│   │   ├── ImageGallery.tsx        # Product image carousel/zoom
│   │   └── RelatedProducts.tsx     # "You may also like" section
│   │
│   ├── cart/
│   │   ├── CartDrawer.tsx          # Slide-in cart from right
│   │   ├── CartItem.tsx            # Single item in cart
│   │   └── CartSummary.tsx         # Total, discount, checkout CTA
│   │
│   └── ui/
│       ├── Button.tsx              # Reusable button variants
│       ├── Badge.tsx               # NEW / SALE / BESTSELLER badges
│       ├── MarqueeStrip.tsx        # Horizontal scrolling text ticker
│       ├── ScrollReveal.tsx        # Intersection observer wrapper
│       └── LoadingSpinner.tsx      # Loading state component
│
├── context/
│   ├── CartContext.tsx             # Cart state (add, remove, update qty)
│   └── WishlistContext.tsx         # Wishlist state
│
├── data/
│   ├── products.ts                 # Mock product data array
│   ├── categories.ts               # Category metadata
│   └── navigation.ts              # Nav links config
│
├── hooks/
│   ├── useCart.ts                  # Cart hook
│   ├── useWishlist.ts              # Wishlist hook
│   └── useScrollPosition.ts       # For navbar scroll effect
│
├── lib/
│   └── utils.ts                    # Helper functions (formatPrice, cn, etc.)
│
├── public/
│   └── images/                     # Static images if needed
│
├── tailwind.config.ts
├── next.config.ts
└── package.json
```

---

## 🎨 Design System

### Typography
```css
/* In globals.css */
/* Display font — editorial, elegant */
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&display=swap');

/* Body font — clean, modern */
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500&display=swap');

/* Accent font — all caps tracking */
@import url('https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@200;300;400&display=swap');
```

### Color Palette (CSS Variables)
```css
:root {
  --background: #FAF9F6;       /* warm off-white */
  --foreground: #0F0E0C;       /* near-black */
  --accent: #C8A96E;            /* warm gold */
  --accent-dark: #A8893E;
  --muted: #8A8580;             /* grey for secondary text */
  --border: #E8E4DC;            /* soft border */
  --surface: #F2EFE8;           /* card/surface background */
  --error: #C0392B;
  --success: #27AE60;
}
```

### Tailwind Config (key additions)
```ts
// tailwind.config.ts
module.exports = {
  theme: {
    extend: {
      fontFamily: {
        display: ['Cormorant Garamond', 'serif'],
        body: ['DM Sans', 'sans-serif'],
        accent: ['Josefin Sans', 'sans-serif'],
      },
      colors: {
        brand: {
          gold: '#C8A96E',
          dark: '#0F0E0C',
          cream: '#FAF9F6',
          surface: '#F2EFE8',
          muted: '#8A8580',
          border: '#E8E4DC',
        }
      },
      animation: {
        'marquee': 'marquee 25s linear infinite',
        'fade-up': 'fadeUp 0.6s ease forwards',
        'fade-in': 'fadeIn 0.4s ease forwards',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeUp: {
          from: { opacity: 0, transform: 'translateY(24px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: 0 },
          to: { opacity: 1 },
        }
      }
    }
  }
}
```

---

## 📦 Dependencies

```json
{
  "dependencies": {
    "next": "^14.2.0",
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "framer-motion": "^11.0.0",
    "clsx": "^2.1.0",
    "tailwind-merge": "^2.2.0",
    "lucide-react": "^0.378.0",
    "swiper": "^11.0.0",
    "react-hot-toast": "^2.4.1"
  },
  "devDependencies": {
    "typescript": "^5",
    "tailwindcss": "^3.4.0",
    "@types/react": "^18",
    "@types/node": "^20"
  }
}
```

---

## 🔩 Component Details & Logic

### 1. `AnnouncementBar.tsx`
- Horizontally auto-scrolling ticker
- Messages: "FREE SHIPPING OVER ₹2000 · NEW COLLECTION SS25 · WORLDWIDE DELIVERY · FREE 30-DAY RETURNS"
- CSS animation `marquee` on a duplicated text row
- Thin strip, 32px height, `font-accent` uppercase tracking-widest text-xs

### 2. `Navbar.tsx`
- **Transparent on top of hero**, transitions to `bg-brand-cream/95 backdrop-blur` on scroll (useScrollPosition hook)
- Left: Brand logo (display font, large)
- Center: Nav links — NEW IN · WOMEN · MEN · SALE (font-accent tracking-wider text-sm)
- Right: Search icon, Wishlist icon (with count badge), Cart icon (with count badge)
- Mobile: Hamburger → full-screen slide-in drawer
- On hover over nav link: thin underline animation from center

### 3. `HeroSection.tsx`
- Full viewport height (`min-h-screen`)
- Background: full-bleed image (Unsplash fashion photo) with subtle dark overlay
- Center-aligned text:
  - Small label: "New Collection — SS25" (font-accent, gold color)
  - Large headline: "Redefine *Your* Style." (font-display, italic on "Your", very large 6xl–8xl)
  - Subtext: 1 line body copy
  - Two CTA buttons: `SHOP WOMEN` (filled, gold bg) and `SHOP MEN` (outlined, white border)
- Bottom: animated scroll indicator (bouncing arrow)
- Fade-in animation on text elements with staggered delay

### 4. `CategoryGrid.tsx`
- Section heading: "Shop By Category"
- 3-column grid (desktop), 1-column (mobile)
- Each card:
  - Full-bleed image background
  - On hover: image scale(1.05) with `transition-transform duration-700`
  - Overlay text: small label top-left ("New Season"), large category name center, "DISCOVER →" CTA bottom
  - Dark gradient overlay at bottom
- Categories: WOMEN, MEN, NEW IN
- Clicking navigates to `/women`, `/men`, `/new-in`

### 5. `ProductCard.tsx`
Props: `{ product: Product }`

```ts
interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  originalPrice?: number;       // if on sale
  category: 'men' | 'women' | 'unisex';
  badge?: 'NEW' | 'SALE' | 'BESTSELLER' | 'LIMITED';
  images: string[];              // [0] = front, [1] = back/hover
  sizes: string[];
  colors: string[];
  inStock: boolean;
}
```

Card UI:
- Image container with `overflow-hidden`
- Hover: swap to second image (opacity transition), reveal "ADD TO BAG" button sliding up from bottom
- Top-left: badge (colored pill)
- Size pills shown below image (not clickable on card, just display)
- Product name, price (strike-through if sale)
- Wishlist heart icon top-right, togglable

### 6. `ProductGrid.tsx` + `ProductFilters.tsx`

**Category pages** (`/men`, `/women`, `/new-in`, `/sale`) share this layout:

```
[Page Header: "MEN'S COLLECTION"]
[Filter Bar: Category | Size | Color | Price Range | Sort]
[Product Grid: 3 cols desktop, 2 cols tablet, 1 col mobile]
[Pagination or Load More button]
```

Filters (state managed locally with `useState`):
- **Category**: All, Tops, Bottoms, Outerwear, Accessories
- **Size**: XS, S, M, L, XL, XXL (multi-select pills)
- **Color**: color swatches (multi-select)
- **Price**: slider range (e.g. ₹500–₹10,000)
- **Sort**: Newest, Price Low–High, Price High–Low, Bestsellers

On mobile: filters hidden behind a "FILTER" button that opens a bottom sheet modal.

### 7. `Product Detail Page` (`/product/[slug]`)

Layout:
```
Left (60%): Image Gallery
  - Main large image
  - Thumbnail row below (click to change main)
  - Zoom on hover (CSS transform)

Right (40%): Product Info
  - Category breadcrumb
  - Product name (display font, large)
  - Price (+ original if sale)
  - Star rating (static, e.g. 4.5)
  - Color selector: colored circle swatches
  - Size selector: pill buttons (XS S M L XL)
  - Size guide link (opens modal)
  - Quantity selector (+/-)
  - [ADD TO BAG] button (full width, gold fill)
  - [ADD TO WISHLIST] button (outlined)
  - Accordion sections: Description | Details & Care | Shipping & Returns
```

### 8. `CartDrawer.tsx`
- Slides in from right side (fixed position, `translate-x` toggle)
- Dark overlay behind it
- Lists CartItems (image, name, size, qty stepper, price, remove btn)
- Bottom: subtotal, "CHECKOUT" CTA button
- Empty state: "Your bag is empty" + link to shop

### 9. `CartContext.tsx`
```ts
interface CartItem {
  productId: string;
  name: string;
  price: number;
  image: string;
  size: string;
  color: string;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (productId: string, size: string) => void;
  updateQuantity: (productId: string, size: string, qty: number) => void;
  clearCart: () => void;
  total: number;
  itemCount: number;
}
```
Persist to `localStorage` via `useEffect`.

### 10. `Footer.tsx`
4-column grid:
- Col 1: Brand logo + tagline + social icons (Instagram, Pinterest, TikTok)
- Col 2: SHOP links (New In, Women, Men, Accessories, Sale)
- Col 3: COMPANY links (About, Careers, Press, Sustainability, Contact)
- Col 4: HELP links (FAQ, Shipping, Returns, Size Guide, Track Order)
- Bottom bar: copyright + Privacy / Terms / Cookie links

---

## 📄 Page Specifications

### `/` — Homepage
Sections in order:
1. `AnnouncementBar`
2. `Navbar`
3. `HeroSection` (full screen)
4. `MarqueeStrip` (thin divider with scrolling text)
5. `CategoryGrid` ("Shop By Category")
6. `FeaturedProducts` ("Featured Pieces" — 6 products in 3-col grid)
7. `BrandStory` (split: image left, text right)
8. `TrustBadges` (4 icons: Free Shipping, Returns, Quality, Sustainable)
9. `NewsletterSection`
10. `Footer`

### `/men` — Men's Page
- Hero banner: full-width image, "MEN'S COLLECTION" heading
- `ProductSortBar` (showing X results, sort dropdown)
- `ProductFilters` (sidebar on desktop, sheet on mobile)
- `ProductGrid` — 12+ men's products
- Load More button (or pagination)
- `RelatedProducts` section at bottom

### `/women` — Women's Page
Same structure as `/men` with women's products.

### `/new-in` — New Arrivals
Same layout, filtered to products with `badge: 'NEW'` or recent date.

### `/sale` — Sale Page
Accent color changes to red for prices. Same grid layout.

### `/product/[slug]` — Product Detail
As described in Component #7 above.
Additional: breadcrumb nav, recently viewed (localStorage), related products grid.

### `/cart` — Cart Page (full page version)
- Cart items table (image, name, size, qty, price, remove)
- Order summary sidebar (subtotal, estimated shipping, total, checkout button)
- "Continue Shopping" link

### `/about` — Brand Story
- Large editorial full-bleed image header
- Long-form narrative text in display font
- Values section (grid of 3-4 pillars)
- Team or craftsmanship imagery

---

## 🔗 Routing & Navigation Map

```
/ ──────────────────────── Homepage
├── /men ────────────────── Men's Category Page
│   └── /product/[slug] ── Product Detail
├── /women ──────────────── Women's Category Page
│   └── /product/[slug] ── Product Detail
├── /new-in ─────────────── New Arrivals
├── /sale ───────────────── Sale Items
├── /cart ───────────────── Cart Page
├── /wishlist ───────────── Wishlist Page
├── /about ──────────────── Brand Story
└── /contact ────────────── Contact Page
```

---

## 🗃️ Mock Data Structure (`data/products.ts`)

```ts
export const products: Product[] = [
  {
    id: '1',
    slug: 'premium-white-shirt-men',
    name: 'Premium White Shirt',
    price: 3999,
    category: 'men',
    badge: 'NEW',
    images: [
      'https://images.unsplash.com/photo-1611077675529-5b794e61db47?w=800',
      'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=800',
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['#FFFFFF', '#000000', '#5B7FA6'],
    inStock: true,
  },
  {
    id: '2',
    slug: 'slim-fit-chinos-men',
    name: 'Slim Fit Chinos',
    price: 4999,
    originalPrice: 6999,
    category: 'men',
    badge: 'SALE',
    images: [
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#C4A882', '#2C2C2C'],
    inStock: true,
  },
  // Add 10+ men products, 10+ women products, etc.
];
```

---

## ⚙️ Key Implementation Notes

### Scroll-based Navbar
```ts
// hooks/useScrollPosition.ts
import { useState, useEffect } from 'react';
export function useScrollPosition() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);
  return scrolled;
}
```

### Scroll Reveal Animations
```tsx
// Wrap sections with framer-motion
<motion.div
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.2 }}
  transition={{ duration: 0.7, ease: 'easeOut' }}
>
  {children}
</motion.div>
```

### Cart Context Usage
```tsx
// In any component:
const { addItem, itemCount } = useCart();

// Add to bag button:
<button onClick={() => addItem({ productId, name, price, image, size, color, quantity: 1 })}>
  ADD TO BAG
</button>
```

### Image Hover Swap on ProductCard
```tsx
// Two images layered, second fades in on hover
<div className="relative overflow-hidden group">
  <img src={images[0]} className="transition-opacity duration-500 group-hover:opacity-0" />
  {images[1] && (
    <img src={images[1]} className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
  )}
</div>
```

---

## 🚀 Setup Commands

```bash
# 1. Create Next.js app
npx create-next-app@latest clothing-brand --typescript --tailwind --app --src-dir=false

# 2. Install dependencies
cd clothing-brand
npm install framer-motion lucide-react clsx tailwind-merge swiper react-hot-toast

# 3. Install Google Fonts (or use next/font)
# Use next/font/google for Cormorant Garamond + DM Sans + Josefin Sans

# 4. Run dev server
npm run dev
```

---

## 🎯 Priority Build Order (for your IDE/AI)

Build in this sequence for fastest visible progress:

1. **Setup**: `globals.css` (variables, fonts), `tailwind.config.ts`
2. **Layout**: `Navbar.tsx` → `Footer.tsx` → `AnnouncementBar.tsx` → `layout.tsx`
3. **Data**: `data/products.ts` with 15–20 mock products
4. **Context**: `CartContext.tsx` + `WishlistContext.tsx`
5. **Homepage**: `HeroSection` → `CategoryGrid` → `FeaturedProducts` → rest of sections
6. **Product Card**: `ProductCard.tsx` (the most-reused component)
7. **Category Pages**: `/men` and `/women` with filters + grid
8. **Product Detail**: `/product/[slug]` page
9. **Cart**: `CartDrawer.tsx` + `/cart` page
10. **Polish**: animations, mobile responsiveness, hover effects

---

## 📱 Responsive Breakpoints

| Breakpoint | Layout Notes |
|---|---|
| Mobile (<640px) | Single column, hamburger nav, filter bottom sheet, stacked hero text |
| Tablet (640–1024px) | 2-col product grid, side-by-side category cards |
| Desktop (>1024px) | 3-col grid, full navbar, side filters |

---

## ✅ Feature Checklist

- [x] Full-screen hero with CTA buttons
- [x] Auto-scrolling announcement ticker
- [x] Transparent → solid navbar on scroll
- [x] Shop by Category grid (Women / Men / New In)
- [x] Product cards with hover image swap + add-to-bag reveal
- [x] NEW / SALE / BESTSELLER / LIMITED badges
- [x] Men's page with 12+ products
- [x] Women's page with 12+ products
- [x] Filter sidebar (category, size, color, price)
- [x] Sort bar (newest, price, bestsellers)
- [x] Product detail page with image gallery
- [x] Size selector + color swatches
- [x] Cart drawer (slide-in from right)
- [x] Wishlist with heart toggle
- [x] Cart persisted in localStorage
- [x] Newsletter signup section
- [x] Brand story page
- [x] Mobile-responsive layout
- [x] Scroll-triggered fade-in animations
- [x] Footer with 4-column links

---

*Blueprint version 1.0 — Ready for Next.js 14 App Router implementation*
