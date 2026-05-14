'use client';

import React from 'react';
import { useExceptionsSummaryQuery } from '../hooks/useOrdersHooks';
import { AlertCircle, Clock, CheckCircle2, ShieldAlert } from 'lucide-react';

export const ExceptionsSummarySignals: React.FC = () => {
  const { data, isLoading } = useExceptionsSummaryQuery();

  if (isLoading || !data) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-24 bg-zinc-900/40 animate-pulse rounded-xl border border-zinc-800" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <div className="bg-gradient-to-br from-red-950/20 via-zinc-900/60 to-zinc-900/80 p-5 rounded-2xl border border-red-900/30 backdrop-blur-md flex items-center justify-between shadow-lg shadow-black/20 transition-all hover:border-red-900/50">
        <div>
          <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Open Exceptions</p>
          <p className="text-3xl font-extrabold text-red-400 mt-1">{data.openExceptions}</p>
          <span className="text-[10px] text-red-300 font-medium bg-red-900/40 px-2 py-0.5 rounded-full mt-2 inline-block">Requires Triage</span>
        </div>
        <div className="bg-red-500/10 p-3 rounded-xl border border-red-500/20 text-red-400">
          <AlertCircle className="h-7 w-7" />
        </div>
      </div>

      <div className="bg-gradient-to-br from-amber-950/20 via-zinc-900/60 to-zinc-900/80 p-5 rounded-2xl border border-amber-900/30 backdrop-blur-md flex items-center justify-between shadow-lg shadow-black/20 transition-all hover:border-amber-900/50">
        <div>
          <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">High Priority</p>
          <p className="text-3xl font-extrabold text-amber-400 mt-1">{data.highPriority}</p>
          <span className="text-[10px] text-amber-300 font-medium bg-amber-900/40 px-2 py-0.5 rounded-full mt-2 inline-block">Urgent SLA</span>
        </div>
        <div className="bg-amber-500/10 p-3 rounded-xl border border-amber-500/20 text-amber-400">
          <ShieldAlert className="h-7 w-7" />
        </div>
      </div>

      <div className="bg-gradient-to-br from-purple-950/20 via-zinc-900/60 to-zinc-900/80 p-5 rounded-2xl border border-purple-900/30 backdrop-blur-md flex items-center justify-between shadow-lg shadow-black/20 transition-all hover:border-purple-900/50">
        <div>
          <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Stale (&gt; 24h)</p>
          <p className="text-3xl font-extrabold text-purple-400 mt-1">{data.staleExceptions}</p>
          <span className="text-[10px] text-purple-300 font-medium bg-purple-900/40 px-2 py-0.5 rounded-full mt-2 inline-block">SLA Warning</span>
        </div>
        <div className="bg-purple-500/10 p-3 rounded-xl border border-purple-500/20 text-purple-400">
          <Clock className="h-7 w-7" />
        </div>
      </div>

      <div className="bg-gradient-to-br from-emerald-950/20 via-zinc-900/60 to-zinc-900/80 p-5 rounded-2xl border border-emerald-900/30 backdrop-blur-md flex items-center justify-between shadow-lg shadow-black/20 transition-all hover:border-emerald-900/50">
        <div>
          <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Resolved Today</p>
          <p className="text-3xl font-extrabold text-emerald-400 mt-1">{data.recentlyResolvedToday}</p>
          <span className="text-[10px] text-emerald-300 font-medium bg-emerald-900/40 px-2 py-0.5 rounded-full mt-2 inline-block">Ops Velocity</span>
        </div>
        <div className="bg-emerald-500/10 p-3 rounded-xl border border-emerald-500/20 text-emerald-400">
          <CheckCircle2 className="h-7 w-7" />
        </div>
      </div>
    </div>
  );
};
