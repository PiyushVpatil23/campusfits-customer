import React, { useState, useEffect, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Terminal, Activity, Monitor, Laptop, Smartphone, HelpCircle, Heart, Star, Compass, ArrowUpRight, Shield, RefreshCw, Menu, ChevronDown, User, Layers, WifiOff } from 'lucide-react';

// Providers & Context Imports
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// Navigation components
import { Navbar } from './components/navigation/Navbar';
import { MobileNavigation } from './components/navigation/MobileNavigation';
import { SimulatorFrame } from './components/navigation/SimulatorFrame';
import { EventConsole } from './components/navigation/EventConsole';
import { Footer } from './components/layout/Footer';

// Catalog & Product components
import { useProducts } from './hooks/useProducts';
import { FiltersSidebar } from './components/product/FiltersSidebar';
import { ProductGrid } from './components/product/ProductGrid';
import { ProductCard } from './components/product/ProductCard';

// Lazy loaded page components for Code Splitting and Bundle optimization
const SearchPage = React.lazy(() => import('./components/product/SearchPage').then(module => ({ default: module.SearchPage })));
const ProductDetails = React.lazy(() => import('./components/product/ProductDetails').then(module => ({ default: module.ProductDetails })));
const AuthPortal = React.lazy(() => import('./components/auth/AuthPortal').then(module => ({ default: module.AuthPortal })));
const UserProfileView = React.lazy(() => import('./components/profile/UserProfileView').then(module => ({ default: module.UserProfileView })));

import { ProductFilter } from './types';
import { getLocalStorage, setLocalStorage } from './utils/helpers';

// Elegant skeleton loading states for suspense fallback
const ViewSkeleton = () => (
  <div className="py-12 space-y-8 animate-pulse text-left" aria-hidden="true" id="suspense-skeleton-loader">
    <div className="h-6 bg-neutral-100 dark:bg-neutral-900 rounded w-1/4" />
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
      {/* Simulated filters placeholder */}
      <div className="hidden md:block md:col-span-3 space-y-6">
        <div className="h-10 bg-neutral-100 dark:bg-neutral-900 rounded-xl" />
        <div className="h-32 bg-neutral-100 dark:bg-neutral-900 rounded-2xl" />
        <div className="h-48 bg-neutral-100 dark:bg-neutral-900 rounded-2xl" />
      </div>
      {/* Simulated grid placeholder */}
      <div className="md:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="space-y-4">
            <div className="aspect-square bg-neutral-100 dark:bg-neutral-900 rounded-[32px]" />
            <div className="space-y-2">
              <div className="h-4 bg-neutral-100 dark:bg-neutral-900 rounded w-2/3" />
              <div className="h-3 bg-neutral-100 dark:bg-neutral-900 rounded w-1/2" />
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// Initialize React QueryClient for standard data fetching
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: false,
    },
  },
});

