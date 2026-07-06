import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, ArrowUpRight } from 'lucide-react';
import { MOCK_PRODUCTS } from '../../api/services/products';

export interface BrandData {
  id: string;
  name: string;
  count: number;
  discount: string;
  badge: string;
  accentColor: string;
  initials: string;
}

const BRAND_METADATA: Record<string, Omit<BrandData, 'id' | 'name' | 'count'>> = {
  'Myntra High Street': {
    discount: 'FLAT 15% OFF',
    badge: 'Myntra Gold',
    accentColor: 'from-pink-500 to-rose-600',
    initials: 'M',
  },
  'AJIO Club': {
    discount: '12% OFF + FREE DEL',
    badge: 'AJIO Luxe',
    accentColor: 'from-amber-500 to-orange-600',
    initials: 'A',
  },
  'SneakerHead India': {
    discount: '₹200 OFF ON BIT COIN',
    badge: 'Pro Member',
    accentColor: 'from-purple-600 to-indigo-700',
    initials: 'SH',
  },
  'CampusWear Co.': {
    discount: 'FLAT 20% STUDENT RATE',
    badge: 'Campus Co.',
    accentColor: 'from-emerald-500 to-teal-600',
    initials: 'CW',
  },
  'Aesthetic Accents': {
    discount: 'BUY 2 GET 1 FREE',
    badge: 'Curated Acc',
    accentColor: 'from-blue-500 to-cyan-600',
    initials: 'AA',
  },
  'Burger Bae': {
    discount: 'FLAT 10% SITEWIDE',
    badge: 'Bae Club',
    accentColor: 'from-yellow-400 to-amber-500',
    initials: 'BB',
  },
  'Souled Store': {
    discount: '15% OFF WITH ID',
    badge: 'Verified Edu',
    accentColor: 'from-red-500 to-pink-600',
    initials: 'SS',
  },
  'Comet India': {
    discount: '₹150 OFF FIRST ORDER',
    badge: 'Comet Member',
    accentColor: 'from-zinc-700 to-black',
    initials: 'CO',
  },
};

interface BrandCardsProps {
  selectedBrand: string;
  onSelectBrand: (brand: string) => void;
  onLogEvent?: (log: string) => void;
}

export const BrandCards = ({ selectedBrand, onSelectBrand, onLogEvent }: BrandCardsProps) => {
  // Compute product counts dynamically matching current mock products
  const getProductCount = (brandName: string) => {
    return MOCK_PRODUCTS.filter((p) => p.brand === brandName).length;
  };

  const brandsList: BrandData[] = Object.keys(BRAND_METADATA).map((brandName) => {
    return {
      id: brandName,
      name: brandName,
      count: getProductCount(brandName),
      ...BRAND_METADATA[brandName],
    };
  });

  const handleBrandSelect = (brandName: string) => {
    onLogEvent?.(`Brand card interactive filter: "${brandName}"`);
    onSelectBrand(brandName);
  };

  return (
    <div id="brand-cards-carousel-wrapper" className="space-y-4 pt-2">
      
      {/* Title Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-xl bg-indigo-500/10 text-indigo-500">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-bold font-mono uppercase tracking-wider text-neutral-800 dark:text-white">
            Curated College Brands & Student Perks
          </h3>
        </div>
        <button
          onClick={() => handleBrandSelect('All')}
          className={`text-[10px] font-mono uppercase tracking-wider cursor-pointer font-bold ${
            selectedBrand === 'All' 
              ? 'text-indigo-500 underline' 
              : 'text-neutral-400 hover:text-neutral-600 dark:hover:text-white/60'
          }`}
        >
          View All Brands
        </button>
      </div>

      {/* Grid structure for Brands */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {brandsList.map((brand, index) => {
          const isSelected = selectedBrand === brand.name;

          return (
            <motion.button
              key={brand.id}
              id={`brand-card-${brand.initials.toLowerCase()}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.03, duration: 0.18 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => handleBrandSelect(brand.name)}
              className={`group flex items-start gap-3 p-4 rounded-3xl border text-left cursor-pointer transition-all ${
                isSelected
                  ? 'bg-indigo-600/10 border-indigo-500 ring-1 ring-indigo-500/30'
                  : 'bg-white dark:bg-[#0c0c0c] border-neutral-200 dark:border-white/10 hover:border-neutral-300 dark:hover:border-white/20'
              }`}
            >
              {/* Dynamic Abstract Logo Mark */}
              <div className={`w-10 h-10 rounded-2xl bg-gradient-to-br ${brand.accentColor} flex items-center justify-center text-white font-mono font-black text-xs sm:text-sm shadow-md flex-shrink-0 group-hover:rotate-6 transition-transform duration-200`}>
                {brand.initials}
              </div>

              {/* Text Info Column */}
              <div className="flex-grow min-w-0">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[10px] font-black uppercase text-neutral-900 dark:text-white truncate">
                    {brand.name}
                  </span>
                  <ArrowUpRight className="w-3 h-3 text-neutral-400 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                </div>

                <span className="block text-[8px] font-mono font-medium text-indigo-600 dark:text-indigo-400 mt-0.5 tracking-wider">
                  {brand.discount}
                </span>

                <div className="flex items-center justify-between mt-1 pt-1 border-t border-neutral-100 dark:border-white/5">
                  <span className="text-[8px] font-mono text-neutral-400 dark:text-white/30 truncate">
                    {brand.badge}
                  </span>
                  <span className="text-[8px] font-mono text-neutral-500 dark:text-white/40 flex-shrink-0 bg-neutral-50 dark:bg-white/2 px-1 rounded">
                    {brand.count} fits
                  </span>
                </div>
              </div>

            </motion.button>
          );
        })}
      </div>

    </div>
  );
};
