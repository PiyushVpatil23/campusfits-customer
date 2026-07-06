import React from 'react';
import { motion } from 'framer-motion';
import { Shirt, Scissors, Footprints, Sparkles, Gem, ArrowRight, Flame } from 'lucide-react';

interface MegaMenuProps {
  onSelectCategory: (category: string) => void;
  onClose: () => void;
  onLogEvent?: (log: string) => void;
}

export const MegaMenu = ({ onSelectCategory, onClose, onLogEvent }: MegaMenuProps) => {
  const handleCategoryClick = (cat: string) => {
    onLogEvent?.(`Selected category from Mega Menu: "${cat}"`);
    onSelectCategory(cat);
    onClose();
  };

  const containerVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.25,
        ease: 'easeOut',
        staggerChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -5 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="hidden"
      className="absolute top-full left-0 right-0 bg-white dark:bg-[#0c0c0c] border-b border-neutral-200 dark:border-white/10 shadow-2xl z-40"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-8 grid grid-cols-1 md:grid-cols-12 gap-8 text-left">
        
        {/* Column 1: Tops */}
        <div className="md:col-span-2.5 space-y-4">
          <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-mono text-[10px] uppercase font-bold tracking-widest pb-1 border-b border-neutral-100 dark:border-white/5">
            <Shirt className="w-3.5 h-3.5" />
            <span>Tops & Layers</span>
          </div>
          <ul className="space-y-2.5">
            {[
              { name: 'Oversized Tees', tag: '260 GSM' },
              { name: 'Acid Wash Tees', tag: 'Hot' },
              { name: 'Y2K Knitted Sweaters', tag: 'Limited' },
              { name: 'Slouchy Outerwear', tag: null }
            ].map((item) => (
              <li key={item.name}>
                <button
                  onClick={() => handleCategoryClick('Tees')}
                  className="group flex items-center justify-between w-full text-xs text-neutral-600 dark:text-white/60 hover:text-indigo-600 dark:hover:text-white transition-all cursor-pointer"
                >
                  <span className="group-hover:translate-x-1 transition-transform">{item.name}</span>
                  {item.tag && (
                    <span className="text-[8px] font-mono font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 px-1.5 py-0.5 rounded uppercase">
                      {item.tag}
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 2: Bottoms */}
        <div className="md:col-span-2.5 space-y-4">
          <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-mono text-[10px] uppercase font-bold tracking-widest pb-1 border-b border-neutral-100 dark:border-white/5">
            <Scissors className="w-3.5 h-3.5" />
            <span>Bottoms & Utility</span>
          </div>
          <ul className="space-y-2.5">
            {[
              { name: 'Tactical Cargos', tag: 'Ripstop' },
              { name: 'Desert Sand Cargos', tag: 'Popular' },
              { name: 'Wide-Leg Sweatpants', tag: 'Comfy' },
              { name: 'Campus Coords', tag: null }
            ].map((item) => (
              <li key={item.name}>
                <button
                  onClick={() => handleCategoryClick('Cargos')}
                  className="group flex items-center justify-between w-full text-xs text-neutral-600 dark:text-white/60 hover:text-indigo-600 dark:hover:text-white transition-all cursor-pointer"
                >
                  <span className="group-hover:translate-x-1 transition-transform">{item.name}</span>
                  {item.tag && (
                    <span className="text-[8px] font-mono font-bold bg-neutral-100 dark:bg-white/5 text-neutral-500 dark:text-white/30 px-1.5 py-0.5 rounded uppercase">
                      {item.tag}
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Sneaks */}
        <div className="md:col-span-2.5 space-y-4">
          <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-mono text-[10px] uppercase font-bold tracking-widest pb-1 border-b border-neutral-100 dark:border-white/5">
            <Footprints className="w-3.5 h-3.5" />
            <span>Soles & Sneakers</span>
          </div>
          <ul className="space-y-2.5">
            {[
              { name: 'Comet Retro Low-Tops', tag: 'Best Seller' },
              { name: 'Hairy Suede Courts', tag: 'Exclusive' },
              { name: 'Full-Grain Skate', tag: null },
              { name: 'Canvas Low-Tops', tag: null }
            ].map((item) => (
              <li key={item.name}>
                <button
                  onClick={() => handleCategoryClick('Sneakers')}
                  className="group flex items-center justify-between w-full text-xs text-neutral-600 dark:text-white/60 hover:text-indigo-600 dark:hover:text-white transition-all cursor-pointer"
                >
                  <span className="group-hover:translate-x-1 transition-transform">{item.name}</span>
                  {item.tag && (
                    <span className="text-[8px] font-mono font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 px-1.5 py-0.5 rounded uppercase">
                      {item.tag}
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Accessories */}
        <div className="md:col-span-2.5 space-y-4">
          <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-mono text-[10px] uppercase font-bold tracking-widest pb-1 border-b border-neutral-100 dark:border-white/5">
            <Gem className="w-3.5 h-3.5" />
            <span>Campus Accents</span>
          </div>
          <ul className="space-y-2.5">
            {[
              { name: 'Industrial Signet Rings', tag: 'Steel' },
              { name: 'Thick Webbing Totebags', tag: '16oz Canvas' },
              { name: 'Ribbed Knit Beanies', tag: null },
              { name: 'Cuban Link Necklaces', tag: null }
            ].map((item) => (
              <li key={item.name}>
                <button
                  onClick={() => handleCategoryClick('Accessories')}
                  className="group flex items-center justify-between w-full text-xs text-neutral-600 dark:text-white/60 hover:text-indigo-600 dark:hover:text-white transition-all cursor-pointer"
                >
                  <span className="group-hover:translate-x-1 transition-transform">{item.name}</span>
                  {item.tag && (
                    <span className="text-[8px] font-mono font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-1.5 py-0.5 rounded uppercase">
                      {item.tag}
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 5: Hero Coordinate Card (Banner) */}
        <div className="md:col-span-2 relative h-48 rounded-2xl overflow-hidden group">
          <img
            src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=400&auto=format&fit=crop&q=80"
            alt="Mega Menu Coordinate"
            className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-3 text-left">
            <div className="flex items-center gap-1 bg-red-600 text-white font-mono text-[8px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded-full w-max mb-1.5">
              <Flame className="w-2.5 h-2.5 animate-pulse" />
              <span>55% Discount Applied</span>
            </div>
            <h4 className="text-[10px] font-mono text-indigo-400 font-bold uppercase">
              Burger Bae Acid wash
            </h4>
            <p className="text-[11px] text-white font-bold leading-tight">
              HEAVYWEIGHT BOXY STREETWEAR TEE
            </p>
            <button
              onClick={() => handleCategoryClick('Tees')}
              className="text-[9px] font-mono text-white/70 hover:text-white flex items-center gap-1 mt-1 transition-colors group cursor-pointer"
            >
              See product specs
              <ArrowRight className="w-2.5 h-2.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
