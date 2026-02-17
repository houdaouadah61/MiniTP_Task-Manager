import { useEffect, useState } from "react";
import { getAllTasks, createTask, toggleTask, deleteTask } from "./api";
import type { Task } from "./api";

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [label, setLabel] = useState("");

  useEffect(() => {
    getAllTasks().then(setTasks).catch(console.error);
  }, []);

  async function addTask(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = label.trim();
    if (!trimmed) return;

    const created = await createTask(trimmed);
    setTasks((prev) => [...prev, created]);
    setLabel("");
  }

  async function toggle(id: number) {
    const updated = await toggleTask(id);
    setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
  }

  async function remove(id: number) {
    await deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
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

      <ul>
        {tasks.map((t) => (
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
    </div>
  );
}
