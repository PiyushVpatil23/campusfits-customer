import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, X, SlidersHorizontal, Grid, List, Sparkles, Trash2, 
  Clock, TrendingUp, RefreshCw, Star, ArrowUpRight, ArrowDownUp, 
  ChevronRight, AlertCircle, ShoppingBag, Filter, AlertTriangle
} from 'lucide-react';
import { Product, ProductCategory, ProductFilter } from '../../types';
import { MOCK_PRODUCTS } from '../../api/services/products';
import { useProducts } from '../../hooks/useProducts';
import { ProductBadge } from './ProductBadge';
import { CollectionBanner } from './CollectionBanner';
import { CategoryCards } from './CategoryCards';
import { BrandCards } from './BrandCards';

interface SearchPageProps {
  onSelectProduct: (id: string) => void;
  onLogEvent?: (log: string) => void;
}

const POPULAR_SEARCHES = [
  { term: 'Vintage Boxy', tag: 'Trending' },
  { term: 'Heavyweight', tag: '240 GSM' },
  { term: 'Cargos', tag: 'Classic' },
  { term: 'UK 9', tag: 'SneakerHead' },
  { term: 'Aesthetic Accents', tag: 'Style Fav' },
  { term: 'Suede Skate', tag: 'Retro' }
];

const BRANDS = [
  'All',
  'Myntra High Street',
  'AJIO Club',
  'SneakerHead India',
  'CampusWear Co.',
  'Aesthetic Accents',
  'Burger Bae',
  'Souled Store',
  'Comet India'
];

const CATEGORIES: ProductCategory[] = ['All', 'Tees', 'Sneakers', 'Cargos', 'Accessories', 'Outerwear'];

const SIZES = ['S', 'M', 'L', 'XL', '28', '30', '32', '34', 'UK 7', 'UK 8', 'UK 9', 'UK 10'];

const COLORS = [
  { value: '#2e2e2e', name: 'Charcoal' },
  { value: '#ffffff', name: 'White' },
  { value: '#cbd5e1', name: 'Silver' },
  { value: '#1c251d', name: 'Olive' },
  { value: '#4b5563', name: 'Gray' },
  { value: '#78350f', name: 'Brown' },
  { value: '#0f172a', name: 'Navy' },
  { value: '#dc2626', name: 'Red' },
];

