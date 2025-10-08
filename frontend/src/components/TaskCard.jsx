import React from 'react';

export default function TaskCard({ task, onDragStart, onUpdate, onDelete }) {
  const { _id, title, description, status } = task;

  function changeStatus(newStatus) {
    if (newStatus === status) return;
    onUpdate(_id, { status: newStatus });
  }

  // status color mapping
  const statusClass = {
    'Todo': 'badge todo',
    'In Progress': 'badge progress',
    'Done': 'badge done'
  }[status] || 'badge';

  return (
    <div
      className="task-card"
      draggable
      onDragStart={(e) => onDragStart(e, _id)}
      role="listitem"
      aria-label={`Task ${title}`}
    >
      <div className="task-top">
        <div>
          <h4 className="task-title">{title}</h4>
          <div className={statusClass}>{status}</div>
        </div>

        <div className="task-actions-top">
          <button className="icon-btn" onClick={() => onDelete(_id)} aria-label="Delete task">
            ✕
          </button>
        </div>
      </div>

      <p className="desc">{description || <em className="muted">No description</em>}</p>

      <div className="task-footer">
        <select
          className="select"
          value={status}
          onChange={(e) => changeStatus(e.target.value)}
          aria-label="Change status"
        >
          <option>Todo</option>
          <option>In Progress</option>
          <option>Done</option>
        </select>

        <div className="quick-buttons">
          {status !== 'Todo' && <button className="btn small" onClick={() => changeStatus('Todo')}>Todo</button>}
          {status !== 'In Progress' && <button className="btn small" onClick={() => changeStatus('In Progress')}>In Progress</button>}
          {status !== 'Done' && <button className="btn small" onClick={() => changeStatus('Done')}>Done</button>}
        </div>
      </div>
    </div>
  );
}
