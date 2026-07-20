import { router } from "./src/routes";

const PORT = Number(process.env.PORT ?? 3000);

Bun.serve({
  port: PORT,
  fetch: router,
});

console.log(`task-service running at http://localhost:${PORT}`);