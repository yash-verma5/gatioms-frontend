'use client';

import { useForceSync } from '../hooks/useShopifyHealth';
import { Button } from '@/components/ui/button';
import { RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

export function ShopifyControlsSection() {
  const { mutate, isPending } = useForceSync();

  const handleSync = () => {
    mutate(undefined, {
      onSuccess: () => {
        toast.success("Manual sync triggered successfully.");
      },
      onError: (err: any) => {
        toast.error(err.response?.data?.message || "Failed to trigger sync. Please try again.");
      }
    });
  };

  return (
    <div className="flex items-center justify-between py-4">
      <div>
        <h2 className="text-lg font-semibold tracking-tight">Sync History</h2>
        <p className="text-sm text-slate-500">View recent Shopify order import jobs and their execution logs.</p>
      </div>
      <Button 
        onClick={handleSync} 
        disabled={isPending}
        className="gap-2"
      >
        <RefreshCw className={`h-4 w-4 ${isPending ? 'animate-spin' : ''}`} />
        {isPending ? 'Syncing...' : 'Force Manual Sync'}
      </Button>
    </div>
  );
}
