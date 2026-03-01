import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Layout, CheckSquare, ListTodo, AlertCircle, Loader2, Sparkles, PlusCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import TaskForm from './components/TaskForm';
import TaskItem from './components/TaskItem';

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingTask, setEditingTask] = useState(null);

  // Fetch tasks on component mount
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setLoading(true);
        // Using JSONPlaceholder as a mock API for existing tasks
        const response = await axios.get('https://jsonplaceholder.typicode.com/todos?_limit=10');
        setTasks(response.data);
        setError(null);
      } catch (err) {
        setError('Failed to load tasks. Using offline mode.');
        console.error('API Error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchTasks();
  }, []);

  // CRUD Operations
  const addTask = (title) => {
    const newTask = {
      id: Date.now(), // Unique ID for local state
      title: title,
      completed: false
    };
    // Prepend new task for better UX
    setTasks([newTask, ...tasks]);
  };

  const updateTask = (updatedTask) => {
    setTasks(tasks.map(task => task.id === updatedTask.id ? updatedTask : task));
    setEditingTask(null);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEdit = () => {
    setEditingTask(null);
  };

  // Stats
  const completedCount = tasks.filter(t => t.completed).length;
  const pendingCount = tasks.length - completedCount;

  return (
    <div className="app-container">
      <header className="header-section">
        <motion.div
          initial={{ rotate: -10, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="logo-icon"
        >
          <CheckSquare size={48} className="main-logo" />
        </motion.div>

        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          <h1>Task Quest</h1>
          <p className="subtitle">Master your productivity, one step at a time.</p>
        </motion.div>
      </header>

      <div className="stats-bar">
        <div className="stat-item">
          <span className="stat-value">{tasks.length}</span>
          <span className="stat-label">Total</span>
        </div>
        <div className="stat-item border-l">
          <span className="stat-value">{completedCount}</span>
          <span className="stat-label">Done</span>
        </div>
        <div className="stat-item border-l">
          <span className="stat-value">{pendingCount}</span>
          <span className="stat-label">Pending</span>
        </div>
      </div>

      <TaskForm
        onAdd={addTask}
        editingTask={editingTask}
        onUpdate={updateTask}
        onCancel={cancelEdit}
      />

      {error && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="error-alert"
        >
          <AlertCircle size={20} />
          <span>{error}</span>
        </motion.div>
      )}

      <div className="list-container">
        {loading ? (
          <div className="loader-container">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
            >
              <Loader2 size={32} className="spinner" />
            </motion.div>
            <p>Syncing your tasks...</p>
          </div>
        ) : tasks.length === 0 ? (
          <div className="empty-state">
            <Sparkles size={48} className="empty-icon" />
            <p>Your task list is empty. Start fresh!</p>
          </div>
        ) : (
          <AnimatePresence>
            {tasks.map(task => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={toggleTask}
                onDelete={deleteTask}
                onEdit={handleEdit}
              />
            ))}
          </AnimatePresence>
        )}
      </div>

      <style>{`
        .header-section {
          text-align: center;
          margin-bottom: 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }
        .main-logo {
          color: var(--primary);
          filter: drop-shadow(0 0 10px rgba(99, 102, 241, 0.4));
        }
        .subtitle {
          color: var(--text-muted);
          font-size: 0.9rem;
          margin-top: -1.5rem;
        }
        .border-l {
          border-left: 1px solid rgba(255, 255, 255, 0.1);
          padding-left: 2rem;
        }
        .error-alert {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.2);
          color: #f87171;
          padding: 1rem;
          border-radius: 12px;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
          font-size: 0.9rem;
        }
        .list-container {
          max-height: 500px;
          overflow-y: auto;
          padding-right: 0.5rem;
        }
        .loader-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
          padding: 3rem 0;
          color: var(--text-muted);
        }
        .spinner {
          color: var(--primary);
        }
        .empty-state {
          text-align: center;
          padding: 3rem 0;
          color: var(--text-muted);
        }
        .empty-icon {
          margin-bottom: 1rem;
          opacity: 0.3;
        }
      `}</style>
    </div>
  );
};

export default App;
