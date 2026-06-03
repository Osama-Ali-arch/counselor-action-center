import { Empty, List } from 'antd'
import { TaskCard } from '@/components/TaskCard'
import type { Task, TaskStatus } from '@/types/actionCenter'

interface TaskListProps {
  tasks: Task[]
  updatingId: string | null
  onStatusChange: (taskId: string, status: TaskStatus) => void
}

export function TaskList({ tasks, updatingId, onStatusChange }: TaskListProps) {
  if (tasks.length === 0) {
    return <Empty description="No tasks for this student" />
  }

  return (
    <List
      className="w-full"
      dataSource={tasks}
      renderItem={(task) => (
        <List.Item className="border-none! px-0! py-2!">
          <TaskCard
            task={task}
            updating={updatingId === task.id}
            onStatusChange={onStatusChange}
          />
        </List.Item>
      )}
    />
  )
}
