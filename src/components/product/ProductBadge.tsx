import React from 'react';

export type BadgeType = 'trending' | 'essential' | 'oversized' | 'editors-pick' | 'discount';

interface ProductBadgeProps {
  type: BadgeType;
  value?: string | number;
  className?: string;
}

export const ProductBadge = ({ type, value, className = '' }: ProductBadgeProps) => {
  const styles = {
    trending: 'bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20',
    essential: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20',
    oversized: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20',
    'editors-pick': 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20',
    discount: 'bg-emerald-500 dark:bg-emerald-600 text-white font-mono font-bold px-2 py-1 rounded-md text-[10px] uppercase shadow-sm shadow-emerald-500/10',
  };

  const labels = {
    trending: '🔥 Trending',
    essential: '🎓 Campus Essential',
    oversized: '👕 Oversized Fit',
    'editors-pick': '⭐️ Editor\'s Pick',
    discount: value ? `${value}% OFF` : 'DEAL',
  };

  const isDeal = type === 'discount';

  return (
    <span
      id={`badge-${type}-${value || 'label'}`}
      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[9px] font-mono uppercase font-bold tracking-wider select-none ${styles[type]} ${className}`}
    >
      {isDeal ? value ? `${value}% OFF` : 'DEAL' : labels[type]}
    </span>
  );
};
