import React, { useState, useRef, useEffect } from 'react';
import { Menu, Search, Heart, User, Sun, Moon, Sparkles, ChevronDown, Flame, X } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../contexts/ThemeContext';
import { Button } from '../ui/Button';
import { MegaMenu } from './MegaMenu';
import { SearchSuggestions } from './SearchSuggestions';
import { ProfileDropdown } from './ProfileDropdown';

interface NavbarProps {
  onSearchChange: (val: string) => void;
  onSelectCategory: (category: string) => void;
  onOpenMobileNav: () => void;
  onLogEvent?: (log: string) => void;
}

export const Navbar = ({
  onSearchChange,
  onSelectCategory,
  onOpenMobileNav,
  onLogEvent
}: NavbarProps) => {
  const { profile, setActivePage } = useAuth();
  const { theme, toggleTheme } = useTheme();

  // Search, Mega Menu, Profile drop-down active states
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const searchContainerRef = useRef<HTMLDivElement>(null);
  const megaMenuContainerRef = useRef<HTMLDivElement>(null);
  const profileContainerRef = useRef<HTMLDivElement>(null);

  // Click outside to close dropdowns
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      if (searchContainerRef.current && !searchContainerRef.current.contains(target)) {
        setIsSearchOpen(false);
      }
      if (megaMenuContainerRef.current && !megaMenuContainerRef.current.contains(target)) {
        setIsMegaMenuOpen(false);
      }
      if (profileContainerRef.current && !profileContainerRef.current.contains(target)) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchFocus = () => {
    setIsSearchOpen(true);
    onLogEvent?.('Search bar focused. Initializing autocomplete suggestions index.');
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchQuery(val);
    onSearchChange(val);
    onLogEvent?.(`Search input change: "${val}"`);
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    onSearchChange('');
    onLogEvent?.('Cleared search query.');
  };

  const handleSelectSuggestion = (term: string) => {
    setSearchQuery(term);
    onSearchChange(term);
  };

  const handleThemeToggle = () => {
    toggleTheme();
    onLogEvent?.(`Toggled theme via main navbar toggle button to: "${theme === 'dark' ? 'light' : 'dark'}"`);
  };

  const handleToggleMegaMenu = () => {
    const newState = !isMegaMenuOpen;
    setIsMegaMenuOpen(newState);
    onLogEvent?.(`${newState ? 'Opened' : 'Closed'} interactive Mega Menu dropdown.`);
  };

  const handleToggleProfile = () => {
    const newState = !isProfileOpen;
    setIsProfileOpen(newState);
    onLogEvent?.(`${newState ? 'Opened' : 'Closed'} user Profile Dropdown.`);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-[#0a0a0a]/85 backdrop-blur-md border-b border-neutral-200 dark:border-white/5 py-3.5 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Left Side: Brand Logo and Hamburger (on mobile) */}
        <div className="flex items-center gap-3">
          {/* Mobile menu trigger */}
          <button
            onClick={() => {
              onLogEvent?.('Triggered Mobile Navigation Hamburger.');
              onOpenMobileNav();
            }}
            className="md:hidden p-2 rounded-xl border border-neutral-200 dark:border-white/10 hover:bg-neutral-100 dark:hover:bg-white/5 text-neutral-700 dark:text-white cursor-pointer transition-all"
            aria-label="Toggle Menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Logo */}
          <div 
            onClick={() => {
              setActivePage('search');
              onLogEvent?.('Navigating to home search catalog.');
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActivePage('search');
                onLogEvent?.('Navigating to home search catalog via keyboard.');
              }
            }}
            tabIndex={0}
            role="link"
            aria-label="CampusFits Home Catalog"
            className="flex items-center gap-1.5 cursor-pointer focus:ring-2 focus:ring-indigo-500 focus:outline-none rounded-lg p-1"
          >
            <span className="text-neutral-900 dark:text-white font-black text-xl sm:text-2xl tracking-tighter italic">
              CAMPUS<span className="text-indigo-500">FITS</span>
            </span>
            <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse hidden sm:inline" />
          </div>
        </div>

        {/* Mid-Left Side: Interactive Category Dropdown / Mega Menu */}
        <nav className="hidden md:flex items-center gap-1" ref={megaMenuContainerRef}>
          <button
            onClick={handleToggleMegaMenu}
            aria-expanded={isMegaMenuOpen}
            aria-haspopup="true"
            aria-label="Toggle discover categories menu"
            className={`group text-xs font-mono font-bold uppercase tracking-wider px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer focus:ring-2 focus:ring-indigo-500 focus:outline-none ${
              isMegaMenuOpen
                ? 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'
                : 'text-neutral-600 dark:text-white/70 hover:bg-neutral-100 dark:hover:bg-white/5 hover:text-neutral-900 dark:hover:text-white'
            }`}
          >
            <span>Discover Categories</span>
            <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-250 ${isMegaMenuOpen ? 'rotate-180' : ''}`} />
          </button>

          {/* Staggered Mega Menu dropdown */}
          {isMegaMenuOpen && (
            <MegaMenu
              onSelectCategory={onSelectCategory}
              onClose={() => setIsMegaMenuOpen(false)}
              onLogEvent={onLogEvent}
            />
          )}
        </nav>

        {/* Center: Search Bar Component */}
        <div className="flex-grow max-w-md relative hidden md:block" ref={searchContainerRef}>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 dark:text-white/25" />
            <input
              type="text"
              value={searchQuery}
              onFocus={handleSearchFocus}
              onChange={handleSearchChange}
              placeholder="Search heavyweight tops, cargo coords, suedes..."
              className="w-full bg-neutral-100 dark:bg-white/5 border border-neutral-200 dark:border-white/5 hover:border-neutral-300 dark:hover:border-white/10 focus:border-indigo-500 dark:focus:border-indigo-500 focus:outline-none rounded-full py-2.5 pl-11 pr-10 text-xs font-mono text-neutral-800 dark:text-white transition-all placeholder:text-neutral-400 dark:placeholder:text-white/20"
            />
            {searchQuery && (
              <button
                onClick={handleClearSearch}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 dark:text-white/20 hover:text-neutral-600 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Autocomplete dropdown list */}
          <SearchSuggestions
            searchQuery={searchQuery}
            onSelect={handleSelectSuggestion}
            isOpen={isSearchOpen}
            onClose={() => setIsSearchOpen(false)}
            onLogEvent={onLogEvent}
          />
        </div>

        {/* Right Side: Theme, Wishlist, Profile Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          {/* Interactive Theme Toggle */}
          <button
            onClick={handleThemeToggle}
            title={theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="p-2.5 rounded-xl border border-neutral-200 dark:border-white/10 hover:bg-neutral-100 dark:hover:bg-white/5 text-neutral-700 dark:text-white cursor-pointer transition-transform duration-300 hover:scale-105 active:scale-95 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-500 animate-spin-slow" /> : <Moon className="w-4 h-4 text-indigo-600" />}
          </button>

          {/* Wishlist Indicators */}
          <button
            onClick={() => {
              onLogEvent?.("User triggered Wishlist page navigation.");
              setActivePage('profile');
            }}
            aria-label={`View ${profile ? profile.wishlistIds.length : 0} saved student fits`}
            className="relative p-2.5 rounded-xl border border-neutral-200 dark:border-white/10 hover:bg-neutral-100 dark:hover:bg-white/5 text-neutral-700 dark:text-white cursor-pointer transition-all flex items-center gap-1.5 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          >
            <Heart className="w-4 h-4 text-red-500 fill-red-500/20" />
            <span className="hidden sm:inline text-xs font-mono font-bold uppercase tracking-wider">Fits</span>
            {profile && profile.wishlistIds.length > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-indigo-600 text-[8px] font-mono font-bold text-white ring-2 ring-white dark:ring-[#0a0a0a] animate-bounce">
                {profile.wishlistIds.length}
              </span>
            )}
          </button>

          {/* Student Profile dropdown trigger */}
          <div className="relative" ref={profileContainerRef}>
            <button
              onClick={handleToggleProfile}
              aria-expanded={isProfileOpen}
              aria-haspopup="true"
              aria-label="User profile dropdown"
              className={`p-2.5 rounded-xl border transition-all flex items-center gap-1.5 cursor-pointer focus:ring-2 focus:ring-indigo-500 focus:outline-none ${
                isProfileOpen
                  ? 'bg-indigo-600/10 border-indigo-500 text-indigo-600 dark:text-indigo-400 shadow-md'
                  : 'border-neutral-200 dark:border-white/10 hover:bg-neutral-100 dark:hover:bg-white/5 text-neutral-700 dark:text-white'
              }`}
            >
              <User className="w-4 h-4 text-indigo-500" />
              <span className="hidden sm:inline text-xs font-mono font-bold uppercase tracking-wider truncate max-w-[100px]">
                {profile ? profile.name.split(' ')[0] : 'Guest Student'}
              </span>
            </button>

            {/* Profile Dropdown panel */}
            {isProfileOpen && (
              <ProfileDropdown
                onClose={() => setIsProfileOpen(false)}
                onLogEvent={onLogEvent}
              />
            )}
          </div>
        </div>

      </div>
    </header>
  );
};
