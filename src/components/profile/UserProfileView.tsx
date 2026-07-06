import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, Mail, GraduationCap, Heart, Clock, ShieldCheck, 
  Settings2, Key, Info, Trash2, Edit2, Check, RefreshCw, Lock, AlertTriangle
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useProducts } from '../../hooks/useProducts';
import { getLocalStorage, setLocalStorage } from '../../utils/helpers';
import { Product } from '../../types';

interface UserProfileViewProps {
  onSelectProduct: (id: string) => void;
  onLogEvent?: (log: string) => void;
  onNavigateToAuth?: () => void;
}

export const UserProfileView = ({ onSelectProduct, onLogEvent, onNavigateToAuth }: UserProfileViewProps) => {
  const { user, profile, isAuthenticated, toggleWishlist, logout, updateProfile } = useAuth();
  const { data: allProducts = [] } = useProducts();
  
  // Tabs
  const [activeTab, setActiveTab] = useState<'profile' | 'wishlist' | 'recently-viewed' | 'jwt'>('profile');

  // Edit State
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(profile?.name || '');
  const [editEmail, setEditEmail] = useState(profile?.email || '');
  const [editUniversity, setEditUniversity] = useState(profile?.university || 'State Institute of Tech');
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Recently Viewed state from localStorage
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>([]);

  useEffect(() => {
    const ids = getLocalStorage<string[]>('campusfits_recently_viewed', []);
    setRecentlyViewedIds(ids);
  }, []);

  // Update edit fields when profile changes
  useEffect(() => {
    if (profile) {
      setEditName(profile.name);
      setEditEmail(profile.email);
      setEditUniversity(profile.university || 'State Institute of Tech');
    }
  }, [profile]);

  const handleClearRecentlyViewed = () => {
    setLocalStorage('campusfits_recently_viewed', []);
    setRecentlyViewedIds([]);
    onLogEvent?.("Cleared recently viewed items cache.");
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editName || !editEmail) return;

    onLogEvent?.("Updating student specs on verification registry...");
    setIsSaving(true);
    setErrorMsg(null);
    
    try {
      await updateProfile(editName, editEmail, editUniversity);
      setIsEditing(false);
      setSuccessMsg("Student profile specifications updated successfully!");
      onLogEvent?.(`Student specs updated. Name: "${editName}", University: "${editUniversity}"`);
      setTimeout(() => setSuccessMsg(null), 3000);
    } catch (err: any) {
      setErrorMsg(err.response?.data?.error || "Failed to update profile specifications. Please check connection.");
      onLogEvent?.(`Error updating student specifications: ${err.message}`);
    } finally {
      setIsSaving(false);
    }
  };

  // Get matching products for Wishlist
  const wishlistedProducts = React.useMemo(() => {
    if (!profile) return [];
    return allProducts.filter((p: Product) => profile.wishlistIds.includes(p.id));
  }, [allProducts, profile?.wishlistIds]);

  // Get matching products for Recently Viewed
  const recentlyViewedProducts = React.useMemo(() => {
    return recentlyViewedIds
      .map(id => allProducts.find((p: Product) => p.id === id))
      .filter((p): p is Product => !!p);
  }, [allProducts, recentlyViewedIds]);

  // Read current active JWT token
  const activeJWT = localStorage.getItem('campusfits_jwt_token') || 'No signed JWT available. Please login or register to generate one.';

  // Render a Protected Gate banner if Guest Student tries to access protected features
  if (!isAuthenticated && (activeTab === 'profile' || activeTab === 'jwt')) {
    return (
      <div className="max-w-4xl mx-auto bg-white dark:bg-[#0c0c0c] border border-neutral-200 dark:border-white/10 rounded-3xl p-8 text-center space-y-6 shadow-xl">
        <div className="w-16 h-16 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20 flex items-center justify-center mx-auto">
          <Lock className="w-8 h-8" />
        </div>
        
        <div className="space-y-2 max-w-md mx-auto">
          <h2 className="text-xl font-black tracking-tight uppercase italic text-neutral-900 dark:text-white">
            Access Gate Blocked
          </h2>
          <p className="text-xs text-neutral-500 dark:text-white/40 leading-relaxed font-light">
            Viewing your custom profile credentials and dynamic JWT token requires an active student verification signature. Guest mode is strictly for viewing standard search catalogs.
          </p>
        </div>

        <div className="p-4 bg-indigo-500/5 border border-indigo-500/10 rounded-2xl text-left max-w-lg mx-auto flex gap-3">
          <Info className="w-5 h-5 text-indigo-500 flex-shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="text-[10px] font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Protected Route Protocol
            </h4>
            <p className="text-[11px] text-neutral-500 dark:text-white/40 leading-relaxed font-light">
              This panel is fully protected by <code>useAuth()</code> middleware. Unverified users are securely redirected back to the verification gate.
            </p>
          </div>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={onNavigateToAuth}
            className="px-6 h-11 bg-indigo-600 hover:bg-indigo-500 text-white font-mono text-[10px] font-bold uppercase tracking-widest rounded-xl transition-all cursor-pointer shadow-md"
          >
            Authenticate student
          </button>
          <button
            onClick={() => {
              setActiveTab('wishlist');
              onLogEvent?.("Bypassed protected route lock by viewing public wishlist panel.");
            }}
            className="px-6 h-11 bg-neutral-100 hover:bg-neutral-200 dark:bg-white/5 dark:hover:bg-white/10 text-neutral-700 dark:text-neutral-300 font-mono text-[10px] font-bold uppercase tracking-widest rounded-xl transition-all cursor-pointer"
          >
            View guest wishlist
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8 py-4">
      
      {/* 1. Header Banner & Nav Tabs */}
      <div className="bg-white dark:bg-[#0c0c0c] border border-neutral-200 dark:border-white/10 rounded-3xl p-6 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-left">
        
        {/* Left: User summary */}
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-500 dark:text-indigo-400 font-bold flex items-center justify-center overflow-hidden">
            {profile?.role === 'guest' ? (
              <span className="text-xl font-mono">?</span>
            ) : (
              <img 
                src={profile?.avatarUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80"} 
                alt={profile?.name} 
                className="w-full h-full object-cover"
              />
            )}
          </div>
          
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-black tracking-tight text-neutral-900 dark:text-white uppercase italic">
                {profile?.name || 'Guest Student'}
              </h3>
              {isAuthenticated && (
                <span className="inline-flex items-center gap-1 bg-emerald-500/15 border border-emerald-500/30 text-emerald-500 px-2 py-0.5 rounded text-[8px] font-mono font-bold uppercase tracking-wider">
                  <ShieldCheck className="w-2.5 h-2.5" />
                  <span>Verified</span>
                </span>
              )}
            </div>
            <p className="text-xs text-neutral-500 dark:text-white/40 font-mono">
              {profile?.email || 'unverified@campusfits.com'}
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-1 bg-neutral-100 dark:bg-white/5 p-1 rounded-2xl w-full md:w-auto">
          {[
            { id: 'profile', label: 'My Specs', icon: Settings2 },
            { id: 'wishlist', label: 'Wishlist', icon: Heart, count: wishlistedProducts.length },
            { id: 'recently-viewed', label: 'History', icon: Clock, count: recentlyViewedProducts.length },
            { id: 'jwt', label: 'JWT Gateway', icon: Key }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as any);
                  onLogEvent?.(`Switched student profile tab view to: "${tab.label}"`);
                }}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer flex-grow md:flex-grow-0 justify-center ${
                  isActive 
                    ? 'bg-white dark:bg-[#121212] text-indigo-600 dark:text-indigo-400 shadow-sm border border-neutral-200/50 dark:border-white/5' 
                    : 'text-neutral-500 dark:text-white/40 hover:text-neutral-800 dark:hover:text-white'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-indigo-500' : ''}`} />
                <span>{tab.label}</span>
                {tab.count !== undefined && tab.count > 0 && (
                  <span className="bg-indigo-600 text-white text-[8px] px-1.5 py-0.5 rounded-full font-sans">
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

      </div>

      {/* Success Notification Alert */}
      {successMsg && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-xl text-xs flex items-center gap-2 font-medium text-left"
        >
          <Check className="w-4 h-4 text-emerald-500" />
          <span>{successMsg}</span>
        </motion.div>
      )}

      {/* 2. Dynamic Content Area */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.15 }}
          className="bg-white dark:bg-[#0c0c0c] border border-neutral-200 dark:border-white/10 rounded-[32px] p-6 sm:p-8 shadow-xl text-left"
        >
          
          {/* TAB 1: PROFILE / SPECS */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              
              <div className="flex items-center justify-between border-b border-neutral-100 dark:border-white/5 pb-4">
                <div>
                  <h4 className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">
                    Verified Registry Specs
                  </h4>
                  <p className="text-[11px] text-neutral-500 dark:text-white/30 italic font-light mt-0.5">
                    Authorized on student sandbox using dynamic verification certificates.
                  </p>
                </div>
                
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className="flex items-center gap-1.5 border border-neutral-200 dark:border-white/10 hover:bg-neutral-100 dark:hover:bg-white/5 px-3 py-1.5 rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-700 dark:text-white/70 hover:text-neutral-900 dark:hover:text-white cursor-pointer transition-all"
                >
                  {isEditing ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Edit2 className="w-3.5 h-3.5" />}
                  <span>{isEditing ? 'Discard Changes' : 'Modify Specs'}</span>
                </button>
              </div>

              {isEditing ? (
                <form onSubmit={handleUpdateProfile} className="space-y-4 max-w-xl">
                  
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400 block">
                      Edit Student Name
                    </label>
                    <input
                      type="text"
                      required
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full h-11 px-4 bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 rounded-xl text-xs text-neutral-800 dark:text-white font-medium focus:border-indigo-500 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400 block">
                      Edit Verified Email
                    </label>
                    <input
                      type="email"
                      required
                      value={editEmail}
                      onChange={(e) => setEditEmail(e.target.value)}
                      className="w-full h-11 px-4 bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 rounded-xl text-xs text-neutral-800 dark:text-white font-medium focus:border-indigo-500 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400 block">
                      University Affiliation
                    </label>
                    <input
                      type="text"
                      required
                      value={editUniversity}
                      onChange={(e) => setEditUniversity(e.target.value)}
                      className="w-full h-11 px-4 bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 rounded-xl text-xs text-neutral-800 dark:text-white font-medium focus:border-indigo-500 focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 rounded-xl text-xs flex items-center gap-2 font-medium">
                      <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSaving}
                      className="px-5 h-10 bg-indigo-600 hover:bg-indigo-500 text-white font-mono text-[10px] font-bold uppercase tracking-widest rounded-xl shadow-md cursor-pointer transition-all disabled:opacity-50 flex items-center gap-2"
                    >
                      {isSaving && <RefreshCw className="w-3.5 h-3.5 animate-spin" />}
                      <span>{isSaving ? 'Saving...' : 'Save Specifications'}</span>
                    </button>
                  </div>

                </form>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Detailed Specs list */}
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <span className="block text-[9px] font-mono text-neutral-400 uppercase tracking-wider">
                        Assigned Name
                      </span>
                      <p className="text-xs font-bold text-neutral-800 dark:text-white">
                        {profile?.name}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <span className="block text-[9px] font-mono text-neutral-400 uppercase tracking-wider">
                        Authorized Email
                      </span>
                      <p className="text-xs font-bold text-neutral-800 dark:text-white">
                        {profile?.email}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <span className="block text-[9px] font-mono text-neutral-400 uppercase tracking-wider">
                        University Campus
                      </span>
                      <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                        {profile?.university || 'State Institute of Tech'}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <span className="block text-[9px] font-mono text-neutral-400 uppercase tracking-wider">
                        Joined Date
                      </span>
                      <p className="text-xs font-mono text-neutral-500">
                        {profile?.joinedAt ? new Date(profile.joinedAt).toLocaleDateString() : 'Active Session'}
                      </p>
                    </div>
                  </div>

                  {/* Right: Simulated Identity card */}
                  <div className="bg-neutral-50 dark:bg-white/2 border border-neutral-200 dark:border-white/5 rounded-2xl p-5 space-y-4 flex flex-col justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] font-mono font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">
                          CAMPUS ID VERIFICATION
                        </span>
                        <span className="text-[8px] font-mono text-neutral-400 uppercase">
                          No. CF-{(profile?.id || 'GUEST').toUpperCase()}
                        </span>
                      </div>
                      <p className="text-[11px] text-neutral-500 dark:text-white/30 font-light leading-relaxed">
                        This digital ID confirms active university enrollment. It allows automatic discount code generation and price match indexing from primary Indian retail catalogs.
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-neutral-250/30 pt-3">
                      <div className="flex items-center gap-1.5 text-[10px] font-mono text-neutral-600 dark:text-white/60">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                        <span>Token Approved</span>
                      </div>
                      <span className="text-[9px] font-mono text-neutral-400 uppercase tracking-wider">
                        Expires in 3600s
                      </span>
                    </div>
                  </div>

                </div>
              )}

            </div>
          )}

          {/* TAB 2: WISHLIST */}
          {activeTab === 'wishlist' && (
            <div className="space-y-6">
              
              <div className="flex items-center justify-between border-b border-neutral-100 dark:border-white/5 pb-4">
                <div>
                  <h4 className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">
                    Saved Outfit Board
                  </h4>
                  <p className="text-[11px] text-neutral-500 dark:text-white/30 italic font-light mt-0.5">
                    Your collection of tracked items with real-time price matching triggers.
                  </p>
                </div>
              </div>

              {wishlistedProducts.length === 0 ? (
                <div className="py-16 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-neutral-100 dark:bg-white/5 flex items-center justify-center mx-auto text-neutral-400">
                    <Heart className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-neutral-800 dark:text-white uppercase font-mono tracking-wider">
                      Your wishboard is empty
                    </p>
                    <p className="text-[11px] text-neutral-400 dark:text-white/30 max-w-xs mx-auto">
                      Explore the product catalog and click the heart icon on any outfit item to save it here.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {wishlistedProducts.map((product) => (
                    <div 
                      key={product.id}
                      className="group bg-neutral-50 dark:bg-white/2 border border-neutral-200 dark:border-white/5 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                    >
                      {/* Image header */}
                      <div className="relative aspect-video w-full bg-neutral-200 overflow-hidden">
                        <img 
                          src={product.images[0]} 
                          alt={product.title} 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <button
                          onClick={() => {
                            toggleWishlist(product.id);
                            onLogEvent?.(`Removed item from wishlist: "${product.title}"`);
                          }}
                          className="absolute top-2.5 right-2.5 p-2 rounded-xl bg-white/90 dark:bg-[#0c0c0c]/80 text-red-500 hover:text-red-600 transition-all cursor-pointer shadow"
                          title="Remove from board"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                        
                        <div className="absolute bottom-2 left-2 bg-indigo-600 text-white font-mono text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                          {product.discount}% OFF
                        </div>
                      </div>

                      {/* Info body */}
                      <div className="p-4 space-y-2 text-left flex-grow flex flex-col justify-between">
                        <div className="space-y-1">
                          <span className="text-[8px] font-mono text-neutral-400 uppercase tracking-widest">
                            {product.brand}
                          </span>
                          <h5 className="text-xs font-bold text-neutral-800 dark:text-white truncate">
                            {product.title}
                          </h5>
                          <div className="flex items-baseline gap-1.5 pt-0.5">
                            <span className="text-xs font-bold text-neutral-900 dark:text-white font-mono">
                              ₹{product.price}
                            </span>
                            <span className="text-[9px] line-through text-neutral-400 font-mono">
                              ₹{product.originalPrice}
                            </span>
                          </div>
                        </div>

                        <div className="pt-2 flex gap-2">
                          <button
                            onClick={() => onSelectProduct(product.id)}
                            className="flex-grow h-8 bg-indigo-600 hover:bg-indigo-500 text-white font-mono text-[9px] font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer flex items-center justify-center"
                          >
                            View details
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

            </div>
          )}

          {/* TAB 3: RECENTLY VIEWED HISTORY */}
          {activeTab === 'recently-viewed' && (
            <div className="space-y-6">
              
              <div className="flex items-center justify-between border-b border-neutral-100 dark:border-white/5 pb-4">
                <div>
                  <h4 className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">
                    Lecture Hall Fit History
                  </h4>
                  <p className="text-[11px] text-neutral-500 dark:text-white/30 italic font-light mt-0.5">
                    Chronological tracking of recently discovered heavyweight apparel.
                  </p>
                </div>
                
                {recentlyViewedProducts.length > 0 && (
                  <button
                    onClick={handleClearRecentlyViewed}
                    className="flex items-center gap-1 text-red-600 dark:text-red-400 hover:underline text-[10px] font-mono uppercase font-bold cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear logs</span>
                  </button>
                )}
              </div>

              {recentlyViewedProducts.length === 0 ? (
                <div className="py-16 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-neutral-100 dark:bg-white/5 flex items-center justify-center mx-auto text-neutral-400">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-neutral-800 dark:text-white uppercase font-mono tracking-wider">
                      History is clean
                    </p>
                    <p className="text-[11px] text-neutral-400 dark:text-white/30 max-w-xs mx-auto">
                      Items will automatically pop up here as you discover and view different products inside the simulator.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {recentlyViewedProducts.map((product) => (
                    <div 
                      key={product.id}
                      className="bg-neutral-50 dark:bg-white/2 border border-neutral-200 dark:border-white/5 p-3 rounded-xl flex items-center justify-between gap-4 text-left hover:border-indigo-500/20 transition-all"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img 
                          src={product.images[0]} 
                          alt={product.title} 
                          referrerPolicy="no-referrer"
                          className="w-11 h-11 object-cover rounded-lg flex-shrink-0"
                        />
                        <div className="min-w-0">
                          <span className="text-[8px] font-mono text-neutral-400 block">
                            {product.brand}
                          </span>
                          <h5 className="text-xs font-bold text-neutral-800 dark:text-white truncate">
                            {product.title}
                          </h5>
                          <span className="text-[10px] font-mono font-bold text-indigo-500">
                            ₹{product.price}
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={() => onSelectProduct(product.id)}
                        className="h-8 px-3.5 border border-neutral-200 dark:border-white/10 hover:bg-neutral-100 dark:hover:bg-white/5 text-neutral-700 dark:text-white font-mono text-[9px] font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer flex items-center justify-center flex-shrink-0"
                      >
                        Inspect item
                      </button>
                    </div>
                  ))}
                </div>
              )}

            </div>
          )}

          {/* TAB 4: JWT GATEWAY DETAILS */}
          {activeTab === 'jwt' && (
            <div className="space-y-6">
              
              <div className="flex items-center justify-between border-b border-neutral-100 dark:border-white/5 pb-4">
                <div>
                  <h4 className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">
                    JWT Integration Playground
                  </h4>
                  <p className="text-[11px] text-neutral-500 dark:text-white/30 italic font-light mt-0.5">
                    Visual audit logs demonstrating client authorization mechanisms.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Visual token details */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="space-y-1">
                    <span className="block text-[9px] font-mono text-neutral-400 uppercase tracking-widest">
                      Signed Auth Token in localStorage
                    </span>
                    <div className="bg-neutral-900 rounded-2xl p-4 font-mono text-[9px] text-indigo-400 break-all select-all leading-relaxed relative border border-white/5">
                      <span>{activeJWT}</span>
                    </div>
                  </div>

                  <div className="p-4 bg-indigo-500/5 border border-indigo-500/10 rounded-2xl text-[11px] text-neutral-500 dark:text-white/40 leading-relaxed space-y-2">
                    <div className="flex items-center gap-1 text-indigo-600 dark:text-indigo-400 font-mono font-bold uppercase text-[10px]">
                      <Info className="w-4 h-4" />
                      <span>Why use JWT placeholders?</span>
                    </div>
                    <p className="font-light">
                      JSON Web Tokens allow the frontend to safely store verified student details. Our mock system signs this token when verifying student mail, and decodes claims on subsequent views to keep routes protected without calling a persistent server backend.
                    </p>
                  </div>
                </div>

                {/* API Placeholder tester */}
                <div className="lg:col-span-5 bg-neutral-50 dark:bg-white/2 border border-neutral-200 dark:border-white/5 rounded-2xl p-5 space-y-4">
                  <div className="flex items-center gap-1.5 text-indigo-500">
                    <RefreshCw className="w-4 h-4 animate-spin-slow" />
                    <h5 className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-800 dark:text-white">
                      Mock API Client Tester
                    </h5>
                  </div>

                  <p className="text-[10px] text-neutral-500 dark:text-white/40 leading-relaxed font-light">
                    Trigger a mock server-side API query using the Authorization token currently saved in your sandbox.
                  </p>

                  <div className="space-y-2 pt-1 text-[10px] font-mono">
                    <div className="p-2.5 bg-neutral-900 text-neutral-300 rounded-xl space-y-1 leading-relaxed border border-white/5">
                      <div className="text-[8px] uppercase tracking-widest text-emerald-400 font-black">
                        Outgoing Request
                      </div>
                      <div className="text-white">GET /api/v1/student/vouchers</div>
                      <div className="text-neutral-400">Authorization: Bearer cf_jwt_...</div>
                    </div>

                    <button
                      onClick={() => {
                        onLogEvent?.("Mock HTTP GET request sent with Authorization header. Mock API returned 200 OK.");
                        onLogEvent?.("Response claims decoded. Loaded 4 active student voucher codes.");
                      }}
                      className="w-full h-9 bg-indigo-600 hover:bg-indigo-500 text-white font-mono text-[9px] font-bold uppercase tracking-widest rounded-xl transition-all cursor-pointer shadow flex items-center justify-center gap-1"
                    >
                      <span>Simulate GET Request</span>
                    </button>
                  </div>
                </div>

              </div>

            </div>
          )}

        </motion.div>
      </AnimatePresence>

    </div>
  );
};
