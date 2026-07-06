import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';

// Hardcoded high-fidelity mock data on backend representing ultimate high-street college outfits
const BACKEND_PRODUCTS = [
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
    price: 1199,
    originalPrice: 1999,
    discount: 40,
    rating: 4.7,
    description: 'Warm, cozy oversized hoodie in heavy brushed-back fleece. Fitted with a double-lined hood and a kangaroo pocket for ultimate library comfort.',
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500&auto=format&fit=crop&q=60'
    ],
    colors: ['#3b82f6', '#10b981', '#f59e0b'],
    sizes: ['M', 'L', 'XL'],
    specs: {
      Material: '80% Cotton, 20% Polyester Fleece',
      Weight: '320 GSM Winter Fleece',
      Fit: 'Oversized Drop Shoulder'
    },
    offers: [
      { platform: 'Myntra', price: 1199, rating: 4.7, isBest: true, link: '#' },
      { platform: 'AJIO', price: 1299, rating: 4.5, isBest: false, link: '#' }
    ],
    isCampusEssential: true
  },
  {
    id: 'p5',
    title: 'Contrast Trim Nylon Trackpants',
    brand: 'CampusWear Co.',
    category: 'Cargos',
    price: 699,
    originalPrice: 1399,
    discount: 50,
    rating: 4.5,
    description: 'Lightweight ripstop nylon trackpants with full mesh lining, contrast side piping, zipped side pockets, and toggle drawcords.',
    images: [
      'https://images.unsplash.com/photo-1517423568366-8b83523034fd?w=500&auto=format&fit=crop&q=60'
    ],
    colors: ['#0f172a', '#1e293b'],
    sizes: ['M', 'L', 'XL'],
    specs: {
      Material: '100% Ripstop Matte Nylon',
      Lining: 'Breathable Polyester Mesh',
      Zips: 'YKK Anti-snag Hardware'
    },
    offers: [
      { platform: 'AJIO', price: 699, rating: 4.5, isBest: true, link: '#' }
    ],
    isTrending: false
  },
  {
    id: 'p6',
    title: 'Retro Corduroy Letterman Jacket',
    brand: 'Myntra High Street',
    category: 'Outerwear',
    price: 1599,
    originalPrice: 2999,
    discount: 47,
    rating: 4.9,
    description: 'Premium soft corduroy varsity bomber jacket featuring thick contrast ribbing, dynamic chenille letter badges, and custom metal press studs.',
    images: [
      'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=500&auto=format&fit=crop&q=60'
    ],
    colors: ['#7c2d12', '#064e3b', '#1e1b4b'],
    sizes: ['M', 'L', 'XL'],
    specs: {
      Fabric: 'Thick 8-Wale Cotton Corduroy',
      Lining: 'Satin Twill Quilted Interior',
      'Bad Badges': 'Chenille Dynamic Embroidery'
    },
    offers: [
      { platform: 'Myntra', price: 1599, rating: 4.9, isBest: true, link: '#' }
    ],
    isTrending: true,
    isEditorsPick: true
  },
  {
    id: 'p7',
    title: 'Silver Heavy Chain Hardware Necklace',
    brand: 'Aesthetic Accents',
    category: 'Accessories',
    price: 349,
    originalPrice: 699,
    discount: 50,
    rating: 4.7,
    description: 'Gothic-inspired hypoallergenic stainless steel triple link lock chain necklace. Handcrafted durable latch clasp built for years of styling.',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&auto=format&fit=crop&q=60'
    ],
    colors: ['#e2e8f0'],
    sizes: ['One Size'],
    specs: {
      Material: '316L Surgical Stainless Steel',
      Length: '55 cm Total Chain Loop',
      Finish: 'High-Polish Matte Silver'
    },
    offers: [
      { platform: 'Amazon India', price: 349, rating: 4.6, isBest: true, link: '#' },
      { platform: 'Myntra', price: 399, rating: 4.5, isBest: false, link: '#' }
    ],
    isCampusEssential: true
  },
  {
    id: 'p8',
    title: 'Classic Metal Buckle Belt',
    brand: 'Aesthetic Accents',
    category: 'Accessories',
    price: 299,
    originalPrice: 599,
    discount: 50,
    rating: 4.4,
    description: 'Full grain vintage look split leather belt finished with an alloy dual prong heavy metal buckle block. Extremely durable construction.',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&auto=format&fit=crop&q=60'
    ],
    colors: ['#000000', '#78350f'],
    sizes: ['One Size'],
    specs: {
      Material: 'Split Finish Buffalo Leather',
      Hardware: 'Hypoallergenic Solid Alloy'
    },
    offers: [
      { platform: 'Myntra', price: 299, rating: 4.4, isBest: true, link: '#' }
    ]
  },
  {
    id: 'p9',
    title: 'Chunky Sole Mesh Tech Sneakers',
    brand: 'SneakerHead India',
    category: 'Sneakers',
    price: 2499,
    originalPrice: 4499,
    discount: 44,
    rating: 4.8,
    description: 'Futuristic chunky tech runner sneakers with layered open-cell mesh, supportive synthetic overlays, and dynamic EVA midsole blocks.',
    images: [
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&auto=format&fit=crop&q=60'
    ],
    colors: ['#f1f5f9', '#09090b', '#3b82f6'],
    sizes: ['UK 8', 'UK 9', 'UK 10'],
    specs: {
      Upper: 'Layered Mesh & TPU Hotmelt Panels',
      Cushion: 'High-Rebound Active EVA Foam',
      Outsole: 'Multi-directional Rubber Pods'
    },
    offers: [
      { platform: 'Myntra', price: 2499, rating: 4.8, isBest: true, link: '#' },
      { platform: 'AJIO', price: 2699, rating: 4.6, isBest: false, link: '#' }
    ],
    isTrending: true
  },
  {
    id: 'p10',
    title: 'Heavyweight Washed Cargo Shorts',
    brand: 'AJIO Club',
    category: 'Cargos',
    price: 649,
    originalPrice: 1299,
    discount: 50,
    rating: 4.6,
    description: 'Perfect knee-length tactical cargo shorts with thick pocket bellows, brass metal side buckles, and enzyme-washed cotton drill handfeel.',
    images: [
      'https://images.unsplash.com/photo-1517423568366-8b83523034fd?w=500&auto=format&fit=crop&q=60'
    ],
    colors: ['#78350f', '#3f3f46'],
    sizes: ['30', '32', '34'],
    specs: {
      Material: '100% Pre-Washed Cotton Canvas',
      Hardware: 'YKK Fly & Brass Metal Toggles',
      Fit: 'Oversized Relaxed Fit'
    },
    offers: [
      { platform: 'AJIO', price: 649, rating: 4.6, isBest: true, link: '#' }
    ],
    isOversized: true
  },
  {
    id: 'p11',
    title: 'Classic Heavy Canvas Tote Bag',
    brand: 'Aesthetic Accents',
    category: 'Accessories',
    price: 399,
    originalPrice: 799,
    discount: 50,
    rating: 4.8,
    description: 'Thick raw canvas shoulder tote bag featuring double stitched handles, deep side pockets, and an inner zipped laptop holster for 14-inch notebooks.',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&auto=format&fit=crop&q=60'
    ],
    colors: ['#e3dacc', '#000000'],
    sizes: ['One Size'],
    specs: {
      Material: '16 oz Rugged Unbleached Duck Canvas',
      Stitching: 'Heavy Duty Reinforced Nylon Thread',
      Pockets: 'Double Exterior Bellows + 1 Inside Zip'
    },
    offers: [
      { platform: 'Myntra', price: 399, rating: 4.8, isBest: true, link: '#' }
    ],
    isCampusEssential: true
  },
  {
    id: 'p12',
    title: 'Vintage College Logo Sweatshirt',
    brand: 'Souled Store',
    category: 'Outerwear',
    price: 799,
    originalPrice: 1599,
    discount: 50,
    rating: 4.7,
    description: 'Preppy, classic crewneck sweatshirt with retro distressed collegiate block lettering print. Built with standard warm loopback terry fleece.',
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&auto=format&fit=crop&q=60'
    ],
    colors: ['#1e3a8a', '#1e293b', '#7c2d12'],
    sizes: ['M', 'L', 'XL'],
    specs: {
      Material: '100% Combed Cotton Terry',
      Print: 'Distressed Screen-Print High-Opacity',
      Fit: 'Standard Relaxed Drop-Shoulder'
    },
    offers: [
      { platform: 'Souled Store', price: 799, rating: 4.7, isBest: true, link: '#' },
      { platform: 'Amazon India', price: 899, rating: 4.2, isBest: false, link: '#' }
    ],
    isTrending: true
  },
  {
    id: 'p13',
    title: 'Slouchy Wide Leg Denim Jeans',
    brand: 'Burger Bae',
    category: 'Cargos',
    price: 999,
    originalPrice: 1999,
    discount: 50,
    rating: 4.6,
    description: 'Perfect 90s baggy skater jeans in thick 13.5 oz stone-washed blue denim. Clean relaxed cuffs with subtle retro distress points.',
    images: [
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&auto=format&fit=crop&q=60'
    ],
    colors: ['#60a5fa', '#1e293b'],
    sizes: ['30', '32', '34'],
    specs: {
      Material: '13.5 oz Heavy Ring-Spun Cotton Denim',
      Fit: 'Extra Baggy Slouchy Skater Fit',
      Finish: 'Stone-Washed Distressed Aesthetics'
    },
    offers: [
      { platform: 'Myntra', price: 999, rating: 4.6, isBest: true, link: '#' },
      { platform: 'AJIO', price: 1099, rating: 4.3, isBest: false, link: '#' }
    ],
    isOversized: true
  },
  {
    id: 'p14',
    title: 'Heavy Distressed Loose-Knit Sweater',
    brand: 'Souled Store',
    category: 'Outerwear',
    price: 1099,
    originalPrice: 1999,
    discount: 45,
    rating: 4.8,
    description: 'Grunge style loosely knit cotton yarn sweater. Heavy ribbed collar, drop shoulder fit, and shredded/laddered fringe detail accents along hem.',
    images: [
      'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=500&auto=format&fit=crop&q=60'
    ],
    colors: ['#18181b', '#d4d4d8'],
    sizes: ['M', 'L', 'XL'],
    specs: {
      Material: '100% Breathable Soft Cotton Yarn',
      Knit: '7-Gauge Chunky Loose Knit',
      Style: '90s Grunge Aesthetic Distressing'
    },
    offers: [
      { platform: 'Souled Store', price: 1099, rating: 4.8, isBest: true, link: '#' }
    ],
    isEditorsPick: true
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

// Memory databases for session users/profiles to support full read-write API capabilities
const USER_PROFILES_DB: Record<string, any> = {
  'archit.sharma@university.edu': {
    id: 'std_archit',
    email: 'archit.sharma@university.edu',
    name: 'Archit Sharma',
    university: 'BIT College of Engineering',
    role: 'student',
    joinedAt: '2026-01-01T08:00:00.000Z',
    wishlistIds: ['p1', 'p3'],
    savingsTotal: 350
  },
  'guest@university.edu': {
    id: 'guest_101',
    email: 'guest@university.edu',
    name: 'Guest Student',
    university: 'Bangalore University',
    role: 'guest',
    joinedAt: '2026-07-06T12:00:00.000Z',
    wishlistIds: [],
    savingsTotal: 250
  }
};

const NEWSLETTER_DB: string[] = [];
const FEEDBACK_DB: any[] = [];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Log API requests
  app.use((req, res, next) => {
    console.log(`[Backend API] ${req.method} ${req.path}`);
    next();
  });

  // 1. PRODUCTS LISTING WITH FILTERS
  app.get('/api/products', (req, res) => {
    try {
      const { 
        category, 
        brand, 
        searchQuery, 
        minPrice, 
        maxPrice, 
        sortBy, 
        isTrendingOnly, 
        isEssentialOnly, 
        isOversizedOnly, 
        isEditorsPickOnly,
        sizes,
        colors 
      } = req.query;

      let filtered = [...BACKEND_PRODUCTS];

      // Category filter
      if (category && category !== 'All') {
        filtered = filtered.filter(p => p.category === category);
      }

      // Brand filter
      if (brand && brand !== 'All') {
        filtered = filtered.filter(p => p.brand.toLowerCase() === (brand as string).toLowerCase());
      }

      // Search Query
      if (searchQuery) {
        const q = (searchQuery as string).toLowerCase();
        filtered = filtered.filter(
          p => p.title.toLowerCase().includes(q) || 
               p.brand.toLowerCase().includes(q) || 
               p.description.toLowerCase().includes(q)
        );
      }

      // Price Range
      const min = minPrice ? parseInt(minPrice as string, 10) : 100;
      const max = maxPrice ? parseInt(maxPrice as string, 10) : 3000;
      filtered = filtered.filter(p => p.price >= min && p.price <= max);

      // Attributes / Flags
      if (isTrendingOnly === 'true') {
        filtered = filtered.filter(p => p.isTrending);
      }
      if (isEssentialOnly === 'true') {
        filtered = filtered.filter(p => p.isCampusEssential);
      }
      if (isOversizedOnly === 'true') {
        filtered = filtered.filter(p => p.isOversized);
      }
      if (isEditorsPickOnly === 'true') {
        filtered = filtered.filter(p => p.isEditorsPick);
      }

      // Sizes parsing
      if (sizes) {
        const sizeList = (sizes as string).split(',');
        filtered = filtered.filter(p => p.sizes.some(s => sizeList.includes(s)));
      }

      // Colors parsing
      if (colors) {
        const colorList = (colors as string).split(',');
        filtered = filtered.filter(p => p.colors.some(c => colorList.includes(c)));
      }

      // Sorting
      if (sortBy) {
        if (sortBy === 'price-low-to-high') {
          filtered.sort((a, b) => a.price - b.price);
        } else if (sortBy === 'price-high-to-low') {
          filtered.sort((a, b) => b.price - a.price);
        } else if (sortBy === 'rating') {
          filtered.sort((a, b) => b.rating - a.rating);
        } else if (sortBy === 'discount') {
          filtered.sort((a, b) => b.discount - a.discount);
        }
      }

      res.json(filtered);
    } catch (error: any) {
      res.status(500).json({ error: 'Failed to retrieve high-street catalog' });
    }
  });

  // 2. PRODUCT DETAILS
  app.get('/api/products/:id', (req, res) => {
    const { id } = req.params;
    const found = BACKEND_PRODUCTS.find(p => p.id === id);
    if (!found) {
      return res.status(404).json({ error: `Product ID "${id}" does not exist in standard repository` });
    }
    res.json(found);
  });

  // 3. STUDENT AUTHENTICATION LOGIN
  app.post('/api/auth/login', (req, res) => {
    const { email, password, name } = req.body;
    if (!email) {
      return res.status(400).json({ error: 'Valid student email address is required' });
    }

    // Verify format or mock database load
    let profile = USER_PROFILES_DB[email];
    if (!profile) {
      // Dynamic profile creation upon instant register/login
      profile = {
        id: `std_${Math.random().toString(36).substring(2, 9)}`,
        email,
        name: name || email.split('@')[0].toUpperCase(),
        university: 'National College of Fashion',
        role: 'student',
        joinedAt: new Date().toISOString(),
        wishlistIds: [],
        savingsTotal: 300
      };
      USER_PROFILES_DB[email] = profile;
    }

    // Generate mock JWT header & payload
    const payload = {
      sub: profile.email,
      name: profile.name,
      university: profile.university,
      role: profile.role,
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + 3600
    };

    const b64Header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64').replace(/=/g, '');
    const b64Payload = Buffer.from(JSON.stringify(payload)).toString('base64').replace(/=/g, '');
    const signature = 'SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c';
    const mockJWT = `${b64Header}.${b64Payload}.${signature}`;

    res.json({
      ...profile,
      token: mockJWT
    });
  });

  // 4. GET AUTH STUDENT PROFILE (Bearer token check)
  app.get('/api/auth/profile', (req, res) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Unauthorized active session: Missing bearer token' });
    }

    const token = authHeader.split(' ')[1];
    try {
      const parts = token.split('.');
      if (parts.length !== 3) {
        throw new Error('Malformed token');
      }

      // Decode payload
      const payloadStr = Buffer.from(parts[1], 'base64').toString('utf-8');
      const payload = JSON.parse(payloadStr);

      const profile = USER_PROFILES_DB[payload.sub];
      if (!profile) {
        return res.status(401).json({ error: 'Active verification session not found' });
      }

      res.json(profile);
    } catch {
      res.status(401).json({ error: 'Session has expired or token is invalid' });
    }
  });

  // 5. UPDATE PROFILE DATA
  app.post('/api/profile/update', (req, res) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Session unauthorized' });
    }

    const { name, email, university } = req.body;
    const token = authHeader.split(' ')[1];

    try {
      const parts = token.split('.');
      const payloadStr = Buffer.from(parts[1], 'base64').toString('utf-8');
      const payload = JSON.parse(payloadStr);

      const oldEmail = payload.sub;
      const profile = USER_PROFILES_DB[oldEmail];
      if (!profile) {
        return res.status(404).json({ error: 'Student profile not found' });
      }

      profile.name = name || profile.name;
      profile.university = university || profile.university;

      // Update in DB
      if (email && email !== oldEmail) {
        profile.email = email;
        USER_PROFILES_DB[email] = profile;
        delete USER_PROFILES_DB[oldEmail];
      }

      res.json(profile);
    } catch {
      res.status(401).json({ error: 'Invalid auth token session' });
    }
  });

  // 6. TOGGLE WISHLIST
  app.post('/api/profile/wishlist', (req, res) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Unauthorized wishlist action' });
    }

    const { productId } = req.body;
    if (!productId) {
      return res.status(400).json({ error: 'Product ID is required to toggle wishlist' });
    }

    const token = authHeader.split(' ')[1];
    try {
      const parts = token.split('.');
      const payloadStr = Buffer.from(parts[1], 'base64').toString('utf-8');
      const payload = JSON.parse(payloadStr);

      const profile = USER_PROFILES_DB[payload.sub];
      if (!profile) {
        return res.status(404).json({ error: 'Student record not found' });
      }

      const index = profile.wishlistIds.indexOf(productId);
      if (index >= 0) {
        profile.wishlistIds.splice(index, 1);
      } else {
        profile.wishlistIds.push(productId);
      }

      res.json(profile);
    } catch {
      res.status(401).json({ error: 'Session validation failed' });
    }
  });

  // 7. NEWSLETTER SUBSCRIBE
  app.post('/api/newsletter/subscribe', (req, res) => {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ error: 'Student email is required for newsletter verification' });
    }

    if (!NEWSLETTER_DB.includes(email)) {
      NEWSLETTER_DB.push(email);
    }

    res.json({ success: true, couponCode: 'CAMPUSFITS100' });
  });

  // 8. CONTACT FORM SUBMIT
  app.post('/api/contact/submit', (req, res) => {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Please supply all contact field options' });
    }

    FEEDBACK_DB.push({ name, email, message, timestamp: new Date().toISOString() });
    res.json({ success: true });
  });

  // Vite middleware for development or Static Server in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Backend Server] listening on http://localhost:${PORT}`);
  });
}

startServer();
