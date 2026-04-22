import express from "express";
import { TaskController } from "./controllers/taskController";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler";
import { TaskRepository } from "./repositories/taskRepository";
import { createTaskRouter } from "./routes/taskRoutes";
import { TaskService } from "./services/taskService";

export function createApp() {
  const app = express();

  const repository = new TaskRepository();
  const service = new TaskService(repository);
  const controller = new TaskController(service);

  app.use(express.json());
  app.use("/tasks", createTaskRouter(controller));

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
