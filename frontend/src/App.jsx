import React, { useEffect, useState } from 'react';
import API from './api';
import AddTaskForm from './components/AddTaskForm';
import TaskCard from './components/TaskCard';

const statuses = ['Todo', 'In Progress', 'Done'];

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchTasks(); }, []);

  async function fetchTasks() {
    try {
      setLoading(true);
      const res = await API.get('/tasks');
      setTasks(res.data);
    } catch (err) {
      console.error(err);
      alert('Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  }

  async function addTask(data) {
    try {
      const res = await API.post('/tasks', data);
      setTasks(prev => [res.data, ...prev]);
    } catch (err) {
      console.error(err);
      alert('Failed to add task');
    }
  }

  async function updateTask(id, patch) {
    try {
      const res = await API.put(`/tasks/${id}`, patch);
      setTasks(prev => prev.map(t => t._id === id ? res.data : t));
    } catch (err) {
      console.error(err);
      alert('Failed to update task');
    }
  }

  async function deleteTask(id) {
    try {
      await API.delete(`/tasks/${id}`);
      setTasks(prev => prev.filter(t => t._id !== id));
    } catch (err) {
      console.error(err);
      alert('Failed to delete task');
    }
  }

  // Drag & drop
  function onDragStart(e, id) {
    e.dataTransfer.setData('text/plain', id);
  }

  async function onDrop(e, status) {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain');
    if (!id) return;
    await updateTask(id, { status });
  }

  function onDragOver(e) { e.preventDefault(); }

  return (
    <div className="container">
      <h1>Issue Tracker</h1>
      <AddTaskForm onAdd={addTask} />
      <div className="board">
        {statuses.map(status => (
          <div
            key={status}
            className="column"
            onDrop={(e) => onDrop(e, status)}
            onDragOver={onDragOver}
          >
            <h3>{status}</h3>
            {loading ? <p>Loading...</p> : (
              tasks.filter(t => t.status === status).map(task => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onDragStart={onDragStart}
                  onUpdate={updateTask}
                  onDelete={deleteTask}
                />
              ))
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
