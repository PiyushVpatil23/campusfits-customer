import React from 'react';
import { motion } from 'motion/react';
import { Heart, Star, ShoppingBag, ArrowUpRight, HelpCircle, CheckCircle } from 'lucide-react';
import { Product } from '../../types';
import { ProductBadge } from './ProductBadge';
import { useAuth } from '../../contexts/AuthContext';

interface ProductCardProps {
  key?: string | number;
  product: Product;
  onLogEvent?: (log: string) => void;
  onSelect?: (id: string) => void;
}

export const ProductCard = ({ product, onLogEvent, onSelect }: ProductCardProps) => {
  const { toggleWishlist, isInWishlist } = useAuth();
  const isLiked = isInWishlist(product.id);

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id);
    const action = isLiked ? 'Removed' : 'Added';
    onLogEvent?.(`${action} product "${product.title}" ${isLiked ? 'from' : 'to'} student wishlist.`);
  };

  const handleRedirectionClick = (e: React.MouseEvent, platform: string, price: number) => {
    e.stopPropagation();
    
    // If onSelect is defined, we can also choose to open the detailed page so they can see all offers.
    // Let's redirect or open details
    if (onSelect) {
      onSelect(product.id);
      onLogEvent?.(`Opening detailed price matching hub for "${product.title}" on card offer click.`);
    } else {
      onLogEvent?.(`Redirecting to ${platform} with automatic campus voucher. Rate: ₹${price}.`);
      window.open('#', '_blank', 'noopener,noreferrer');
    }
  };

  // Find the best deal offer
  const bestOffer = product.offers.find(o => o.isBest) || product.offers[0];

  return (
    <motion.div
      id={`product-card-${product.id}`}
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      onClick={() => onSelect?.(product.id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect?.(product.id);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${product.title} by ${product.brand}. Rated ${product.rating} stars.`}
      className={`group relative bg-white dark:bg-[#0c0c0c] border border-neutral-200 dark:border-white/10 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl dark:hover:shadow-indigo-500/5 hover:border-neutral-300 dark:hover:border-white/20 transition-all flex flex-col h-full text-left ${onSelect ? 'cursor-pointer focus:ring-2 focus:ring-indigo-500 focus:outline-none' : ''}`}
    >
      {/* 1. Media Area with Hover Scale & Overlays */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-neutral-150 dark:bg-neutral-900">
        
        {/* Hover Zoom Image */}
        <img
          src={product.images[0]}
          alt={product.title}
          referrerPolicy="no-referrer"
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Hover secondary image if available */}
        {product.images[1] && (
          <img
            src={product.images[1]}
            alt={`${product.title} alternate view`}
            referrerPolicy="no-referrer"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100"
          />
        )}

        {/* Badges Stack (Top Left) */}
        <div className="absolute top-3.5 left-3.5 flex flex-col gap-1.5 items-start z-10">
          {product.discount > 0 && (
            <ProductBadge type="discount" value={product.discount} />
          )}
          {product.isTrending && (
            <ProductBadge type="trending" />
          )}
          {product.isCampusEssential && (
            <ProductBadge type="essential" />
          )}
          {product.isOversized && (
            <ProductBadge type="oversized" />
          )}
          {product.isEditorsPick && (
            <ProductBadge type="editors-pick" />
          )}
        </div>

        {/* Wishlist Button (Top Right) */}
        <button
          id={`wishlist-btn-${product.id}`}
          onClick={handleWishlistClick}
          className="absolute top-3.5 right-3.5 h-9 w-9 rounded-full bg-white/90 dark:bg-[#0f0f0f]/90 backdrop-blur-md border border-neutral-200 dark:border-white/10 flex items-center justify-center text-red-500 shadow-md transition-all active:scale-90 hover:scale-110 cursor-pointer z-10"
          aria-label={isLiked ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart
            className={`w-4 h-4 transition-all duration-300 ${
              isLiked ? 'fill-red-500 text-red-500 scale-110' : 'text-neutral-500 dark:text-white/60 hover:text-red-500'
            }`}
          />
        </button>

        {/* Hover Quick Specifications Overlay */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex flex-col justify-end gap-2.5 text-white z-10">
          <div className="space-y-1">
            <span className="text-[9px] font-mono uppercase tracking-widest text-indigo-400 font-bold">
              Product Specifications
            </span>
            <div className="grid grid-cols-2 gap-x-2 gap-y-1 font-mono text-[9px] text-white/70">
              {Object.entries(product.specs).slice(0, 4).map(([key, value]) => (
                <div key={key} className="truncate">
                  <span className="font-semibold text-white/40 mr-1">{key}:</span>
                  {value}
                </div>
              ))}
            </div>
          </div>

          {/* Quick Sizes & Colors */}
          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[9px] font-mono">
            <div className="flex items-center gap-1">
              <span className="text-white/40">Sizes:</span>
              <div className="flex gap-0.5">
                {product.sizes.map((s) => (
                  <span key={s} className="bg-white/10 px-1 py-0.2 rounded uppercase font-bold text-white">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-1">
              <span className="text-white/40">Colors:</span>
              <div className="flex gap-1">
                {product.colors.map((c) => (
                  <span
                    key={c}
                    className="w-2 h-2 rounded-full border border-white/20"
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* 2. Content Area */}
      <div className="p-4.5 flex-grow flex flex-col justify-between space-y-3.5">
        
        {/* Brand & Rating row */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[10px] font-mono text-neutral-400 dark:text-white/30 uppercase tracking-wider">
            <span className="font-bold hover:text-indigo-500 transition-colors">{product.brand}</span>
            
            <div className="flex items-center gap-1 font-bold text-amber-500 bg-amber-500/10 dark:bg-amber-500/5 px-1.5 py-0.5 rounded">
              <Star className="w-3 h-3 fill-amber-500" />
              <span>{product.rating}</span>
            </div>
          </div>

          {/* Product Title */}
          <h3 className="text-sm font-bold text-neutral-800 dark:text-white line-clamp-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors uppercase font-sans tracking-tight">
            {product.title}
          </h3>

          <p className="text-[11px] text-neutral-500 dark:text-white/40 line-clamp-2 leading-relaxed font-light">
            {product.description}
          </p>
        </div>

        {/* 3. Pricing & Discount Matrix */}
        <div className="pt-2 border-t border-neutral-100 dark:border-white/5 space-y-3">
          
          <div className="flex items-baseline gap-2">
            <span className="text-base font-mono font-black text-indigo-600 dark:text-indigo-400">
              ₹{product.price}
            </span>
            <span className="text-xs font-mono text-neutral-400 dark:text-white/20 line-through">
              ₹{product.originalPrice}
            </span>
            <span className="text-[9px] font-mono text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded font-bold uppercase">
              Save {product.discount}%
            </span>
          </div>

          {/* Offers & Real-Time Scraper Section */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-1 text-[9px] font-mono text-neutral-400 dark:text-white/30 uppercase tracking-widest font-bold">
              <ShoppingBag className="w-3 h-3 text-indigo-500" />
              <span>Best Online Student Deals</span>
            </div>

            <div className="grid grid-cols-1 gap-1.5">
              {product.offers.map((offer) => (
                <button
                  key={offer.platform}
                  onClick={(e) => handleRedirectionClick(e, offer.platform, offer.price)}
                  className={`flex items-center justify-between p-2 rounded-xl text-[10px] font-mono transition-all border cursor-pointer text-left ${
                    offer.isBest
                      ? 'bg-indigo-500/5 dark:bg-indigo-500/10 border-indigo-500/20 text-indigo-600 dark:text-indigo-400 font-bold shadow-sm'
                      : 'bg-neutral-50 dark:bg-white/2 border-neutral-200 dark:border-white/5 text-neutral-600 dark:text-white/50 hover:border-neutral-300 dark:hover:border-white/10'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    {offer.isBest ? (
                      <CheckCircle className="w-3 h-3 text-emerald-500 flex-shrink-0" />
                    ) : (
                      <span className="w-1 h-1 rounded-full bg-neutral-300 dark:bg-white/20 flex-shrink-0" />
                    )}
                    <span>{offer.platform}</span>
                    {offer.isBest && (
                      <span className="text-[8px] uppercase px-1 py-0.2 rounded bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 font-bold">
                        Best Cut
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-1">
                    <span className={offer.isBest ? 'text-indigo-600 dark:text-indigo-400' : 'text-neutral-700 dark:text-white/70'}>
                      ₹{offer.price}
                    </span>
                    <ArrowUpRight className="w-2.5 h-2.5 opacity-60 group-hover:opacity-100" />
                  </div>
                </button>
              ))}
            </div>
          </div>

        </div>

      </div>
    </motion.div>
  );
};
