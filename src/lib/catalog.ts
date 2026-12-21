import { Category, Coupon, Order, Product } from "./types";

export const CATEGORIES: Category[] = [
  { id: "all", name: "All Products", tagline: "Everything curated for you" },
  { id: "electronics", name: "Electronics", tagline: "Audio, wearables & tech" },
  { id: "fashion", name: "Fashion", tagline: "Bags, eyewear & essentials" },
  { id: "home", name: "Home & Kitchen", tagline: "Ceramics, brew & living" },
  { id: "groceries", name: "Groceries", tagline: "Artisanal pantry & organic" },
  { id: "footwear", name: "Footwear", tagline: "Everyday comfort runners" },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "prod-anc-headphones",
    name: "Studio ANC Wireless Headphones",
    brand: "Svara Audio",
    category: "electronics",
    price: 6499,
    mrp: 8999,
    rating: 4.8,
    reviewCount: 342,
    image: "/images/electronics.jpg",
    badge: "Bestseller",
    stock: 18,
    variants: ["Matte Charcoal", "Warm Sand", "Midnight Slate"],
    description:
      "Hybrid active noise cancellation with 40-hour battery life, plush memory-foam earcups, and crystal-clear dual-mic call clarity.",
    highlights: [
      "40 hours continuous playback with ANC on",
      "USB-C fast charge: 10 mins for 5 hours",
      "Bluetooth 5.3 multipoint connectivity",
      "1-year DukanCare warranty included",
    ],
    deliveryEstimate: "Tomorrow by 9 PM",
  },
  {
    id: "prod-cognac-crossbody",
    name: "Artisan Cognac Leather Crossbody",
    brand: "Naya Atelier",
    category: "fashion",
    price: 3899,
    mrp: 5499,
    rating: 4.7,
    reviewCount: 189,
    image: "/images/fashion.jpg",
    badge: "Trending",
    stock: 12,
    variants: ["Cognac Tan", "Espresso Brown"],
    description:
      "Hand-finished full-grain vegetable-tanned leather crossbody bag with brushed brass clasp and adjustable strap for effortless daily carry.",
    highlights: [
      "100% full-grain ethical leather",
      "Dedicated padded phone & card sleeve",
      "Brushed antique brass hardware",
      "Water-resistant cotton twill lining",
    ],
    deliveryEstimate: "Delivery in 2 days",
  },
  {
    id: "prod-sage-kettle",
    name: "Matte Sage Pour-Over Kettle & Mug Set",
    brand: "Kala Home",
    category: "home",
    price: 2499,
    mrp: 3299,
    rating: 4.9,
    reviewCount: 274,
    image: "/images/home-decor.jpg",
    badge: "Top Rated",
    stock: 25,
    variants: ["Sage Green", "Stone White"],
    description:
      "Precision gooseneck ceramic pour-over kettle paired with a speckled stoneware mug for cafe-grade manual brewing at home.",
    highlights: [
      "800ml precision gooseneck spout",
      "Lead-free, kiln-fired stoneware glaze",
      "Dishwasher & microwave safe mug",
      "Heat-retaining ergonomic handle",
    ],
    deliveryEstimate: "Tomorrow by 9 PM",
  },
  {
    id: "prod-pantry-bundle",
    name: "Organic Wildflower Honey & Roast Bundle",
    brand: "Prakriti Pantry",
    category: "groceries",
    price: 1299,
    mrp: 1650,
    rating: 4.6,
    reviewCount: 418,
    image: "/images/groceries.jpg",
    badge: "Fresh Batch",
    stock: 42,
    variants: ["500g Honey + 250g Roast", "Family Pack (1kg)"],
    description:
      "Single-origin raw Himalayan wildflower honey paired with medium-roast Chikmagalur Arabica beans and ceremonial-grade matcha tin.",
    highlights: [
      "100% raw, unfiltered & lab-tested honey",
      "Small-batch roasted 100% Arabica beans",
      "Zero preservatives or added sugar",
      "Recyclable glass & kraft packaging",
    ],
    deliveryEstimate: "Express 90 mins",
  },
  {
    id: "prod-suede-runners",
    name: "AeroSuede Retro Runner Sneakers",
    brand: "Kadam Studio",
    category: "footwear",
    price: 4299,
    mrp: 5999,
    rating: 4.7,
    reviewCount: 156,
    image: "/images/sneakers.jpg",
    badge: "New Arrival",
    stock: 9,
    variants: ["UK 7", "UK 8", "UK 9", "UK 10"],
    description:
      "Lightweight suede and breathable mesh retro runners with cushioned EVA midsoles and natural gum rubber outsoles built for all-day city walking.",
    highlights: [
      "Breathable ripstop nylon & suede upper",
      "Dual-density cushioned OrthoLite insole",
      "High-grip natural gum waffle outsole",
      "30-day hassle-free size exchange",
    ],
    deliveryEstimate: "Delivery in 2 days",
  },
  {
    id: "prod-smartwatch-pro",
    name: "Pulse Series 4 AMOLED Smartwatch",
    brand: "Svara Audio",
    category: "electronics",
    price: 4999,
    mrp: 7499,
    rating: 4.5,
    reviewCount: 512,
    image: "/images/electronics.jpg",
    badge: "33% Off",
    stock: 15,
    variants: ["42mm Graphite", "46mm Obsidian"],
    description:
      "Always-on AMOLED display smartwatch with 24/7 SpO2 & heart-rate monitoring, Bluetooth calling, and 7-day battery endurance.",
    highlights: [
      "1.78-inch 60Hz AMOLED sapphire glass",
      "IP68 water & dust resistance",
      "100+ workout & sleep tracking modes",
      "7-day typical battery life",
    ],
    deliveryEstimate: "Tomorrow by 9 PM",
  },
  {
    id: "prod-tortoise-shades",
    name: "Riviera Polarized Tortoiseshell Sunglasses",
    brand: "Naya Atelier",
    category: "fashion",
    price: 1799,
    mrp: 2499,
    rating: 4.6,
    reviewCount: 98,
    image: "/images/fashion.jpg",
    stock: 30,
    variants: ["Classic Tortoise", "Amber Havana"],
    description:
      "Handcrafted Italian acetate frames with UV400 polarized lenses that cut glare cleanly while staying featherlight on your nose bridge.",
    highlights: [
      "UV400 polarized scratch-resistant lenses",
      "Plant-based cellulose acetate frame",
      "Includes hard vegan-leather case",
    ],
    deliveryEstimate: "Tomorrow by 9 PM",
  },
  {
    id: "prod-matcha-tin",
    name: "Uji Ceremonial Matcha & Arabica Duo",
    brand: "Prakriti Pantry",
    category: "groceries",
    price: 899,
    mrp: 1199,
    rating: 4.8,
    reviewCount: 205,
    image: "/images/groceries.jpg",
    stock: 4,
    variants: ["100g Tin + 250g Coffee", "Refill Pouch"],
    description:
      "First-harvest shade-grown ceremonial matcha tin alongside freshly roasted whole coffee beans for your morning ritual.",
    highlights: [
      "Vibrant umami-rich first harvest",
      "Airtight UV-shielded aluminum tin",
      "Packed fresh within 48 hours of order",
    ],
    deliveryEstimate: "Express 90 mins",
  },
];

export const COUPONS: Coupon[] = [
  {
    code: "DUKAN10",
    description: "10% off on orders above ₹1,000",
    type: "percent",
    value: 10,
    minOrder: 1000,
  },
  {
    code: "WELCOME200",
    description: "Flat ₹200 off on orders above ₹1,500",
    type: "flat",
    value: 200,
    minOrder: 1500,
  },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: "DK-84920",
    createdAt: "2026-12-19T10:30:00.000Z",
    items: [
      {
        product: INITIAL_PRODUCTS[2],
        quantity: 1,
        selectedVariant: "Sage Green",
      },
    ],
    subtotal: 2499,
    discount: 250,
    deliveryFee: 0,
    total: 2249,
    paymentMethod: "UPI",
    status: "Out for Delivery",
    couponCode: "DUKAN10",
    address: {
      fullName: "Aarav Sharma",
      phone: "+91 98765 43210",
      street: "42 Indiranagar 100ft Road",
      city: "Bengaluru",
      state: "Karnataka",
      pincode: "560038",
    },
  },
];

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function assetUrl(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${BASE_PATH}${path}`;
}
