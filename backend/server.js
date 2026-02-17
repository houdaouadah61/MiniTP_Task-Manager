const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

let tasks = [];

// GET /api/tasks
app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

// POST /api/tasks  { label: "..." }
app.post("/api/tasks", (req, res) => {
  const { label } = req.body;

  if (typeof label !== "string" || label.trim() === "") {
    return res.status(400).json({ error: "label is required" });
  }

  const newTask = {
    id: Date.now(),
    label: label.trim(),
    isDone: false,
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// PUT /api/tasks/:id  (toggle isDone)
app.put("/api/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find((t) => t.id === id);

  if (!task) return res.status(404).json({ error: "task not found" });

  task.isDone = !task.isDone;
  res.json(task);
});

// DELETE /api/tasks/:id
app.delete("/api/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const before = tasks.length;
  tasks = tasks.filter((t) => t.id !== id);

  if (tasks.length === before) return res.status(404).json({ error: "task not found" });

  res.json({ ok: true, deletedId: id });
});

app.listen(PORT, () => console.log(`Backend: http://localhost:${PORT}`));
