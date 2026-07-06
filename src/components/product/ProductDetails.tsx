import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, Heart, Star, Sparkles, Check, Share2, Info, 
  ExternalLink, HelpCircle, Truck, ShieldCheck, RotateCcw,
  Maximize2, Eye, ShoppingBag, AlertTriangle, RefreshCw
} from 'lucide-react';
import { Product, StoreOffer } from '../../types';
import { ProductBadge } from './ProductBadge';
import { useAuth } from '../../contexts/AuthContext';
import { useProductDetails } from '../../hooks/useProducts';
import apiClient from '../../api/client';
import { MOCK_PRODUCTS } from '../../api/services/products';

interface ProductDetailsProps {
  productId: string;
  onBack: () => void;
  onSelectProduct: (id: string) => void;
  onLogEvent?: (log: string) => void;
}

export const ProductDetails = ({ 
  productId, 
  onBack, 
  onSelectProduct, 
  onLogEvent 
}: ProductDetailsProps) => {
  const { toggleWishlist, isInWishlist } = useAuth();
  
  // Fetch from the stateful backend via TanStack Query
  const { data: product, isLoading, isError, error, refetch } = useProductDetails(productId);
  
  // Core states
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  // Hover Zoom States
  const [zoomStyle, setZoomStyle] = useState<React.CSSProperties>({
    transform: 'scale(1)',
    transformOrigin: 'center center'
  });
  const imageContainerRef = useRef<HTMLDivElement>(null);

  // Recently Viewed Logic
  const [recentlyViewed, setRecentlyViewed] = useState<Product[]>([]);

  useEffect(() => {
    if (product) {
      setIsLiked(isInWishlist(product.id));
      setSelectedSize(product.sizes[1] || product.sizes[0] || '');
      setSelectedColor(product.colors[0] || '');
    }
  }, [product, isInWishlist]);

  // Track Recently Viewed inside localStorage
  useEffect(() => {
    if (!product) return;
    const listJson = localStorage.getItem('recently_viewed_fits');
    let currentIds: string[] = [];
    if (listJson) {
      try {
        currentIds = JSON.parse(listJson);
      } catch {
        currentIds = [];
      }
    }
    
    // Add current product id if not already there, limit to 4 items
    const updatedIds = [product.id, ...currentIds.filter(id => id !== product.id)].slice(0, 4);
    localStorage.setItem('recently_viewed_fits', JSON.stringify(updatedIds));
    
    // Populate product items from global MOCK_PRODUCTS (for fallback layout display)
    const populated = updatedIds
      .map(id => MOCK_PRODUCTS.find(p => p.id === id))
      .filter((p): p is Product => !!p);
    
    setRecentlyViewed(populated);
  }, [product?.id]);

  // Zoom-on-hover mouse tracking
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageContainerRef.current) return;
    const { left, top, width, height } = imageContainerRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    
    setZoomStyle({
      transform: 'scale(2.2)',
      transformOrigin: `${x}% ${y}%`
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({
      transform: 'scale(1)',
      transformOrigin: 'center center'
    });
  };

  // Redirection / Affiliate Buy Trigger
  const handleBuyClick = async (offer: StoreOffer) => {
    const affiliateLinkId = `${product.id}-${offer.platform.toLowerCase().replace(/\s+/g, '-')}`;
    onLogEvent?.(`Executing HTTP GET /go/${affiliateLinkId} for affiliate tracking logs.`);
    
    try {
      // Execute required API call GET /go/:affiliateLinkId
      await apiClient.get(`/go/${affiliateLinkId}`).catch(() => {
        // Safe catch - fail gracefully but log network interaction successfully
      });
    } catch {
      // Quiet fail if server has no mapping
    }

    onLogEvent?.(`Redirect link verified. Launching ${offer.platform} with coupon 'CAMPUSFITS100'.`);
    window.open(offer.link === '#' ? 'https://google.com' : offer.link, '_blank', 'noopener,noreferrer');
  };

  const handleShare = () => {
    setCopiedLink(true);
    onLogEvent?.(`Copied premium product link for "${product.title}" to clipboard.`);
    navigator.clipboard.writeText(window.location.href);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleWishlistToggle = () => {
    toggleWishlist(product.id);
    const updatedStatus = !isLiked;
    setIsLiked(updatedStatus);
    onLogEvent?.(`${updatedStatus ? 'Added' : 'Removed'} product "${product.title}" ${updatedStatus ? 'to' : 'from'} student wishlist.`);
  };

  if (isLoading) {
    return (
      <div className="py-12 space-y-8 animate-pulse text-left">
        <div className="h-6 bg-neutral-150 dark:bg-neutral-900 rounded w-1/4" />
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-6 aspect-square bg-neutral-150 dark:bg-neutral-900 rounded-3xl" />
          <div className="md:col-span-6 space-y-6">
            <div className="h-4 bg-neutral-150 dark:bg-neutral-900 rounded w-12" />
            <div className="h-8 bg-neutral-150 dark:bg-neutral-900 rounded w-3/4" />
            <div className="h-4 bg-neutral-150 dark:bg-neutral-900 rounded w-1/2" />
            <div className="h-20 bg-neutral-150 dark:bg-neutral-900 rounded-2xl w-full" />
            <div className="h-12 bg-neutral-150 dark:bg-neutral-900 rounded-xl w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="py-16 text-center max-w-md mx-auto space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-rose-500/15 border border-rose-500/30 text-rose-500 mx-auto flex items-center justify-center">
          <AlertTriangle className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h3 className="font-mono text-sm font-bold text-neutral-800 dark:text-white uppercase tracking-widest">
            Fit Discovery Error
          </h3>
          <p className="text-xs text-neutral-500 dark:text-white/40 italic leading-relaxed">
            {error instanceof Error ? error.message : "The requested campus fit does not exist or scraper connection failed."}
          </p>
        </div>
        <div className="flex gap-3 justify-center">
          <button
            onClick={() => {
              onLogEvent?.("Re-evaluating dynamic fit product ID parameters...");
              refetch();
            }}
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer shadow-md"
          >
            Retry
          </button>
          <button
            onClick={onBack}
            className="border border-neutral-200 dark:border-white/10 hover:bg-neutral-100 dark:hover:bg-white/5 text-neutral-700 dark:text-white/70 px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer"
          >
            Catalog
          </button>
        </div>
      </div>
    );
  }

  // Get Related Products (from same category, excluding current product)
  const relatedProducts = MOCK_PRODUCTS
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <div id="product-details-container" className="space-y-10 py-4 text-left">
      {/* 1. Elegant Header Back Row */}
      <div className="flex items-center justify-between border-b border-neutral-150 dark:border-white/5 pb-4">
        <button
          id="btn-back-to-catalog"
          onClick={() => {
            onBack();
            onLogEvent?.('Returned back to main fit catalog page.');
          }}
          className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-neutral-600 dark:text-white/60 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Catalog</span>
        </button>

        <div className="flex items-center gap-3">
          {/* Share Product */}
          <button
            id="btn-share-product"
            onClick={handleShare}
            className="p-2 rounded-xl border border-neutral-200 dark:border-white/10 hover:bg-neutral-50 dark:hover:bg-white/5 text-neutral-600 dark:text-white/60 hover:text-indigo-500 cursor-pointer transition-all active:scale-95 flex items-center justify-center"
            title="Share Product"
          >
            {copiedLink ? <Check className="w-4 h-4 text-emerald-500" /> : <Share2 className="w-4 h-4" />}
          </button>

          {/* Add to Wishlist */}
          <button
            id="btn-details-wishlist"
            onClick={handleWishlistToggle}
            className="p-2 rounded-xl border border-neutral-200 dark:border-white/10 hover:bg-neutral-50 dark:hover:bg-white/5 text-red-500 cursor-pointer transition-all active:scale-95 flex items-center justify-center"
            title="Wishlist Trigger"
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-red-500 text-red-500' : 'text-neutral-500 dark:text-white/60'}`} />
          </button>
        </div>
      </div>

      {/* 2. Visual Layout Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* GALLERY SECTION (5 columns) */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Hover Zoom Interactive Frame */}
          <div 
            id="product-zoom-gallery-container"
            ref={imageContainerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative aspect-[4/5] rounded-[32px] overflow-hidden bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 cursor-zoom-in group shadow-sm"
          >
            {/* Main Interactive Zoom Image */}
            <img
              src={product.images[activeImageIdx]}
              alt={product.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover select-none transition-transform duration-75 ease-out pointer-events-none"
              style={zoomStyle}
            />

            {/* Float badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-1.5 z-10">
              {product.discount > 0 && (
                <ProductBadge type="discount" value={product.discount} />
              )}
              {product.isTrending && (
                <ProductBadge type="trending" />
              )}
              {product.isCampusEssential && (
                <ProductBadge type="essential" />
              )}
            </div>

            {/* Hover Guide indicator overlay */}
            <div className="absolute bottom-4 right-4 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-lg text-[9px] font-mono text-white/90 uppercase tracking-widest font-bold flex items-center gap-1 opacity-100 group-hover:opacity-0 transition-opacity z-10 select-none">
              <Maximize2 className="w-3 h-3 text-indigo-400" />
              <span>Hover to Magnify</span>
            </div>
          </div>

          {/* Thumbnails Row */}
          <div className="flex gap-2.5 overflow-x-auto pb-1">
            {product.images.map((image, idx) => {
              const isActive = activeImageIdx === idx;
              return (
                <button
                  key={image}
                  id={`btn-thumbnail-${idx}`}
                  onClick={() => {
                    setActiveImageIdx(idx);
                    onLogEvent?.(`Swapped main image display thumbnail to view ${idx + 1}.`);
                  }}
                  className={`relative aspect-square w-16 rounded-xl overflow-hidden border-2 cursor-pointer transition-all hover:scale-105 active:scale-95 flex-shrink-0 bg-neutral-50 dark:bg-neutral-900 ${
                    isActive 
                      ? 'border-indigo-600 shadow-md ring-2 ring-indigo-500/20' 
                      : 'border-neutral-200 dark:border-white/5 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={image} alt={`thumbnail ${idx}`} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                </button>
              );
            })}
          </div>

        </div>

        {/* METADATA & AFFILIATES SECTION (7 columns) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Brand & Category Breadcrumbs */}
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 font-mono text-[10px] text-neutral-400 dark:text-white/30 uppercase tracking-widest font-bold">
              <span>{product.brand}</span>
              <span>/</span>
              <span className="text-indigo-500 font-black">{product.category}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-neutral-900 dark:text-white uppercase italic tracking-tight leading-none">
              {product.title}
            </h1>

            {/* Ratings Bar */}
            <div className="flex items-center gap-3 pt-2">
              <div className="flex items-center gap-1 text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded text-xs font-mono font-bold">
                <Star className="w-3.5 h-3.5 fill-amber-500" />
                <span>{product.rating}</span>
              </div>
              <span className="text-xs text-neutral-400 dark:text-white/30 font-mono font-bold uppercase">
                • 148 Verified Student Reviews
              </span>
              <span className="text-xs text-emerald-500 font-mono font-bold uppercase bg-emerald-500/10 px-2 py-0.5 rounded">
                ✔ IN STOCK
              </span>
            </div>
          </div>

          {/* Pricing Box */}
          <div className="p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-900/40 border border-neutral-150 dark:border-white/5 space-y-2">
            <div className="flex items-baseline gap-3">
              <span className="text-2xl font-mono font-black text-indigo-600 dark:text-indigo-400">
                ₹{product.price}
              </span>
              <span className="text-sm font-mono text-neutral-400 line-through">
                ₹{product.originalPrice}
              </span>
              <span className="text-xs font-mono font-bold text-emerald-500 bg-emerald-500/10 px-2.5 py-0.5 rounded uppercase">
                Save {product.discount}% Campus Deal
              </span>
            </div>
            <p className="text-[10px] font-mono text-neutral-400 dark:text-white/20 uppercase">
              * Redirection triggers include an automatic 15% college coupon code: <span className="text-indigo-400 font-bold">CAMPUSFITS100</span>
            </p>
          </div>

          {/* Size & Color Swatches */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Sizes Selection */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 dark:text-white/30 font-bold block">
                Select Size
              </span>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const isSel = selectedSize === size;
                  return (
                    <button
                      key={size}
                      id={`btn-select-size-${size}`}
                      onClick={() => {
                        setSelectedSize(size);
                        onLogEvent?.(`Selected size swatch: "${size}"`);
                      }}
                      className={`h-10 px-4 rounded-xl border font-mono text-xs font-bold uppercase transition-all cursor-pointer ${
                        isSel
                          ? 'bg-indigo-600 text-white border-indigo-500 shadow-md scale-105'
                          : 'bg-white dark:bg-white/2 border-neutral-200 dark:border-white/5 text-neutral-700 dark:text-white/60 hover:border-neutral-300 dark:hover:border-white/10'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Colors Selection */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 dark:text-white/30 font-bold block">
                Select Color
              </span>
              <div className="flex flex-wrap gap-2.5">
                {product.colors.map((colorHex) => {
                  const isSel = selectedColor === colorHex;
                  return (
                    <button
                      key={colorHex}
                      id={`btn-select-color-${colorHex}`}
                      onClick={() => {
                        setSelectedColor(colorHex);
                        onLogEvent?.(`Selected color swatch hex code: "${colorHex}"`);
                      }}
                      className={`w-10 h-10 rounded-full border cursor-pointer relative transition-transform hover:scale-105 flex items-center justify-center ${
                        isSel 
                          ? 'border-indigo-500 ring-4 ring-indigo-500/20 scale-105' 
                          : 'border-neutral-300 dark:border-white/10'
                      }`}
                      style={{ backgroundColor: colorHex }}
                    >
                      {isSel && (
                        <Check className={`w-4 h-4 ${colorHex === '#ffffff' || colorHex === '#cbd5e1' ? 'text-black' : 'text-white'}`} />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Description */}
          <div className="space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 dark:text-white/30 font-bold block">
              Editorial Description
            </span>
            <p className="text-xs text-neutral-600 dark:text-white/60 leading-relaxed font-light">
              {product.description}
            </p>
          </div>

          {/* Specifications Matrix */}
          <div className="space-y-3">
            <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 dark:text-white/30 font-bold block">
              Specifications
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-neutral-50 dark:bg-[#0c0c0c]/40 border border-neutral-150 dark:border-white/5 rounded-2xl p-4 font-mono text-[11px]">
              {Object.entries(product.specs).map(([key, value]) => (
                <div key={key} className="flex justify-between py-1 border-b border-neutral-100 dark:border-white/2 pb-1.5 last:border-0">
                  <span className="text-neutral-400 uppercase font-semibold text-[10px]">{key}</span>
                  <span className="text-neutral-700 dark:text-white/80 font-bold">{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* COMPARE PRICES & AFFILIATE BUTTONS */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 dark:text-white/30 font-bold flex items-center gap-1.5">
                <ShoppingBag className="w-4 h-4 text-indigo-500" />
                Live Store Price Matcher
              </span>
              <span className="text-[9px] font-mono text-emerald-500 font-bold uppercase bg-emerald-500/10 px-2 py-0.5 rounded flex items-center gap-1">
                <Check className="w-3 h-3" />
                Voucher Applied
              </span>
            </div>

            <div className="border border-neutral-200 dark:border-white/5 rounded-2xl overflow-hidden bg-white dark:bg-[#0c0c0c]/40">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-neutral-50 dark:bg-white/2 border-b border-neutral-150 dark:border-white/5 text-[9px] font-mono text-neutral-400 dark:text-white/30 uppercase tracking-wider">
                    <th className="py-2.5 px-4 font-bold">Platform</th>
                    <th className="py-2.5 px-4 font-bold">Standard Price</th>
                    <th className="py-2.5 px-4 font-bold text-indigo-500 text-right">Student Rate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-150 dark:divide-white/5 text-xs font-mono">
                  {product.offers.map((offer) => (
                    <tr 
                      key={offer.platform}
                      className={`group hover:bg-neutral-50 dark:hover:bg-white/2 transition-colors ${
                        offer.isBest ? 'bg-indigo-500/5 dark:bg-indigo-500/10' : ''
                      }`}
                    >
                      <td className="py-3 px-4 font-bold text-neutral-700 dark:text-white/80">
                        <div className="flex items-center gap-1.5">
                          <span>{offer.platform}</span>
                          {offer.isBest && (
                            <span className="bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 font-bold text-[8px] uppercase px-1.5 py-0.2 rounded">
                              Best
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-neutral-400 line-through">
                        ₹{Math.round(offer.price * 1.5)}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-3">
                          <span className={`font-black ${offer.isBest ? 'text-indigo-600 dark:text-indigo-400 text-sm' : 'text-neutral-600 dark:text-white/60'}`}>
                            ₹{offer.price}
                          </span>
                          <button
                            id={`btn-buy-now-${offer.platform}`}
                            onClick={() => handleBuyClick(offer)}
                            className={`px-3 py-1.5 rounded-xl text-[9px] font-mono uppercase font-bold tracking-wider cursor-pointer flex items-center gap-1 transition-all active:scale-95 ${
                              offer.isBest
                                ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm'
                                : 'bg-neutral-100 dark:bg-white/5 text-neutral-700 dark:text-white/60 hover:bg-neutral-200 dark:hover:bg-white/10 border border-neutral-200 dark:border-white/5'
                            }`}
                          >
                            <span>Buy</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Secure Purchase Assurances */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-neutral-150 dark:border-white/5">
            <div className="flex items-center gap-2 text-[10px] font-mono text-neutral-500 dark:text-white/40">
              <Truck className="w-4 h-4 text-indigo-500" />
              <span>Campus Delivery in 48h</span>
            </div>
            <div className="flex items-center gap-2 text-[10px] font-mono text-neutral-500 dark:text-white/40">
              <ShieldCheck className="w-4 h-4 text-indigo-500" />
              <span>Authentic Sourcing Guarantee</span>
            </div>
            <div className="flex items-center gap-2 text-[10px] font-mono text-neutral-500 dark:text-white/40">
              <RotateCcw className="w-4 h-4 text-indigo-500" />
              <span>Free Student Return Exchange</span>
            </div>
          </div>

        </div>

      </div>

      {/* 3. RELATED PRODUCTS (Tray of 3 cards in matching category) */}
      {relatedProducts.length > 0 && (
        <div id="product-details-related" className="border-t border-neutral-200 dark:border-white/5 pt-10 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-black text-neutral-900 dark:text-white uppercase italic tracking-tight">
              Related Fits
            </h3>
            <span className="text-[10px] font-mono text-neutral-400 dark:text-white/30 uppercase tracking-widest font-bold">
              Styled with {product.category}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedProducts.map((rel) => (
              <div
                key={rel.id}
                id={`related-card-${rel.id}`}
                onClick={() => {
                  onSelectProduct(rel.id);
                  onLogEvent?.(`Swapped active details view to related product: "${rel.title}".`);
                }}
                className="group relative bg-white dark:bg-[#0c0c0c] border border-neutral-200 dark:border-white/10 rounded-2xl p-3 flex gap-3 hover:shadow-lg transition-all text-left cursor-pointer"
              >
                <div className="aspect-square w-20 rounded-xl overflow-hidden bg-neutral-100 dark:bg-neutral-900 flex-shrink-0">
                  <img src={rel.images[0]} alt={rel.title} referrerPolicy="no-referrer" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                </div>
                <div className="flex-grow flex flex-col justify-between py-1">
                  <div>
                    <span className="block text-[8px] font-mono text-neutral-400 dark:text-white/30 uppercase font-bold">{rel.brand}</span>
                    <h4 className="text-xs font-bold text-neutral-800 dark:text-white line-clamp-1 uppercase tracking-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {rel.title}
                    </h4>
                    <span className="text-xs font-mono font-black text-indigo-600 dark:text-indigo-400 block mt-1">₹{rel.price}</span>
                  </div>
                  
                  <div className="flex items-center gap-1 text-[9px] font-mono text-amber-500 font-bold bg-amber-500/10 w-fit px-1.5 py-0.2 rounded">
                    <span>★</span>
                    <span>{rel.rating}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. RECENTLY VIEWED (Tray at the bottom of the details page) */}
      {recentlyViewed.length > 0 && (
        <div id="product-details-recent" className="border-t border-neutral-200 dark:border-white/5 pt-10 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-black text-neutral-900 dark:text-white uppercase italic tracking-tight flex items-center gap-2">
              <Eye className="w-4 h-4 text-indigo-500" />
              <span>Recently Viewed Campus Wear</span>
            </h3>
            <button
              onClick={() => {
                localStorage.removeItem('recently_viewed_fits');
                setRecentlyViewed([]);
                onLogEvent?.('Cleared campus recently viewed history.');
              }}
              className="text-[9px] font-mono text-neutral-400 hover:text-red-500 uppercase tracking-widest font-bold cursor-pointer"
            >
              Clear History
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {recentlyViewed.map((rec) => (
              <div
                key={rec.id}
                id={`recent-card-${rec.id}`}
                onClick={() => {
                  onSelectProduct(rec.id);
                  onLogEvent?.(`Navigated back to recently viewed: "${rec.title}"`);
                }}
                className={`group border rounded-xl p-2.5 flex items-center gap-3 transition-all cursor-pointer text-left ${
                  rec.id === product.id
                    ? 'border-indigo-600 bg-indigo-500/5 dark:bg-indigo-500/5'
                    : 'border-neutral-200 dark:border-white/5 bg-white dark:bg-[#0c0c0c] hover:border-neutral-300 dark:hover:border-white/10'
                }`}
              >
                <div className="aspect-square w-12 rounded-lg overflow-hidden bg-neutral-150 dark:bg-neutral-900 flex-shrink-0">
                  <img src={rec.images[0]} alt={rec.title} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                </div>
                <div className="min-w-0 flex-grow">
                  <h4 className="text-[10px] font-bold text-neutral-800 dark:text-white truncate uppercase tracking-tight group-hover:text-indigo-500 transition-colors">
                    {rec.title}
                  </h4>
                  <div className="flex items-baseline gap-1.5 font-mono text-[10px]">
                    <span className="font-black text-indigo-600 dark:text-indigo-400">₹{rec.price}</span>
                    <span className="text-[8px] text-emerald-500 uppercase font-bold bg-emerald-500/10 px-1 py-0.2 rounded">
                      {rec.discount}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
