import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, ShoppingBag, Percent, Compass } from 'lucide-react';
import { ProductCategory } from '../../types';

export interface Collection {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  discount: string;
  tag: string;
  bgImage: string;
  categories: ProductCategory[];
  brandFilter?: string;
  priceLimit?: number;
  themeColor: string;
}

export const COLLECTIONS: Collection[] = [
  {
    id: 'col-monsoon',
    title: 'Monsoon Streetwear Drop',
    subtitle: 'Heavyweight Washes & Utility Cargos',
    description: 'Pre-shrunk 240 GSM boxy cotton tee shirts and 6-pocket heavy cargo drill pants built for wet lecture runs.',
    badge: 'NEW ARRIVAL',
    discount: 'Up to 50% Off',
    tag: '#HeavyweightGSM',
    bgImage: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=1200&auto=format&fit=crop&q=80',
    categories: ['Tees', 'Cargos', 'Outerwear'],
    themeColor: 'indigo',
  },
  {
    id: 'col-court',
    title: 'Retro Court Classics',
    subtitle: 'Washed Hairy Suedes & Gum Soles',
    description: 'Throwback low-top sneakers and 90s court silhouettes featuring premium stitched badges and dual contrast laces.',
    badge: 'SNEAKERHEADS ONLY',
    discount: 'Flat 45% Off',
    tag: '#RetroGums',
    bgImage: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=1200&auto=format&fit=crop&q=80',
    categories: ['Sneakers'],
    brandFilter: 'SneakerHead India',
    themeColor: 'amber',
  },
  {
    id: 'col-lecture',
    title: 'Lecture Lounge Comfort',
    subtitle: 'Premium Fleece & Oversized Basics',
    description: 'Stay completely warm in early morning classes. Drop shoulder hoodies, baggy sweatshirts, and canvas accents.',
    badge: 'BEST SELLER',
    discount: 'Buy 1 Get 1 50% Off',
    tag: '#LectureChills',
    bgImage: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=1200&auto=format&fit=crop&q=80',
    categories: ['Outerwear', 'Tees', 'Accessories'],
    themeColor: 'emerald',
  },
];

interface CollectionBannerProps {
  onSelectCollection: (categories: ProductCategory[], brand?: string, priceLimit?: number, query?: string) => void;
  onLogEvent?: (log: string) => void;
}

export const CollectionBanner = ({ onSelectCollection, onLogEvent }: CollectionBannerProps) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % COLLECTIONS.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const current = COLLECTIONS[activeIndex];

  const handleExplore = () => {
    onLogEvent?.(`User triggered curated collection explorer: "${current.title}" [ID: ${current.id}]`);
    onSelectCollection(current.categories, current.brandFilter, current.priceLimit, current.tag);
  };

  return (
    <div id="campus-collection-banner-section" className="relative w-full rounded-[32px] overflow-hidden border border-neutral-200 dark:border-white/10 shadow-lg min-h-[380px] sm:min-h-[320px] md:min-h-[360px] bg-neutral-100 dark:bg-neutral-900 flex flex-col justify-end">
      
      {/* Background slide animations */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/30 md:bg-gradient-to-r md:from-black/95 md:via-black/70 md:to-black/10 z-10" />
          <img
            src={current.bgImage}
            alt={current.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
        </motion.div>
      </AnimatePresence>

      {/* Main Content Pane */}
      <div className="relative z-20 p-6 sm:p-8 md:p-10 w-full md:max-w-xl text-left space-y-4">
        
        {/* Dynamic Badge Tags */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 bg-indigo-500/90 text-white font-mono text-[9px] sm:text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider">
            <Sparkles className="w-3 h-3" />
            <span>{current.badge}</span>
          </span>
          <span className="inline-flex items-center gap-1 bg-white/10 backdrop-blur-md text-white font-mono text-[9px] sm:text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider border border-white/10">
            <Percent className="w-3 h-3 text-emerald-400" />
            <span>{current.discount}</span>
          </span>
        </div>

        {/* Title Stack with Exit/Enter motion */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="space-y-1.5"
          >
            <span className="block font-mono text-xs text-indigo-400 font-bold uppercase tracking-widest">
              {current.subtitle}
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white uppercase tracking-tight italic leading-none">
              {current.title}
            </h2>
            <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed max-w-md pt-1">
              {current.description}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* CTA triggers */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
          <button
            onClick={handleExplore}
            className="px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-mono text-xs font-black uppercase tracking-wider transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 shadow-lg hover:shadow-indigo-500/20 active:scale-95 group"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Explore Drop</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </button>

          <div className="hidden sm:flex items-center gap-2.5 text-xs font-mono text-white/50 pl-2">
            <Compass className="w-4 h-4 text-indigo-400 animate-spin-slow" />
            <span>Curated {current.categories.join(' + ')}</span>
          </div>
        </div>

      </div>

      {/* Navigation Indicators */}
      <div className="absolute bottom-6 right-6 z-20 flex items-center gap-1.5" role="tablist" aria-label="Collection slides">
        {COLLECTIONS.map((col, index) => (
          <button
            key={col.id}
            role="tab"
            aria-selected={index === activeIndex ? "true" : "false"}
            aria-label={`Go to slide ${index + 1}: ${col.title}`}
            onClick={() => {
              setActiveIndex(index);
              onLogEvent?.(`User navigated Collection Banner slides manually to card: "${col.title}".`);
            }}
            className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
              index === activeIndex 
                ? 'w-6 bg-indigo-500 shadow-md' 
                : 'w-2.5 bg-white/30 hover:bg-white/60'
            }`}
            title={`Slide ${index + 1}`}
          />
        ))}
      </div>

    </div>
  );
};
