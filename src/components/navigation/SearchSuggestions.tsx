import React from 'react';
import { Search, ArrowUpRight, TrendingUp, Sparkles, Clock } from 'lucide-react';

interface SearchSuggestionsProps {
  searchQuery: string;
  onSelect: (term: string) => void;
  isOpen: boolean;
  onClose: () => void;
  onLogEvent?: (log: string) => void;
}

const TRENDING_SEARCHES = [
  'Boxy Streetwear Tee',
  'Retro Corduroy Jacket',
  'Wide-Leg Sweatpants',
  'Comet Star Sneakers',
  'Industrial Signet Ring',
  'Y2K Star Sweater',
  'Desert Sand Cargos'
];

const RECENT_SEARCHES = [
  'Heavyweight 260 GSM',
  'Tactical cargo pockets',
  'Vintage wash acid tee'
];

export const SearchSuggestions = ({
  searchQuery,
  onSelect,
  isOpen,
  onClose,
  onLogEvent
}: SearchSuggestionsProps) => {
  if (!isOpen) return null;

  // Filter suggestions based on input query
  const filteredTrending = TRENDING_SEARCHES.filter((term) =>
    term.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelect = (term: string) => {
    onLogEvent?.(`Selected search suggestion: "${term}"`);
    onSelect(term);
    onClose();
  };

  return (
    <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-[#0f0f0f] border border-neutral-200 dark:border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200 max-h-[420px] overflow-y-auto">
      <div className="p-4 space-y-4">
        {/* If user is typing */}
        {searchQuery ? (
          <div>
            <div className="flex items-center gap-2 mb-2 px-2">
              <Search className="w-3.5 h-3.5 text-indigo-500 animate-pulse" />
              <span className="text-[10px] font-mono tracking-wider uppercase text-neutral-400 dark:text-white/30 font-bold">
                Matching Search Results
              </span>
            </div>

            {filteredTrending.length > 0 ? (
              <div className="space-y-1">
                {filteredTrending.map((term) => (
                  <button
                    key={term}
                    onClick={() => handleSelect(term)}
                    className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-neutral-100 dark:hover:bg-white/5 flex items-center justify-between text-xs text-neutral-800 dark:text-white/80 transition-all cursor-pointer group"
                  >
                    <div className="flex items-center gap-2.5">
                      <Search className="w-3.5 h-3.5 text-neutral-400 dark:text-white/20 group-hover:text-indigo-400 transition-colors" />
                      <span>{term}</span>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-neutral-300 dark:text-white/10 group-hover:text-indigo-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </button>
                ))}
              </div>
            ) : (
              <div className="py-6 text-center text-xs text-neutral-400 dark:text-white/20">
                No matching results for "{searchQuery}". Try "Tee" or "Cargos".
              </div>
            )}
          </div>
        ) : (
          /* Default state when empty */
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {/* Left Col: Recent & Hot tags */}
            <div className="md:col-span-7 space-y-4 text-left">
              <div>
                <div className="flex items-center gap-1.5 mb-2 px-2">
                  <TrendingUp className="w-3.5 h-3.5 text-indigo-500" />
                  <span className="text-[10px] font-mono tracking-wider uppercase text-neutral-400 dark:text-white/30 font-bold">
                    Hot Campus Searches
                  </span>
                </div>
                <div className="space-y-1">
                  {TRENDING_SEARCHES.map((term) => (
                    <button
                      key={term}
                      onClick={() => handleSelect(term)}
                      className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-neutral-100 dark:hover:bg-white/5 flex items-center justify-between text-xs text-neutral-800 dark:text-white/80 transition-all cursor-pointer group"
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500/50 group-hover:bg-indigo-500 transition-colors" />
                        <span>{term}</span>
                      </div>
                      <span className="text-[9px] font-mono text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded uppercase">
                        Active Cut
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Col: Recent Searches History */}
            <div className="md:col-span-5 space-y-4 text-left border-t md:border-t-0 md:border-l border-neutral-100 dark:border-white/5 pt-4 md:pt-0 md:pl-4">
              <div>
                <div className="flex items-center gap-1.5 mb-2 px-2">
                  <Clock className="w-3.5 h-3.5 text-neutral-400 dark:text-white/30" />
                  <span className="text-[10px] font-mono tracking-wider uppercase text-neutral-400 dark:text-white/30 font-bold">
                    Recent Activity
                  </span>
                </div>
                <div className="space-y-1">
                  {RECENT_SEARCHES.map((term) => (
                    <button
                      key={term}
                      onClick={() => handleSelect(term)}
                      className="w-full text-left px-3 py-2 hover:bg-neutral-100 dark:hover:bg-white/5 rounded-xl text-[11px] text-neutral-500 dark:text-white/50 hover:text-neutral-800 dark:hover:text-white transition-all cursor-pointer flex items-center gap-2"
                    >
                      <Clock className="w-3 h-3 text-neutral-300 dark:text-white/10" />
                      <span className="truncate">{term}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Bonus Sparkle Info Box */}
              <div className="p-3 bg-indigo-500/5 dark:bg-indigo-500/10 border border-indigo-500/15 dark:border-indigo-500/20 rounded-xl text-[10px] text-indigo-600 dark:text-indigo-400 leading-normal space-y-1 font-sans">
                <div className="flex items-center gap-1 font-bold font-mono uppercase tracking-wider">
                  <Sparkles className="w-3 h-3 text-indigo-500" />
                  <span>Real-Time Indexer</span>
                </div>
                <p className="font-light">
                  Searching auto-resolves affiliate discount links on Myntra, AJIO, and Comet to fetch lowest available student-exclusive rates instantly!
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
