import { Select } from 'antd'
import { Calendar } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import type { DisplayPriority, Task, TaskStatus } from '@/types/actionCenter'

const statusOptions: { value: TaskStatus; label: string }[] = [
  { value: 'todo', label: 'To Do' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
]

const priorityVariant: Record<DisplayPriority, 'urgent' | 'overdue' | 'high' | 'medium' | 'low'> = {
  urgent: 'urgent',
  overdue: 'overdue',
  high: 'high',
  medium: 'medium',
  low: 'low',
}

interface TaskCardProps {
  task: Task
  updating: boolean
  onStatusChange: (taskId: string, status: TaskStatus) => void
}

export function TaskCard({ task, updating, onStatusChange }: TaskCardProps) {
  return (
    <div className="w-full rounded-lg border border-[var(--border)] bg-[var(--card-bg)] p-4 transition-shadow hover:shadow-[var(--shadow)]">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1 text-left">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <h4 className="text-base font-semibold text-[var(--text-h)]">{task.title}</h4>
            <Badge variant={priorityVariant[task.displayPriority]}>
              {task.displayPriority}
            </Badge>
          </div>
          <p className="text-sm text-[var(--text)] line-clamp-2">{task.description}</p>
          <p className="mt-2 flex items-center gap-1 text-xs text-[var(--text)]">
            <Calendar className="h-3.5 w-3.5" />
            Due {task.dueDate}
            {task.isOverdue && <span className="ml-1 font-medium text-orange-500">(overdue)</span>}
          </p>
        </div>
        <Select
          className="w-full sm:w-36"
          size="small"
          value={task.status}
          disabled={updating}
          loading={updating}
          options={statusOptions}
          onChange={(v) => onStatusChange(task.id, v as TaskStatus)}
        />
      </div>
    </div>
  )
}
