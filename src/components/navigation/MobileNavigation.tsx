import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search, Sparkles, ChevronDown, Heart, Sun, Moon, LogIn, LogOut, CheckCircle } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../contexts/ThemeContext';

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectCategory: (category: string) => void;
  onSearch: (term: string) => void;
  onLogEvent?: (log: string) => void;
}

export const MobileNavigation = ({
  isOpen,
  onClose,
  onSelectCategory,
  onSearch,
  onLogEvent
}: MobileNavigationProps) => {
  const { profile, logout, login } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [mobileSearch, setMobileSearch] = useState('');
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogEvent?.(`Submitted mobile search query: "${mobileSearch}"`);
    onSearch(mobileSearch);
    onClose();
  };

  const handleCategoryClick = (cat: string) => {
    onLogEvent?.(`Selected mobile category coordinate: "${cat}"`);
    onSelectCategory(cat);
    onClose();
  };

  const toggleAccordion = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
    onLogEvent?.(`Expanded mobile navigation accordion: "${section}"`);
  };

  const handleMobileThemeToggle = () => {
    toggleTheme();
    onLogEvent?.(`Toggled theme via Mobile Navigation to: "${theme === 'dark' ? 'light' : 'dark'}"`);
  };

  const handleMobileLogin = () => {
    login('archit.sharma@university.edu', 'Archit Sharma');
    onLogEvent?.('Verified student credentials from Mobile Navigation.');
    onClose();
  };

  const handleMobileLogout = () => {
    logout();
    onLogEvent?.('Logged out student account from Mobile Navigation.');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* 1. Translucent Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />

      {/* 2. Slide-out Drawer Panel (Right Side) */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 220 }}
        className="absolute top-0 right-0 bottom-0 w-full max-w-sm bg-white dark:bg-[#090909] border-l border-neutral-200 dark:border-white/10 shadow-2xl flex flex-col justify-between"
      >
        <div className="flex-grow overflow-y-auto p-6 space-y-6 text-left">
          {/* Drawer Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <span className="text-neutral-800 dark:text-white font-black text-xl tracking-tighter italic">
                CAMPUS<span className="text-indigo-500">FITS</span>
              </span>
              <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-white/5 text-neutral-500 dark:text-white/40 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile Search Widget */}
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 dark:text-white/25" />
            <input
              type="text"
              value={mobileSearch}
              onChange={(e) => setMobileSearch(e.target.value)}
              placeholder="Search baggy tees, rings..."
              className="w-full bg-neutral-100 dark:bg-white/5 border border-neutral-200 dark:border-white/5 focus:border-indigo-500 focus:outline-none rounded-xl py-3 pl-11 pr-4 text-xs font-mono text-neutral-800 dark:text-white transition-all placeholder:text-neutral-400 dark:placeholder:text-white/20"
            />
          </form>

          {/* Accordion List Categories */}
          <div className="space-y-2 border-y border-neutral-100 dark:border-white/5 py-4">
            <span className="block text-[9px] font-mono tracking-wider uppercase text-neutral-400 dark:text-white/25 font-bold mb-2">
              Browse Categories
            </span>

            {/* Accordion 1: Tops */}
            <div className="border border-neutral-100 dark:border-white/5 rounded-xl overflow-hidden">
              <button
                onClick={() => toggleAccordion('tops')}
                className="w-full flex items-center justify-between p-3.5 bg-neutral-50 dark:bg-white/2 text-xs font-bold text-neutral-700 dark:text-white uppercase tracking-wider cursor-pointer"
              >
                <span>Tops & Layers</span>
                <ChevronDown className={`w-3.5 h-3.5 text-neutral-400 transition-transform ${expandedSection === 'tops' ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {expandedSection === 'tops' && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    exit={{ height: 0 }}
                    className="overflow-hidden bg-white dark:bg-black/20"
                  >
                    <div className="p-3 pl-6 flex flex-col gap-2.5 text-xs font-mono">
                      <button onClick={() => handleCategoryClick('Tees')} className="text-left text-neutral-500 hover:text-indigo-600 dark:text-white/40 dark:hover:text-white cursor-pointer py-1">Oversized Hoods</button>
                      <button onClick={() => handleCategoryClick('Tees')} className="text-left text-neutral-500 hover:text-indigo-600 dark:text-white/40 dark:hover:text-white cursor-pointer py-1">Acid-Wash Streetwear</button>
                      <button onClick={() => handleCategoryClick('Tees')} className="text-left text-neutral-500 hover:text-indigo-600 dark:text-white/40 dark:hover:text-white cursor-pointer py-1">Slouchy Cardigans</button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Accordion 2: Bottoms */}
            <div className="border border-neutral-100 dark:border-white/5 rounded-xl overflow-hidden">
              <button
                onClick={() => toggleAccordion('bottoms')}
                className="w-full flex items-center justify-between p-3.5 bg-neutral-50 dark:bg-white/2 text-xs font-bold text-neutral-700 dark:text-white uppercase tracking-wider cursor-pointer"
              >
                <span>Bottoms & Pants</span>
                <ChevronDown className={`w-3.5 h-3.5 text-neutral-400 transition-transform ${expandedSection === 'bottoms' ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {expandedSection === 'bottoms' && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    exit={{ height: 0 }}
                    className="overflow-hidden bg-white dark:bg-black/20"
                  >
                    <div className="p-3 pl-6 flex flex-col gap-2.5 text-xs font-mono">
                      <button onClick={() => handleCategoryClick('Cargos')} className="text-left text-neutral-500 hover:text-indigo-600 dark:text-white/40 dark:hover:text-white cursor-pointer py-1">Tactical Cargos</button>
                      <button onClick={() => handleCategoryClick('Cargos')} className="text-left text-neutral-500 hover:text-indigo-600 dark:text-white/40 dark:hover:text-white cursor-pointer py-1">Wide Pleated Loungers</button>
                      <button onClick={() => handleCategoryClick('Cargos')} className="text-left text-neutral-500 hover:text-indigo-600 dark:text-white/40 dark:hover:text-white cursor-pointer py-1">Relaxed Chinos</button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Accordion 3: Sneakers */}
            <div className="border border-neutral-100 dark:border-white/5 rounded-xl overflow-hidden">
              <button
                onClick={() => toggleAccordion('sneakers')}
                className="w-full flex items-center justify-between p-3.5 bg-neutral-50 dark:bg-white/2 text-xs font-bold text-neutral-700 dark:text-white uppercase tracking-wider cursor-pointer"
              >
                <span>Sneakers Feed</span>
                <ChevronDown className={`w-3.5 h-3.5 text-neutral-400 transition-transform ${expandedSection === 'sneakers' ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {expandedSection === 'sneakers' && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    exit={{ height: 0 }}
                    className="overflow-hidden bg-white dark:bg-black/20"
                  >
                    <div className="p-3 pl-6 flex flex-col gap-2.5 text-xs font-mono">
                      <button onClick={() => handleCategoryClick('Sneakers')} className="text-left text-neutral-500 hover:text-indigo-600 dark:text-white/40 dark:hover:text-white cursor-pointer py-1">Retro Low-Tops</button>
                      <button onClick={() => handleCategoryClick('Sneakers')} className="text-left text-neutral-500 hover:text-indigo-600 dark:text-white/40 dark:hover:text-white cursor-pointer py-1">Suede Courts</button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile Theme Toggle widget */}
          <div className="flex items-center justify-between p-4 bg-neutral-50 dark:bg-white/2 border border-neutral-100 dark:border-white/5 rounded-2xl">
            <div className="text-left">
              <span className="block text-xs font-bold text-neutral-800 dark:text-white uppercase tracking-wider">
                Interface Color Scheme
              </span>
              <span className="block text-[9px] font-mono text-neutral-400 dark:text-white/30 uppercase mt-0.5">
                Current: {theme}
              </span>
            </div>
            <button
              onClick={handleMobileThemeToggle}
              className="p-2.5 rounded-full bg-neutral-200 dark:bg-white/5 text-neutral-800 dark:text-white cursor-pointer hover:scale-105 transition-transform"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-indigo-500" />}
            </button>
          </div>
        </div>

        {/* Bottom Drawer Verification / Profile Section */}
        <div className="p-6 bg-neutral-50 dark:bg-white/2 border-t border-neutral-200 dark:border-white/5 space-y-4">
          {profile?.role === 'guest' ? (
            <div className="space-y-3">
              <p className="text-[10px] text-neutral-500 dark:text-white/40 text-center font-mono uppercase">
                Cataloging as Guest
              </p>
              <button
                onClick={handleMobileLogin}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-mono text-[10px] font-bold uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>Verify College ID</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src={profile?.avatarUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"}
                  alt=""
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="text-left">
                  <h4 className="text-xs font-bold text-neutral-800 dark:text-white font-mono uppercase tracking-wider">
                    {profile?.name}
                  </h4>
                  <p className="text-[10px] text-neutral-400 dark:text-white/30 truncate max-w-[200px]">
                    {profile?.email}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between text-[10px] font-mono bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 p-2.5 rounded-lg border border-indigo-500/15">
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Verified: {profile?.university?.split(' ')[0]}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Heart className="w-3 h-3 text-red-500 fill-red-500/20" />
                  <span>{profile?.wishlistIds.length} Fits</span>
                </div>
              </div>

              <button
                onClick={handleMobileLogout}
                className="w-full py-2 bg-red-500/10 hover:bg-red-500/20 text-red-600 dark:text-red-400 font-mono text-[10px] font-bold uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Logout student</span>
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
