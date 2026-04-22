import { ApiError } from "../errors/apiError";
import { TaskRepository } from "../repositories/taskRepository";
import { CreateTaskInput, Task, UpdateTaskInput } from "../types/task";

export class TaskService {
  constructor(private readonly repository: TaskRepository) {}

  createTask(input: CreateTaskInput): Task {
    return this.repository.create(input);
  }

  listTasks(): Task[] {
    return this.repository.list();
  }

  getTaskById(id: string): Task {
    const task = this.repository.findById(id);
    if (!task) {
      throw new ApiError(404, "NOT_FOUND", "Task not found", { id });
    }
    return task;
  }

  updateTask(id: string, input: UpdateTaskInput): Task {
    const updated = this.repository.update(id, input);
    if (!updated) {
      throw new ApiError(404, "NOT_FOUND", "Task not found", { id });
    }
    return updated;
  }

  deleteTask(id: string): void {
    const deleted = this.repository.delete(id);
    if (!deleted) {
      throw new ApiError(404, "NOT_FOUND", "Task not found", { id });
    }
  }
}
