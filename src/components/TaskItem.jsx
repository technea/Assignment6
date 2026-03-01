import React from 'react';
import { Edit2, Trash2, CheckCircle, Circle, GripVertical } from 'lucide-react';
import { motion, Reorder } from 'framer-motion';

const TaskItem = ({ task, onToggle, onDelete, onEdit }) => {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className={`task-item ${task.completed ? 'completed' : ''}`}
        >
            <div className="task-content">
                <button
                    onClick={() => onToggle(task.id)}
                    className={`toggle-btn ${task.completed ? 'active' : ''}`}
                >
                    {task.completed ? <CheckCircle size={20} className="success-icon" /> : <Circle size={20} className="muted-icon" />}
                </button>
                <div className="task-details">
                    <span className="task-label">{task.completed ? "Done" : "Pending"}</span>
                    <p className="task-titleText">{task.title}</p>
                </div>
            </div>

            <div className="task-actions">
                <button
                    onClick={() => onEdit(task)}
                    className="action-btn edit"
                    title="Edit Task"
                >
                    <Edit2 size={16} />
                </button>
                <button
                    onClick={() => onDelete(task.id)}
                    className="action-btn delete"
                    title="Delete Task"
                >
                    <Trash2 size={16} />
                </button>
            </div>

            <style>{`
        .task-item {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 18px;
          padding: 1.25rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1rem;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        .task-item:hover {
          background: rgba(255, 255, 255, 0.08);
          border-color: rgba(99, 102, 241, 0.3);
          box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.3);
        }
        .task-item.completed {
          opacity: 0.8;
        }
        .task-item.completed::after {
          content: "";
          position: absolute;
          left: 0;
          top: 0;
          width: 4px;
          height: 100%;
          background: var(--success);
        }
        .task-content {
          display: flex;
          align-items: center;
          gap: 1rem;
          flex: 1;
        }
        .toggle-btn {
          background: transparent;
          border: none;
          color: var(--text-muted);
          padding: 0;
          display: flex;
          align-items: center;
        }
        .toggle-btn.active {
          color: var(--success);
        }
        .task-details {
          display: flex;
          flex-direction: column;
        }
        .task-label {
          font-size: 0.65rem;
          text-transform: uppercase;
          font-weight: 700;
          letter-spacing: 0.5px;
          color: var(--text-muted);
          margin-bottom: 2px;
        }
        .task-titleText {
          font-size: 0.95rem;
          font-weight: 500;
          color: var(--text-main);
          transition: all 0.3s ease;
        }
        .completed .task-titleText {
          text-decoration: line-through;
          color: var(--text-muted);
        }
        .task-actions {
          display: flex;
          gap: 0.5rem;
          opacity: 0.6;
          transition: opacity 0.3s ease;
        }
        .task-item:hover .task-actions {
          opacity: 1;
        }
        .action-btn {
          width: 34px;
          height: 34px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.05);
          color: white;
        }
        .action-btn:hover {
          background: rgba(255, 255, 255, 0.15);
        }
        .action-btn.edit:hover {
          color: var(--primary);
        }
        .action-btn.delete:hover {
          color: var(--danger);
        }
        .success-icon {
          filter: drop-shadow(0 0 4px rgba(34, 197, 94, 0.4));
        }
      `}</style>
        </motion.div>
    );
};

export default TaskItem;
