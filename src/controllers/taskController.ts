import { NextFunction, Request, Response } from "express";
import { TaskService } from "../services/taskService";
import { CreateTaskInput, UpdateTaskInput } from "../types/task";

export class TaskController {
  constructor(private readonly service: TaskService) {}

  create = (req: Request, res: Response, next: NextFunction): void => {
    try {
      const payload = req.body as CreateTaskInput;
      const task = this.service.createTask({
        title: payload.title.trim(),
        description: payload.description,
        status: payload.status,
        dueDate: payload.dueDate,
      });
      res.status(201).json(task);
    } catch (error) {
      next(error);
    }
  };

  list = (_req: Request, res: Response): void => {
    const tasks = this.service.listTasks();
    res.status(200).json(tasks);
  };

  getById = (req: Request, res: Response, next: NextFunction): void => {
    try {
      const task = this.service.getTaskById(req.params.id);
      res.status(200).json(task);
    } catch (error) {
      next(error);
    }
  };

  update = (req: Request, res: Response, next: NextFunction): void => {
    try {
      const payload = req.body as UpdateTaskInput;
      const updateData: UpdateTaskInput = {
        ...payload,
      };

      if (typeof updateData.title === "string") {
        updateData.title = updateData.title.trim();
      }

      const task = this.service.updateTask(req.params.id, updateData);
      res.status(200).json(task);
    } catch (error) {
      next(error);
    }
  };

  delete = (req: Request, res: Response, next: NextFunction): void => {
    try {
      this.service.deleteTask(req.params.id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  };
}
