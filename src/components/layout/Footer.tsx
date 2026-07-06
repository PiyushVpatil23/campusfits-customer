import { Sparkles } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-neutral-50 dark:bg-[#0a0a0a] border-t border-neutral-200 dark:border-white/5 pt-16 pb-12 px-4 sm:px-6 lg:px-8 mt-auto transition-colors duration-200">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12 text-left">
          {/* Column 1: Brand Info */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center gap-1.5">
              <span className="text-neutral-900 dark:text-white font-black text-2xl tracking-tighter italic">
                CAMPUS<span className="text-indigo-500">FITS</span>
              </span>
              <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" />
            </div>
            <p className="text-neutral-600 dark:text-white/40 text-xs font-light leading-relaxed">
              India's leading student-first streetwear discovery foundation. Indexing premium high-street styles, baggy silhouettes, and retro court low-tops at campus budget levels.
            </p>
            <p className="text-neutral-400 dark:text-white/20 text-[10px] font-mono">
              © 2026 CampusFits Foundation. Made with ☕ in Bangalore.
            </p>
          </div>

          {/* Column 2: Browse Links */}
          <div>
            <h4 className="text-neutral-800 dark:text-white text-xs font-bold tracking-widest uppercase font-mono mb-4">Discover Fits</h4>
            <ul className="space-y-2.5 text-xs text-neutral-500 dark:text-white/40 font-mono">
              <li><span className="hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer">#StreetwearTees</span></li>
              <li><span className="hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer">#BaggyCargos</span></li>
              <li><span className="hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer">#RetroSneakers</span></li>
              <li><span className="hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer">#CampusWinterHoods</span></li>
            </ul>
          </div>

          {/* Column 3: Partner Retailers */}
          <div>
            <h4 className="text-neutral-800 dark:text-white text-xs font-bold tracking-widest uppercase font-mono mb-4">Retailers Cataloged</h4>
            <ul className="space-y-2.5 text-xs text-neutral-500 dark:text-white/40 font-mono">
              <li className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-indigo-500" /> Myntra</li>
              <li className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-indigo-500" /> AJIO Club</li>
              <li className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-indigo-500" /> Amazon India</li>
              <li className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-indigo-500" /> Flipkart Hub</li>
            </ul>
          </div>

          {/* Column 4: Platform Information */}
          <div>
            <h4 className="text-neutral-800 dark:text-white text-xs font-bold tracking-widest uppercase font-mono mb-4">Editorial Support</h4>
            <ul className="space-y-2.5 text-xs text-neutral-500 dark:text-white/40 font-mono">
              <li><span className="hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer">About Foundations</span></li>
              <li><span className="hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer">Submit Suggestion</span></li>
              <li><span className="hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer">Affiliate Disclosures</span></li>
              <li><span className="text-neutral-400 dark:text-white/20 italic">No carts, just pure fits</span></li>
            </ul>
          </div>
        </div>

        {/* Disclaimer Footer */}
        <div className="border-t border-neutral-200 dark:border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[9px] text-neutral-500 dark:text-white/30 font-mono text-left max-w-3xl leading-relaxed">
            Disclaimer: All product names, logos, standard pricing indexes, and brands are property of their respective trademark owners. Platform rates reflect historical data models. We may secure student affiliate commissions upon direct click-through redirections.
          </p>
          <div className="flex space-x-4 text-[10px] font-mono text-neutral-400 dark:text-white/30 flex-shrink-0">
            <span className="hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer">Terms of Service</span>
            <span>•</span>
            <span className="hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer">Privacy Standard</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
