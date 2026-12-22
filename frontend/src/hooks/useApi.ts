import { useEffect, useState } from 'react'
import { getJson } from '@/api/client'
import type { ApiResponse, Result } from '@/types/request'

export function useApi<T>(path: string | null, delay = 0) {
  const [attempt, setAttempt] = useState(0)
  const [response, setResponse] = useState<ApiResponse<T>>()
  const key = JSON.stringify([path, attempt])

  useEffect(() => {
    if (!path) return
    const controller = new AbortController()
    const { signal } = controller
    const timer = setTimeout(async () => {
      try {
        const data = await getJson<T>(path, signal)
        if (!signal.aborted) setResponse({ key, result: { status: 'ready', data } })
      } catch {
        if (!signal.aborted) setResponse({ key, result: { status: 'error' } })
      }
    }, delay)
    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [path, delay, key])

  const result: Result<T> = response?.key === key ? response.result : { status: 'loading' }
  return { result, retry: () => setAttempt(n => n + 1) }
}
