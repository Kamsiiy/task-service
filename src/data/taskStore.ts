import type { Task, CreateTaskPayload, UpdateTaskPayload } from "../types/task";

// The "database". Just an array in memory — resets on restart.
let tasks: Task[] = [];
let nextId = 1;

export function createTask(payload: CreateTaskPayload): Task {
  const now = new Date();
  const task: Task = {
    id: nextId++,
    uuid: crypto.randomUUID(),
    title: payload.title,
    description: payload.description,
    priority: payload.priority ?? "medium",
    status: payload.status ?? "pending",
    created_at: now,
    updated_at: now,
  };
  tasks.push(task);
  return task;
}

export function getAllTasks(statusFilter?: string): Task[] {
  if (statusFilter) {
    return tasks.filter((t) => t.status === statusFilter);
  }
  return tasks;
}

export function getTaskById(id: number): Task | undefined {
  return tasks.find((t) => t.id === id);
}

export function updateTask(id: number, payload: UpdateTaskPayload): Task | undefined {
  const task = getTaskById(id);
  if (!task) return undefined;

  if (payload.title !== undefined) task.title = payload.title;
  if (payload.description !== undefined) task.description = payload.description;
  if (payload.priority !== undefined) task.priority = payload.priority;
  if (payload.status !== undefined) task.status = payload.status;
  task.updated_at = new Date();

  return task;
}

export function deleteTask(id: number): boolean {
  const before = tasks.length;
  tasks = tasks.filter((t) => t.id !== id);
  return tasks.length < before;
}