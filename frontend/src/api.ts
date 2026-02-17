import type { Task, CreateTaskDto } from 'shared';

async function fetchApi<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, options);
  
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  
  return response.json();
}

export async function getAllTasks(): Promise<Task[]> {
  return fetchApi<Task[]>('/api/tasks');
}

export async function createTask(label: string): Promise<Task> {
  const dto: CreateTaskDto = { label };
  
  return fetchApi<Task>('/api/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dto),
  });
}

export async function toggleTask(id: number): Promise<Task> {
  return fetchApi<Task>(`/api/tasks/${id}`, {
    method: 'PUT',
  });
}

export async function deleteTask(id: number): Promise<void> {
  await fetchApi<{ message: string }>(`/api/tasks/${id}`, {
    method: 'DELETE',
  });
}

