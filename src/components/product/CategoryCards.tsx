import React from 'react';
import { motion } from 'motion/react';
import { Grid, Tag, ChevronRight } from 'lucide-react';
import { ProductCategory } from '../../types';
import { MOCK_PRODUCTS } from '../../api/services/products';

export interface CategoryCardData {
  id: ProductCategory;
  title: string;
  count: number;
  image: string;
  tagline: string;
}

const CATEGORY_METADATA: Record<Exclude<ProductCategory, 'All'>, { image: string; tagline: string }> = {
  Tees: {
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=400&auto=format&fit=crop&q=80',
    tagline: 'Oversized boxy & graphic drops',
  },
  Sneakers: {
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&auto=format&fit=crop&q=80',
    tagline: 'Suedes, gummis & retro court lowtops',
  },
  Cargos: {
    image: 'https://images.unsplash.com/photo-1517423568366-8b83523034fd?w=400&auto=format&fit=crop&q=80',
    tagline: 'Baggy 6-pocket heavy drill cargos',
  },
  Accessories: {
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&auto=format&fit=crop&q=80',
    tagline: 'Campus bags, caps & metal hardware',
  },
  Outerwear: {
    image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400&auto=format&fit=crop&q=80',
    tagline: 'Heavweight hoodies & loose denim',
  },
};

interface CategoryCardsProps {
  selectedCategory: ProductCategory;
  onSelectCategory: (cat: ProductCategory) => void;
  onLogEvent?: (log: string) => void;
}

export const CategoryCards = ({ selectedCategory, onSelectCategory, onLogEvent }: CategoryCardsProps) => {
  // Compute counts dynamically based on MOCK_PRODUCTS database
  const getProductCount = (cat: ProductCategory) => {
    if (cat === 'All') return MOCK_PRODUCTS.length;
    return MOCK_PRODUCTS.filter((p) => p.category === cat).length;
  };

  const categoriesList: CategoryCardData[] = Object.keys(CATEGORY_METADATA).map((key) => {
    const cat = key as Exclude<ProductCategory, 'All'>;
    return {
      id: cat,
      title: cat,
      count: getProductCount(cat),
      image: CATEGORY_METADATA[cat].image,
      tagline: CATEGORY_METADATA[cat].tagline,
    };
  });

  const handleCategorySelect = (cat: ProductCategory) => {
    onLogEvent?.(`Category card interactive select: "${cat}"`);
    onSelectCategory(cat);
  };

  return (
    <div id="category-cards-grid-wrapper" className="space-y-4">
      
      {/* Title & Stats Indicator */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-xl bg-indigo-500/10 text-indigo-500">
            <Grid className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-bold font-mono uppercase tracking-wider text-neutral-800 dark:text-white">
            Explore Styles by Category
          </h3>
        </div>
        <button
          onClick={() => handleCategorySelect('All')}
          className={`text-[10px] font-mono uppercase tracking-wider cursor-pointer font-bold ${
            selectedCategory === 'All' 
              ? 'text-indigo-500 underline' 
              : 'text-neutral-400 hover:text-neutral-600 dark:hover:text-white/60'
          }`}
        >
          View All ({getProductCount('All')} fits)
        </button>
      </div>

      {/* Grid of responsive Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {categoriesList.map((cat, index) => {
          const isSelected = selectedCategory === cat.id;

          return (
            <motion.button
              key={cat.id}
              id={`category-card-${cat.id.toLowerCase()}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04, duration: 0.2 }}
              whileHover={{ y: -4, transition: { duration: 0.15 } }}
              onClick={() => handleCategorySelect(cat.id)}
              className={`group flex flex-col justify-between h-44 rounded-3xl p-4 text-left border relative overflow-hidden transition-all duration-200 cursor-pointer shadow-sm ${
                isSelected
                  ? 'bg-indigo-600 border-indigo-500 text-white shadow-md'
                  : 'bg-white dark:bg-[#0c0c0c] border-neutral-200 dark:border-white/10 hover:border-neutral-300 dark:hover:border-white/20 hover:shadow-md'
              }`}
            >
              {/* Card visual background */}
              <div className="absolute inset-0 z-0 opacity-40 group-hover:scale-105 transition-transform duration-300">
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/95 via-neutral-900/30 to-transparent z-10" />
                <img
                  src={cat.image}
                  alt={cat.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* Top Details */}
              <div className="relative z-10 flex items-center justify-between w-full">
                <span className={`text-[8px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                  isSelected 
                    ? 'bg-white/20 text-white' 
                    : 'bg-neutral-100 dark:bg-white/5 text-neutral-500 dark:text-white/40'
                }`}>
                  {cat.count} items
                </span>
                
                <ChevronRight className={`w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 ${
                  isSelected ? 'text-white' : 'text-neutral-400 group-hover:text-neutral-800 dark:group-hover:text-white'
                }`} />
              </div>

              {/* Bottom Metadata Stack */}
              <div className="relative z-10 mt-auto pt-2">
                <h4 className={`text-xs font-black uppercase tracking-tight italic ${
                  isSelected ? 'text-white' : 'text-neutral-900 dark:text-white'
                }`}>
                  {cat.title}
                </h4>
                <p className={`text-[8px] sm:text-[9px] font-light leading-snug line-clamp-2 mt-0.5 ${
                  isSelected ? 'text-neutral-200/90' : 'text-neutral-400 dark:text-white/30'
                }`}>
                  {cat.tagline}
                </p>
              </div>

            </motion.button>
          );
        })}
      </div>

    </div>
  );
};
