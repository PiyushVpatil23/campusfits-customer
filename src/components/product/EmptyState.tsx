import React from 'react';
import { ArchiveX, RefreshCw } from 'lucide-react';

interface EmptyStateProps {
  title?: string;
  description?: string;
  onReset?: () => void;
}

export const EmptyState = ({
  title = 'No Student Outfits Found',
  description = 'Try broadening your filter parameters, adjusting the price sliders, or changing categories to find matching college wear.',
  onReset,
}: EmptyStateProps) => {
  return (
    <div
      id="product-empty-state"
      className="flex flex-col items-center justify-center text-center p-12 bg-neutral-50 dark:bg-neutral-900/10 border border-neutral-200/50 dark:border-white/5 rounded-3xl"
    >
      <div className="h-16 w-16 rounded-full bg-indigo-50 dark:bg-indigo-950/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-5 border border-indigo-100 dark:border-indigo-500/15">
        <ArchiveX className="w-8 h-8" />
      </div>

      <h3 className="text-lg font-bold text-neutral-800 dark:text-white mb-2 uppercase font-mono tracking-tight">
        {title}
      </h3>

      <p className="text-sm text-neutral-500 dark:text-white/40 max-w-md mx-auto leading-relaxed mb-6 font-light">
        {description}
      </p>

      {onReset && (
        <button
          id="btn-reset-empty-state"
          onClick={onReset}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-mono text-xs font-bold uppercase tracking-wider shadow-md transition-all active:scale-95 cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset All Filters</span>
        </button>
      )}
    </div>
  );
};
