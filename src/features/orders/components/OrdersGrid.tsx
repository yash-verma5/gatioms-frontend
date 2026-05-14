'use client';

import React from 'react';
import { useOrdersQuery } from '../hooks/useOrdersHooks';
import { OrderQueryParams, OrderSummary } from '../types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

interface OrdersGridProps {
  searchParams: OrderQueryParams;
  onSelectOrder: (orderId: string) => void;
}

export const OrdersGrid: React.FC<OrdersGridProps> = ({ searchParams, onSelectOrder }) => {
  const { data, isLoading, isError } = useOrdersQuery(searchParams);

  if (isLoading) {
    return (
      <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/50 backdrop-blur-sm overflow-hidden shadow-xl">
        <Table>
          <TableHeader className="bg-zinc-900/50 border-b border-zinc-800">
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Facility</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Total</TableHead>
              <TableHead className="text-right">Age</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[1, 2, 3, 4, 5].map((i) => (
              <TableRow key={i} className="border-b border-zinc-800/50">
                <TableCell><Skeleton className="h-4 w-24 bg-zinc-800" /></TableCell>
                <TableCell><Skeleton className="h-4 w-32 bg-zinc-800" /></TableCell>
                <TableCell><Skeleton className="h-4 w-20 bg-zinc-800" /></TableCell>
                <TableCell><Skeleton className="h-4 w-16 bg-zinc-800" /></TableCell>
                <TableCell><Skeleton className="h-4 w-16 ml-auto bg-zinc-800" /></TableCell>
                <TableCell><Skeleton className="h-4 w-12 ml-auto bg-zinc-800" /></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="p-8 text-center text-red-400 bg-red-950/20 border border-red-900/40 rounded-xl">
        Failed to load open orders.
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/50 backdrop-blur-sm overflow-hidden shadow-xl">
      <Table>
        <TableHeader className="bg-zinc-900/80 border-b border-zinc-800">
          <TableRow>
            <TableHead className="font-semibold text-zinc-300">Order ID</TableHead>
            <TableHead className="font-semibold text-zinc-300">Date</TableHead>
            <TableHead className="font-semibold text-zinc-300">Customer</TableHead>
            <TableHead className="font-semibold text-zinc-300">Facility</TableHead>
            <TableHead className="font-semibold text-zinc-300">Status</TableHead>
            <TableHead className="font-semibold text-zinc-300 text-right">Items</TableHead>
            <TableHead className="font-semibold text-zinc-300 text-right">Grand Total</TableHead>
            <TableHead className="font-semibold text-zinc-300 text-right">Age</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.data.length === 0 ? (
            <TableRow>
              <TableCell colSpan={8} className="h-32 text-center text-zinc-500 font-medium">
                No open orders found matching the filter criteria.
              </TableCell>
            </TableRow>
          ) : (
            data.data.map((order: OrderSummary) => (
              <TableRow
                key={order.orderId}
                className="cursor-pointer hover:bg-zinc-900/60 transition-colors border-b border-zinc-800/40 group"
                onClick={() => onSelectOrder(order.orderId)}
              >
                <TableCell className="font-mono font-semibold text-zinc-200 group-hover:text-emerald-400 transition-colors">
                  {order.orderId}
                </TableCell>
                <TableCell className="text-zinc-400 text-xs font-medium">
                  {format(new Date(order.orderDate), 'MMM d, yyyy HH:mm')}
                </TableCell>
                <TableCell className="text-zinc-300 font-medium">{order.customerName}</TableCell>
                <TableCell>
                  <span className="font-mono text-xs bg-zinc-900 px-2 py-1 rounded border border-zinc-800 text-zinc-400">
                    {order.facilityId}
                  </span>
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={
                      order.statusId === 'ORDER_APPROVED'
                        ? 'bg-emerald-950/40 border-emerald-800 text-emerald-400 font-medium'
                        : order.statusId === 'ORDER_HOLD'
                        ? 'bg-amber-950/40 border-amber-800 text-amber-400 font-medium'
                        : 'bg-zinc-900 border-zinc-700 text-zinc-300 font-medium'
                    }
                  >
                    {order.statusId}
                  </Badge>
                </TableCell>
                <TableCell className="text-right text-zinc-300 font-medium">{order.itemCount}</TableCell>
                <TableCell className="text-right font-mono font-semibold text-zinc-100">
                  ${order.grandTotal.toFixed(2)}
                </TableCell>
                <TableCell className="text-right text-zinc-400 font-mono text-xs">
                  {order.orderAgeMinutes < 60 ? `${order.orderAgeMinutes}m` : `${Math.floor(order.orderAgeMinutes / 60)}h ${order.orderAgeMinutes % 60}m`}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};
