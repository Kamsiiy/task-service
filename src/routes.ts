import {
  handleCreateTask,
  handleGetAllTasks,
  handleGetTaskById,
  handleUpdateTask,
  handleDeleteTask,
  handleHealth,
  json,
} from "./handlers/taskHandlers";

// Matches "/tasks/123" and captures "123". Doesn't match "/tasks" or "/tasks/abc".
const TASK_ID_PATTERN = /^\/tasks\/(\d+)$/;

export async function router(req: Request): Promise<Response> {
  const url = new URL(req.url);
  const { pathname } = url;
  const method = req.method;

  if (pathname === "/health" && method === "GET") {
    return handleHealth();
  }

  if (pathname === "/tasks" && method === "POST") {
    return handleCreateTask(req);
  }

  if (pathname === "/tasks" && method === "GET") {
    return handleGetAllTasks(req);
  }

  const idMatch = pathname.match(TASK_ID_PATTERN);
  if (idMatch) {
    const id = Number(idMatch[1]);

    if (method === "GET") return handleGetTaskById(id);
    if (method === "PUT") return handleUpdateTask(req, id);
    if (method === "DELETE") return handleDeleteTask(id);
  }

  return json({ error: "Not found" }, 404);
}