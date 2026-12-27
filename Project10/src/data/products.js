export const CATEGORIES = [
  'All',
  'Electronics',
  'Fashion',
  'Home & Living',
  'Accessories',
];

export const PROMO_CODES = {
  SHOPNEST15: 0.15,
  WELCOME10: 0.1,
};

export const PRODUCTS = [
  {
    id: 'sn-101',
    name: 'Studio ANC Wireless Headphones',
    category: 'Electronics',
    price: 4999,
    mrp: 6499,
    rating: 4.8,
    reviews: 342,
    badge: 'Bestseller',
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80',
    description:
      'Active noise-canceling over-ear headphones with 40-hour battery life, plush memory-foam ear cushions, and USB-C fast charging.',
    highlights: ['40hr Battery', 'Active Noise Cancellation', 'Bluetooth 5.3'],
  },
  {
    id: 'sn-102',
    name: 'Minimalist Leather Tote Bag',
    category: 'Fashion',
    price: 2499,
    mrp: 3299,
    rating: 4.7,
    reviews: 189,
    badge: 'New Arrival',
    image:
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=700&q=80',
    description:
      'Structured everyday carryall crafted with vegan pebbled leather, padded 14-inch laptop sleeve, and magnetic top closure.',
    highlights: ['Fits 14" Laptop', 'Water Resistant', 'Inner Zip Pocket'],
  },
  {
    id: 'sn-103',
    name: 'Nordic Ceramic Desk Lamp',
    category: 'Home & Living',
    price: 1899,
    mrp: 2499,
    rating: 4.6,
    reviews: 128,
    badge: 'Trending',
    image:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=80',
    description:
      'Warm ambient bedside and study lamp with matte ceramic base, linen shade, and 3-step touch dimmer.',
    highlights: ['3-Step Dimmer', 'Warm LED Included', 'Matte Ceramic'],
  },
  {
    id: 'sn-104',
    name: 'Chronograph Classic Steel Watch',
    category: 'Accessories',
    price: 3799,
    mrp: 4999,
    rating: 4.9,
    reviews: 274,
    badge: 'Top Rated',
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80',
    description:
      'Precision quartz movement housed in brushed 316L stainless steel with scratch-resistant sapphire glass and 5ATM water resistance.',
    highlights: ['Sapphire Glass', '5ATM Waterproof', '2-Year Warranty'],
  },
  {
    id: 'sn-105',
    name: 'AeroStride Running Sneakers',
    category: 'Fashion',
    price: 3299,
    mrp: 4499,
    rating: 4.7,
    reviews: 410,
    badge: 'Popular',
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80',
    description:
      'Breathable engineered mesh upper paired with responsive dual-density foam sole for all-day comfort and road running.',
    highlights: ['Breathable Knit', 'Shock Absorbing', 'Lightweight 240g'],
  },
  {
    id: 'sn-106',
    name: 'Mechanical Wireless Keyboard',
    category: 'Electronics',
    price: 4299,
    mrp: 5499,
    rating: 4.8,
    reviews: 156,
    badge: 'Hot Deal',
    image:
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=700&q=80',
    description:
      'Compact 75% hot-swappable mechanical keyboard with tactile brown switches, PBT keycaps, and tri-mode wireless connectivity.',
    highlights: ['Hot-Swappable', 'Mac & Windows', 'Multi-Device BT'],
  },
  {
    id: 'sn-107',
    name: 'Polarized Aviator Sunglasses',
    category: 'Accessories',
    price: 1299,
    mrp: 1799,
    rating: 4.5,
    reviews: 95,
    badge: null,
    image:
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=80',
    description:
      'UV400 polarized lenses in an ultralight titanium frame with anti-glare coating and protective hard case.',
    highlights: ['UV400 Protection', 'Polarized Lens', 'Hard Case Included'],
  },
  {
    id: 'sn-108',
    name: 'Artisan Pour-Over Coffee Set',
    category: 'Home & Living',
    price: 1649,
    mrp: 2199,
    rating: 4.8,
    reviews: 142,
    badge: 'Editor Pick',
    image:
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=700&q=80',
    description:
      'Borosilicate glass carafe with stainless micro-mesh dripper for clean, aromatic specialty coffee at home.',
    highlights: ['600ml Carafe', 'Reusable Filter', 'Heat Resistant'],
  },
  {
    id: 'sn-109',
    name: 'Urban Canvas Travel Backpack',
    category: 'Accessories',
    price: 2199,
    mrp: 2899,
    rating: 4.6,
    reviews: 218,
    badge: null,
    image:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80',
    description:
      '24L weather-resistant waxed canvas backpack featuring a luggage pass-through strap, hidden anti-theft pocket, and padded straps.',
    highlights: ['24L Capacity', '15.6" Laptop Sleeve', 'Rain Repellent'],
  },
  {
    id: 'sn-110',
    name: 'Pulse Mini Bluetooth Speaker',
    category: 'Electronics',
    price: 1999,
    mrp: 2699,
    rating: 4.7,
    reviews: 304,
    badge: 'Best Value',
    image:
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=80',
    description:
      '360-degree stereo sound in a pocket-friendly IP67 waterproof shell with 16 hours of nonstop playback.',
    highlights: ['IP67 Waterproof', '16hr Playtime', 'Deep Bass Driver'],
  },
  {
    id: 'sn-111',
    name: 'Organic Cotton Oversized Hoodie',
    category: 'Fashion',
    price: 1799,
    mrp: 2399,
    rating: 4.6,
    reviews: 167,
    badge: null,
    image:
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=80',
    description:
      '400 GSM brushed French terry cotton hoodie with dropped shoulders, double-lined hood, and pre-shrunk finish.',
    highlights: ['100% Organic Cotton', '400 GSM Heavyweight', 'Unisex Fit'],
  },
  {
    id: 'sn-112',
    name: 'Scented Soy Candle Trio',
    category: 'Home & Living',
    price: 999,
    mrp: 1399,
    rating: 4.9,
    reviews: 112,
    badge: 'Gift Set',
    image:
      'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=700&q=80',
    description:
      'Hand-poured natural soy wax candles in Sandalwood, Bergamot & Vanilla notes with 45-hour clean burn time.',
    highlights: ['100% Soy Wax', '3 Signature Scents', '45hr Burn Time'],
  },
];

export function formatINR(amount) {
  return `₹${Number(amount).toLocaleString('en-IN')}`;
}
