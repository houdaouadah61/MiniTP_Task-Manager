export type Task = {
  id: number;
  label: string;
  isDone: boolean;
};

async function parseJson(res: Response) {
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;
  if (!res.ok) throw new Error(data?.error || `HTTP ${res.status}`);
  return data;
}

export async function getAllTasks(): Promise<Task[]> {
  const res = await fetch("/api/tasks");
  return parseJson(res);
}

export async function createTask(label: string): Promise<Task> {
  const res = await fetch("/api/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ label }),
  });
  return parseJson(res);
}

export async function toggleTask(id: number): Promise<Task> {
  const res = await fetch(`/api/tasks/${id}`, { method: "PUT" });
  return parseJson(res);
}

export async function deleteTask(id: number): Promise<{ ok: boolean; deletedId: number }> {
  const res = await fetch(`/api/tasks/${id}`, { method: "DELETE" });
  return parseJson(res);
}
