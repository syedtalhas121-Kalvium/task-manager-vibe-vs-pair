import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'pair_programming_tasks_v1';

export function useTasks() {
  const [tasks, setTasks] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (err) {
      console.error('Failed to load tasks from localStorage', err);
    }
    return [
      { id: '1', title: 'Design modular component architecture', completed: true },
      { id: '2', title: 'Implement custom useTasks hook with inline AI suggestions', completed: true },
      { id: '3', title: 'Write clean, maintainable pair programming code', completed: false }
    ];
  });

  const [filter, setFilter] = useState('all');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (err) {
      console.error('Failed to save tasks to localStorage', err);
    }
  }, [tasks]);

  const addTask = useCallback((title) => {
    if (!title || !title.trim()) return;
    const newTask = {
      id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
      title: title.trim(),
      completed: false,
      createdAt: new Date().toISOString()
    };
    setTasks((prevTasks) => [newTask, ...prevTasks]);
  }, []);

  const toggleTask = useCallback((id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }, []);

  const deleteTask = useCallback((id) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  }, []);

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const taskStats = {
    total: tasks.length,
    active: tasks.filter((t) => !t.completed).length,
    completed: tasks.filter((t) => t.completed).length,
  };

  return {
    tasks: filteredTasks,
    allTasksCount: tasks.length,
    filter,
    setFilter,
    addTask,
    toggleTask,
    deleteTask,
    taskStats,
  };
}
