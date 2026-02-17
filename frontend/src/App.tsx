import { useState, useEffect } from 'react';
import * as api from './api';
import type { Task, ApiState } from 'shared';

function App() {
  const [tasks, setTasks] = useState<ApiState<Task[]>>({ status: 'loading' });
  const [newTaskLabel, setNewTaskLabel] = useState('');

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

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault();
    
    if (!newTaskLabel.trim()) return;

    try {
      const newTask = await api.createTask(newTaskLabel);
      
      if (tasks.status === 'ready') {
        setTasks({ status: 'ready', data: [...tasks.data, newTask] });
      }
      
      setNewTaskLabel('');
    } catch (error) {
      alert('Error creating task: ' + (error as Error).message);
    }
  }

  async function handleToggle(id: number): Promise<void> {
    try {
      const updatedTask = await api.toggleTask(id);
      
      if (tasks.status === 'ready') {
        setTasks({
          status: 'ready',
          data: tasks.data.map(t => t.id === id ? updatedTask : t)
        });
      }
    } catch (error) {
      alert('Error toggling task: ' + (error as Error).message);
    }
  }

  async function handleDelete(id: number): Promise<void> {
    try {
      await api.deleteTask(id);
      
      if (tasks.status === 'ready') {
        setTasks({
          status: 'ready',
          data: tasks.data.filter(t => t.id !== id)
        });
      }
    } catch (error) {
      alert('Error deleting task: ' + (error as Error).message);
    }
  }

  return (
    <div>
      <h1>Task Manager</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={newTaskLabel}
          onChange={(e) => setNewTaskLabel(e.target.value)}
          placeholder="New task..."
        />
        <button type="submit">Add Task</button>
      </form>

      {tasks.status === 'loading' && <p>Loading tasks...</p>}
      
      {tasks.status === 'error' && (
        <p style={{ color: 'red' }}>Error: {tasks.error}</p>
      )}

      {tasks.status === 'ready' && (
        <ul>
          {tasks.data.map(task => (
            <li key={task.id}>
              <span style={{ textDecoration: task.isDone ? 'line-through' : 'none' }}>
                {task.label}
              </span>
              <button onClick={() => handleToggle(task.id)}>
                {task.isDone ? 'Uncheck' : 'Check'}
              </button>
              <button onClick={() => handleDelete(task.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
