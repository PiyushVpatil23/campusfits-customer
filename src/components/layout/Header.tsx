import React, { useState } from 'react';
import { Heart, Search, User, Sun, Moon, Sparkles } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../contexts/ThemeContext';
import { Button } from '../ui/Button';

interface HeaderProps {
  onSearchChange?: (val: string) => void;
  onWishlistClick?: () => void;
  onProfileClick?: () => void;
}

export const Header = ({ onSearchChange, onWishlistClick, onProfileClick }: HeaderProps) => {
  const { profile } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [localSearch, setLocalSearch] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchChange?.(localSearch);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5 py-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-1.5 cursor-pointer">
          <span className="text-white font-black text-xl sm:text-2xl tracking-tighter italic">
            CAMPUS<span className="text-indigo-500">FITS</span>
          </span>
          <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse hidden sm:inline" />
        </div>

        {/* Search Bar Wrapper */}
        <form onSubmit={handleSearchSubmit} className="flex-grow max-w-md relative hidden md:block">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input
            type="text"
            value={localSearch}
            onChange={(e) => {
              setLocalSearch(e.target.value);
              onSearchChange?.(e.target.value);
            }}
            placeholder="Search high street brands, baggy cargos, suedes..."
            className="w-full bg-white/5 border border-white/5 hover:border-white/10 focus:border-indigo-500 focus:outline-none rounded-full py-2.5 pl-11 pr-4 text-xs font-mono text-white transition-all placeholder:text-white/25"
          />
        </form>

        {/* Right Side Widgets */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            title={theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}
            className="text-white/60 hover:text-white"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-400" />}
          </Button>

          {/* Wishlist Button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={onWishlistClick}
            className="relative gap-1.5 text-white/80 hover:text-white px-3 sm:px-4 py-2"
          >
            <Heart className="w-4 h-4 text-red-500 fill-red-500/20" />
            <span className="hidden sm:inline">Wishlist</span>
            {profile && profile.wishlistIds.length > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-indigo-600 text-[8px] font-mono font-bold text-white ring-2 ring-[#0a0a0a]">
                {profile.wishlistIds.length}
              </span>
            )}
          </Button>

          {/* User Profile */}
          <Button
            variant="outline"
            size="sm"
            onClick={onProfileClick}
            className="gap-1.5 border-white/5 hover:border-white/10 px-3 sm:px-4 py-2"
          >
            <User className="w-4 h-4 text-indigo-400" />
            <span className="hidden sm:inline truncate max-w-[100px]">
              {profile ? profile.name : 'Student Log'}
            </span>
          </Button>
        </div>
      </div>
    </header>
  );
};
