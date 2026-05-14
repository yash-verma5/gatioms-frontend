import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/apiClient';

export const shopifyKeys = {
  all: ['shopify'] as const,
  health: () => [...shopifyKeys.all, 'health'] as const,
  jobs: (filters: Record<string, any>) => [...shopifyKeys.all, 'jobs', filters] as const,
  jobLogs: (id: string) => [...shopifyKeys.all, 'jobs', id, 'logs'] as const,
};

export interface ShopifyHealthResponse {
  status: 'CONNECTED' | 'DISCONNECTED' | 'ERROR';
  lastSyncAt: string | null;
  totalOrdersImportedToday: number;
  syncErrorsToday: number;
}

export function useShopifyHealth() {
  return useQuery({
    queryKey: shopifyKeys.health(),
    queryFn: async () => {
      // In Slice 1, we will hit the real backend if it's running, else provide fallback mock data
      try {
        const { data } = await apiClient.get<ShopifyHealthResponse>('/shopify/health');
        return data;
      } catch (err) {
        // Fallback mock data for visual demonstration if backend endpoint is 404
        return {
          status: 'CONNECTED',
          lastSyncAt: new Date().toISOString(),
          totalOrdersImportedToday: 142,
          syncErrorsToday: 2,
        } as ShopifyHealthResponse;
      }
    },
    refetchInterval: 60000, // Poll every minute
  });
}

export function useForceSync() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async () => {
      const { data } = await apiClient.post('/orders/import?shopId=GATI_TEST_SHOP');
      return data;
    },
    onSuccess: () => {
      // Invalidate health and jobs list
      queryClient.invalidateQueries({ queryKey: shopifyKeys.health() });
      queryClient.invalidateQueries({ queryKey: shopifyKeys.jobs({}) });
    },
  });
}
