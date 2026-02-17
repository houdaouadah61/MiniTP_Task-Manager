export interface Task {
  id: number;
  label: string;
  isDone: boolean;
}

export interface CreateTaskDto {
  label: string;
}

export type ApiState<T> = 
  | { status: 'loading' }
  | { status: 'ready'; data: T }
  | { status: 'error'; error: string };
