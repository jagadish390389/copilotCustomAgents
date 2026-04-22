import { randomUUID } from "crypto";
import { CreateTaskInput, Task, UpdateTaskInput } from "../types/task";

export class TaskRepository {
  private readonly tasks = new Map<string, Task>();

  create(input: CreateTaskInput): Task {
    const id = randomUUID();
    const task: Task = {
      id,
      title: input.title,
      description: input.description,
      status: input.status ?? "todo",
      dueDate: input.dueDate,
    };
    this.tasks.set(id, task);
    return task;
  }

  list(): Task[] {
    return Array.from(this.tasks.values());
  }

  findById(id: string): Task | undefined {
    return this.tasks.get(id);
  }

  update(id: string, input: UpdateTaskInput): Task | undefined {
    const existing = this.tasks.get(id);
    if (!existing) {
      return undefined;
    }

    const updated: Task = {
      ...existing,
      ...input,
    };

    this.tasks.set(id, updated);
    return updated;
  }

  delete(id: string): boolean {
    return this.tasks.delete(id);
  }

  clear(): void {
    this.tasks.clear();
  }
}
