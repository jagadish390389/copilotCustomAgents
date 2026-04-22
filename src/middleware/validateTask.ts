import { NextFunction, Request, Response } from "express";
import { ApiError } from "../errors/apiError";
import { TaskStatus } from "../types/task";

const ALLOWED_STATUS: TaskStatus[] = ["todo", "in_progress", "done"];

function isValidDate(value: string): boolean {
  return !Number.isNaN(Date.parse(value));
}

function assertObjectPayload(req: Request): Record<string, unknown> {
  if (typeof req.body !== "object" || req.body === null) {
    throw new ApiError(400, "VALIDATION_ERROR", "Request body must be an object");
  }
  return req.body as Record<string, unknown>;
}

function validateStatus(status: unknown): void {
  if (status === undefined) {
    return;
  }

  if (typeof status !== "string" || !ALLOWED_STATUS.includes(status as TaskStatus)) {
    throw new ApiError(400, "VALIDATION_ERROR", "Invalid status value", {
      allowed: ALLOWED_STATUS,
    });
  }
}

function validateDueDate(dueDate: unknown): void {
  if (dueDate === undefined) {
    return;
  }

  if (typeof dueDate !== "string" || !isValidDate(dueDate)) {
    throw new ApiError(400, "VALIDATION_ERROR", "Invalid dueDate format");
  }
}

export function validateIdParam(req: Request, _res: Response, next: NextFunction): void {
  const { id } = req.params;
  if (!id || typeof id !== "string" || id.trim().length === 0) {
    next(new ApiError(400, "VALIDATION_ERROR", "Invalid task id"));
    return;
  }
  next();
}

export function validateCreateTask(req: Request, _res: Response, next: NextFunction): void {
  try {
    const payload = assertObjectPayload(req);
    const title = payload.title;

    if (typeof title !== "string" || title.trim().length === 0) {
      throw new ApiError(400, "VALIDATION_ERROR", "Title is required");
    }

    validateStatus(payload.status);
    validateDueDate(payload.dueDate);
    next();
  } catch (error) {
    next(error);
  }
}

export function validateUpdateTask(req: Request, _res: Response, next: NextFunction): void {
  try {
    const payload = assertObjectPayload(req);

    if (payload.title !== undefined) {
      if (typeof payload.title !== "string" || payload.title.trim().length === 0) {
        throw new ApiError(400, "VALIDATION_ERROR", "Title cannot be empty");
      }
    }

    validateStatus(payload.status);
    validateDueDate(payload.dueDate);
    next();
  } catch (error) {
    next(error);
  }
}
