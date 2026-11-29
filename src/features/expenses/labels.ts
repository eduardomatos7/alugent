import type { ExpenseCategory } from '../../data/types'

export const EXPENSE_CATEGORY_LABELS: Record<ExpenseCategory, string> = {
  maintenance: 'Manutenção',
  tax: 'Impostos e taxas',
  condo: 'Condomínio',
  utilities: 'Contas de consumo',
  other: 'Outros',
}
