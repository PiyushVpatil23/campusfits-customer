import React, { useState, useMemo, useEffect } from 'react';
import { ArrowUpDown, ChevronLeft, ChevronRight, Grid, List, Sparkles } from 'lucide-react';
import { Product, ProductFilter } from '../../types';
import { ProductCard } from './ProductCard';
import { ProductGridSkeleton } from './LoadingSkeleton';
import { EmptyState } from './EmptyState';

interface ProductGridProps {
  products: Product[];
  isLoading: boolean;
  filters: ProductFilter & {
    selectedSizes?: string[];
    selectedColors?: string[];
    isTrendingOnly?: boolean;
    isEssentialOnly?: boolean;
    isOversizedOnly?: boolean;
    isEditorsPickOnly?: boolean;
  };
  onFilterChange: (newFilters: any) => void;
  onResetFilters: () => void;
  onLogEvent?: (log: string) => void;
  onSelectProduct?: (id: string) => void;
}

const ITEMS_PER_PAGE_OPTIONS = [6, 12, 18];

export const ProductGrid = ({
  products,
  isLoading,
  filters,
  onFilterChange,
  onResetFilters,
  onLogEvent,
  onSelectProduct,
}: ProductGridProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(6);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // 1. Fully Filter & Refine Products on the Client-side
  const refinedProducts = useMemo(() => {
    let result = [...products];

    // Filter by Price range
    if (filters.minPrice !== undefined) {
      result = result.filter((p) => p.price >= (filters.minPrice ?? 100));
    }
    if (filters.maxPrice !== undefined) {
      result = result.filter((p) => p.price <= (filters.maxPrice ?? 3000));
    }

    // Filter by Selected Sizes
    if (filters.selectedSizes && filters.selectedSizes.length > 0) {
      result = result.filter((p) =>
        p.sizes.some((size) => filters.selectedSizes?.includes(size))
      );
    }

    // Filter by Selected Colors
    if (filters.selectedColors && filters.selectedColors.length > 0) {
      result = result.filter((p) =>
        p.colors.some((color) => filters.selectedColors?.includes(color))
      );
    }

    // Filter by Special Tags
    if (filters.isTrendingOnly) {
      result = result.filter((p) => p.isTrending);
    }
    if (filters.isEssentialOnly) {
      result = result.filter((p) => p.isCampusEssential);
    }
    if (filters.isOversizedOnly) {
      result = result.filter((p) => p.isOversized);
    }
    if (filters.isEditorsPickOnly) {
      result = result.filter((p) => p.isEditorsPick);
    }

    // Sort Products
    const sortBy = filters.sortBy || 'discount';
    if (sortBy === 'price-low-high') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high-low') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'discount') {
      result.sort((a, b) => b.discount - a.discount);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [products, filters]);

  // Reset page to 1 when filters or items per page change
  useEffect(() => {
    setCurrentPage(1);
  }, [filters, itemsPerPage]);

  // 2. Pagination Calculations
  const totalItems = refinedProducts.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = useMemo(() => {
    return refinedProducts.slice(startIndex, startIndex + itemsPerPage);
  }, [refinedProducts, startIndex, itemsPerPage]);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      onLogEvent?.(`Paged catalog catalog to sheet ${page}/${totalPages}`);
      // Scroll smoothly to grid top
      document.getElementById('catalog-top')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value as any;
    onFilterChange({ ...filters, sortBy: val });
    onLogEvent?.(`Modified sorting criteria to: "${val}"`);
  };

  const toggleViewMode = (mode: 'grid' | 'list') => {
    setViewMode(mode);
    onLogEvent?.(`Switched catalogue display pattern to "${mode}"`);
  };

  return (
    <div id="product-grid-container" className="space-y-6">
      {/* Scroll anchor */}
      <div id="catalog-top" className="h-1" />

      {/* Grid Controls Header (Results count, Sorting & Grid Mode toggle) */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white dark:bg-[#0c0c0c] border border-neutral-200 dark:border-white/10 rounded-2xl p-4">
        
        {/* Results Counter */}
        <div className="font-mono text-xs text-neutral-600 dark:text-white/60">
          {isLoading ? (
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-indigo-500 animate-ping" />
              Scraping affiliate databases...
            </span>
          ) : (
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
              <span>
                Showing <strong className="text-neutral-800 dark:text-white">{Math.min(startIndex + 1, totalItems)}-{Math.min(startIndex + itemsPerPage, totalItems)}</strong> of{' '}
                <strong className="text-neutral-800 dark:text-white">{totalItems}</strong> student outfits
              </span>
            </div>
          )}
        </div>

        {/* Filters and Layout controls */}
        <div className="flex flex-wrap items-center gap-3">
          
          {/* Sorting Dropdown */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono text-neutral-400 dark:text-white/30 font-bold uppercase tracking-wider hidden md:inline">
              Sort By
            </span>
            <div className="relative">
              <select
                id="select-grid-sort"
                value={filters.sortBy || 'discount'}
                onChange={handleSortChange}
                className="bg-neutral-50 dark:bg-white/2 border border-neutral-200 dark:border-white/5 rounded-xl py-2 px-3 pr-8 text-xs font-mono text-neutral-800 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500/50 cursor-pointer appearance-none"
              >
                <option value="discount" className="bg-white dark:bg-[#0c0c0c]">Biggest Discount</option>
                <option value="price-low-high" className="bg-white dark:bg-[#0c0c0c]">Price: Low to High</option>
                <option value="price-high-low" className="bg-white dark:bg-[#0c0c0c]">Price: High to Low</option>
                <option value="rating" className="bg-white dark:bg-[#0c0c0c]">Highest Rated</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-2.5 flex items-center text-neutral-400">
                <ArrowUpDown className="w-3 h-3" />
              </div>
            </div>
          </div>

          {/* Items Per Page Selector */}
          <div className="flex items-center gap-1">
            <span className="text-[10px] font-mono text-neutral-400 dark:text-white/30 font-bold uppercase tracking-wider hidden md:inline">
              Show
            </span>
            <div className="flex items-center gap-1 border border-neutral-200 dark:border-white/5 rounded-xl p-1 bg-neutral-50 dark:bg-white/2">
              {ITEMS_PER_PAGE_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  onClick={() => {
                    setItemsPerPage(opt);
                    onLogEvent?.(`Adjusted items density per page to ${opt}.`);
                  }}
                  className={`px-2 py-1 rounded-lg text-[9px] font-mono font-bold cursor-pointer transition-all ${
                    itemsPerPage === opt
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-neutral-500 dark:text-white/40 hover:text-indigo-500'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {/* View Mode Toggle (Grid vs List) */}
          <div className="flex border border-neutral-200 dark:border-white/5 rounded-xl p-1 bg-neutral-50 dark:bg-white/2">
            <button
              id="btn-viewmode-grid"
              onClick={() => toggleViewMode('grid')}
              className={`p-1.5 rounded-lg cursor-pointer transition-all ${
                viewMode === 'grid'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-neutral-500 dark:text-white/40 hover:text-indigo-500'
              }`}
              title="Grid View"
            >
              <Grid className="w-3.5 h-3.5" />
            </button>
            <button
              id="btn-viewmode-list"
              onClick={() => toggleViewMode('list')}
              className={`p-1.5 rounded-lg cursor-pointer transition-all ${
                viewMode === 'list'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-neutral-500 dark:text-white/40 hover:text-indigo-500'
              }`}
              title="List View"
            >
              <List className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

      </div>

      {/* Grid Content */}
      {isLoading ? (
        <ProductGridSkeleton count={itemsPerPage} />
      ) : totalItems === 0 ? (
        <EmptyState onReset={onResetFilters} />
      ) : (
        <div
          id="catalog-items-wrap"
          className={
            viewMode === 'grid'
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
              : 'flex flex-col gap-4'
          }
        >
          {paginatedProducts.map((p) => {
            if (viewMode === 'list') {
              // Custom list card styling
              return (
                <div
                  key={p.id}
                  id={`product-card-${p.id}`}
                  onClick={() => onSelectProduct?.(p.id)}
                  className={`bg-white dark:bg-[#0c0c0c] border border-neutral-200 dark:border-white/10 rounded-2xl p-4 flex flex-col md:flex-row gap-4 hover:shadow-lg dark:hover:shadow-indigo-500/5 transition-all text-left group ${onSelectProduct ? 'cursor-pointer' : ''}`}
                >
                  {/* Image Block */}
                  <div className="w-full md:w-44 aspect-[4/5] md:aspect-square rounded-xl bg-neutral-100 dark:bg-neutral-900 overflow-hidden relative flex-shrink-0">
                    <img
                      src={p.images[0]}
                      alt={p.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {p.discount > 0 && (
                      <div className="absolute top-2 left-2 z-10">
                        <span className="bg-emerald-500 text-white font-mono font-bold text-[8px] px-1.5 py-0.5 rounded uppercase">
                          {p.discount}% OFF
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Info block */}
                  <div className="flex-grow flex flex-col justify-between space-y-3 md:space-y-0">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] font-mono font-bold text-neutral-400 uppercase tracking-widest">{p.brand}</span>
                        <div className="flex items-center gap-1 text-[10px] text-amber-500 font-bold">
                          <span className="font-mono">★</span>
                          <span>{p.rating}</span>
                        </div>
                      </div>
                      <h3 className="text-sm font-bold text-neutral-800 dark:text-white uppercase tracking-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors mt-0.5">
                        {p.title}
                      </h3>
                      <p className="text-[11px] text-neutral-500 dark:text-white/40 leading-relaxed font-light mt-1.5 max-w-xl">
                        {p.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-neutral-100 dark:border-white/5">
                      <div className="flex items-baseline gap-2 font-mono">
                        <span className="text-sm font-black text-indigo-600 dark:text-indigo-400">₹{p.price}</span>
                        <span className="text-xs text-neutral-400 line-through">₹{p.originalPrice}</span>
                      </div>

                      {/* Best Deal platform link */}
                      {p.offers[0] && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            if (onSelectProduct) {
                              onSelectProduct(p.id);
                            } else {
                              onLogEvent?.(`Redirecting to ${p.offers[0].platform} with code CAMPUSFITS100. Rate: ₹${p.offers[0].price}.`);
                              window.open('#', '_blank', 'noopener,noreferrer');
                            }
                          }}
                          className="px-3 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 text-indigo-600 dark:text-indigo-400 font-mono text-[10px] font-bold uppercase hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-500 dark:hover:text-white transition-all cursor-pointer"
                        >
                          Grab deal on {p.offers[0].platform}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            }

            // Default standard Grid Card with all hover animations and spec drawer details
            return (
              <ProductCard
                key={p.id}
                product={p}
                onLogEvent={onLogEvent}
                onSelect={onSelectProduct}
              />
            );
          })}
        </div>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && !isLoading && (
        <div
          id="catalog-pagination"
          className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white dark:bg-[#0c0c0c] border border-neutral-200 dark:border-white/10 rounded-2xl p-4 font-mono text-xs"
        >
          {/* Previous Action */}
          <button
            id="btn-pagination-prev"
            disabled={currentPage === 1}
            onClick={() => handlePageChange(currentPage - 1)}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl border border-neutral-200 dark:border-white/10 text-neutral-600 dark:text-white/60 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-500/20 disabled:opacity-40 disabled:pointer-events-none cursor-pointer select-none font-bold uppercase text-[10px] tracking-wider"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Prev</span>
          </button>

          {/* Page Indicators */}
          <div className="flex items-center gap-1.5">
            {Array.from({ length: totalPages }).map((_, idx) => {
              const pageNum = idx + 1;
              const isCurrent = currentPage === pageNum;
              return (
                <button
                  key={pageNum}
                  id={`btn-page-${pageNum}`}
                  onClick={() => handlePageChange(pageNum)}
                  className={`h-8 w-8 rounded-xl font-bold transition-all text-center cursor-pointer flex items-center justify-center ${
                    isCurrent
                      ? 'bg-indigo-600 text-white shadow-sm scale-110'
                      : 'text-neutral-500 dark:text-white/40 hover:text-indigo-500 dark:hover:text-indigo-400 bg-neutral-50 dark:bg-white/2 border border-neutral-200 dark:border-white/5'
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}
          </div>

          {/* Next Action */}
          <button
            id="btn-pagination-next"
            disabled={currentPage === totalPages}
            onClick={() => handlePageChange(currentPage + 1)}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl border border-neutral-200 dark:border-white/10 text-neutral-600 dark:text-white/60 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-500/20 disabled:opacity-40 disabled:pointer-events-none cursor-pointer select-none font-bold uppercase text-[10px] tracking-wider"
          >
            <span>Next</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
