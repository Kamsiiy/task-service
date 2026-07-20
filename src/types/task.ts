// The core entity. This shape is what gets stored and returned to clients.
export interface Task {
  id: number;
  uuid: string;
  title: string;
  description: string;
  priority: Priority;
  status: Status;
  created_at: Date;
  updated_at: Date;
}

// Union types instead of `string` -> only these exact values are legal.
export type Priority = "low" | "medium" | "high";
export type Status = "pending" | "in_progress" | "completed";

// What the client is allowed to send on POST /tasks.
// title/description required, priority/status optional (we default them).
export interface CreateTaskPayload {
  title: string;
  description: string;
  priority?: Priority;
  status?: Status;
}

// What the client can send on PUT /tasks/:id — everything optional,
// because it's a partial update.
export type UpdateTaskPayload = Partial<{
  title: string;
  description: string;
  priority: Priority;
  status: Status;
}>;