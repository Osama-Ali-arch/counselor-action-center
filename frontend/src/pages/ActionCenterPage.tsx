import { useState } from 'react'
import { Alert, Typography } from 'antd'
import { LayoutDashboard } from 'lucide-react'
import { ErrorState } from '@/components/ErrorState'
import { LoadingState } from '@/components/LoadingState'
import { MessageStat } from '@/components/MessageStat'
import { StudentProfile } from '@/components/StudentProfile'
import { StudentSwitcher } from '@/components/StudentSwitcher'
import { TaskList } from '@/components/TaskList'
import { ThemeToggle } from '@/components/ThemeToggle'
import { Separator } from '@/components/ui/separator'
import { useActionCenter } from '@/hooks/useActionCenter'
import { useUpdateTaskStatus } from '@/hooks/useUpdateTaskStatus'

const { Title, Text } = Typography

export function ActionCenterPage() {
  const [studentId, setStudentId] = useState('stu_001')
  const { data, loading, error, retry } = useActionCenter(studentId)
  const { updateStatus, updatingId, error: patchError, clearError } = useUpdateTaskStatus(retry)

  const handleStatusChange = async (taskId: string, status: Parameters<typeof updateStatus>[1]) => {
    clearError()
    await updateStatus(taskId, status)
  }

  return (
    <div className="min-h-svh w-full bg-[var(--bg)]">
      <header className="sticky top-0 z-10 w-full border-b border-[var(--border)] bg-[var(--bg)]/95 px-4 py-4 backdrop-blur sm:px-6 lg:px-8">
        <div className="flex w-full flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3 text-left">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--accent-bg)]">
              <LayoutDashboard className="h-5 w-5 text-[var(--accent)]" />
            </div>
            <div>
              <Title level={3} className="!mb-0 !text-[var(--text-h)]">
                Student Action Center
              </Title>
              <Text type="secondary" className="text-sm">
                Counselor dashboard — priorities, tasks & messages
              </Text>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="w-full px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-6 w-full">
          <StudentSwitcher value={studentId} onChange={setStudentId} />
        </div>

        {loading && <LoadingState />}

        {!loading && error && (
          <div className="w-full py-8">
            <ErrorState message={error} onRetry={retry} />
          </div>
        )}

        {!loading && !error && data && (
          <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3">
            <aside className="flex w-full flex-col gap-4 md:col-span-1">
              <StudentProfile student={data.student} urgencyLevel={data.urgencyLevel} />
              <div className="rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-4 shadow-[var(--shadow)]">
                <MessageStat
                  unreadCount={data.unreadMessageCount}
                  openTasks={data.summary.openTaskCount}
                  overdueCount={data.summary.overdueCount}
                  urgentCount={data.summary.urgentOpenCount}
                />
              </div>
            </aside>

            <section className="w-full md:col-span-2">
              <div className="mb-4 flex items-center justify-between text-left">
                <Title level={4} className="!mb-0 !text-[var(--text-h)]">
                  Tasks ({data.tasks.length})
                </Title>
              </div>
              <Separator className="mb-4" />
              {patchError && (
                <Alert
                  type="error"
                  message={patchError}
                  closable
                  onClose={clearError}
                  className="mb-4"
                />
              )}
              <TaskList
                tasks={data.tasks}
                updatingId={updatingId}
                onStatusChange={handleStatusChange}
              />
            </section>
          </div>
        )}
      </main>
    </div>
  )
}
