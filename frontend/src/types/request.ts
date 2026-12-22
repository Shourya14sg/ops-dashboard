export type Result<T> =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'ready'; data: T }

export interface ApiResponse<T> {
  key: string
  result: Result<T>
}
