import { useState, useEffect } from 'react';
import * as api from './api';
import type { Task, ApiState } from 'shared';

export default function App() {
  const [tasks, setTasks] = useState<ApiState<Task[]>>({ status: 'loading' });
  const [label, setLabel] = useState('');

  async function loadTasks(): Promise<void> {
    try {
      setTasks({ status: 'loading' });
      const data = await api.getAllTasks();
      setTasks({ status: 'ready', data });
    } catch (error) {
      setTasks({ status: 'error', error: (error as Error).message });
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function addTask(e: React.SubmitEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault();
    const trimmed = label.trim();
    if (!trimmed) return;

    try {
      const created = await api.createTask(trimmed);
      
      if (tasks.status === 'ready') {
        setTasks({ status: 'ready', data: [...tasks.data, created] });
      }
      
      setLabel('');
    } catch (error) {
      alert('Error creating task: ' + (error as Error).message);
    }
  }

  async function toggle(id: number): Promise<void> {
    try {
      const updated = await api.toggleTask(id);
      
      if (tasks.status === 'ready') {
        setTasks({
          status: 'ready',
          data: tasks.data.map((t) => (t.id === id ? updated : t))
        });
      }
    } catch (error) {
      alert('Error toggling task: ' + (error as Error).message);
    }
  }

  async function remove(id: number): Promise<void> {
    try {
      await api.deleteTask(id);
      
      if (tasks.status === 'ready') {
        setTasks({
          status: 'ready',
          data: tasks.data.filter((t) => t.id !== id)
        });
      }
    } catch (error) {
      alert('Error deleting task: ' + (error as Error).message);
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Task Manager</h1>

      <form onSubmit={addTask} style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <input
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder="Nouvelle tâche"
          style={{ flex: 1, padding: 10 }}
        />
        <button type="submit">Ajouter</button>
      </form>

      {tasks.status === 'loading' && <p>Loading tasks...</p>}
      
      {tasks.status === 'error' && (
        <p style={{ color: 'red' }}>Error: {tasks.error}</p>
      )}

      {tasks.status === 'ready' && (
        <ul>
          {tasks.data.map((t) => (
            <li key={t.id} style={{ marginBottom: 10 }}>
              <span style={{ textDecoration: t.isDone ? "line-through" : "none", marginRight: 10 }}>
                {t.label}
              </span>
              <button onClick={() => toggle(t.id)} style={{ marginRight: 8 }}>
                {t.isDone ? "Uncheck" : "Check"}
              </button>
              <button onClick={() => remove(t.id)}>Supprimer</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

