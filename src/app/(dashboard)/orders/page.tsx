import React from 'react';
import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import { ordersKeys, fetchOrders, fetchExceptions, fetchExceptionsSummary } from '@/features/orders/api/keys';
import { OrdersClientContainer } from '@/features/orders/components/OrdersClientContainer';

export const metadata = {
  title: 'Order Command Center | GatiOMS',
  description: 'Omnichannel Order Command Center & Exceptions Control Tower',
};

interface OrdersPageProps {
  searchParams: { [key: string]: string | string[] | undefined };
}

export default async function OrdersPage({ searchParams }: OrdersPageProps) {
  // Request-isolated query client to prevent cache contamination across server requests
  const queryClient = new QueryClient();

  const tab = typeof searchParams.tab === 'string' ? searchParams.tab : 'open-orders';
  const q = typeof searchParams.q === 'string' ? searchParams.q : undefined;
  const statusId = typeof searchParams.statusId === 'string' ? searchParams.statusId : undefined;
  const channel = typeof searchParams.channel === 'string' ? searchParams.channel : undefined;
  const facilityId = typeof searchParams.facilityId === 'string' ? searchParams.facilityId : undefined;
  const priority = typeof searchParams.priority === 'string' ? searchParams.priority : undefined;

  const queryParams = { tab, q, statusId, channel, facilityId, priority, page: 0, size: 50 };

  // Prefetch critical data in parallel
  await Promise.all([
    queryClient.prefetchQuery({
      queryKey: ordersKeys.exceptionsSummary(),
      queryFn: fetchExceptionsSummary,
    }),
    tab === 'open-orders'
      ? queryClient.prefetchQuery({
          queryKey: ordersKeys.list(queryParams),
          queryFn: () => fetchOrders(queryParams),
        })
      : queryClient.prefetchQuery({
          queryKey: ordersKeys.exceptions(queryParams),
          queryFn: () => fetchExceptions(queryParams),
        }),
  ]);

  return (
    <div className="flex-1 space-y-6 max-w-[1600px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-zinc-800/80 pb-5">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-zinc-100 bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
            Order Command Center
          </h2>
          <p className="text-sm text-zinc-400 mt-1 font-medium">
            Real-time omnichannel fulfillment control tower & exceptions triage matrix.
          </p>
        </div>
      </div>

      <HydrationBoundary state={dehydrate(queryClient)}>
        <OrdersClientContainer searchParams={queryParams} />
      </HydrationBoundary>
    </div>
  );
}
