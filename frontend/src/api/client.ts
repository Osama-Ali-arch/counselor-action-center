import type { ActionCenterResponse, Task, TaskStatus } from '@/types/actionCenter'

const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:3001'

export class ApiError extends Error {
  statusCode?: number
  code?: string
  requestId?: string

  constructor(message: string, statusCode?: number, code?: string, requestId?: string) {
    super(message)
    this.name = 'ApiError'
    this.statusCode = statusCode
    this.code = code
    this.requestId = requestId
  }
}

async function parseResponse<T>(res: Response): Promise<T> {
  try {
    const data = (await res.json()) as T & { error?: string; code?: string; requestId?: string }
    if (!res.ok) {
      throw new ApiError(
        data.error ?? `Request failed with status ${res.status}`,
        res.status,
        data.code,
        data.requestId,
      )
    }
    return data
  } catch (e) {
    if (e instanceof ApiError) throw e
    throw new ApiError('Failed to parse server response')
  }
}

export async function fetchActionCenter(studentId: string): Promise<ActionCenterResponse> {
  try {
    const res = await fetch(`${API_BASE}/students/${studentId}/action-center`)
    return await parseResponse<ActionCenterResponse>(res)
  } catch (e) {
    if (e instanceof ApiError) throw e
    throw new ApiError('Unable to reach server. Is the backend running?')
  }
}

export async function patchTaskStatus(taskId: string, status: TaskStatus): Promise<Task> {
  try {
    const res = await fetch(`${API_BASE}/tasks/${taskId}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    })
    return await parseResponse<Task>(res)
  } catch (e) {
    if (e instanceof ApiError) throw e
    throw new ApiError('Unable to update task. Please try again.')
  }
}
