/**
 * Formats a number to Indian Rupee (INR) currency style.
 */
export const formatINR = (value: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
};

/**
 * Calculates absolute savings between original and current price.
 */
export const calculateSavings = (original: number, current: number): number => {
  return Math.max(0, original - current);
};

/**
 * Calculates discount percentage.
 */
export const calculateDiscountPercent = (original: number, current: number): number => {
  if (original <= 0) return 0;
  return Math.round(((original - current) / original) * 100);
};

/**
 * Formats a date string to a human-readable local date.
 */
export const formatDate = (dateString: string): string => {
  try {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  } catch {
    return dateString;
  }
};
