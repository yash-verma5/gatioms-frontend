import { apiClient } from '@/lib/apiClient';
import {
  PaginatedResponse,
  OrderSummary,
  OrderException,
  ExceptionsSummary,
  OrderDetail,
  OrderActionRequest,
  OrderActionResponse,
  OrderQueryParams,
} from '../types';

export const ordersKeys = {
  all: ['orders'] as const,
  list: (params: OrderQueryParams) => [...ordersKeys.all, 'list', params] as const,
  exceptions: (params: OrderQueryParams) => [...ordersKeys.all, 'exceptions', params] as const,
  exceptionsSummary: () => [...ordersKeys.all, 'exceptionsSummary'] as const,
  detail: (orderId: string) => [...ordersKeys.all, 'detail', orderId] as const,
};

export const fetchOrders = async (params: OrderQueryParams): Promise<PaginatedResponse<OrderSummary>> => {
  const { data } = await apiClient.get<PaginatedResponse<OrderSummary>>('/orders', { params });
  return data;
};

export const fetchExceptions = async (params: OrderQueryParams): Promise<PaginatedResponse<OrderException>> => {
  const { data } = await apiClient.get<PaginatedResponse<OrderException>>('/orders/exceptions', { params });
  return data;
};

export const fetchExceptionsSummary = async (): Promise<ExceptionsSummary> => {
  const { data } = await apiClient.get<ExceptionsSummary>('/orders/exceptions/summary');
  return data;
};

export const fetchOrderDetail = async (orderId: string): Promise<OrderDetail> => {
  const { data } = await apiClient.get<OrderDetail>(`/orders/${orderId}`);
  return data;
};

export const executeOrderAction = async ({
  orderId,
  request,
  idempotencyKey,
}: {
  orderId: string;
  request: OrderActionRequest;
  idempotencyKey?: string;
}): Promise<OrderActionResponse> => {
  const headers: Record<string, string> = {};
  if (idempotencyKey) {
    headers['Idempotency-Key'] = idempotencyKey;
  }
  const { data } = await apiClient.post<OrderActionResponse>(`/orders/${orderId}/actions`, request, { headers });
  return data;
};
