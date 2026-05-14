'use client';

import React, { useState } from 'react';
import { useOrderDetailQuery, useOrderActionMutation } from '../hooks/useOrdersHooks';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { format } from 'date-fns';
import { Truck, MapPin, Package, Clock, ShieldAlert, ArrowRight, RefreshCw, XCircle } from 'lucide-react';

interface OrderDetailsDrawerProps {
  orderId: string | null;
  onClose: () => void;
}

export const OrderDetailsDrawer: React.FC<OrderDetailsDrawerProps> = ({ orderId, onClose }) => {
  const { data, isLoading, isError } = useOrderDetailQuery(orderId);
  const mutation = useOrderActionMutation();
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleAction = (action: 'REROUTE' | 'CANCEL' | 'RETRY_ALLOCATION') => {
    if (!orderId) return;
    const idempotencyKey = crypto.randomUUID();
    const payload: any = { action };

    if (action === 'REROUTE') {
      payload.targetFacilityId = 'WAREHOUSE_MUM_02';
      payload.reason = 'Manual override due to stockout';
    } else if (action === 'CANCEL') {
      payload.reason = 'Customer requested cancellation via support';
    }

    mutation.mutate(
      { orderId, request: payload, idempotencyKey },
      {
        onSuccess: (res) => {
          setSuccessMsg(res.message);
          setTimeout(() => setSuccessMsg(null), 5000);
        },
      }
    );
  };

  return (
    <Sheet open={!!orderId} onOpenChange={(open) => !open && onClose()}>
      <SheetContent className="sm:max-w-xl bg-zinc-950/95 border-zinc-800 backdrop-blur-xl overflow-y-auto p-6 shadow-2xl">
        <SheetHeader className="mb-6 border-b border-zinc-800/80 pb-4">
          <div className="flex items-center justify-between">
            <SheetTitle className="text-xl font-bold text-zinc-100 flex items-center gap-2">
              <Package className="h-5 w-5 text-emerald-400" />
              {orderId}
            </SheetTitle>
            {data && (
              <Badge variant="outline" className="bg-zinc-900 border-zinc-700 text-zinc-300 font-mono text-xs">
                {format(new Date(data.orderDate), 'MMM d, yyyy HH:mm')}
              </Badge>
            )}
          </div>
          <SheetDescription className="text-zinc-400 text-xs">
            Comprehensive lifecycle timeline & operational allocation summary.
          </SheetDescription>
        </SheetHeader>

        {successMsg && (
          <div className="mb-6 p-4 rounded-xl bg-emerald-950/40 border border-emerald-800/60 text-emerald-300 text-sm font-medium flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
            <RefreshCw className="h-4 w-4 animate-spin text-emerald-400" />
            {successMsg}
          </div>
        )}

        {isLoading ? (
          <div className="space-y-6">
            <Skeleton className="h-24 w-full bg-zinc-900 rounded-xl" />
            <Skeleton className="h-32 w-full bg-zinc-900 rounded-xl" />
            <Skeleton className="h-40 w-full bg-zinc-900 rounded-xl" />
          </div>
        ) : isError || !data ? (
          <div className="p-8 text-center text-red-400 bg-red-950/20 border border-red-900/40 rounded-xl">
            Failed to load order timeline details.
          </div>
        ) : (
          <div className="space-y-8">
            {/* Customer & Shipping Summary Card */}
            <div className="bg-zinc-900/50 border border-zinc-800/80 p-5 rounded-2xl">
              <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                <MapPin className="h-4 w-4 text-emerald-400" />
                Customer & Destination
              </h3>
              <div className="grid grid-cols-2 gap-4 text-sm font-medium">
                <div>
                  <p className="text-zinc-500 text-xs">Name</p>
                  <p className="text-zinc-200">{data.customer.firstName} {data.customer.lastName}</p>
                </div>
                <div>
                  <p className="text-zinc-500 text-xs">Email</p>
                  <p className="text-zinc-200">{data.customer.email}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-zinc-500 text-xs">Shipping Address</p>
                  <p className="text-zinc-300 text-xs mt-0.5 leading-relaxed font-mono bg-zinc-950 p-2.5 rounded-xl border border-zinc-800">
                    {data.shippingAddress.address1}, {data.shippingAddress.city}, {data.shippingAddress.state} {data.shippingAddress.postalCode}
                  </p>
                </div>
              </div>
            </div>

            {/* Line Items Allocation */}
            <div className="bg-zinc-900/50 border border-zinc-800/80 p-5 rounded-2xl">
              <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                <Truck className="h-4 w-4 text-blue-400" />
                Line Items Allocation Summary
              </h3>
              <div className="space-y-3">
                {data.items.map((item) => (
                  <div key={item.orderItemSeqId} className="bg-zinc-950 p-3.5 rounded-xl border border-zinc-800/80 flex items-center justify-between">
                    <div>
                      <p className="text-zinc-200 text-sm font-semibold">{item.productName}</p>
                      <p className="text-zinc-500 text-xs font-mono mt-0.5">SKU: {item.productId} | Qty: {item.quantity}</p>
                    </div>
                    <div className="text-right">
                      <span className="font-mono text-xs bg-zinc-900 px-2 py-1 rounded border border-zinc-800 text-zinc-400 inline-block mb-1">
                        {item.allocatedFacilityId || 'UNALLOCATED'}
                      </span>
                      <p className="text-xs font-mono text-zinc-300 font-semibold">${item.unitPrice.toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Timeline View */}
            <div className="bg-zinc-900/50 border border-zinc-800/80 p-5 rounded-2xl">
              <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Clock className="h-4 w-4 text-purple-400" />
                Operational Lifecycle Timeline
              </h3>
              <div className="space-y-4 relative pl-4 border-l border-zinc-800 ml-2">
                {data.timeline.map((event, idx) => (
                  <div key={idx} className="relative">
                    <div className="absolute -left-[21px] top-1 h-2.5 w-2.5 rounded-full bg-emerald-500 border-2 border-zinc-950" />
                    <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800/60">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold font-mono text-emerald-400">{event.eventType}</span>
                        <span className="text-[10px] font-mono text-zinc-500">{format(new Date(event.eventDate), 'HH:mm')}</span>
                      </div>
                      <p className="text-zinc-300 text-xs font-medium">{event.message}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Exception History */}
            {data.exceptionHistory.length > 0 && (
              <div className="bg-red-950/20 border border-red-900/30 p-5 rounded-2xl">
                <h3 className="text-xs font-semibold text-red-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <ShieldAlert className="h-4 w-4 text-red-400" />
                  Exception History & Alerts
                </h3>
                <div className="space-y-2">
                  {data.exceptionHistory.map((ex) => (
                    <div key={ex.exceptionId} className="bg-red-950/40 p-3 rounded-xl border border-red-900/50 text-xs">
                      <div className="flex items-center justify-between mb-1 font-bold font-mono text-red-300">
                        <span>{ex.exceptionId} [{ex.type}]</span>
                        <Badge variant="outline" className="bg-red-900/40 border-red-700 text-red-300 text-[10px]">
                          {ex.status}
                        </Badge>
                      </div>
                      <p className="text-red-200">{ex.notes}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Manual Actions Override Menu */}
            <div className="bg-gradient-to-br from-zinc-900/80 via-zinc-900/40 to-zinc-900/80 p-5 rounded-2xl border border-zinc-800">
              <h3 className="text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-4">
                Command Actions Override Menu
              </h3>
              <div className="grid grid-cols-1 gap-3">
                <Button
                  onClick={() => handleAction('REROUTE')}
                  disabled={mutation.isPending}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/50 h-11 transition-all hover:scale-[1.01]"
                >
                  <ArrowRight className="h-4 w-4" />
                  Reroute to WAREHOUSE_MUM_02
                </Button>

                <div className="grid grid-cols-2 gap-3">
                  <Button
                    onClick={() => handleAction('RETRY_ALLOCATION')}
                    disabled={mutation.isPending}
                    variant="outline"
                    className="w-full bg-zinc-950 border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-900 font-medium rounded-xl h-11"
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Retry Allocation
                  </Button>

                  <Button
                    onClick={() => handleAction('CANCEL')}
                    disabled={mutation.isPending}
                    variant="destructive"
                    className="w-full bg-red-950/60 border border-red-900/80 hover:bg-red-900 text-red-200 font-medium rounded-xl h-11"
                  >
                    <XCircle className="h-4 w-4 mr-2" />
                    Cancel Order
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
};
