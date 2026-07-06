import React, { useEffect, useState } from 'react';
import { Search, X, SlidersHorizontal, IndianRupee, Tag, Compass, Sparkles } from 'lucide-react';
import { ProductCategory, ProductFilter } from '../../types';

// Extract unique list of brands from the dataset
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

// SIZES available
const SIZES = ['S', 'M', 'L', 'XL', '28', '30', '32', '34', 'UK 7', 'UK 8', 'UK 9', 'UK 10'];

// COLORS available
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

interface FiltersSidebarProps {
  filters: ProductFilter & {
    selectedSizes?: string[];
    selectedColors?: string[];
    isTrendingOnly?: boolean;
    isEssentialOnly?: boolean;
    isOversizedOnly?: boolean;
    isEditorsPickOnly?: boolean;
  };
  onFilterChange: (newFilters: any) => void;
  onReset: () => void;
  onLogEvent?: (log: string) => void;
}

export const FiltersSidebar = ({
  filters,
  onFilterChange,
  onReset,
  onLogEvent,
}: FiltersSidebarProps) => {
  const [localSearch, setLocalSearch] = useState(filters.searchQuery);

  // Sync local search state with parent state when parent resets/updates
  useEffect(() => {
    setLocalSearch(filters.searchQuery);
  }, [filters.searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onFilterChange({ ...filters, searchQuery: localSearch });
    onLogEvent?.(`Searched catalog with query: "${localSearch}"`);
  };

  const handleCheckboxToggle = (key: string, value: any) => {
    onFilterChange({ ...filters, [key]: value });
    onLogEvent?.(`Toggled filter "${key}" to ${value}`);
  };

  const handleSizeToggle = (size: string) => {
    const current = filters.selectedSizes || [];
    const updated = current.includes(size)
      ? current.filter((s) => s !== size)
      : [...current, size];
    
    onFilterChange({ ...filters, selectedSizes: updated });
    onLogEvent?.(`Toggled size filter: "${size}"`);
  };

  const handleColorToggle = (colorHex: string) => {
    const current = filters.selectedColors || [];
    const updated = current.includes(colorHex)
      ? current.filter((c) => c !== colorHex)
      : [...current, colorHex];

    onFilterChange({ ...filters, selectedColors: updated });
    onLogEvent?.(`Toggled color filter: "${colorHex}"`);
  };

  return (
    <div
      id="filters-sidebar"
      className="bg-white dark:bg-[#0c0c0c] border border-neutral-200 dark:border-white/10 rounded-3xl p-5 space-y-6 w-full"
    >
      {/* Sidebar Header */}
      <div className="flex items-center justify-between border-b border-neutral-150 dark:border-white/5 pb-4">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-indigo-500" />
          <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-800 dark:text-white">
            Fit Catalog Filters
          </h2>
        </div>
        <button
          id="btn-clear-filters"
          onClick={() => {
            onReset();
            onLogEvent?.('Cleared all product filters back to factory default.');
          }}
          className="text-[10px] font-mono font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300 transition-colors uppercase cursor-pointer"
        >
          Reset All
        </button>
      </div>

      {/* 1. Search Query Input */}
      <form onSubmit={handleSearchSubmit} className="space-y-1.5">
        <label className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 dark:text-white/30 font-bold">
          Search Products
        </label>
        <div className="relative">
          <input
            id="input-sidebar-search"
            type="text"
            placeholder="Type and press Enter..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="w-full bg-neutral-50 dark:bg-white/2 border border-neutral-200 dark:border-white/5 rounded-2xl py-2.5 pl-4 pr-10 text-xs font-mono text-neutral-800 dark:text-white placeholder-neutral-400 focus:outline-none focus:ring-1 focus:ring-indigo-500/50"
          />
          <button
            type="submit"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-indigo-500 transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4" />
          </button>
        </div>
      </form>

      {/* 2. Category Selector */}
      <div className="space-y-2">
        <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 dark:text-white/30 font-bold flex items-center gap-1.5">
          <Compass className="w-3.5 h-3.5 text-indigo-500" />
          Category
        </span>
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => {
            const isActive = filters.category === cat;
            return (
              <button
                key={cat}
                id={`cat-filter-${cat}`}
                onClick={() => {
                  onFilterChange({ ...filters, category: cat });
                  onLogEvent?.(`Switched category filter to "${cat}"`);
                }}
                className={`px-3 py-1.5 rounded-full text-[10px] font-mono transition-all border cursor-pointer font-medium uppercase tracking-wider ${
                  isActive
                    ? 'bg-indigo-600 text-white border-indigo-500 shadow-sm'
                    : 'bg-neutral-50 dark:bg-white/2 border-neutral-200 dark:border-white/5 text-neutral-600 dark:text-white/60 hover:border-neutral-300 dark:hover:border-white/10'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Brand Selector */}
      <div className="space-y-2">
        <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 dark:text-white/30 font-bold flex items-center gap-1.5">
          <Tag className="w-3.5 h-3.5 text-indigo-500" />
          Brand
        </span>
        <div className="relative">
          <select
            id="brand-filter-select"
            value={filters.brand}
            onChange={(e) => {
              onFilterChange({ ...filters, brand: e.target.value });
              onLogEvent?.(`Selected brand filter: "${e.target.value}"`);
            }}
            className="w-full bg-neutral-50 dark:bg-white/2 border border-neutral-200 dark:border-white/5 rounded-2xl py-2.5 px-4 text-xs font-mono text-neutral-800 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500/50 cursor-pointer appearance-none"
          >
            {BRANDS.map((b) => (
              <option key={b} value={b} className="bg-white dark:bg-[#0c0c0c]">
                {b}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-neutral-400">
            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
              <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
            </svg>
          </div>
        </div>
      </div>

      {/* 4. Price Sliders */}
      <div className="space-y-3">
        <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 dark:text-white/30 font-bold flex items-center gap-1.5">
          <IndianRupee className="w-3.5 h-3.5 text-indigo-500" />
          Price Range (INR)
        </span>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between font-mono text-[10px] text-neutral-600 dark:text-white/60">
            <div className="bg-neutral-50 dark:bg-white/2 px-2.5 py-1 rounded-md border border-neutral-200/50 dark:border-white/5">
              Min: <span className="font-bold text-indigo-600 dark:text-indigo-400">₹{filters.minPrice ?? 100}</span>
            </div>
            <div className="bg-neutral-50 dark:bg-white/2 px-2.5 py-1 rounded-md border border-neutral-200/50 dark:border-white/5">
              Max: <span className="font-bold text-indigo-600 dark:text-indigo-400">₹{filters.maxPrice ?? 3000}</span>
            </div>
          </div>

          <div className="space-y-2">
            <div>
              <span className="text-[9px] font-mono text-neutral-400 uppercase">Min Limit</span>
              <input
                id="price-min-slider"
                type="range"
                min="100"
                max="3000"
                step="50"
                value={filters.minPrice ?? 100}
                onChange={(e) => {
                  const val = parseInt(e.target.value);
                  onFilterChange({ ...filters, minPrice: val });
                }}
                className="w-full accent-indigo-600 cursor-pointer bg-neutral-100 dark:bg-white/5 h-1.5 rounded-full appearance-none"
              />
            </div>

            <div>
              <span className="text-[9px] font-mono text-neutral-400 uppercase">Max Limit</span>
              <input
                id="price-max-slider"
                type="range"
                min="100"
                max="3000"
                step="50"
                value={filters.maxPrice ?? 3000}
                onChange={(e) => {
                  const val = parseInt(e.target.value);
                  onFilterChange({ ...filters, maxPrice: val });
                }}
                className="w-full accent-indigo-600 cursor-pointer bg-neutral-100 dark:bg-white/5 h-1.5 rounded-full appearance-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 5. Size Selectors */}
      <div className="space-y-2">
        <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 dark:text-white/30 font-bold block">
          Sizes
        </span>
        <div className="flex flex-wrap gap-1.5">
          {SIZES.map((size) => {
            const isSelected = (filters.selectedSizes || []).includes(size);
            return (
              <button
                key={size}
                id={`size-filter-${size}`}
                onClick={() => handleSizeToggle(size)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-mono transition-all border cursor-pointer font-bold ${
                  isSelected
                    ? 'bg-indigo-600 text-white border-indigo-500 shadow-sm scale-105'
                    : 'bg-neutral-50 dark:bg-white/2 border-neutral-200 dark:border-white/5 text-neutral-600 dark:text-white/60 hover:border-neutral-300 dark:hover:border-white/10'
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      {/* 6. Color Indicators */}
      <div className="space-y-2">
        <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 dark:text-white/30 font-bold block">
          Colors
        </span>
        <div className="flex flex-wrap gap-2">
          {COLORS.map((c) => {
            const isSelected = (filters.selectedColors || []).includes(c.value);
            return (
              <button
                key={c.value}
                id={`color-filter-${c.name}`}
                onClick={() => handleColorToggle(c.value)}
                title={c.name}
                className={`w-6 h-6 rounded-full border cursor-pointer relative transition-transform hover:scale-110 active:scale-95 flex items-center justify-center ${
                  isSelected ? 'border-indigo-500 ring-2 ring-indigo-500/30 scale-110' : 'border-neutral-300 dark:border-white/10'
                }`}
                style={{ backgroundColor: c.value }}
              >
                {isSelected && (
                  <span className={`w-1.5 h-1.5 rounded-full ${c.value === '#ffffff' || c.value === '#cbd5e1' ? 'bg-black' : 'bg-white'}`} />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 7. Advanced Fit Specifiers / Toggle Checkboxes */}
      <div className="space-y-3 pt-3 border-t border-neutral-150 dark:border-white/5">
        <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 dark:text-white/30 font-bold flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
          Fit Tags
        </span>

        <div className="space-y-2.5 font-mono text-[11px] text-neutral-700 dark:text-white/70">
          <label className="flex items-center gap-2.5 cursor-pointer select-none">
            <input
              id="checkbox-filter-trending"
              type="checkbox"
              checked={filters.isTrendingOnly || false}
              onChange={(e) => handleCheckboxToggle('isTrendingOnly', e.target.checked)}
              className="rounded border-neutral-300 dark:border-white/10 text-indigo-600 focus:ring-indigo-500 h-3.5 w-3.5 accent-indigo-600"
            />
            <span>🔥 Trending Only</span>
          </label>

          <label className="flex items-center gap-2.5 cursor-pointer select-none">
            <input
              id="checkbox-filter-essential"
              type="checkbox"
              checked={filters.isEssentialOnly || false}
              onChange={(e) => handleCheckboxToggle('isEssentialOnly', e.target.checked)}
              className="rounded border-neutral-300 dark:border-white/10 text-indigo-600 focus:ring-indigo-500 h-3.5 w-3.5 accent-indigo-600"
            />
            <span>🎓 Campus Essential</span>
          </label>

          <label className="flex items-center gap-2.5 cursor-pointer select-none">
            <input
              id="checkbox-filter-oversized"
              type="checkbox"
              checked={filters.isOversizedOnly || false}
              onChange={(e) => handleCheckboxToggle('isOversizedOnly', e.target.checked)}
              className="rounded border-neutral-300 dark:border-white/10 text-indigo-600 focus:ring-indigo-500 h-3.5 w-3.5 accent-indigo-600"
            />
            <span>👕 Oversized Fit Only</span>
          </label>

          <label className="flex items-center gap-2.5 cursor-pointer select-none">
            <input
              id="checkbox-filter-editors"
              type="checkbox"
              checked={filters.isEditorsPickOnly || false}
              onChange={(e) => handleCheckboxToggle('isEditorsPickOnly', e.target.checked)}
              className="rounded border-neutral-300 dark:border-white/10 text-indigo-600 focus:ring-indigo-500 h-3.5 w-3.5 accent-indigo-600"
            />
            <span>⭐️ Editor's Pick Only</span>
          </label>
        </div>
      </div>
    </div>
  );
};
