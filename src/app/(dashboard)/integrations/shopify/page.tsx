import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import { shopifyKeys } from '@/features/shopify/hooks/useShopifyHealth';
import { ShopifyHealthKPIs } from '@/features/shopify/components/ShopifyHealthKPIs';
import { ShopifyControlsSection } from '@/features/shopify/components/ShopifyControlsSection';
import { JobsDataTable } from '@/features/shopify/components/JobsDataTable';
import { JobDetailsDrawer } from '@/features/shopify/components/JobDetailsDrawer';
import { Suspense } from 'react';

export const metadata = {
  title: 'Shopify Integration | GatiOMS',
};

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

export default async function ShopifyIntegrationPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  // Await searchParams per Next.js 15 async requirements
  await searchParams;

  // 1. Create a request-scoped QueryClient to prevent cross-request leakage
  const queryClient = new QueryClient();

  // 2. Prefetch the health data server-side
  await queryClient.prefetchQuery({
    queryKey: shopifyKeys.health(),
    queryFn: async () => {
      return null; 
    },
  });

  const dehydratedState = dehydrate(queryClient);

  return (
    <div className="flex-1 space-y-4">
      <div className="flex items-center justify-between space-y-2 mb-6">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Shopify Integration</h2>
      </div>

      <HydrationBoundary state={dehydratedState}>
        <div className="space-y-8">
          <Suspense fallback={<div>Loading KPIs...</div>}>
            <ShopifyHealthKPIs />
          </Suspense>

          <div className="space-y-4">
            <ShopifyControlsSection />
            <Suspense fallback={<div>Loading Jobs...</div>}>
              <JobsDataTable />
            </Suspense>
          </div>
        </div>

        {/* Drawer is fully self-managed on the client via URL parameters */}
        <JobDetailsDrawer />
      </HydrationBoundary>
    </div>
  );
}
