import React from 'react';

export function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div
      className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
        task.completed
          ? 'bg-slate-800/40 border-slate-800 opacity-60'
          : 'bg-slate-800/90 border-slate-700 hover:border-slate-600 shadow-sm'
      }`}
    >
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          className="w-4 h-4 text-emerald-600 bg-slate-900 border-slate-700 rounded focus:ring-emerald-500 cursor-pointer"
        />
        <span
          className={`text-sm font-medium truncate ${
            task.completed ? 'line-through text-slate-500' : 'text-slate-200'
          }`}
        >
          {task.title}
        </span>
      </div>
      <button
        onClick={() => onDelete(task.id)}
        className="text-slate-500 hover:text-rose-400 p-1.5 rounded-lg hover:bg-rose-500/10 transition-colors text-xs ml-3"
        title="Delete task"
      >
        Remove
      </button>
    </div>
  );
}
