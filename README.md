# task-service

A simple REST API for managing Tasks (to-do items), built with **TypeScript** on **Bun**, using `Bun.serve` (no Express).

# Requirements

 [Bun](https://bun.sh) v1.x installed

 Install & Run

```powershell
bun install
bun run index.ts
```

Server starts on `http://localhost:3000`.

## The Task Entity

| Field       | Type   | Notes                                      |
|-------------|--------|---------------------------------------------|
| id          | int    | generated on create                        |
| uuid        | string | UUID, generated on create                  |
| title       | string | required                                   |
| description | string | required                                   |
| priority    | string | `low` \| `medium` \| `high` (default: medium) |
| status      | string | `pending` \| `in_progress` \| `completed` (default: pending) |
| created_at  | Date   | set on create                              |
| updated_at  | Date   | updated on every change                    |

## Endpoints

### Health check
```powershell
curl http://localhost:3000/health
```

### Create a task
```powershell
curl.exe -X POST http://localhost:3000/tasks -H "Content-Type: application/json" -d '{\"title\":\"Buy milk\",\"description\":\"2% please\"}'
```

### List all tasks
```powershell
curl http://localhost:3000/tasks
```

### Filter by status
```powershell
curl "http://localhost:3000/tasks?status=pending"
```

### Get a single task
```powershell
curl http://localhost:3000/tasks/1
```

### Update a task (partial update allowed)
```powershell
curl.exe -X PUT http://localhost:3000/tasks/1 -H "Content-Type: application/json" -d '{\"status\":\"completed\"}'
```

### Delete a task
```powershell
curl.exe -X DELETE http://localhost:3000/tasks/1
```

## Status Codes

| Code | Meaning                       |
|------|--------------------------------|
| 200  | success (GET, PUT)             |
| 201  | task created (POST)            |
| 204  | task deleted, no body (DELETE) |
| 400  | invalid input                  |
| 404  | task not found                 |

## Notes
## Status
Core CRUD assignment complete, tested via curl.
- Storage is in-memory — tasks reset when the server restarts.
