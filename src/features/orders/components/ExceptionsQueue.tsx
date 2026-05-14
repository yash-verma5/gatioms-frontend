'use client';

import React from 'react';
import { useExceptionsQuery } from '../hooks/useOrdersHooks';
import { OrderQueryParams, OrderException } from '../types';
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

interface ExceptionsQueueProps {
  searchParams: OrderQueryParams;
  onSelectOrder: (orderId: string) => void;
}

export const ExceptionsQueue: React.FC<ExceptionsQueueProps> = ({ searchParams, onSelectOrder }) => {
  const { data, isLoading, isError } = useExceptionsQuery(searchParams);

  if (isLoading) {
    return (
      <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/50 backdrop-blur-sm overflow-hidden shadow-xl">
        <Table>
          <TableHeader className="bg-zinc-900/50 border-b border-zinc-800">
            <TableRow>
              <TableHead>Exception ID</TableHead>
              <TableHead>Order ID</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Reason</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead className="text-right">Logged At</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[1, 2, 3].map((i) => (
              <TableRow key={i} className="border-b border-zinc-800/50">
                <TableCell><Skeleton className="h-4 w-20 bg-zinc-800" /></TableCell>
                <TableCell><Skeleton className="h-4 w-24 bg-zinc-800" /></TableCell>
                <TableCell><Skeleton className="h-4 w-20 bg-zinc-800" /></TableCell>
                <TableCell><Skeleton className="h-4 w-48 bg-zinc-800" /></TableCell>
                <TableCell><Skeleton className="h-4 w-16 bg-zinc-800" /></TableCell>
                <TableCell><Skeleton className="h-4 w-28 ml-auto bg-zinc-800" /></TableCell>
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
        Failed to load exceptions queue.
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/50 backdrop-blur-sm overflow-hidden shadow-xl">
      <Table>
        <TableHeader className="bg-zinc-900/80 border-b border-zinc-800">
          <TableRow>
            <TableHead className="font-semibold text-zinc-300">Exception ID</TableHead>
            <TableHead className="font-semibold text-zinc-300">Order ID</TableHead>
            <TableHead className="font-semibold text-zinc-300">Type</TableHead>
            <TableHead className="font-semibold text-zinc-300">Reason</TableHead>
            <TableHead className="font-semibold text-zinc-300">Priority</TableHead>
            <TableHead className="font-semibold text-zinc-300">Routing State</TableHead>
            <TableHead className="font-semibold text-zinc-300 text-right">Logged At</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.data.length === 0 ? (
            <TableRow>
              <TableCell colSpan={7} className="h-32 text-center text-zinc-500 font-medium">
                No exceptions requiring triage found. Excellent operational health!
              </TableCell>
            </TableRow>
          ) : (
            data.data.map((ex: OrderException) => (
              <TableRow
                key={ex.exceptionId}
                className="cursor-pointer hover:bg-zinc-900/60 transition-colors border-b border-zinc-800/40 group"
                onClick={() => onSelectOrder(ex.orderId)}
              >
                <TableCell className="font-mono font-semibold text-red-400 group-hover:text-red-300 transition-colors">
                  {ex.exceptionId}
                </TableCell>
                <TableCell className="font-mono font-semibold text-zinc-200 group-hover:text-emerald-400 transition-colors">
                  {ex.orderId}
                </TableCell>
                <TableCell>
                  <span className="font-mono text-xs bg-red-950/40 border border-red-900 text-red-300 px-2 py-0.5 rounded font-medium">
                    {ex.exceptionType}
                  </span>
                </TableCell>
                <TableCell className="text-zinc-300 text-sm max-w-xs truncate font-medium">
                  {ex.exceptionReason}
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={
                      ex.priority === 'HIGH'
                        ? 'bg-red-950/60 border-red-700 text-red-400 font-bold'
                        : 'bg-amber-950/60 border-amber-700 text-amber-400 font-medium'
                    }
                  >
                    {ex.priority}
                  </Badge>
                </TableCell>
                <TableCell>
                  <span className="text-xs text-zinc-400 bg-zinc-900 px-2 py-1 rounded border border-zinc-800">
                    {ex.currentRoutingState}
                  </span>
                </TableCell>
                <TableCell className="text-right text-zinc-400 text-xs font-mono">
                  {format(new Date(ex.createdAt), 'MMM d, yyyy HH:mm')}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};
