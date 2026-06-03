import { useCallback, useEffect, useState } from 'react'
import { ApiError, fetchActionCenter } from '@/api/client'
import type { ActionCenterResponse } from '@/types/actionCenter'

export function useActionCenter(studentId: string) {
  const [data, setData] = useState<ActionCenterResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchData = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const result = await fetchActionCenter(studentId)
      setData(result)
    } catch (e) {
      try {
        const message =
          e instanceof ApiError ? e.message : 'Something went wrong loading the action center'
        setError(message)
        setData(null)
      } catch {
        setError('An unexpected error occurred')
        setData(null)
      }
    } finally {
      setLoading(false)
    }
  }, [studentId])

  useEffect(() => {
    void fetchData()
  }, [fetchData])

  return { data, loading, error, retry: fetchData, setData }
}