function NavShowcaseInner() {
  const { profile, toggleWishlist, isInWishlist, activePage, setActivePage } = useAuth();
  const { theme } = useTheme();

  // Core Showcase States
  const [logs, setLogs] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchFilter, setSearchFilter] = useState<string>('');
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState<boolean>(false);
  const [activeSimulatorViewport, setActiveSimulatorViewport] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  const handleSelectProduct = (id: string | null) => {
    setSelectedProductId(id);
    if (id) {
      // Append to recently viewed
      const currentList = getLocalStorage<string[]>('campusfits_recently_viewed', []);
      const newList = [id, ...currentList.filter(item => item !== id)].slice(0, 10);
      setLocalStorage('campusfits_recently_viewed', newList);
      logEvent(`Opened product details page for: ID "${id}". Saved to recently viewed.`);
    }
  };

  // Unified dynamic catalog filters matching the requested specifications
  const [catalogFilters, setCatalogFilters] = useState<any>({
    category: 'All',
    brand: 'All',
    searchQuery: '',
    minPrice: 100,
    maxPrice: 3000,
    sortBy: 'discount',
    selectedSizes: [],
    selectedColors: [],
    isTrendingOnly: false,
    isEssentialOnly: false,
    isOversizedOnly: false,
    isEditorsPickOnly: false,
  });

  // Fetch real high-fidelity products based on active filters with React Query caching
  const { data: rawProducts = [], isLoading: isProductsLoading } = useProducts({
    category: catalogFilters.category,
    brand: catalogFilters.brand,
    searchQuery: catalogFilters.searchQuery,
    minPrice: catalogFilters.minPrice,
    maxPrice: catalogFilters.maxPrice,
    sortBy: catalogFilters.sortBy,
  });

  // Push interactions to the real-time console log index
  const logEvent = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs((prev) => [...prev, `[${timestamp}] ${message}`]);
  };

  // Offline state handler
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  useEffect(() => {
    const handleOnline = () => {
      setIsOffline(false);
      logEvent('Network connection restored. Active real-time scrapers resumed.');
    };
    const handleOffline = () => {
      setIsOffline(true);
      logEvent('Network connection lost. Switched to offline resilient backup.');
    };
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Log on initial render
  useEffect(() => {
    logEvent('High-Street Student Catalog System initialized.');
    logEvent('Connecting to Live Scraper Affiliates (AJIO, Myntra, Comet, Souled Store)...');
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-[#0a0a0a] text-neutral-800 dark:text-white flex flex-col transition-colors duration-200">
      
      {/* Offline Resilient Notification Banner */}
      <AnimatePresence>
        {isOffline && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-amber-600 text-white text-xs font-mono font-semibold flex items-center justify-center gap-2 py-2 px-4 shadow-sm z-50 shrink-0"
          >
            <WifiOff className="w-4 h-4 animate-bounce" />
            <span>Resilient Offline Mode Active — Local wishlist caching and historic logs enabled. Switched from live scrapers.</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. MAIN GLOBAL STICKY NAVBAR */}
      <Navbar
        onSearchChange={(val) => {
          setSearchFilter(val);
          setCatalogFilters((prev: any) => ({ ...prev, searchQuery: val }));
          if (val) {
            logEvent(`Navbar Search triggered filter: "${val}"`);
          }
        }}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          setCatalogFilters((prev: any) => ({ ...prev, category: cat as any }));
          logEvent(`Navbar Category filter switched to: "${cat}"`);
        }}
        onOpenMobileNav={() => {
          setIsMobileDrawerOpen(true);
          logEvent('Mobile Navigation slide drawer requested.');
        }}
        onLogEvent={logEvent}
      />

      {/* Global Mobile Drawer (Handles actual outer-window triggers) */}
      <AnimatePresence>
        {isMobileDrawerOpen && (
          <MobileNavigation
            isOpen={isMobileDrawerOpen}
            onClose={() => {
              setIsMobileDrawerOpen(false);
              logEvent('Mobile Navigation drawer dismissed.');
            }}
            onSelectCategory={(cat) => {
              setSelectedCategory(cat);
              setCatalogFilters((prev: any) => ({ ...prev, category: cat as any }));
              logEvent(`Mobile drawer category action: Selected "${cat}"`);
            }}
            onSearch={(term) => {
              setSearchFilter(term);
              setCatalogFilters((prev: any) => ({ ...prev, searchQuery: term }));
              logEvent(`Mobile drawer Search action: Filtered for "${term}"`);
            }}
            onLogEvent={logEvent}
          />
        )}
      </AnimatePresence>

      {/* 2. CORE SHOWCASE HERO ROW */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        
        {/* Aesthetic Page Header */}
        <div className="space-y-3 text-center max-w-2xl mx-auto pt-4">
          <div className="inline-flex items-center gap-1.5 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 px-3 py-1.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Design System</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-neutral-900 dark:text-white uppercase italic">
            Responsive Navigation <span className="text-indigo-500">Playground</span>
          </h1>
          <p className="text-xs text-neutral-500 dark:text-white/40 leading-relaxed font-light font-sans">
            A comprehensive visual and interactive review frame built exclusively to showcase the **Navbar**, **Mobile Navigation**, **Search Bar**, **Mega Menu**, **Theme Toggle**, and **Profile Dropdown** in real-time resolutions.
          </p>
        </div>

        {/* Viewport simulation and logs stack */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Simulator Panel (7 Columns) */}
          <div className="lg:col-span-8">
            <SimulatorFrame
              onViewportChange={(mode) => setActiveSimulatorViewport(mode)}
              onLogEvent={logEvent}
            >
              {(viewport) => {
                const isMobileSim = viewport === 'mobile';
                const isTabletSim = viewport === 'tablet';

                return (
                  <div className="flex-grow flex flex-col justify-between bg-white dark:bg-[#0a0a0a] min-h-[460px] overflow-hidden transition-colors duration-200">
                    
                    {/* Inner Simulator Header */}
                    <div className="sticky top-0 z-30 bg-white/95 dark:bg-[#0a0a0a]/95 backdrop-blur-md border-b border-neutral-200 dark:border-white/5 py-3 px-4 flex items-center justify-between gap-3">
                      
                      {/* Left: Hamburger + Logo */}
                      <div className="flex items-center gap-2">
                        {/* Always show mobile trigger in small simulated views */}
                        {(isMobileSim || isTabletSim) && (
                          <button
                            onClick={() => {
                              setIsMobileDrawerOpen(true);
                              logEvent(`Triggered Mobile Navigation Hamburger from Simulated ${viewport.toUpperCase()} view.`);
                            }}
                            className="p-1.5 rounded-lg border border-neutral-200 dark:border-white/10 hover:bg-neutral-100 dark:hover:bg-white/5 text-neutral-700 dark:text-white cursor-pointer"
                          >
                            <Menu className="w-4 h-4" />
                          </button>
                        )}
                        <span className="text-neutral-900 dark:text-white font-black text-sm tracking-tighter italic">
                          CAMPUS<span className="text-indigo-500">FITS</span>
                        </span>
                      </div>

                      {/* Middle: Simulated Categories Link (Desktop Only) */}
                      {!isMobileSim && !isTabletSim && (
                        <div className="flex gap-4">
                          <button
                            onClick={() => logEvent('Simulated: Hovered on categories trigger.')}
                            className="text-[10px] font-mono font-bold uppercase tracking-wider text-indigo-500 hover:text-indigo-600 dark:text-indigo-400 flex items-center gap-1 cursor-pointer"
                          >
                            <span>Categories Grid</span>
                            <ChevronDown className="w-3 h-3" />
                          </button>
                          <span className="text-[10px] font-mono text-neutral-400 dark:text-white/20 uppercase">#NewIn</span>
                          <span className="text-[10px] font-mono text-neutral-400 dark:text-white/20 uppercase">#BITDeals</span>
                        </div>
                      )}

                      {/* Right: Quick actions */}
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => {
                            logEvent(`Simulated ${viewport.toUpperCase()} Wishlist click.`);
                          }}
                          className="p-1.5 rounded-lg border border-neutral-200 dark:border-white/10 text-neutral-700 dark:text-white cursor-pointer hover:bg-neutral-100 dark:hover:bg-white/5 relative"
                        >
                          <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500/10" />
                          {profile && profile.wishlistIds.length > 0 && (
                            <span className="absolute -top-1 -right-1 h-3.5 w-3.5 rounded-full bg-indigo-600 text-[7px] font-mono font-bold text-white flex items-center justify-center">
                              {profile.wishlistIds.length}
                            </span>
                          )}
                        </button>

                        <button
                          onClick={() => {
                            logEvent(`Simulated ${viewport.toUpperCase()} Profile actions trigger.`);
                          }}
                          className="p-1.5 rounded-lg border border-neutral-200 dark:border-white/10 text-indigo-500 cursor-pointer hover:bg-neutral-100 dark:hover:bg-white/5"
                        >
                          <User className="w-3.5 h-3.5" />
                        </button>
                      </div>

                    </div>

                    {/* Inner Simulator Content View */}
                    <div className="p-6 flex-grow space-y-6 text-left">
                      
                      {/* Active category details */}
                      <div className="flex items-center justify-between border-b border-neutral-200 dark:border-white/5 pb-3">
                        <div>
                          <h4 className="text-[10px] font-mono font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">
                            Feed Directory / {selectedCategory}
                          </h4>
                          {searchFilter && (
                            <p className="text-xs text-neutral-400 dark:text-white/30 italic mt-0.5">
                              Filtered by search term: "{searchFilter}"
                            </p>
                          )}
                        </div>
                        <button
                          onClick={() => {
                            setSelectedCategory('All');
                            setSearchFilter('');
                            logEvent('Reset category and search filter metrics.');
                          }}
                          className="text-[9px] font-mono text-neutral-500 hover:text-neutral-800 dark:text-white/30 dark:hover:text-white cursor-pointer uppercase underline flex items-center gap-1"
                        >
                          <RefreshCw className="w-2.5 h-2.5" />
                          <span>Reset feed</span>
                        </button>
                      </div>

                      {/* List real catalog results synced with active search/categories inside simulator */}
                      {rawProducts.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {rawProducts.slice(0, isMobileSim ? 1 : 2).map((prod) => (
                            <ProductCard
                              key={prod.id}
                              product={prod}
                              onLogEvent={logEvent}
                              onSelect={handleSelectProduct}
                            />
                          ))}
                        </div>
                      ) : (
                        <div className="py-12 text-center text-xs text-neutral-400 dark:text-white/20 italic font-mono">
                          No product items match the active navigation filter terms.
                        </div>
                      )}

                      {/* Showcase of Mega Menu Grid layout diagram */}
                      {!isMobileSim && (
                        <div className="p-4 bg-indigo-500/5 border border-indigo-500/10 rounded-2xl space-y-2">
                          <div className="flex items-center gap-2">
                            <Compass className="w-4 h-4 text-indigo-500" />
                            <span className="text-[10px] font-mono font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                              Visual Architecture
                            </span>
                          </div>
                          <p className="text-[11px] text-neutral-500 dark:text-white/40 font-light leading-relaxed">
                            The **Mega Menu** maps 4 distinct catalog quadrants (Tops, Bottoms, Footwear, Accents) with direct verification tags ("260 GSM", "Best Seller"). This allows seamless high-speed student discovery.
                          </p>
                        </div>
                      )}

                    </div>

                    {/* Simulated view sub-footer */}
                    <div className="bg-neutral-50 dark:bg-white/2 border-t border-neutral-200 dark:border-white/5 py-3 px-4 text-center">
                      <span className="text-[8px] font-mono text-neutral-400 dark:text-white/30 uppercase tracking-widest">
                        CAMPUSFITS SYSTEM SIMULATOR — VERSION 2.0
                      </span>
                    </div>

                  </div>
                );
              }}
            </SimulatorFrame>
          </div>

          {/* Interactive Logs & Settings (4 Columns) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Real-time Interaction Terminal */}
            <EventConsole
              logs={logs}
              onClear={() => setLogs([])}
              onLogEvent={logEvent}
            />

            {/* Showcase Quick Checklist Card */}
            <div className="bg-white dark:bg-[#0c0c0c] border border-neutral-200 dark:border-white/10 rounded-[32px] p-6 space-y-4 text-left shadow-md">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-indigo-500" />
                <h4 className="text-xs font-bold font-mono uppercase tracking-wider text-neutral-800 dark:text-white">
                  Compliance Spec List
                </h4>
              </div>

              <div className="space-y-3">
                {[
                  { name: 'Sticky Navbar Header', ok: true },
                  { name: 'Responsive Mobile Drawer', ok: true },
                  { name: 'Search Suggestion Box', ok: true },
                  { name: 'Interactive Theme Toggle', ok: true },
                  { name: 'Profile Account Dropdown', ok: true },
                  { name: 'Multicolumn Mega Menu Grid', ok: true }
                ].map((item) => (
                  <div key={item.name} className="flex items-center justify-between text-xs py-1 border-b border-neutral-100 dark:border-white/5">
                    <span className="text-neutral-600 dark:text-white/60 font-mono text-[11px]">
                      {item.name}
                    </span>
                    <span className="text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-500">
                      Active
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

        {/* FULL PRODUCT CATALOG SECTION (SIDE-BY-SIDE SIDEBAR AND GRID) */}
        <div id="product-catalog-showcase" className="border-t border-neutral-200 dark:border-white/5 pt-12 space-y-8">
          
          <AnimatePresence mode="wait">
            <Suspense fallback={<ViewSkeleton />}>
              {activePage === 'auth' ? (
                <motion.div
                  key="auth-portal-view"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.2 }}
                >
                  <AuthPortal 
                    onSuccess={() => setActivePage('profile')}
                    onLogEvent={logEvent}
                  />
                </motion.div>
              ) : activePage === 'profile' ? (
                <motion.div
                  key="user-profile-view"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.2 }}
                >
                  <UserProfileView 
                    onSelectProduct={(id) => {
                      handleSelectProduct(id);
                      setActivePage('search');
                      setTimeout(() => {
                        const el = document.getElementById('product-catalog-showcase');
                        el?.scrollIntoView({ behavior: 'smooth' });
                      }, 200);
                    }}
                    onLogEvent={logEvent}
                    onNavigateToAuth={() => setActivePage('auth')}
                  />
                </motion.div>
              ) : selectedProductId ? (
                <motion.div
                  key="product-details-view"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                >
                  <ProductDetails
                    productId={selectedProductId}
                    onBack={() => {
                      setSelectedProductId(null);
                      const el = document.getElementById('product-catalog-showcase');
                      el?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    onSelectProduct={(id) => {
                      handleSelectProduct(id);
                      const el = document.getElementById('product-catalog-showcase');
                      el?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    onLogEvent={logEvent}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="product-catalog-grid-view"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.25 }}
                >
                  <SearchPage 
                    onSelectProduct={(id) => {
                      handleSelectProduct(id);
                      const el = document.getElementById('product-catalog-showcase');
                      el?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    onLogEvent={logEvent}
                  />
                </motion.div>
              )}
            </Suspense>
          </AnimatePresence>

        </div>

        {/* Highlight details showcasing how components were crafted */}
        <div id="wishlist-shelf" className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
          <div className="bg-neutral-50 dark:bg-white/2 border border-neutral-200 dark:border-white/5 rounded-3xl p-5 text-left space-y-2">
            <h5 className="text-xs font-mono font-bold text-neutral-900 dark:text-white uppercase tracking-wider">
              1. Theme Toggle Context
            </h5>
            <p className="text-[11px] text-neutral-500 dark:text-white/40 leading-relaxed font-light">
              Toggling switches classes on the document root element. This triggers a smooth CSS ease transition syncing background canvas layers and border colors instantaneously.
            </p>
          </div>

          <div className="bg-neutral-50 dark:bg-white/2 border border-neutral-200 dark:border-white/5 rounded-3xl p-5 text-left space-y-2">
            <h5 className="text-xs font-mono font-bold text-neutral-900 dark:text-white uppercase tracking-wider">
              2. Search Bar Suggestion Engine
            </h5>
            <p className="text-[11px] text-neutral-500 dark:text-white/40 leading-relaxed font-light">
              Listens for inputs to execute instant match matching. Includes autocomplete history index logs and trending tag selection hooks.
            </p>
          </div>

          <div className="bg-neutral-50 dark:bg-white/2 border border-neutral-200 dark:border-white/5 rounded-3xl p-5 text-left space-y-2">
            <h5 className="text-xs font-mono font-bold text-neutral-900 dark:text-white uppercase tracking-wider">
              3. Mega Menu Column Grid
            </h5>
            <p className="text-[11px] text-neutral-500 dark:text-white/40 leading-relaxed font-light">
              Framer-motion powered staggered card. Displays beautiful visual catalogs directly mapped into student collection items.
            </p>
          </div>
        </div>

      </main>

      {/* 3. ADAPTIVE FOOTER */}
      <Footer />

    </div>
  );
}

// Wrap with TanStack Query and Context Providers
export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <NavShowcaseInner />
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
