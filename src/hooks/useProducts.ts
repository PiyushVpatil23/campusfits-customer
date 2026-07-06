import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { productsService } from '../api/services/products';
import { ProductFilter } from '../types';

/**
 * Custom hook to fetch all products matching filters with TanStack Query.
 */
export function useProducts(filters?: ProductFilter) {
  return useQuery({
    queryKey: ['products', filters],
    queryKeyHashFn: (key) => JSON.stringify(key),
    queryFn: () => productsService.getProducts(filters),
    staleTime: 1000 * 60 * 5, // 5 minutes cache lifetime
    placeholderData: (previousData) => previousData,
  });
}

/**
 * Custom hook to fetch a single product details.
 */
export function useProductDetails(id: string | null) {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => productsService.getProductById(id || ''),
    enabled: !!id,
    staleTime: 1000 * 60 * 10, // 10 minutes cache
  });
}

/**
 * Custom hook to subscribe to the college discount circular.
 */
export function useSubscribeNewsletter() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (email: string) => productsService.subscribeNewsletter(email),
    onSuccess: () => {
      // Invalidate queries or perform feedback
      queryClient.invalidateQueries({ queryKey: ['profile'] });
    },
  });
}
