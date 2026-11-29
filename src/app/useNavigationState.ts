import { useLocation } from 'react-router-dom'

export function useNavigationState<T extends object>(): Partial<T> {
  const { state } = useLocation()
  return (state ?? {}) as Partial<T>
}
