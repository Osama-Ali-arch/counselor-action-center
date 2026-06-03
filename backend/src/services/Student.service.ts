import * as studentRepo from "../repository/Student.repository";
import * as taskRepo from "../repository/Task.repository";
import type { ActionCenterResponse, TaskWithMeta } from "../types/index";
import { AppError, InternalError, NotFoundError } from "../utils/errors";
import {
  computeUrgencyLevel,
  getDisplayPriority,
  isOverdue,
  sortTasks,
} from "../utils/urgency";

export function getActionCenter(studentId: string): ActionCenterResponse {
  try {
    const student = studentRepo.findStudentById(studentId);
    if (!student) {
      throw new NotFoundError(`Student not found: ${studentId}`);
    }

    const rawTasks = taskRepo.findTasksByStudentId(studentId);
    const messages = studentRepo.findMessagesByStudentId(studentId);
    const unreadMessageCount = messages.filter((m) => !m.read).length;

    const sorted = sortTasks(rawTasks);
    const tasks: TaskWithMeta[] = sorted.map((task) => ({
      ...task,
      isOverdue: isOverdue(task),
      displayPriority: getDisplayPriority(task),
    }));

    const openTasks = tasks.filter((t) => t.status !== "completed");
    const urgencyLevel = computeUrgencyLevel(
      student.enrollmentStatus,
      rawTasks,
      unreadMessageCount,
    );

    return {
      student,
      tasks,
      unreadMessageCount,
      urgencyLevel,
      summary: {
        openTaskCount: openTasks.length,
        urgentOpenCount: openTasks.filter((t) => t.priority === "urgent").length,
        overdueCount: openTasks.filter((t) => t.isOverdue).length,
      },
    };
  } catch (e) {
    if (e instanceof AppError) throw e;
    throw new InternalError("Failed to build action center");
  }
}
