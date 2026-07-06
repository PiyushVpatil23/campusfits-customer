import React from 'react';

export const ProductCardSkeleton = () => {
  return (
    <div className="bg-white dark:bg-[#0c0c0c] border border-neutral-200 dark:border-white/10 rounded-3xl p-4.5 space-y-4 shadow-sm animate-pulse flex flex-col justify-between h-full">
      <div className="space-y-4 w-full">
        {/* Shimmer Image Area */}
        <div className="relative aspect-[4/5] w-full rounded-2xl bg-neutral-200 dark:bg-white/5 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full animate-[shimmer_1.5s_infinite]" />
        </div>

        {/* Shimmer Metadata & Title */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="h-3 w-16 bg-neutral-200 dark:bg-white/5 rounded-full" />
            <div className="h-4 w-10 bg-neutral-200 dark:bg-white/5 rounded-md" />
          </div>
          <div className="h-5 w-3/4 bg-neutral-200 dark:bg-white/5 rounded-lg" />
          <div className="h-3.5 w-full bg-neutral-200 dark:bg-white/5 rounded-md" />
          <div className="h-3.5 w-5/6 bg-neutral-200 dark:bg-white/5 rounded-md" />
        </div>
      </div>

      {/* Shimmer Price & Offer Tiers */}
      <div className="pt-3 border-t border-neutral-150 dark:border-white/5 space-y-2">
        <div className="flex items-baseline gap-2">
          <div className="h-5 w-20 bg-neutral-200 dark:bg-white/5 rounded-md" />
          <div className="h-3.5 w-12 bg-neutral-200 dark:bg-white/5 rounded-md" />
        </div>
        
        {/* Shimmer Affiliate Offers */}
        <div className="space-y-1.5 mt-2">
          <div className="h-7 w-full bg-neutral-100 dark:bg-white/2 border border-neutral-200 dark:border-white/5 rounded-xl" />
          <div className="h-7 w-full bg-neutral-100 dark:bg-white/2 border border-neutral-200 dark:border-white/5 rounded-xl" />
        </div>
      </div>
    </div>
  );
};

interface ProductGridSkeletonProps {
  count?: number;
}

export const ProductGridSkeleton = ({ count = 6 }: ProductGridSkeletonProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  );
};
