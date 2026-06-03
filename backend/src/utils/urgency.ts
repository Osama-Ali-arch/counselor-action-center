import type {
  DisplayPriority,
  EnrollmentStatus,
  Task,
  TaskPriority,
  UrgencyLevel,
} from "../types/index";

const PRIORITY_ORDER: Record<TaskPriority, number> = {
  urgent: 0,
  high: 1,
  medium: 2,
  low: 3,
};

export function isOverdue(task: Task, today: Date = new Date()): boolean {
  if (task.status === "completed") return false;
  const due = new Date(task.dueDate + "T23:59:59");
  const todayStart = new Date(today.toISOString().slice(0, 10) + "T00:00:00");
  return due < todayStart;
}

export function getDisplayPriority(task: Task, today?: Date): DisplayPriority {
  if (isOverdue(task, today)) return "overdue";
  if (task.priority === "urgent" && task.status !== "completed") return "urgent";
  return task.priority;
}

export function sortTasks(tasks: Task[], today?: Date): Task[] {
  return [...tasks].sort((a, b) => {
    const aOverdue = isOverdue(a, today) ? 0 : 1;
    const bOverdue = isOverdue(b, today) ? 0 : 1;
    if (aOverdue !== bOverdue) return aOverdue - bOverdue;

    const aPri = PRIORITY_ORDER[a.priority];
    const bPri = PRIORITY_ORDER[b.priority];
    if (aPri !== bPri) return aPri - bPri;

    return a.dueDate.localeCompare(b.dueDate);
  });
}

export function computeUrgencyLevel(
  enrollmentStatus: EnrollmentStatus,
  tasks: Task[],
  unreadCount: number,
  today?: Date,
): UrgencyLevel {
  const openTasks = tasks.filter((t) => t.status !== "completed");
  const hasOverdue = openTasks.some((t) => isOverdue(t, today));
  const hasUrgent = openTasks.some((t) => t.priority === "urgent");
  const hasHigh = openTasks.some((t) => t.priority === "high");

  if (
    enrollmentStatus === "at_risk" &&
    (hasOverdue || unreadCount >= 2)
  ) {
    return "critical";
  }
  if (hasUrgent || enrollmentStatus === "at_risk") return "high";
  if (hasHigh || unreadCount >= 1) return "medium";
  return "low";
}
