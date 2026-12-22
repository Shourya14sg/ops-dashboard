export const apiBase = '/api'
export const endpoints = {
  dashboard: apiBase + '/dashboard',
  quality: apiBase + '/data-quality',
} as const

export const sections = { quality: 'quality' } as const
