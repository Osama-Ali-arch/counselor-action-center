export type TaskStatus = 'todo' | 'in_progress' | 'completed'
export type TaskPriority = 'urgent' | 'high' | 'medium' | 'low'
export type EnrollmentStatus = 'at_risk' | 'active'
export type UrgencyLevel = 'critical' | 'high' | 'medium' | 'low'
export type DisplayPriority = 'overdue' | 'urgent' | 'high' | 'medium' | 'low'

export interface Student {
  id: string
  name: string
  email: string
  grade: number
  gpa: number
  counselorId: string
  enrollmentStatus: EnrollmentStatus
}

export interface Task {
  id: string
  studentId: string
  title: string
  description: string
  status: TaskStatus
  priority: TaskPriority
  dueDate: string
  createdAt: string
  updatedAt: string
  isOverdue: boolean
  displayPriority: DisplayPriority
}

export interface ActionCenterResponse {
  student: Student
  tasks: Task[]
  unreadMessageCount: number
  urgencyLevel: UrgencyLevel
  summary: {
    openTaskCount: number
    urgentOpenCount: number
    overdueCount: number
  }
}

export const STUDENT_OPTIONS = [
  { id: 'stu_001', label: 'Maya Patel', grade: 11 },
  { id: 'stu_002', label: 'Jordan Lee', grade: 12 },
  { id: 'stu_003', label: 'Carlos Rivera', grade: 10 },
] as const
