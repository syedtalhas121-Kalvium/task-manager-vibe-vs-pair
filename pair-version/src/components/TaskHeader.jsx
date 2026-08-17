import React from 'react';

export function TaskHeader({ stats }) {
  return (
    <header className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
          🧠 AI Pair Programming (Cursor / Copilot)
        </span>
        <span className="text-xs text-slate-400 font-mono">
          Strict Architecture & Control
        </span>
      </div>
      <h1 className="text-3xl font-bold text-white tracking-tight">
        TaskFlow <span className="text-emerald-400">Pair Edition</span>
      </h1>
      <p className="text-slate-400 text-sm mt-1">
        Built methodically line-by-line with AI inline suggestions. Every function signature and state mutation is fully understood and owned.
      </p>

      {/* Stats bar */}
      <div className="grid grid-cols-3 gap-3 mt-6">
        <div className="bg-slate-800/80 border border-slate-700/60 rounded-xl p-3 text-center">
          <div className="text-lg font-bold text-slate-100">{stats.total}</div>
          <div className="text-[10px] uppercase font-semibold text-slate-400">Total</div>
        </div>
        <div className="bg-slate-800/80 border border-slate-700/60 rounded-xl p-3 text-center">
          <div className="text-lg font-bold text-amber-400">{stats.active}</div>
          <div className="text-[10px] uppercase font-semibold text-slate-400">Active</div>
        </div>
        <div className="bg-slate-800/80 border border-slate-700/60 rounded-xl p-3 text-center">
          <div className="text-lg font-bold text-emerald-400">{stats.completed}</div>
          <div className="text-[10px] uppercase font-semibold text-slate-400">Done</div>
        </div>
      </div>
    </header>
  );
}
