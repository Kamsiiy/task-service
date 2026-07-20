import type { CreateTaskPayload, UpdateTaskPayload, Priority, Status } from "../types/task";
import * as store from "../data/taskStore";

const VALID_PRIORITIES: Priority[] = ["low", "medium", "high"];
const VALID_STATUSES: Status[] = ["pending", "in_progress", "completed"];

function json(data: unknown, status: number): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function isValidPriority(value: unknown): value is Priority {
  return typeof value === "string" && VALID_PRIORITIES.includes(value as Priority);
}

function isValidStatus(value: unknown): value is Status {
  return typeof value === "string" && VALID_STATUSES.includes(value as Status);
}

export async function handleCreateTask(req: Request): Promise<Response> {
  let body: Partial<CreateTaskPayload>;
  try {
    body = (await req.json()) as Partial<CreateTaskPayload>;
  } catch {
    return json({ error: "Request body must be valid JSON" }, 400);
  }

  if (!body.title || typeof body.title !== "string") {
    return json({ error: "title is required and must be a string" }, 400);
  }
  if (!body.description || typeof body.description !== "string") {
    return json({ error: "description is required and must be a string" }, 400);
  }
  if (body.priority !== undefined && !isValidPriority(body.priority)) {
    return json({ error: "priority must be one of: low, medium, high" }, 400);
  }
  if (body.status !== undefined && !isValidStatus(body.status)) {
    return json({ error: "status must be one of: pending, in_progress, completed" }, 400);
  }

  const task = store.createTask({
    title: body.title,
    description: body.description,
    priority: body.priority,
    status: body.status,
  });

  return json(task, 201);
}

export function handleGetAllTasks(req: Request): Response {
  const url = new URL(req.url);
  const statusFilter = url.searchParams.get("status") ?? undefined;

  if (statusFilter && !isValidStatus(statusFilter)) {
    return json({ error: "status filter must be one of: pending, in_progress, completed" }, 400);
  }

  return json(store.getAllTasks(statusFilter), 200);
}

export function handleGetTaskById(id: number): Response {
  const task = store.getTaskById(id);
  if (!task) return json({ error: `Task with id ${id} not found` }, 404);
  return json(task, 200);
}

export async function handleUpdateTask(req: Request, id: number): Promise<Response> {
  const existing = store.getTaskById(id);
  if (!existing) return json({ error: `Task with id ${id} not found` }, 404);

  let body: UpdateTaskPayload;
  try {
    body = (await req.json()) as UpdateTaskPayload;
  } catch {
    return json({ error: "Request body must be valid JSON" }, 400);
  }

  if (body.title !== undefined && typeof body.title !== "string") {
    return json({ error: "title must be a string" }, 400);
  }
  if (body.description !== undefined && typeof body.description !== "string") {
    return json({ error: "description must be a string" }, 400);
  }
  if (body.priority !== undefined && !isValidPriority(body.priority)) {
    return json({ error: "priority must be one of: low, medium, high" }, 400);
  }
  if (body.status !== undefined && !isValidStatus(body.status)) {
    return json({ error: "status must be one of: pending, in_progress, completed" }, 400);
  }

  const updated = store.updateTask(id, body);
  return json(updated, 200);
}

export function handleDeleteTask(id: number): Response {
  const deleted = store.deleteTask(id);
  if (!deleted) return json({ error: `Task with id ${id} not found` }, 404);
  return new Response(null, { status: 204 });
}

export function handleHealth(): Response {
  return json({ status: "ok" }, 200);
}

export { json };