export const SearchPage = ({ onSelectProduct, onLogEvent }: SearchPageProps) => {
  // --- CORE SEARCH & FILTERS STATE ---
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('All');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [priceRange, setPriceRange] = useState<[number, number]>([100, 3000]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'price-low-high' | 'price-high-low' | 'discount' | 'rating'>('discount');
  
  // Extra toggle tags
  const [isTrendingOnly, setIsTrendingOnly] = useState(false);
  const [isEssentialOnly, setIsEssentialOnly] = useState(false);
  const [isOversizedOnly, setIsOversizedOnly] = useState(false);

  // --- UI STATES ---
  const [isSuggestionsOpen, setIsSuggestionsOpen] = useState(false);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isLoading, setIsLoading] = useState(false);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);

  // --- LOCAL STORAGE HISTORY LOADING ---
  useEffect(() => {
    const saved = localStorage.getItem('campus_search_history_v2');
    if (saved) {
      try {
        setSearchHistory(JSON.parse(saved));
      } catch {
        setSearchHistory([]);
      }
    } else {
      // Seed initial history for stunning look
      const initial = ['Vintage Wash', 'Tactical Cargos', 'Low-Top Suedes'];
      setSearchHistory(initial);
      localStorage.setItem('campus_search_history_v2', JSON.stringify(initial));
    }
  }, []);

  // Save history helper
  const addSearchToHistory = (query: string) => {
    const trimmed = query.trim();
    if (!trimmed) return;
    const filtered = [trimmed, ...searchHistory.filter(h => h.toLowerCase() !== trimmed.toLowerCase())].slice(0, 6);
    setSearchHistory(filtered);
    localStorage.setItem('campus_search_history_v2', JSON.stringify(filtered));
  };

  const removeHistoryItem = (e: React.MouseEvent, item: string) => {
    e.stopPropagation();
    const updated = searchHistory.filter(h => h !== item);
    setSearchHistory(updated);
    localStorage.setItem('campus_search_history_v2', JSON.stringify(updated));
    onLogEvent?.(`Deleted search history tag: "${item}"`);
  };

  const clearHistory = () => {
    setSearchHistory([]);
    localStorage.removeItem('campus_search_history_v2');
    onLogEvent?.('Cleared student search query logs.');
  };

  // --- TRIGGER LOADING SIMULATION FOR PREMIUM USER FEEL ---
  const triggerLoading = () => {
    setIsLoading(true);
    const delay = setTimeout(() => {
      setIsLoading(false);
    }, 450);
    return () => clearTimeout(delay);
  };

  // Trigger loading when query or critical filters adjust
  useEffect(() => {
    triggerLoading();
  }, [searchQuery, selectedCategory, selectedBrand, priceRange, selectedSizes, selectedColors, sortBy, isTrendingOnly, isEssentialOnly, isOversizedOnly]);

  // --- AUTOCOMPLETE SUGGESTIONS INDEX ---
  const filteredSuggestions = useMemo(() => {
    if (!searchQuery) return [];
    const lower = searchQuery.toLowerCase();
    
    // Gather distinct brands, categories, and titles matching search term
    const matches: string[] = [];
    MOCK_PRODUCTS.forEach(p => {
      if (p.title.toLowerCase().includes(lower) && !matches.includes(p.title)) {
        matches.push(p.title);
      }
      if (p.brand.toLowerCase().includes(lower) && !matches.includes(p.brand)) {
        matches.push(p.brand);
      }
    });
    return matches.slice(0, 5);
  }, [searchQuery]);

  // --- FILTER & SORT MECHANICS BACKEND INTEGRATION ---
  const apiFilters = useMemo(() => {
    return {
      category: selectedCategory,
      brand: selectedBrand,
      searchQuery: searchQuery,
      minPrice: priceRange[0],
      maxPrice: priceRange[1],
      sortBy: sortBy === 'price-low-high' ? 'price-low-high' : sortBy === 'price-high-low' ? 'price-high-low' : sortBy,
      isTrendingOnly: isTrendingOnly || undefined,
      isEssentialOnly: isEssentialOnly || undefined,
      isOversizedOnly: isOversizedOnly || undefined,
      sizes: selectedSizes.length > 0 ? selectedSizes.join(',') : undefined,
      colors: selectedColors.length > 0 ? selectedColors.join(',') : undefined,
    } as any;
  }, [
    selectedCategory, selectedBrand, searchQuery, priceRange, sortBy,
    isTrendingOnly, isEssentialOnly, isOversizedOnly, selectedSizes, selectedColors
  ]);

  const { 
    data: fetchedProducts = [], 
    isLoading: isQueryLoading, 
    isError, 
    error, 
    refetch 
  } = useProducts(apiFilters);

  // Combine UI fake feedback delays (if any) and active React Query fetching
  const isProductsLoading = isLoading || isQueryLoading;

  const filteredProducts = fetchedProducts;

  // Handle perform action
  const handlePerformSearch = (term: string) => {
    setSearchQuery(term);
    addSearchToHistory(term);
    setIsSuggestionsOpen(false);
    onLogEvent?.(`Executed search index for: "${term}"`);
  };

  // Reset Filters Helper
  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSelectedBrand('All');
    setPriceRange([100, 3000]);
    setSelectedSizes([]);
    setSelectedColors([]);
    setIsTrendingOnly(false);
    setIsEssentialOnly(false);
    setIsOversizedOnly(false);
    setSortBy('discount');
    setSearchQuery('');
    onLogEvent?.('Reset all filters and search query fields to default.');
  };

  const handleSelectCollection = (categories: ProductCategory[], brand?: string, priceLimit?: number, query?: string) => {
    // 1. Reset all existing parameters to clear state collisions
    setSelectedCategory('All');
    setSelectedBrand('All');
    setPriceRange([100, 3000]);
    setSelectedSizes([]);
    setSelectedColors([]);
    setIsTrendingOnly(false);
    setIsEssentialOnly(false);
    setIsOversizedOnly(false);
    setSortBy('discount');
    
    // 2. Apply chosen curated parameters
    if (categories && categories.length > 0) {
      setSelectedCategory(categories[0]);
    }
    if (brand) {
      setSelectedBrand(brand);
    }
    if (priceLimit) {
      setPriceRange([100, priceLimit]);
    }
    if (query) {
      setSearchQuery(query);
    }
    onLogEvent?.(`Curated Collection applied successfully: "${query || 'Curated'}"`);
  };

  // Number of active filters count
  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (selectedCategory !== 'All') count++;
    if (selectedBrand !== 'All') count++;
    if (priceRange[0] > 100 || priceRange[1] < 3000) count++;
    if (selectedSizes.length > 0) count++;
    if (selectedColors.length > 0) count++;
    if (isTrendingOnly) count++;
    if (isEssentialOnly) count++;
    if (isOversizedOnly) count++;
    return count;
  }, [
    selectedCategory, selectedBrand, priceRange, 
    selectedSizes, selectedColors, isTrendingOnly, 
    isEssentialOnly, isOversizedOnly
  ]);

  return (
    <div id="student-search-hub" className="space-y-8 text-left py-4">
      
      {/* 1. Header Banner */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 px-3 py-1.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Real-time Live Scraping Index</span>
        </div>
        <h2 className="text-2xl font-black tracking-tight text-neutral-900 dark:text-white uppercase italic">
          Campus Outfit Search Hub
        </h2>
        <p className="text-xs text-neutral-500 dark:text-white/40 leading-relaxed max-w-2xl font-light">
          Search, filter, and compare dynamic high-street fits. Fetches the lowest student rates across AJIO, Myntra, Comet, and Souled Store instantly.
        </p>
      </div>

      {/* CURATED DISCOVER DASHBOARD */}
      <div className="space-y-8 border-b border-neutral-150 dark:border-white/5 pb-8">
        {/* Collection Banner Section */}
        <CollectionBanner 
          onSelectCollection={handleSelectCollection}
          onLogEvent={onLogEvent}
        />

        {/* Category Cards Section */}
        <CategoryCards 
          selectedCategory={selectedCategory}
          onSelectCategory={(cat) => {
            setSelectedCategory(cat);
            // Scroll to catalog grid for immediate visibility
            const el = document.getElementById('main-search-bar-block');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
          onLogEvent={onLogEvent}
        />

        {/* Brand Cards Section */}
        <BrandCards 
          selectedBrand={selectedBrand}
          onSelectBrand={(brand) => {
            setSelectedBrand(brand);
            // Scroll to catalog grid for immediate visibility
            const el = document.getElementById('main-search-bar-block');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
          onLogEvent={onLogEvent}
        />
      </div>

      {/* 2. MAIN SEARCH MATRIX INPUT FIELD */}
      <div className="relative" id="main-search-bar-block">
        <div className="flex gap-2">
          
          {/* Main Input Element */}
          <div className="relative flex-grow">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400 dark:text-white/20" />
            <input
              id="search-input-field"
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setIsSuggestionsOpen(true);
              }}
              onFocus={() => setIsSuggestionsOpen(true)}
              placeholder="Search by oversized tees, cargos, UK 10 sneakers, retro jackets..."
              className="w-full h-13 pl-12 pr-10 bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 rounded-2xl text-sm text-neutral-800 dark:text-white font-medium focus:border-indigo-500 focus:outline-none transition-all placeholder:text-neutral-400 dark:placeholder:text-white/20 shadow-sm"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handlePerformSearch(searchQuery);
                }
              }}
            />
            {searchQuery && (
              <button
                id="btn-clear-main-search"
                onClick={() => {
                  setSearchQuery('');
                  onLogEvent?.('Cleared current search query input.');
                }}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-neutral-400 dark:text-white/30 hover:text-neutral-600 dark:hover:text-white/80 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Filters toggle drawer trigger button */}
          <button
            id="btn-toggle-filter-drawer"
            onClick={() => {
              setIsFilterDrawerOpen(true);
              onLogEvent?.('Triggered Filter Drawer toggle overlay.');
            }}
            className="px-4 h-13 rounded-2xl bg-white dark:bg-[#0c0c0c] border border-neutral-200 dark:border-white/10 text-neutral-700 dark:text-white/80 font-mono text-xs font-bold uppercase hover:bg-neutral-50 dark:hover:bg-white/5 transition-all flex items-center gap-2 cursor-pointer shadow-sm relative active:scale-95"
          >
            <Filter className="w-4 h-4 text-indigo-500" />
            <span className="hidden sm:inline">Filters</span>
            {activeFiltersCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center text-[10px] font-mono font-bold animate-pulse">
                {activeFiltersCount}
              </span>
            )}
          </button>
        </div>

        {/* SEARCH SUGGESTIONS & AUTOCOMPLETE DROPDOWN */}
        <AnimatePresence>
          {isSuggestionsOpen && (searchQuery || searchHistory.length > 0) && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.15 }}
              id="search-suggestions-dropdown"
              className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-[#0c0c0c] border border-neutral-200 dark:border-white/10 rounded-2xl shadow-xl overflow-hidden z-50 p-4 max-h-[380px] overflow-y-auto"
            >
              <div className="flex justify-between items-center pb-2 mb-3 border-b border-neutral-100 dark:border-white/5">
                <span className="text-[9px] font-mono font-bold text-neutral-400 uppercase tracking-widest">
                  {searchQuery ? 'Live suggestions index' : 'Recent student activity'}
                </span>
                <button
                  onClick={() => setIsSuggestionsOpen(false)}
                  className="text-[10px] font-mono text-neutral-400 hover:text-indigo-500 font-bold uppercase cursor-pointer"
                >
                  Close [esc]
                </button>
              </div>

              {/* If typing: Matching autocomplete recommendations */}
              {searchQuery ? (
                <div className="space-y-1">
                  {filteredSuggestions.length > 0 ? (
                    filteredSuggestions.map((term) => (
                      <button
                        key={term}
                        id={`suggestion-item-${term.replace(/\s+/g, '-')}`}
                        onClick={() => handlePerformSearch(term)}
                        className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-neutral-50 dark:hover:bg-white/2 text-xs text-neutral-700 dark:text-white/80 hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer flex items-center justify-between group transition-colors"
                      >
                        <div className="flex items-center gap-2.5">
                          <Search className="w-3.5 h-3.5 text-neutral-400 dark:text-white/20 group-hover:text-indigo-500" />
                          <span>{term}</span>
                        </div>
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-all text-indigo-500" />
                      </button>
                    ))
                  ) : (
                    <div className="py-4 text-center text-xs text-neutral-400">
                      No literal matches for "{searchQuery}". Hit enter to search anyway.
                    </div>
                  )}
                </div>
              ) : (
                /* Search History */
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-mono text-neutral-400 uppercase">History logs</span>
                    {searchHistory.length > 0 && (
                      <button
                        onClick={clearHistory}
                        className="text-[9px] font-mono text-red-500 hover:underline uppercase cursor-pointer"
                      >
                        Clear logs
                      </button>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {searchHistory.map((item) => (
                      <div
                        key={item}
                        onClick={() => handlePerformSearch(item)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-neutral-50 dark:bg-white/2 hover:bg-indigo-500/10 hover:text-indigo-500 text-xs text-neutral-600 dark:text-white/70 cursor-pointer transition-colors border border-neutral-150 dark:border-white/5"
                      >
                        <Clock className="w-3 h-3 text-neutral-400" />
                        <span>{item}</span>
                        <button
                          onClick={(e) => removeHistoryItem(e, item)}
                          className="p-0.5 rounded-full hover:bg-red-500/20 text-neutral-400 hover:text-red-500"
                        >
                          <X className="w-2.5 h-2.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 3. POPULAR HOT SEARCHES CAROUSEL */}
      <div id="popular-searches-row" className="space-y-3">
        <div className="flex items-center gap-1.5">
          <TrendingUp className="w-4 h-4 text-indigo-500" />
          <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 dark:text-white/30 font-bold block">
            Popular Quick Hits
          </span>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {POPULAR_SEARCHES.map((item) => (
            <button
              key={item.term}
              id={`popular-hit-${item.term.replace(/\s+/g, '-')}`}
              onClick={() => {
                handlePerformSearch(item.term);
                onLogEvent?.(`Instant search trigger for hot tag: "${item.term}"`);
              }}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white dark:bg-[#0c0c0c] hover:bg-neutral-50 dark:hover:bg-white/5 border border-neutral-200 dark:border-white/10 hover:border-indigo-500/50 text-xs text-neutral-700 dark:text-white/80 cursor-pointer transition-all active:scale-95 shadow-sm font-medium"
            >
              <span>{item.term}</span>
              <span className="text-[8px] font-mono text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded uppercase font-bold">
                {item.tag}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 4. RESULTS ACTIONS BAR (Switch layout, product count, sort) */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-4 border-t border-neutral-150 dark:border-white/5">
        
        {/* Results Counter */}
        <div className="font-mono text-xs text-neutral-500 dark:text-white/40">
          Showing <span className="font-black text-indigo-500">{filteredProducts.length}</span> verified fits matching current parameters
        </div>

        {/* Layout Mode & Sorting Dropdowns */}
        <div className="flex items-center gap-3 justify-between sm:justify-end">
          
          {/* Grid vs List Toggles */}
          <div className="flex items-center border border-neutral-200 dark:border-white/10 rounded-xl overflow-hidden bg-neutral-50 dark:bg-neutral-900 p-0.5">
            <button
              id="btn-layout-grid"
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg cursor-pointer transition-colors ${
                viewMode === 'grid' 
                  ? 'bg-white dark:bg-[#0c0c0c] text-indigo-600 dark:text-indigo-400 shadow-sm' 
                  : 'text-neutral-400 hover:text-neutral-600 dark:hover:text-white/60'
              }`}
              title="Grid View"
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              id="btn-layout-list"
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-lg cursor-pointer transition-colors ${
                viewMode === 'list' 
                  ? 'bg-white dark:bg-[#0c0c0c] text-indigo-600 dark:text-indigo-400 shadow-sm' 
                  : 'text-neutral-400 hover:text-neutral-600 dark:hover:text-white/60'
              }`}
              title="Detailed Row List View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Sorting Dropdown */}
          <div className="flex items-center gap-1.5">
            <ArrowDownUp className="w-3.5 h-3.5 text-neutral-400" />
            <select
              id="search-sorting-dropdown"
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value as any);
                onLogEvent?.(`Updated search sorting option to: "${e.target.value}"`);
              }}
              className="bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 rounded-xl px-2.5 py-1.5 text-xs text-neutral-700 dark:text-white/80 font-mono font-bold focus:outline-none focus:border-indigo-500 cursor-pointer"
            >
              <option value="discount">⚡ Highest Discount</option>
              <option value="price-low-high">₹ Price: Low to High</option>
              <option value="price-high-low">₹ Price: High to Low</option>
              <option value="rating">★ Student Rating</option>
            </select>
          </div>

        </div>

      </div>

      {/* 5. SEARCH RESULTS MAIN AREA */}
      <div id="search-results-section" className="relative min-h-[300px]">
        <AnimatePresence mode="wait">
          {isError ? (
            /* ERROR RESILIENT RECOVERY UI */
            <motion.div
              key="error-recovery"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="py-16 text-center max-w-md mx-auto space-y-4"
            >
              <div className="w-16 h-16 rounded-2xl bg-rose-500/15 border border-rose-500/30 text-rose-500 mx-auto flex items-center justify-center">
                <AlertTriangle className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h3 className="font-mono text-xs font-bold text-neutral-800 dark:text-white uppercase tracking-widest">
                  Active Connection Exception
                </h3>
                <p className="text-xs text-neutral-500 dark:text-white/40 italic leading-relaxed">
                  {error instanceof Error ? error.message : "Failed to load scrapers. Please check your system connection."}
                </p>
              </div>
              <button
                onClick={() => {
                  onLogEvent?.("Re-querying backend catalog scraper index...");
                  refetch();
                }}
                className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer shadow-md"
              >
                <RefreshCw className="w-3.5 h-3.5 animate-spin-once" />
                <span>Retry Scrapers</span>
              </button>
            </motion.div>
          ) : isProductsLoading ? (
            
            /* SKELETON LOADING STATE */
            <motion.div
              key="loading-skeletons"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className={viewMode === 'grid' ? "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6" : "space-y-4"}
            >
              {Array.from({ length: 6 }).map((_, i) => (
                <div 
                  key={i} 
                  className={`bg-white dark:bg-[#0c0c0c] border border-neutral-200 dark:border-white/5 rounded-3xl p-4 animate-pulse ${
                    viewMode === 'grid' ? 'space-y-4 h-[380px]' : 'flex gap-4 h-36 items-center'
                  }`}
                >
                  <div className={`bg-neutral-100 dark:bg-neutral-900 rounded-2xl ${
                    viewMode === 'grid' ? 'aspect-[4/5] w-full' : 'w-28 h-28 flex-shrink-0'
                  }`} />
                  <div className="flex-grow space-y-3 text-left">
                    <div className="h-2.5 bg-neutral-100 dark:bg-neutral-900 rounded w-16" />
                    <div className="h-4 bg-neutral-100 dark:bg-neutral-900 rounded w-3/4" />
                    <div className="h-3 bg-neutral-100 dark:bg-neutral-900 rounded w-1/2" />
                    <div className="flex justify-between items-center pt-2">
                      <div className="h-5 bg-neutral-100 dark:bg-neutral-900 rounded w-14" />
                      <div className="h-4 bg-neutral-100 dark:bg-neutral-900 rounded w-10" />
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>

          ) : filteredProducts.length > 0 ? (
            
            /* DYNAMIC RESULTS LIST GRID */
            <motion.div
              key="actual-results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className={viewMode === 'grid' ? "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6" : "space-y-4"}
            >
              {filteredProducts.map((p, idx) => (
                <motion.div
                  key={p.id}
                  id={`search-card-${p.id}`}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(idx * 0.04, 0.3), duration: 0.25 }}
                  onClick={() => onSelectProduct(p.id)}
                  className={`group relative bg-white dark:bg-[#0c0c0c] border border-neutral-200 dark:border-white/10 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:border-neutral-300 dark:hover:border-white/20 transition-all flex text-left cursor-pointer ${
                    viewMode === 'grid' ? 'flex-col h-[390px]' : 'flex-row p-4 gap-4 items-center h-auto sm:h-36'
                  }`}
                >
                  {/* Image area */}
                  <div className={`relative overflow-hidden bg-neutral-150 dark:bg-neutral-900 flex-shrink-0 ${
                    viewMode === 'grid' ? 'aspect-[4/5] w-full' : 'aspect-square w-20 sm:w-28 rounded-2xl'
                  }`}>
                    <img 
                      src={p.images[0]} 
                      alt={p.title} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    
                    {/* Floating Badges (Only in grid view) */}
                    {viewMode === 'grid' && (
                      <div className="absolute top-3 left-3 flex flex-col gap-1 z-10">
                        {p.discount > 0 && (
                          <ProductBadge type="discount" value={p.discount} />
                        )}
                        {p.isTrending && (
                          <ProductBadge type="trending" />
                        )}
                      </div>
                    )}
                  </div>

                  {/* Metadata area */}
                  <div className="p-4 flex-grow flex flex-col justify-between h-full min-w-0">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="block text-[8px] font-mono text-neutral-400 dark:text-white/30 uppercase tracking-widest font-black truncate">
                          {p.brand}
                        </span>
                        
                        <div className="flex items-center gap-1 font-mono text-[9px] text-amber-500 font-bold bg-amber-500/10 px-1.5 py-0.2 rounded flex-shrink-0">
                          <span>★</span>
                          <span>{p.rating}</span>
                        </div>
                      </div>

                      <h4 className="text-xs sm:text-sm font-bold text-neutral-800 dark:text-white uppercase tracking-tight line-clamp-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {p.title}
                      </h4>

                      <p className="text-[10px] text-neutral-400 dark:text-white/40 line-clamp-2 leading-relaxed">
                        {p.description}
                      </p>

                      {/* Quick swatches row */}
                      <div className="flex items-center gap-1.5 pt-1">
                        {p.colors.slice(0, 3).map((col) => (
                          <span 
                            key={col} 
                            className="w-2 h-2 rounded-full border border-neutral-300 dark:border-white/10" 
                            style={{ backgroundColor: col }}
                          />
                        ))}
                        {p.colors.length > 3 && (
                          <span className="text-[7px] font-mono text-neutral-400">+{p.colors.length - 3}</span>
                        )}
                      </div>
                    </div>

                    {/* Footer Row */}
                    <div className="flex items-center justify-between gap-2 pt-3 border-t border-neutral-100 dark:border-white/5 mt-3">
                      <div>
                        <span className="block text-[7px] font-mono text-neutral-400 uppercase tracking-widest leading-none">Best Rate</span>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-sm font-mono font-black text-indigo-600 dark:text-indigo-400">₹{p.price}</span>
                          <span className="text-[9px] font-mono text-neutral-400 line-through">₹{p.originalPrice}</span>
                        </div>
                      </div>

                      {/* Quick Store Indicator Tag */}
                      <span className="text-[8px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
                        <span>{p.offers[0]?.platform || 'Myntra'}</span>
                        <ChevronRight className="w-2 h-2" />
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

          ) : (
            
            /* CREATIVE EMPTY STATES RECOVERY */
            <motion.div
              key="empty-state"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              id="empty-results-fallback"
              className="flex flex-col items-center justify-center py-14 px-4 bg-neutral-50 dark:bg-[#0c0c0c]/30 rounded-3xl border border-neutral-200 dark:border-white/5 text-center space-y-4"
            >
              <div className="w-12 h-12 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-500 animate-bounce">
                <AlertCircle className="w-6 h-6" />
              </div>
              
              <div className="space-y-1 max-w-md">
                <h3 className="text-sm font-bold font-mono text-neutral-800 dark:text-white uppercase tracking-wider">
                  No Campus Fits Match Filters
                </h3>
                <p className="text-xs text-neutral-400 dark:text-white/30 leading-relaxed font-sans">
                  The strict combination of categories, brand choices, and price limits yielded zero matches. Clear filters to return to the broad high-street catalog!
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 pt-2">
                <button
                  id="btn-empty-reset"
                  onClick={handleResetFilters}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-mono text-xs font-bold uppercase rounded-xl shadow-sm cursor-pointer transition-all active:scale-95 flex items-center justify-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Reset All Filters</span>
                </button>
                <button
                  id="btn-recovery-popular"
                  onClick={() => handlePerformSearch('Vintage')}
                  className="px-4 py-2 bg-white dark:bg-[#0c0c0c] border border-neutral-200 dark:border-white/10 text-neutral-700 dark:text-white/80 hover:bg-neutral-50 dark:hover:bg-white/5 font-mono text-xs font-bold uppercase rounded-xl cursor-pointer transition-all active:scale-95"
                >
                  Try "Vintage"
                </button>
              </div>
            </motion.div>

          )}
        </AnimatePresence>
      </div>

      {/* 6. SLIDE OVER INTERACTIVE FILTER DRAWER */}
      <AnimatePresence>
        {isFilterDrawerOpen && (
          <>
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFilterDrawerOpen(false)}
              className="fixed inset-0 bg-black z-50 cursor-pointer"
            />

            {/* Sliding Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              id="filter-drawer-panel"
              className="fixed top-0 right-0 bottom-0 w-full sm:w-[420px] bg-white dark:bg-[#0c0c0c] border-l border-neutral-200 dark:border-white/10 shadow-2xl z-50 p-6 flex flex-col justify-between overflow-y-auto"
            >
              <div className="space-y-6">
                
                {/* Header Row */}
                <div className="flex items-center justify-between pb-4 border-b border-neutral-150 dark:border-white/5">
                  <div className="flex items-center gap-2">
                    <SlidersHorizontal className="w-4 h-4 text-indigo-500" />
                    <h3 className="text-sm font-bold font-mono uppercase tracking-wider text-neutral-800 dark:text-white">
                      Filter Parameters
                    </h3>
                  </div>
                  <button
                    id="btn-close-filter-drawer"
                    onClick={() => setIsFilterDrawerOpen(false)}
                    className="p-1 rounded-lg hover:bg-neutral-50 dark:hover:bg-white/5 text-neutral-400 hover:text-neutral-700 dark:hover:text-white transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Categories */}
                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 font-bold block">
                    Product Category
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {CATEGORIES.map((cat) => {
                      const isSel = selectedCategory === cat;
                      return (
                        <button
                          key={cat}
                          id={`filter-cat-${cat}`}
                          onClick={() => {
                            setSelectedCategory(cat);
                            onLogEvent?.(`Selected category filter: "${cat}"`);
                          }}
                          className={`px-3 py-1.5 rounded-xl border font-mono text-[11px] font-bold uppercase cursor-pointer transition-all ${
                            isSel
                              ? 'bg-indigo-600 text-white border-indigo-500 shadow-sm'
                              : 'bg-neutral-50 dark:bg-white/2 border-neutral-200 dark:border-white/5 text-neutral-600 dark:text-white/60 hover:bg-neutral-100 dark:hover:bg-white/5'
                          }`}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Brands Selection dropdown */}
                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 font-bold block">
                    Brand Source
                  </span>
                  <select
                    id="filter-brand-select"
                    value={selectedBrand}
                    onChange={(e) => {
                      setSelectedBrand(e.target.value);
                      onLogEvent?.(`Selected brand source filter: "${e.target.value}"`);
                    }}
                    className="w-full bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 rounded-xl px-3 py-2.5 text-xs text-neutral-700 dark:text-white/80 font-mono font-bold focus:outline-none focus:border-indigo-500 cursor-pointer"
                  >
                    {BRANDS.map(br => (
                      <option key={br} value={br}>{br}</option>
                    ))}
                  </select>
                </div>

                {/* Price range with high-fidelity outputs */}
                <div className="space-y-3">
                  <div className="flex justify-between items-baseline">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 font-bold">
                      Price Limit (INR)
                    </span>
                    <span className="text-xs font-mono font-bold text-indigo-500">
                      ₹{priceRange[0]} - ₹{priceRange[1]}
                    </span>
                  </div>

                  {/* Range Slider Track */}
                  <div className="space-y-4">
                    <input
                      id="price-range-input-slider"
                      type="range"
                      min="100"
                      max="3000"
                      step="50"
                      value={priceRange[1]}
                      onChange={(e) => {
                        const val = parseInt(e.target.value);
                        setPriceRange([priceRange[0], val]);
                      }}
                      className="w-full h-1.5 bg-neutral-100 dark:bg-white/10 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                    />
                    
                    <div className="flex gap-2">
                      <div className="flex-1">
                        <span className="block text-[8px] font-mono text-neutral-400 uppercase">Min</span>
                        <input 
                          type="number" 
                          value={priceRange[0]} 
                          onChange={(e) => setPriceRange([Math.max(100, parseInt(e.target.value) || 100), priceRange[1]])}
                          className="w-full bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-white/5 rounded-lg px-2.5 py-1.5 text-xs font-mono"
                        />
                      </div>
                      <div className="flex-1">
                        <span className="block text-[8px] font-mono text-neutral-400 uppercase">Max</span>
                        <input 
                          type="number" 
                          value={priceRange[1]} 
                          onChange={(e) => setPriceRange([priceRange[0], Math.min(3000, parseInt(e.target.value) || 3000)])}
                          className="w-full bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-white/5 rounded-lg px-2.5 py-1.5 text-xs font-mono"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Sizes selection */}
                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 font-bold block">
                    Sizes
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {SIZES.map((size) => {
                      const isSel = selectedSizes.includes(size);
                      return (
                        <button
                          key={size}
                          id={`filter-size-${size}`}
                          onClick={() => {
                            const updated = isSel 
                              ? selectedSizes.filter(s => s !== size)
                              : [...selectedSizes, size];
                            setSelectedSizes(updated);
                            onLogEvent?.(`Toggled size filter: "${size}"`);
                          }}
                          className={`w-10 h-10 rounded-xl border font-mono text-xs font-bold uppercase cursor-pointer transition-all flex items-center justify-center ${
                            isSel
                              ? 'bg-indigo-600 text-white border-indigo-500 shadow-sm'
                              : 'bg-neutral-50 dark:bg-white/2 border-neutral-200 dark:border-white/5 text-neutral-600 dark:text-white/60 hover:bg-neutral-100'
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Colors swatches selection */}
                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 font-bold block">
                    Colors
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {COLORS.map((col) => {
                      const isSel = selectedColors.includes(col.value);
                      return (
                        <button
                          key={col.value}
                          id={`filter-color-${col.name}`}
                          onClick={() => {
                            const updated = isSel
                              ? selectedColors.filter(c => c !== col.value)
                              : [...selectedColors, col.value];
                            setSelectedColors(updated);
                            onLogEvent?.(`Toggled color filter: "${col.name}"`);
                          }}
                          className={`w-8 h-8 rounded-full border cursor-pointer relative transition-transform hover:scale-105 flex items-center justify-center ${
                            isSel 
                              ? 'border-indigo-500 ring-4 ring-indigo-500/20' 
                              : 'border-neutral-300 dark:border-white/10'
                          }`}
                          style={{ backgroundColor: col.value }}
                          title={col.name}
                        >
                          {isSel && (
                            <span className={`w-1.5 h-1.5 rounded-full ${col.value === '#ffffff' ? 'bg-black' : 'bg-white'}`} />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Extra Toggle Switched Tags */}
                <div className="space-y-3 pt-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 font-bold block">
                    Quick Attributes
                  </span>

                  <div className="space-y-2">
                    {/* Trending toggle */}
                    <label className="flex items-center justify-between p-3 rounded-xl bg-neutral-50 dark:bg-white/2 hover:bg-neutral-100 dark:hover:bg-white/5 border border-neutral-200 dark:border-white/5 cursor-pointer">
                      <span className="text-xs font-mono text-neutral-600 dark:text-white/70">🔥 Trending Only</span>
                      <input 
                        type="checkbox"
                        checked={isTrendingOnly}
                        onChange={(e) => {
                          setIsTrendingOnly(e.target.checked);
                          onLogEvent?.(`Toggled Trending parameter: ${e.target.checked}`);
                        }}
                        className="w-4 h-4 rounded border-neutral-300 text-indigo-600 focus:ring-indigo-500"
                      />
                    </label>

                    {/* Essential toggle */}
                    <label className="flex items-center justify-between p-3 rounded-xl bg-neutral-50 dark:bg-white/2 hover:bg-neutral-100 dark:hover:bg-white/5 border border-neutral-200 dark:border-white/5 cursor-pointer">
                      <span className="text-xs font-mono text-neutral-600 dark:text-white/70">🎓 Campus Essentials</span>
                      <input 
                        type="checkbox"
                        checked={isEssentialOnly}
                        onChange={(e) => {
                          setIsEssentialOnly(e.target.checked);
                          onLogEvent?.(`Toggled Campus Essentials parameter: ${e.target.checked}`);
                        }}
                        className="w-4 h-4 rounded border-neutral-300 text-indigo-600 focus:ring-indigo-500"
                      />
                    </label>

                    {/* Oversized toggle */}
                    <label className="flex items-center justify-between p-3 rounded-xl bg-neutral-50 dark:bg-white/2 hover:bg-neutral-100 dark:hover:bg-white/5 border border-neutral-200 dark:border-white/5 cursor-pointer">
                      <span className="text-xs font-mono text-neutral-600 dark:text-white/70">📐 Oversized Fits</span>
                      <input 
                        type="checkbox"
                        checked={isOversizedOnly}
                        onChange={(e) => {
                          setIsOversizedOnly(e.target.checked);
                          onLogEvent?.(`Toggled Oversized parameter: ${e.target.checked}`);
                        }}
                        className="w-4 h-4 rounded border-neutral-300 text-indigo-600 focus:ring-indigo-500"
                      />
                    </label>
                  </div>
                </div>

              </div>

              {/* Reset / Apply Actions in Drawer */}
              <div className="pt-6 border-t border-neutral-150 dark:border-white/5 grid grid-cols-2 gap-3 mt-6">
                <button
                  id="btn-drawer-reset"
                  onClick={() => {
                    handleResetFilters();
                    setIsFilterDrawerOpen(false);
                  }}
                  className="py-3 rounded-xl border border-neutral-200 dark:border-white/10 text-neutral-600 dark:text-white/80 font-mono text-xs font-bold uppercase hover:bg-neutral-50 dark:hover:bg-white/5 transition-all cursor-pointer"
                >
                  Clear All
                </button>
                <button
                  id="btn-drawer-apply"
                  onClick={() => setIsFilterDrawerOpen(false)}
                  className="py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-mono text-xs font-bold uppercase transition-all shadow-sm cursor-pointer"
                >
                  Apply Filters
                </button>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
};
