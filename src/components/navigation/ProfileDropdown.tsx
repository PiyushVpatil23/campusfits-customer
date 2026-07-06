import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Wallet, Heart, Settings, ShieldAlert, LogOut, CheckCircle, HelpCircle } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

interface ProfileDropdownProps {
  onClose: () => void;
  onLogEvent?: (log: string) => void;
}

export const ProfileDropdown = ({ onClose, onLogEvent }: ProfileDropdownProps) => {
  const { profile, logout, login, activePage, setActivePage } = useAuth();
  const [cookieConsent, setCookieConsent] = useState(true);

  const handleToggleConsent = () => {
    const newState = !cookieConsent;
    setCookieConsent(newState);
    onLogEvent?.(`Toggled affiliate cookie consent to: ${newState ? 'ENABLED' : 'DISABLED'}`);
  };

  const handleLogout = () => {
    onLogEvent?.('User clicked Simulated Logout. Resetting back to Guest Student.');
    logout();
    onClose();
  };

  const handleDemoLogin = () => {
    onLogEvent?.('User triggered Instant Student Verification. Redirecting to Auth Portal.');
    setActivePage('auth');
    onClose();
  };

  return (
    <div className="absolute top-full right-0 mt-2 w-80 bg-white dark:bg-[#0c0c0c] border border-neutral-200 dark:border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-150 text-left">
      {/* 1. Header Profile Badge */}
      <div className="p-4 border-b border-neutral-100 dark:border-white/5 bg-neutral-50 dark:bg-white/2">
        <div className="flex items-center gap-3">
          {profile?.role === 'guest' ? (
            <div className="w-10 h-10 rounded-full bg-neutral-200 dark:bg-white/5 flex items-center justify-center border border-neutral-300 dark:border-white/10 font-bold font-mono text-neutral-600 dark:text-white/40">
              ?
            </div>
          ) : (
            <img
              src={profile?.avatarUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"}
              alt="Student Avatar"
              className="w-10 h-10 rounded-full object-cover border border-indigo-500/30"
            />
          )}

          <div className="min-w-0 flex-grow">
            <h4 className="text-xs font-mono font-bold text-neutral-800 dark:text-white truncate uppercase tracking-wider">
              {profile ? profile.name : 'Guest Student'}
            </h4>
            <p className="text-[10px] text-neutral-500 dark:text-white/40 truncate font-mono">
              {profile ? profile.email : 'Unverified student account'}
            </p>
          </div>
        </div>

        {/* University Badge if logged in */}
        {profile && profile.role === 'student' && (
          <div className="mt-3 flex items-center gap-1.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 px-2 py-1 rounded-md text-[9px] font-mono font-bold">
            <CheckCircle className="w-3 h-3 text-emerald-500" />
            <span className="truncate">{profile.university}</span>
          </div>
        )}
      </div>

      {/* 2. Key Metrics Showcase */}
      {profile && profile.role === 'student' ? (
        <div className="grid grid-cols-2 border-b border-neutral-100 dark:border-white/5 text-center divide-x divide-neutral-100 dark:divide-white/5">
          <button 
            onClick={() => {
              setActivePage('profile');
              onClose();
              onLogEvent?.('Navigating to saved Wishlist items.');
            }}
            className="p-3 hover:bg-neutral-50 dark:hover:bg-white/2 cursor-pointer transition-colors"
          >
            <span className="block text-[9px] font-mono text-neutral-400 dark:text-white/30 uppercase tracking-wider">
              Saved Deals
            </span>
            <div className="flex items-center justify-center gap-1 text-red-500 font-mono font-bold mt-1 text-xs">
              <Heart className="w-3.5 h-3.5 fill-red-500/20" />
              <span>{profile.wishlistIds.length} items</span>
            </div>
          </button>
          <button 
            onClick={() => {
              setActivePage('profile');
              onClose();
              onLogEvent?.('Navigating to student savings records.');
            }}
            className="p-3 hover:bg-neutral-50 dark:hover:bg-white/2 cursor-pointer transition-colors"
          >
            <span className="block text-[9px] font-mono text-neutral-400 dark:text-white/30 uppercase tracking-wider">
              Student Savings
            </span>
            <div className="flex items-center justify-center gap-1 text-emerald-500 font-mono font-bold mt-1 text-xs">
              <Wallet className="w-3.5 h-3.5" />
              <span>₹{profile.savingsTotal}</span>
            </div>
          </button>
        </div>
      ) : null}

      {/* 3. Dropdown Menu Links */}
      <div className="p-2.5 space-y-1">
        {profile?.role === 'guest' ? (
          <button
            onClick={handleDemoLogin}
            className="w-full text-left px-3 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-mono text-[10px] font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <ShieldAlert className="w-4 h-4" />
            Verify Student Mail
          </button>
        ) : (
          <>
            <button
              onClick={() => {
                onLogEvent?.('Clicked Profile Menu: "Edit Student Specs"');
                setActivePage('profile');
                onClose();
              }}
              className="w-full text-left px-3 py-2 hover:bg-neutral-100 dark:hover:bg-white/5 rounded-xl text-xs text-neutral-600 dark:text-white/70 hover:text-neutral-800 dark:hover:text-white transition-all cursor-pointer flex items-center gap-2.5"
            >
              <User className="w-4 h-4 text-neutral-400" />
              <span>Edit Student Specs</span>
            </button>
            <button
              onClick={() => {
                onLogEvent?.('Clicked Profile Menu: "Catalog Preferences"');
                setActivePage('profile');
                onClose();
              }}
              className="w-full text-left px-3 py-2 hover:bg-neutral-100 dark:hover:bg-white/5 rounded-xl text-xs text-neutral-600 dark:text-white/70 hover:text-neutral-800 dark:hover:text-white transition-all cursor-pointer flex items-center gap-2.5"
            >
              <Settings className="w-4 h-4 text-neutral-400" />
              <span>Catalog Preferences</span>
            </button>
          </>
        )}

        {/* Affiliate Toggle settings */}
        <div className="border-t border-neutral-100 dark:border-white/5 my-2 pt-2 px-3 pb-1">
          <div className="flex items-center justify-between">
            <div className="text-[10px] font-mono text-neutral-500 dark:text-white/40 uppercase tracking-wider flex items-center gap-1">
              <span>Affiliate Cookies</span>
              <HelpCircle className="w-3 h-3 text-neutral-400 dark:text-white/20" title="Auto-appends direct affiliate discounts during redirection." />
            </div>
            <button
              onClick={handleToggleConsent}
              className={`w-8 h-4 rounded-full p-0.5 transition-colors cursor-pointer ${
                cookieConsent ? 'bg-indigo-600' : 'bg-neutral-300 dark:bg-white/10'
              }`}
            >
              <div
                className={`w-3 h-3 rounded-full bg-white transition-transform ${
                  cookieConsent ? 'translate-x-4' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
          <p className="text-[9px] text-neutral-400 dark:text-white/20 leading-relaxed font-light mt-1">
            Toggle wrapping active commissions. If active, CampusFits securely appends college vouchers into Myntra/AJIO redirections.
          </p>
        </div>

        {profile?.role !== 'guest' && (
          <button
            onClick={handleLogout}
            className="w-full text-left px-3 py-2 hover:bg-red-500/10 dark:hover:bg-red-500/10 rounded-xl text-xs text-red-600 dark:text-red-400 transition-all cursor-pointer flex items-center gap-2.5 mt-1 border-t border-neutral-100 dark:border-white/5 pt-2"
          >
            <LogOut className="w-4 h-4" />
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider">Log out student</span>
          </button>
        )}
      </div>
    </div>
  );
};
