import React from 'react';
import { useTasks } from './hooks/useTasks';
import { TaskHeader } from './components/TaskHeader';
import { TaskInput } from './components/TaskInput';
import { TaskFilter } from './components/TaskFilter';
import { TaskList } from './components/TaskList';

export default function App() {
  const {
    tasks,
    filter,
    setFilter,
    addTask,
    toggleTask,
    deleteTask,
    taskStats,
  } = useTasks();

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="bg-slate-900 border border-slate-800 shadow-2xl rounded-3xl p-6 md:p-8">
        <TaskHeader stats={taskStats} />
        <TaskInput onAddTask={addTask} />
        <TaskFilter currentFilter={filter} onFilterChange={setFilter} />
        <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />

        <footer className="mt-8 pt-6 border-t border-slate-800 text-center text-xs text-slate-500">
          Pair Version · Modular Component Architecture · Built with Cursor / Copilot inline assistance
        </footer>
      </div>
    </div>
  );
}
