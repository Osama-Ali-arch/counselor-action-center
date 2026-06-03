import { useState } from 'react'
import { ApiError, patchTaskStatus } from '@/api/client'
import type { TaskStatus } from '@/types/actionCenter'

export function useUpdateTaskStatus(onSuccess: () => void) {
  const [updatingId, setUpdatingId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const updateStatus = async (taskId: string, status: TaskStatus) => {
    setUpdatingId(taskId)
    setError(null)
    try {
      await patchTaskStatus(taskId, status)
      onSuccess()
    } catch (e) {
      try {
        const message =
          e instanceof ApiError ? e.message : 'Failed to update task status'
        setError(message)
      } catch {
        setError('An unexpected error occurred')
      }
    } finally {
      setUpdatingId(null)
    }
  }

  return { updateStatus, updatingId, error, clearError: () => setError(null) }
}
