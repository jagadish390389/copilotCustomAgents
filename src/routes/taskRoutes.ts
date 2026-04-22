import { Router } from "express";
import { TaskController } from "../controllers/taskController";
import { requireRole } from "../middleware/auth";
import {
  validateCreateTask,
  validateIdParam,
  validateUpdateTask,
} from "../middleware/validateTask";

export function createTaskRouter(controller: TaskController): Router {
  const router = Router();

  router.post(
    "/",
    requireRole(["admin", "member"]),
    validateCreateTask,
    controller.create
  );

  router.get("/", requireRole(["admin", "member"]), controller.list);

  router.get(
    "/:id",
    requireRole(["admin", "member"]),
    validateIdParam,
    controller.getById
  );

  router.patch(
    "/:id",
    requireRole(["admin", "member"]),
    validateIdParam,
    validateUpdateTask,
    controller.update
  );

  router.delete(
    "/:id",
    requireRole(["admin"]),
    validateIdParam,
    controller.delete
  );

  return router;
}
