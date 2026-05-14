'use client';

import React from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { OrderQueryParams } from '../types';
import { ExceptionsSummarySignals } from './ExceptionsSummarySignals';
import { OrdersGrid } from './OrdersGrid';
import { ExceptionsQueue } from './ExceptionsQueue';
import { OrderDetailsDrawer } from './OrderDetailsDrawer';
import { PackageOpen, AlertOctagon, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

interface OrdersClientContainerProps {
  searchParams: OrderQueryParams;
}

export const OrdersClientContainer: React.FC<OrdersClientContainerProps> = ({ searchParams }) => {
  const router = useRouter();
  const currentParams = useSearchParams();

  const activeTab = searchParams.tab || 'open-orders';
  const orderId = searchParams.orderId || null;

  const updateUrl = (newParams: Partial<OrderQueryParams>, usePush = false) => {
    const params = new URLSearchParams(currentParams.toString());

    Object.entries(newParams).forEach(([key, value]) => {
      if (value === undefined || value === null || value === '') {
        params.delete(key);
      } else {
        params.set(key, String(value));
      }
    });

    const url = `?${params.toString()}`;
    if (usePush) {
      router.push(url, { scroll: false });
    } else {
      router.replace(url, { scroll: false });
    }
  };

  return (
    <div className="space-y-6">
      {/* KPI Triage Banner */}
      <ExceptionsSummarySignals />

      {/* Navigation Tabs & Filter Bar */}
      <div className="bg-zinc-900/40 p-2 rounded-2xl border border-zinc-800/80 backdrop-blur-md flex flex-col md:flex-row items-center justify-between gap-4 shadow-lg">
        {/* Custom Premium Tabs */}
        <div className="flex items-center gap-2 p-1 bg-zinc-950/80 rounded-xl border border-zinc-800 w-full md:w-auto">
          <button
            onClick={() => updateUrl({ tab: 'open-orders', page: 0 }, true)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${
              activeTab === 'open-orders'
                ? 'bg-gradient-to-r from-emerald-600 to-emerald-500 text-white shadow-md shadow-emerald-950'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/60'
            }`}
          >
            <PackageOpen className="h-4 w-4" />
            Open Orders
          </button>

          <button
            onClick={() => updateUrl({ tab: 'exceptions', page: 0 }, true)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${
              activeTab === 'exceptions'
                ? 'bg-gradient-to-r from-red-600 to-red-500 text-white shadow-md shadow-red-950'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/60'
            }`}
          >
            <AlertOctagon className="h-4 w-4" />
            Exceptions Queue
          </button>
        </div>

        {/* Debounced Search / Filter */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
          <Input
            placeholder={activeTab === 'open-orders' ? 'Search open orders...' : 'Search exceptions...'}
            defaultValue={searchParams.q || ''}
            onChange={(e) => updateUrl({ q: e.target.value, page: 0 }, false)}
            className="pl-10 h-11 bg-zinc-950/80 border-zinc-800 focus:border-emerald-500 text-zinc-200 placeholder:text-zinc-500 rounded-xl w-full"
          />
        </div>
      </div>

      {/* Main Grid View */}
      {activeTab === 'open-orders' ? (
        <OrdersGrid
          searchParams={searchParams}
          onSelectOrder={(id) => updateUrl({ orderId: id }, false)}
        />
      ) : (
        <ExceptionsQueue
          searchParams={searchParams}
          onSelectOrder={(id) => updateUrl({ orderId: id }, false)}
        />
      )}

      {/* Sliding Order Details Drawer */}
      <OrderDetailsDrawer
        orderId={orderId}
        onClose={() => updateUrl({ orderId: null }, false)}
      />
    </div>
  );
};
