import { messages, students, tasks } from "../mockdata/mockdata";
import type { Message, Student, Task, TaskStatus } from "../types/index";
import { NotFoundError, ValidationError } from "../utils/errors";

const VALID_STATUSES: TaskStatus[] = ["todo", "in_progress", "completed"];

let studentStore: Student[] = structuredClone(students) as Student[];
let taskStore: Task[] = structuredClone(tasks) as Task[];
let messageStore: Message[] = structuredClone(messages) as Message[];

export function getStudentById(id: string): Student | null {
  try {
    return studentStore.find((s) => s.id === id) ?? null;
  } catch {
    throw new ValidationError("Failed to lookup student");
  }
}

export function getTasksByStudentId(studentId: string): Task[] {
  try {
    return taskStore.filter((t) => t.studentId === studentId);
  } catch {
    throw new ValidationError("Failed to lookup tasks");
  }
}

export function getMessagesByStudentId(studentId: string): Message[] {
  try {
    return messageStore.filter((m) => m.studentId === studentId);
  } catch {
    throw new ValidationError("Failed to lookup messages");
  }
}

export function getTaskById(taskId: string): Task | null {
  try {
    return taskStore.find((t) => t.id === taskId) ?? null;
  } catch {
    throw new ValidationError("Failed to lookup task");
  }
}

export function updateTaskStatus(taskId: string, status: TaskStatus): Task {
  try {
    if (!VALID_STATUSES.includes(status)) {
      throw new ValidationError(
        `Invalid status. Must be one of: ${VALID_STATUSES.join(", ")}`,
      );
    }

    const index = taskStore.findIndex((t) => t.id === taskId);
    if (index === -1) {
      throw new NotFoundError(`Task not found: ${taskId}`);
    }

    const existing = taskStore[index];
    if (!existing) {
      throw new NotFoundError(`Task not found: ${taskId}`);
    }

    const updated: Task = {
      ...existing,
      status,
      updatedAt: new Date().toISOString(),
    };
    taskStore[index] = updated;
    return updated;
  } catch (e) {
    if (e instanceof NotFoundError || e instanceof ValidationError) throw e;
    throw new ValidationError("Failed to update task status");
  }
}

export function getAllStudents(): Student[] {
  try {
    return [...studentStore];
  } catch {
    throw new ValidationError("Failed to list students");
  }
}
