'use client';

import { useShopifyHealth } from '../hooks/useShopifyHealth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Activity, Clock, ShoppingCart, AlertTriangle } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export function ShopifyHealthKPIs() {
  const { data, isLoading, isError } = useShopifyHealth();

  if (isLoading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-4 w-4 rounded-full" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-8 w-16" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (isError || !data) {
    return <div className="text-red-500">Failed to load health metrics.</div>;
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Connection Status</CardTitle>
          <Activity className={`h-4 w-4 ${data.status === 'CONNECTED' ? 'text-green-500' : 'text-red-500'}`} />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{data.status}</div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Last Sync</CardTitle>
          <Clock className="h-4 w-4 text-slate-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {data.lastSyncAt ? formatDistanceToNow(new Date(data.lastSyncAt), { addSuffix: true }) : 'Never'}
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Orders Imported Today</CardTitle>
          <ShoppingCart className="h-4 w-4 text-slate-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{data.totalOrdersImportedToday}</div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Sync Errors Today</CardTitle>
          <AlertTriangle className={`h-4 w-4 ${data.syncErrorsToday > 0 ? 'text-amber-500' : 'text-slate-500'}`} />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{data.syncErrorsToday}</div>
        </CardContent>
      </Card>
    </div>
  );
}
