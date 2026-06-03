import * as dataStore from "../store/dataStore";
import type { Task, TaskStatus } from "../types/index";
import { AppError, InternalError } from "../utils/errors";

export function findTasksByStudentId(studentId: string): Task[] {
  try {
    return dataStore.getTasksByStudentId(studentId);
  } catch (e) {
    if (e instanceof AppError) throw e;
    throw new InternalError("Failed to access task data");
  }
}

export function findTaskById(taskId: string): Task | null {
  try {
    return dataStore.getTaskById(taskId);
  } catch (e) {
    if (e instanceof AppError) throw e;
    throw new InternalError("Failed to access task data");
  }
}

export function updateTaskStatus(taskId: string, status: TaskStatus): Task {
  try {
    return dataStore.updateTaskStatus(taskId, status);
  } catch (e) {
    if (e instanceof AppError) throw e;
    throw new InternalError("Failed to update task data");
  }
}
