import { cn } from '../../utils/helpers';

interface SkeletonProps {
  className?: string;
}

export const Skeleton = ({ className }: SkeletonProps) => {
  return (
    <div
      className={cn(
        'bg-white/5 animate-pulse rounded-2xl',
        className
      )}
    />
  );
};

export const ProductCardSkeleton = () => {
  return (
    <div className="bg-[#0d0d0d] border border-white/5 rounded-3xl overflow-hidden p-4 space-y-4">
      {/* Product Image Skeleton */}
      <Skeleton className="aspect-[3/4] w-full rounded-2xl" />
      
      {/* Brand & Heart Skeleton */}
      <div className="flex justify-between items-center">
        <Skeleton className="h-3 w-16" />
        <Skeleton className="h-5 w-5 rounded-full" />
      </div>

      {/* Title Skeleton */}
      <div className="space-y-1.5">
        <Skeleton className="h-4 w-4/5" />
        <Skeleton className="h-3 w-1/2" />
      </div>

      {/* Pricing Skeleton */}
      <div className="flex items-center justify-between pt-2">
        <div className="flex gap-2">
          <Skeleton className="h-4 w-10" />
          <Skeleton className="h-3 w-8" />
        </div>
        <Skeleton className="h-6 w-16 rounded-full" />
      </div>
    </div>
  );
};

export const ProductGridSkeleton = ({ count = 4 }: { count?: number }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
};
