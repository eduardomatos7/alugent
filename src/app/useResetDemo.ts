import { useDemoStore } from '../data/store'

const RESET_CONFIRMATION = 'Reiniciar a demonstração? Todos os dados voltam ao estado inicial.'

export function useResetDemo(onReset?: () => void): () => void {
  const resetDemo = useDemoStore((s) => s.resetDemo)

  return () => {
    if (!window.confirm(RESET_CONFIRMATION)) return
    resetDemo()
    onReset?.()
  }
}
