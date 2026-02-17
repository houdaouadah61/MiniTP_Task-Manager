import express, { Request, Response } from 'express';
import cors from 'cors';
import type { Task, CreateTaskDto } from 'shared';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

let tasks: Task[] = [];

app.get('/api/tasks', (_req: Request, res: Response) => {
  res.json(tasks);
});

app.post('/api/tasks', (req: Request<object, Task, CreateTaskDto>, res: Response<Task>) => {
  const { label } = req.body;
  
  const newTask: Task = {
    id: Date.now(),
    label,
    isDone: false
  };
  
  tasks.push(newTask);
  res.status(201).json(newTask);
});

app.put('/api/tasks/:id', (req: Request<{ id: string }>, res: Response) => {
  const id = parseInt(req.params.id);
  const task = tasks.find(t => t.id === id);
  
  if (!task) {
    res.status(404).json({ error: 'Task not found' });
    return;
  }
  
  task.isDone = !task.isDone;
  res.json(task);
});

app.delete('/api/tasks/:id', (req: Request<{ id: string }>, res: Response) => {
  const id = parseInt(req.params.id);
  const index = tasks.findIndex(t => t.id === id);
  
  if (index === -1) {
    res.status(404).json({ error: 'Task not found' });
    return;
  }
  
  tasks.splice(index, 1);
  res.json({ message: 'Task deleted' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
