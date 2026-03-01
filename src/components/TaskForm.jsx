import React, { useState, useEffect } from 'react';
import { Plus, Check, X, Edit2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const TaskForm = ({ onAdd, editingTask, onUpdate, onCancel }) => {
  const [title, setTitle] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
    } else {
      setTitle('');
    }
  }, [editingTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Title cannot be empty');
      setTimeout(() => setError(null), 3000);
      return;
    }

    if (editingTask) {
      onUpdate({ ...editingTask, title: title.trim() });
    } else {
      onAdd(title.trim());
      setTitle('');
    }
  };

  return (
    <div className="task-form-container">
      <form onSubmit={handleSubmit} className="task-form">
        <div className="input-with-icon">
          <input
            type="text"
            className="input-field"
            placeholder={editingTask ? "Update task content..." : "What's next? Add a new task..."}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={editingTask ? false : false}
          />
          <AnimatePresence>
            {error && (
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="error-message"
              >
                {error}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
        <div className="form-actions">
          {editingTask ? (
            <>
              <button type="submit" className="btn btn-update">
                <Check size={18} /> Update
              </button>
              <button type="button" onClick={onCancel} className="btn btn-cancel">
                <X size={18} /> Cancel
              </button>
            </>
          ) : (
            <button type="submit" className="btn btn-add">
              <Plus size={18} /> Add Task
            </button>
          )}
        </div>
      </form>
      <style>{`
        .task-form-container {
          margin-bottom: 2.5rem;
        }
        .task-form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .input-with-icon {
          position: relative;
        }
        .error-message {
          position: absolute;
          bottom: -22px;
          left: 5px;
          color: #ef4444;
          font-size: 0.75rem;
          font-weight: 500;
        }
        .form-actions {
          display: flex;
          gap: 0.75rem;
          justify-content: flex-end;
        }
        .btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.5rem;
          font-size: 0.95rem;
        }
        .btn-add {
          background: linear-gradient(135deg, #6366f1, #818cf8);
          color: white;
          width: 100%;
          justify-content: center;
        }
        .btn-add:hover {
          box-shadow: 0 10px 15px -3px rgba(99, 102, 241, 0.4);
          transform: translateY(-2px);
        }
        .btn-update {
          background: linear-gradient(135deg, #22c55e, #4ade80);
          color: white;
        }
        .btn-cancel {
          background: rgba(255, 255, 255, 0.1);
          color: white;
        }
        @media (min-width: 640px) {
          .task-form {
            flex-direction: row;
            align-items: flex-start;
          }
          .input-with-icon {
            flex: 1;
          }
          .btn-add {
            width: auto;
          }
        }
      `}</style>
    </div>
  );
};

export default TaskForm;
