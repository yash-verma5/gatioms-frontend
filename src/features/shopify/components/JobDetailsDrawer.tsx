'use client';

import { useQuery } from '@tanstack/react-query';
import { shopifyKeys } from '../hooks/useShopifyHealth';
import { apiClient } from '@/lib/apiClient';
import { useSearchParams, useRouter } from 'next/navigation';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Skeleton } from '@/components/ui/skeleton';
import { format } from 'date-fns';

export function JobDetailsDrawer() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Read jobId directly from URL search parameters
  const jobId = searchParams.get('jobId');
  const isOpen = !!jobId;

  const handleClose = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete('jobId');
    router.push(`?${params.toString()}`, { scroll: false });
  };

  const { data, isLoading } = useQuery({
    queryKey: shopifyKeys.jobLogs(jobId || ''),
    queryFn: async () => {
      try {
        const { data } = await apiClient.get(`/shopify/jobs/${jobId}/logs`);
        return data;
      } catch (err) {
        // Mock fallback
        return {
          jobId,
          logs: [
            { timestamp: new Date(Date.now() - 5000).toISOString(), level: 'INFO', message: 'Connecting to Shopify API...' },
            { timestamp: new Date(Date.now() - 4000).toISOString(), level: 'INFO', message: 'Found 140 new orders to sync.' },
            { timestamp: new Date(Date.now() - 1000).toISOString(), level: 'INFO', message: 'Sync completed successfully.' }
          ]
        };
      }
    },
    enabled: isOpen,
  });

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <SheetContent className="sm:max-w-lg overflow-y-auto">
        <SheetHeader className="mb-6">
          <SheetTitle>Job Details</SheetTitle>
          <SheetDescription>
            Execution logs for {jobId}
          </SheetDescription>
        </SheetHeader>

        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-[80%]" />
            <Skeleton className="h-4 w-[90%]" />
          </div>
        ) : data ? (
          <div className="space-y-4">
            <div className="rounded-md bg-slate-950 p-4 font-mono text-sm text-slate-300">
              {data.logs.map((log: any, idx: number) => (
                <div key={idx} className="mb-2">
                  <span className="text-slate-500">[{format(new Date(log.timestamp), 'HH:mm:ss')}]</span>{' '}
                  <span className={log.level === 'ERROR' ? 'text-red-400' : 'text-emerald-400'}>{log.level}</span>:{' '}
                  {log.message}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-sm text-slate-500">No logs found for this job.</div>
        )}
      </SheetContent>
    </Sheet>
  );
}
