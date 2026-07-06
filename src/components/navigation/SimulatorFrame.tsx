import React, { useState } from 'react';
import { Laptop, Tablet, Smartphone, Info, RefreshCw, Flame, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface SimulatorFrameProps {
  children: (viewport: 'desktop' | 'tablet' | 'mobile') => React.ReactNode;
  onViewportChange?: (viewport: 'desktop' | 'tablet' | 'mobile') => void;
  onLogEvent?: (log: string) => void;
}

export const SimulatorFrame = ({ children, onViewportChange, onLogEvent }: SimulatorFrameProps) => {
  const [viewport, setViewport] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  const handleViewportSwitch = (mode: 'desktop' | 'tablet' | 'mobile') => {
    setViewport(mode);
    onViewportChange?.(mode);
    onLogEvent?.(`Switched simulator resolution to: ${mode.toUpperCase()} view (${
      mode === 'desktop' ? '1200px' : mode === 'tablet' ? '768px' : '375px'
    })`);
  };

  return (
    <div className="w-full bg-neutral-50 dark:bg-[#111111] border border-neutral-200 dark:border-white/5 rounded-[32px] overflow-hidden p-6 shadow-lg text-left space-y-6">
      
      {/* Simulation Controls Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-neutral-200 dark:border-white/5 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-indigo-500 animate-ping" />
            <h3 className="text-sm font-bold uppercase tracking-wider font-mono text-indigo-600 dark:text-indigo-400">
              Interactive Viewport Simulator
            </h3>
          </div>
          <p className="text-xs text-neutral-500 dark:text-white/40 font-light">
            Toggle resolutions to test the high-fidelity **Responsive Navigation** system.
          </p>
        </div>

        {/* Viewport Selectors */}
        <div className="flex bg-neutral-200 dark:bg-white/5 p-1 rounded-2xl border border-neutral-300 dark:border-white/5 shadow-inner">
          <button
            onClick={() => handleViewportSwitch('desktop')}
            className={`px-4 py-2.5 rounded-xl font-mono text-[10px] font-bold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer ${
              viewport === 'desktop'
                ? 'bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white shadow-md'
                : 'text-neutral-500 dark:text-white/40 hover:text-neutral-700 dark:hover:text-white'
            }`}
          >
            <Laptop className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Desktop</span>
          </button>
          <button
            onClick={() => handleViewportSwitch('tablet')}
            className={`px-4 py-2.5 rounded-xl font-mono text-[10px] font-bold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer ${
              viewport === 'tablet'
                ? 'bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white shadow-md'
                : 'text-neutral-500 dark:text-white/40 hover:text-neutral-700 dark:hover:text-white'
            }`}
          >
            <Tablet className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Tablet</span>
          </button>
          <button
            onClick={() => handleViewportSwitch('mobile')}
            className={`px-4 py-2.5 rounded-xl font-mono text-[10px] font-bold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer ${
              viewport === 'mobile'
                ? 'bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white shadow-md'
                : 'text-neutral-500 dark:text-white/40 hover:text-neutral-700 dark:hover:text-white'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Mobile</span>
          </button>
        </div>
      </div>

      {/* Simulator Device Frame Container */}
      <div className="flex justify-center items-start bg-neutral-100 dark:bg-black/40 rounded-3xl p-4 md:p-8 min-h-[480px] transition-all duration-300">
        
        <div
          className="transition-all duration-300 ease-out bg-white dark:bg-[#0a0a0a] border shadow-2xl relative flex flex-col justify-between"
          style={{
            width: viewport === 'desktop' ? '100%' : viewport === 'tablet' ? '768px' : '375px',
            minHeight: '400px',
            borderRadius: viewport === 'desktop' ? '16px' : '32px',
            borderColor: 'var(--color-neutral-300, #d4d4d4)'
          }}
        >
          {/* Simulated Browser Bar (Only on Tablet & Mobile) */}
          {viewport !== 'desktop' && (
            <div className="w-full h-8 bg-neutral-150 dark:bg-[#121212] border-b border-neutral-300 dark:border-white/5 px-4 flex items-center justify-between rounded-t-[31px]">
              {/* Speaker pill/camera dot */}
              <div className="flex gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-neutral-300 dark:bg-white/20" />
                <div className="w-1.5 h-1.5 rounded-full bg-neutral-300 dark:bg-white/20" />
              </div>
              {/* Address Bar */}
              <div className="bg-neutral-200 dark:bg-white/5 border border-neutral-300 dark:border-white/5 rounded-md px-4 py-0.5 text-[9px] font-mono text-neutral-500 dark:text-white/30 truncate max-w-[200px]">
                https://campusfits.index/nav-system
              </div>
              {/* Status info */}
              <div className="text-[8px] font-mono text-neutral-400 dark:text-white/20">
                LTE 100%
              </div>
            </div>
          )}

          {/* Render target children inside simulated viewport */}
          <div className="flex-grow flex flex-col justify-between">
            {children(viewport)}
          </div>
        </div>

      </div>

      {/* Micro Info Note */}
      <div className="flex items-start gap-2.5 p-3.5 bg-neutral-100 dark:bg-white/2 rounded-2xl border border-neutral-200 dark:border-white/5 text-[11px] text-neutral-500 dark:text-white/40 leading-relaxed font-light">
        <Info className="w-4 h-4 text-indigo-500 flex-shrink-0 mt-0.5" />
        <p>
          In **Desktop View**, hover/click categories to interact with the full-column **Mega Menu** and detailed **Profile Dropdown**. In **Tablet/Mobile View**, the system collapses the headers dynamically and binds links into the responsive drawer menu.
        </p>
      </div>

    </div>
  );
};
