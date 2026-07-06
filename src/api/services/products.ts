import apiClient from '../client';
import { Product, ProductCategory, ProductFilter } from '../../types';

// Static, high-fidelity mock data representing ultimate high-street college outfits
export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    title: 'Vintage Boxy Heavyweight Tee',
    brand: 'Myntra High Street',
    category: 'Tees',
    price: 449,
    originalPrice: 899,
    discount: 50,
    rating: 4.8,
    description: 'Ultra heavyweight 240 GSM drop shoulder tee in pre-shrunk washed charcoal. Perfectly styled for infinite lecture hours.',
    images: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500&auto=format&fit=crop&q=60'
    ],
    colors: ['#2e2e2e', '#e3dacc', '#1e293b'],
    sizes: ['S', 'M', 'L', 'XL'],
    specs: {
      Material: '100% Ring-Spun Cotton',
      Weight: '240 GSM Heavyweight',
      Fit: 'Oversized Boxy Fit',
      Origin: 'Made in Bengaluru, India'
    },
    offers: [
      { platform: 'Myntra', price: 449, rating: 4.6, isBest: true, link: '#' },
      { platform: 'AJIO', price: 549, rating: 4.2, isBest: false, link: '#' },
      { platform: 'Amazon India', price: 599, rating: 4.1, isBest: false, link: '#' }
    ],
    isTrending: true,
    isOversized: true
  },
  {
    id: 'p2',
    title: 'Baggy Multi-Pocket Tactical Cargos',
    brand: 'AJIO Club',
    category: 'Cargos',
    price: 899,
    originalPrice: 1799,
    discount: 50,
    rating: 4.6,
    description: 'Heavy cotton drill tactical cargos with 6 structured cargo pockets, dual utility loops, and adjustable ankle draws.',
    images: [
      'https://images.unsplash.com/photo-1517423568366-8b83523034fd?w=500&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&auto=format&fit=crop&q=60'
    ],
    colors: ['#1c251d', '#3f3f46', '#27272a'],
    sizes: ['28', '30', '32', '34'],
    specs: {
      Material: '100% Cotton Canvas Drill',
      Pockets: '6 Multi-functional Pockets',
      Ankles: 'Toggle Drawstring Adjustable',
      Fit: 'Extreme Baggy Fit'
    },
    offers: [
      { platform: 'AJIO', price: 899, rating: 4.5, isBest: true, link: '#' },
      { platform: 'Myntra', price: 999, rating: 4.4, isBest: false, link: '#' },
      { platform: 'Flipkart', price: 1049, rating: 4.0, isBest: false, link: '#' }
    ],
    isCampusEssential: true,
    isEditorsPick: true
  },
  {
    id: 'p3',
    title: 'Classic Court Suede Sneakers',
    brand: 'SneakerHead India',
    category: 'Sneakers',
    price: 1899,
    originalPrice: 3499,
    discount: 45,
    rating: 4.9,
    description: 'Washed hairy suede low-top court sneakers featuring custom gum soles, padded collars, and premium contrast stitch badges.',
    images: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500&auto=format&fit=crop&q=60'
    ],
    colors: ['#78350f', '#0f172a', '#e2e8f0'],
    sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10'],
    specs: {
      Upper: 'Hairy Suede Premium Leather',
      Outsole: '100% Vulcanized Gum Rubber',
      Stitch: 'Reinforced Double Court Stitching',
      Style: '90s Retro Skate Aesthetic'
    },
    offers: [
      { platform: 'Myntra', price: 1899, rating: 4.9, isBest: true, link: '#' },
      { platform: 'Flipkart', price: 2199, rating: 4.5, isBest: false, link: '#' },
      { platform: 'Amazon India', price: 2499, rating: 4.3, isBest: false, link: '#' }
    ],
    isTrending: true,
    isEditorsPick: true
  },
  {
    id: 'p4',
    title: 'Heavyweight Fleece Loose Hoodie',
    brand: 'CampusWear Co.',
    category: 'Outerwear',
    price: 949,
    originalPrice: 1899,
    discount: 50,
    rating: 4.7,
    description: 'Thick 380 GSM fleece overhead hoodie with a double-lined structural hood, deep kangaroo pouch, and tight ribbed cuffs.',
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500&auto=format&fit=crop&q=60'
    ],
    colors: ['#4b5563', '#1e293b', '#7f1d1d'],
    sizes: ['S', 'M', 'L', 'XL'],
    specs: {
      Material: '80% Cotton, 20% Polyester Fleece',
      Weight: '380 GSM Winter Grade',
      Hood: 'Double-Stitched Seamless Ribbed',
      Fit: 'Oversized Silhouette'
    },
    offers: [
      { platform: 'AJIO', price: 949, rating: 4.6, isBest: true, link: '#' },
      { platform: 'Amazon India', price: 1099, rating: 4.2, isBest: false, link: '#' },
      { platform: 'Meesho', price: 1199, rating: 3.9, isBest: false, link: '#' }
    ],
    isCampusEssential: true
  },
  {
    id: 'p5',
    title: 'Surgical Stainless Link Chain',
    brand: 'Aesthetic Accents',
    category: 'Accessories',
    price: 299,
    originalPrice: 599,
    discount: 50,
    rating: 4.5,
    description: 'Hypoallergenic 5mm stainless steel Cuban link chain. Sweatproof, tarnish-resistant, and perfect for daily campus layering.',
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1611085583191-a3b1a3a355db?w=500&auto=format&fit=crop&q=60'
    ],
    colors: ['#cbd5e1', '#e2e8f0'],
    sizes: ['One Size (55cm)'],
    specs: {
      Material: '316L Surgical Stainless Steel',
      Width: '5mm Cuban Links',
      Clasp: 'Heavy-Duty Lobster Hook',
      Coating: 'Sweatproof Tarnish-Resistant Coating'
    },
    offers: [
      { platform: 'Flipkart', price: 299, rating: 4.4, isBest: true, link: '#' },
      { platform: 'Meesho', price: 349, rating: 4.1, isBest: false, link: '#' },
      { platform: 'Amazon India', price: 399, rating: 4.3, isBest: false, link: '#' }
    ],
    isTrending: true
  },
  {
    id: 'p6',
    title: 'Acid Wash Boxy Streetwear Tee',
    brand: 'Burger Bae',
    category: 'Tees',
    price: 399,
    originalPrice: 899,
    discount: 55,
    rating: 4.7,
    description: 'Premium heavyweight cotton tee with hand-splattered acid wash detailing and an elegant drop-shoulder cut.',
    images: [
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=500&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=500&auto=format&fit=crop&q=60'
    ],
    colors: ['#1e1b4b', '#18181b', '#312e81'],
    sizes: ['S', 'M', 'L', 'XL'],
    specs: {
      Material: '100% Combed Cotton',
      Wash: 'Custom Premium Acid Wash',
      Fit: 'Perfect Boxy Drop-Shoulder'
    },
    offers: [
      { platform: 'Myntra', price: 399, rating: 4.7, isBest: true, link: '#' },
      { platform: 'AJIO', price: 449, rating: 4.4, isBest: false, link: '#' }
    ],
    isTrending: true,
    isOversized: true
  },
  {
    id: 'p7',
    title: 'Retro Corduroy Panel Jacket',
    brand: 'AJIO Club',
    category: 'Outerwear',
    price: 1299,
    originalPrice: 2599,
    discount: 50,
    rating: 4.8,
    description: 'Multi-paneled vintage-cut jacket crafted in fine-wale 100% cotton corduroy. Classic metal button closures and double utility chests.',
    images: [
      'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=500&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&auto=format&fit=crop&q=60'
    ],
    colors: ['#451a03', '#1e293b'],
    sizes: ['M', 'L', 'XL'],
    specs: {
      Material: '100% Cotton Corduroy',
      Buttons: 'Heavy Antique Brass',
      Pockets: 'Dual Utility Buttoned Flaps'
    },
    offers: [
      { platform: 'AJIO', price: 1299, rating: 4.8, isBest: true, link: '#' },
      { platform: 'Myntra', price: 1399, rating: 4.5, isBest: false, link: '#' }
    ],
    isEditorsPick: true
  },
  {
    id: 'p8',
    title: 'Wide-Leg Pleated Campus Sweatpants',
    brand: 'Souled Store',
    category: 'Cargos',
    price: 799,
    originalPrice: 1599,
    discount: 50,
    rating: 4.5,
    description: 'Streetwear-style sweatpants combining ultimate lounging comfort with crisp vertical box pleats. Deep side pockets and premium custom waist ties.',
    images: [
      'https://images.unsplash.com/photo-1551854838-212c50b4c184?w=500&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&auto=format&fit=crop&q=60'
    ],
    colors: ['#0f172a', '#475569', '#334155'],
    sizes: ['S', 'M', 'L', 'XL'],
    specs: {
      Material: '70% Cotton Fleece, 30% Poly',
      Cut: 'Wide Leg with Box Pleat Accent',
      Drawstring: 'Woven Cotton Rope'
    },
    offers: [
      { platform: 'Myntra', price: 799, rating: 4.5, isBest: true, link: '#' },
      { platform: 'Flipkart', price: 849, rating: 4.1, isBest: false, link: '#' }
    ],
    isCampusEssential: true
  },
  {
    id: 'p9',
    title: 'Comet Retro Star Low-Tops',
    brand: 'Comet India',
    category: 'Sneakers',
    price: 2499,
    originalPrice: 4499,
    discount: 44,
    rating: 4.9,
    description: 'High-contrast low-profile trainers designed for skateboards and college lanes. Durable vegan leather uppers with responsive foam insoles.',
    images: [
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&auto=format&fit=crop&q=60'
    ],
    colors: ['#ffffff', '#000000', '#16a34a'],
    sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'],
    specs: {
      Material: 'Premium Microfiber Vegan Leather',
      Insole: 'Ortholite Dynamic Comfort Cushioning',
      Sole: 'Non-Marking Anti-Skid Rubber'
    },
    offers: [
      { platform: 'Myntra', price: 2499, rating: 4.9, isBest: true, link: '#' },
      { platform: 'Amazon India', price: 2799, rating: 4.5, isBest: false, link: '#' }
    ],
    isTrending: true
  },
  {
    id: 'p10',
    title: 'Minimalist Heavyweight Canvas Totebag',
    brand: 'Souled Store',
    category: 'Accessories',
    price: 349,
    originalPrice: 699,
    discount: 50,
    rating: 4.6,
    description: 'Ultra-durable raw 16oz canvas tote bag with thick webbing shoulder straps, a quick-grab inner zip pouch, and solid magnetic closure.',
    images: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?w=500&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=500&auto=format&fit=crop&q=60'
    ],
    colors: ['#fafaf9', '#18181b'],
    sizes: ['One Size (15" x 16")'],
    specs: {
      Material: '16oz Natural Unbleached Cotton Canvas',
      Closure: 'Heavy Duty Magnetic Lock',
      Strap: 'Reinforced Cross-Stitched Webbing'
    },
    offers: [
      { platform: 'AJIO', price: 349, rating: 4.6, isBest: true, link: '#' },
      { platform: 'Meesho', price: 379, rating: 4.2, isBest: false, link: '#' }
    ],
    isCampusEssential: true
  },
  {
    id: 'p11',
    title: 'Ribbed Knit Folded Skull Beanie',
    brand: 'Aesthetic Accents',
    category: 'Accessories',
    price: 249,
    originalPrice: 499,
    discount: 50,
    rating: 4.4,
    description: 'Insulating, soft-stretch ribbed acrylic knit beanie. Classic folded cuff style designed to rest above or over the ears seamlessly.',
    images: [
      'https://images.unsplash.com/photo-1576871337622-98d48d4aa53e?w=500&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1608156639585-b3a032ef9689?w=500&auto=format&fit=crop&q=60'
    ],
    colors: ['#09090b', '#3f3f46', '#71717a'],
    sizes: ['One Size Fits Most'],
    specs: {
      Material: '100% Anti-Pilling Soft Acrylic',
      Pattern: 'Traditional 2x2 Ribbed Knit',
      Cuff: '4-inch Adjustable Fold'
    },
    offers: [
      { platform: 'Flipkart', price: 249, rating: 4.4, isBest: true, link: '#' },
      { platform: 'Amazon India', price: 299, rating: 4.1, isBest: false, link: '#' }
    ],
    isTrending: true
  },
  {
    id: 'p12',
    title: 'Sterling Silver Industrial Signet Ring',
    brand: 'Aesthetic Accents',
    category: 'Accessories',
    price: 199,
    originalPrice: 399,
    discount: 50,
    rating: 4.3,
    description: 'Chiseled raw industrial profile signet ring in premium surgical stainless steel. Will not rust, fade, or tarnish through high wear.',
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=500&auto=format&fit=crop&q=60'
    ],
    colors: ['#e2e8f0', '#94a3b8'],
    sizes: ['7', '8', '9', '10'],
    specs: {
      Material: '316L Brushed Steel Alloy',
      Face: 'Chiseled 12mm Flat Top Hexagon',
      Finish: 'Anti-Scratch Matte Brushed Coating'
    },
    offers: [
      { platform: 'Flipkart', price: 199, rating: 4.3, isBest: true, link: '#' },
      { platform: 'Meesho', price: 229, rating: 4.0, isBest: false, link: '#' }
    ],
    isTrending: true
  },
  {
    id: 'p13',
    title: 'Y2K Star Pattern Knit Sweater',
    brand: 'Myntra High Street',
    category: 'Outerwear',
    price: 899,
    originalPrice: 1799,
    discount: 50,
    rating: 4.7,
    description: 'Iconic chunky knit jacquard sweater sporting oversized distress-look stars. Soft touch yarn, dropped shoulders, and loose ribbed waistline.',
    images: [
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1516762689617-e1cffcef479d?w=500&auto=format&fit=crop&q=60'
    ],
    colors: ['#18181b', '#09090b', '#dc2626'],
    sizes: ['S', 'M', 'L', 'XL'],
    specs: {
      Material: '100% Cotton-Blend Jacquard',
      Knit: 'Heavy-gauge Ribbed Hem and Neck',
      Fit: 'Retro Slouchy Silhouette'
    },
    offers: [
      { platform: 'Myntra', price: 899, rating: 4.7, isBest: true, link: '#' },
      { platform: 'AJIO', price: 999, rating: 4.3, isBest: false, link: '#' }
    ],
    isTrending: true,
    isOversized: true
  },
  {
    id: 'p14',
    title: 'Desert Sand Cargo Combat Pants',
    brand: 'AJIO Club',
    category: 'Cargos',
    price: 949,
    originalPrice: 1999,
    discount: 52,
    rating: 4.6,
    description: 'Double-knee reinforced sand cargos with bellows storage utility, vintage wash treatment, and relaxed custom tapered fit.',
    images: [
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?w=500&auto=format&fit=crop&q=60'
    ],
    colors: ['#d97706', '#f59e0b', '#d1d5db'],
    sizes: ['30', '32', '34'],
    specs: {
      Material: 'Premium Ripstop Cotton Canvas',
      Reinforcement: 'Double-Layer Articulated Knees',
      Pockets: 'Two Side, Two Cargo, Two Seat'
    },
    offers: [
      { platform: 'AJIO', price: 949, rating: 4.6, isBest: true, link: '#' },
      { platform: 'Myntra', price: 1049, rating: 4.4, isBest: false, link: '#' }
    ],
    isCampusEssential: true
  },
  {
    id: 'p15',
    title: 'Skate Culture Graphic Oversized Tee',
    brand: 'Burger Bae',
    category: 'Tees',
    price: 479,
    originalPrice: 999,
    discount: 52,
    rating: 4.8,
    description: 'Washed-out black oversized graphic tee with retro puff-print skateboard artwork on back. Extremely heavy 260 GSM hand feel.',
    images: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=500&auto=format&fit=crop&q=60'
    ],
    colors: ['#09090b', '#27272a'],
    sizes: ['S', 'M', 'L', 'XL'],
    specs: {
      Material: '100% Super-Combed Cotton Fleece',
      Weight: '260 GSM Ultimate Thick Knit',
      Artwork: 'Back Puff-Print High-Density ink'
    },
    offers: [
      { platform: 'Myntra', price: 479, rating: 4.8, isBest: true, link: '#' },
      { platform: 'Flipkart', price: 519, rating: 4.2, isBest: false, link: '#' }
    ],
    isTrending: true,
    isOversized: true
  },
  {
    id: 'p16',
    title: 'Classic Leather Low-Top Trainers',
    brand: 'Comet India',
    category: 'Sneakers',
    price: 1999,
    originalPrice: 3999,
    discount: 50,
    rating: 4.8,
    description: 'Crisp minimal white full-grain leather trainers. Features debossed detailing, custom breathable micro-mesh lining, and flat-woven waxed cotton laces.',
    images: [
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&auto=format&fit=crop&q=60'
    ],
    colors: ['#ffffff', '#f8fafc'],
    sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10'],
    specs: {
      Material: 'Full-Grain Calf Nappa Leather',
      Laces: 'Flat Waxed Cotton Laces',
      Comfort: 'Breathable Ortho Foam Lining'
    },
    offers: [
      { platform: 'Myntra', price: 1999, rating: 4.8, isBest: true, link: '#' },
      { platform: 'AJIO', price: 2199, rating: 4.4, isBest: false, link: '#' }
    ],
    isEditorsPick: true
  }
];

export const productsService = {
  /**
   * Fetches lists of college products based on standard search/brand filters.
   */
  getProducts: async (filters?: ProductFilter): Promise<Product[]> => {
    const response = await apiClient.get<Product[]>('/products', { params: filters });
    return response.data;
  },

  /**
   * Fetches single product details.
   */
  getProductById: async (id: string): Promise<Product> => {
    const response = await apiClient.get<Product>(`/products/${id}`);
    return response.data;
  },

  /**
   * Submits a student newsletter registration.
   */
  subscribeNewsletter: async (email: string): Promise<{ success: boolean; couponCode: string }> => {
    const response = await apiClient.post('/newsletter/subscribe', { email });
    return response.data;
  }
};
