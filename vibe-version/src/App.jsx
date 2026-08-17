import React, { useState, useEffect } from 'react';

export default function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem('vibe_tasks');
      return saved ? JSON.parse(saved) : [
        { id: 1, title: 'Explore AI Vibe Coding Tools', completed: true },
        { id: 2, title: 'Build Task Manager in 15 minutes', completed: false },
        { id: 3, title: 'Export generated React code', completed: false }
      ];
    } catch (e) {
      return [];
    }
  });

  const [inputTitle, setInputTitle] = useState('');
  const [filter, setFilter] = useState('all');
  const [notification, setNotification] = useState('');

  useEffect(() => {
    localStorage.setItem('vibe_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(''), 3000);
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!inputTitle.trim()) return;
    const newTask = {
      id: Date.now(),
      title: inputTitle.trim(),
      completed: false,
    };
    setTasks([newTask, ...tasks]);
    setInputTitle('');
    showNotification('Task added successfully via Vibe AI layout!');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
    showNotification('Task removed.');
  };

  const filteredTasks = tasks.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    active: tasks.filter(t => !t.completed).length,
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      {notification && (
        <div className="fixed top-5 right-5 z-50 bg-indigo-600 text-white px-4 py-2 rounded-lg shadow-xl transition-all duration-300 flex items-center gap-2">
          <span>✨</span>
          <span>{notification}</span>
        </div>
      )}

      <header className="text-center mb-10">
        <div className="inline-block bg-indigo-100 text-indigo-700 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
          ⚡ Vibe Coding Version (Lovable / v0 Style)
        </div>
        <h1 className="text-4xl font-bold text-slate-900 tracking-tight">
          TaskPulse <span className="text-indigo-600">AI Vibe Edition</span>
        </h1>
        <p className="text-slate-600 mt-2">
          Generated in one shot with natural language prompt engineering. Fast, glowing UI, rich built-in state.
        </p>
      </header>

      {/* Dashboard Stats Cards */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-white/80 backdrop-blur p-4 rounded-2xl shadow-sm border border-indigo-100 text-center">
          <div className="text-2xl font-bold text-indigo-600">{stats.total}</div>
          <div className="text-xs font-medium text-slate-500 uppercase tracking-wide">Total Tasks</div>
        </div>
        <div className="bg-white/80 backdrop-blur p-4 rounded-2xl shadow-sm border border-indigo-100 text-center">
          <div className="text-2xl font-bold text-amber-600">{stats.active}</div>
          <div className="text-xs font-medium text-slate-500 uppercase tracking-wide">Active</div>
        </div>
        <div className="bg-white/80 backdrop-blur p-4 rounded-2xl shadow-sm border border-indigo-100 text-center">
          <div className="text-2xl font-bold text-emerald-600">{stats.completed}</div>
          <div className="text-xs font-medium text-slate-500 uppercase tracking-wide">Completed</div>
        </div>
      </div>

      {/* Main Card */}
      <div className="bg-white/90 backdrop-blur shadow-xl rounded-3xl p-6 md:p-8 border border-indigo-50">
        <form onSubmit={handleAddTask} className="flex gap-3 mb-6">
          <input
            type="text"
            value={inputTitle}
            onChange={(e) => setInputTitle(e.target.value)}
            placeholder="What needs to be done today? (e.g. Finish report)..."
            className="flex-1 px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-slate-700 bg-slate-50/50"
          />
          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-3 rounded-xl shadow-lg shadow-indigo-200 transition-all transform active:scale-95 flex items-center gap-2"
          >
            <span>Add Task</span>
          </button>
        </form>

        {/* Filter Tabs */}
        <div className="flex border-b border-slate-100 pb-4 mb-6 gap-2">
          {['all', 'active', 'completed'].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-4 py-2 rounded-xl text-sm font-medium capitalize transition-all ${
                filter === tab
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-100'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Task List */}
        <div className="space-y-3">
          {filteredTasks.length === 0 ? (
            <div className="text-center py-12 text-slate-400">
              <p className="text-lg">No tasks found in this view.</p>
              <p className="text-sm mt-1">Add a new task above to get started!</p>
            </div>
          ) : (
            filteredTasks.map((task) => (
              <div
                key={task.id}
                className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${
                  task.completed
                    ? 'bg-slate-50/80 border-slate-200 opacity-75'
                    : 'bg-white border-indigo-100 shadow-sm hover:shadow-md'
                }`}
              >
                <div className="flex items-center gap-3 flex-1">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                    className="w-5 h-5 text-indigo-600 rounded-md border-slate-300 focus:ring-indigo-500 cursor-pointer"
                  />
                  <span
                    className={`text-base font-medium flex-1 ${
                      task.completed ? 'line-through text-slate-400' : 'text-slate-700'
                    }`}
                  >
                    {task.title}
                  </span>
                </div>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="text-slate-400 hover:text-rose-600 p-2 rounded-lg hover:bg-rose-50 transition-colors text-sm"
                  title="Delete task"
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      <footer className="text-center mt-8 text-xs text-slate-500">
        Vibe Version · Built with Lovable/v0 AI Code Generation Pattern · 11 mins to first render
      </footer>
    </div>
  );
}
