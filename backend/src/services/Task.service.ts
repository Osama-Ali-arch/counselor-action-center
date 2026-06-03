import * as taskRepo from "../repository/Task.repository";
import type { Task, TaskStatus } from "../types/index";
import { AppError, InternalError, NotFoundError, ValidationError } from "../utils/errors";

const VALID_STATUSES: TaskStatus[] = ["todo", "in_progress", "completed"];

export function updateStatus(taskId: string, status: unknown): Task {
  try {
    if (typeof status !== "string" || !VALID_STATUSES.includes(status as TaskStatus)) {
      throw new ValidationError(
        `Invalid status. Must be one of: ${VALID_STATUSES.join(", ")}`,
      );
    }

    const existing = taskRepo.findTaskById(taskId);
    if (!existing) {
      throw new NotFoundError(`Task not found: ${taskId}`);
    }

    return taskRepo.updateTaskStatus(taskId, status as TaskStatus);
  } catch (e) {
    if (e instanceof AppError) throw e;
    throw new InternalError("Failed to update task status");
  }
}
