import React from 'react';

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'completed', label: 'Completed' },
];

export function TaskFilter({ currentFilter, onFilterChange }) {
  return (
    <div className="flex bg-slate-800/60 p-1 rounded-xl mb-6 border border-slate-700/50">
      {FILTERS.map(({ key, label }) => (
        <button
          key={key}
          onClick={() => onFilterChange(key)}
          className={`flex-1 py-2 rounded-lg text-xs font-medium transition-all ${
            currentFilter === key
              ? 'bg-emerald-600 text-white shadow'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
