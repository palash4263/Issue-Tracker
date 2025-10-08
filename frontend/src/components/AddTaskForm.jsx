import React, { useState } from 'react';

export default function AddTaskForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  function submit(e) {
    e.preventDefault();
    if (!title.trim()) return alert('Title required');
    onAdd({ title: title.trim(), description: description.trim(), status: 'Todo' });
    setTitle('');
    setDescription('');
  }

  return (
    <form className="add-form" onSubmit={submit} aria-label="Add task form">
      <div className="inputs">
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Title"
          aria-label="Title"
          className="input title-input"
        />
        <input
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="Description"
          aria-label="Description"
          className="input desc-input"
        />
      </div>

      <button type="submit" className="btn primary">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <span>Add Task</span>
      </button>
    </form>
  );
}
