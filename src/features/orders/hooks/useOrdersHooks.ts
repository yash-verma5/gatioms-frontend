import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  ordersKeys,
  fetchOrders,
  fetchExceptions,
  fetchExceptionsSummary,
  fetchOrderDetail,
  executeOrderAction,
} from '../api/keys';
import { OrderQueryParams, OrderActionRequest, OrderActionResponse } from '../types';

export const useOrdersQuery = (params: OrderQueryParams) => {
  return useQuery({
    queryKey: ordersKeys.list(params),
    queryFn: () => fetchOrders(params),
    staleTime: 1000 * 30, // 30 seconds
  });
};

export const useExceptionsQuery = (params: OrderQueryParams) => {
  return useQuery({
    queryKey: ordersKeys.exceptions(params),
    queryFn: () => fetchExceptions(params),
    staleTime: 1000 * 30,
  });
};

export const useExceptionsSummaryQuery = () => {
  return useQuery({
    queryKey: ordersKeys.exceptionsSummary(),
    queryFn: fetchExceptionsSummary,
    refetchInterval: 1000 * 60, // Refetch every minute
  });
};

export const useOrderDetailQuery = (orderId: string | null) => {
  return useQuery({
    queryKey: orderId ? ordersKeys.detail(orderId) : ['orders', 'no-detail'],
    queryFn: () => (orderId ? fetchOrderDetail(orderId) : Promise.reject('No orderId')),
    enabled: !!orderId,
    staleTime: 1000 * 30,
  });
};

export const useOrderActionMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<
    OrderActionResponse,
    Error,
    { orderId: string; request: OrderActionRequest; idempotencyKey?: string }
  >({
    mutationFn: executeOrderAction,
    onSuccess: (data, variables) => {
      // Invalidate relevant queries
      queryClient.invalidateQueries({ queryKey: ordersKeys.all });
    },
  });
};
