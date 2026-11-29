import type { ChargeStatus, MessageKind } from '../../data/types'
import type { AmountDue } from '../../lib/lateCharges'
import { formatCurrency, formatDateFull, formatMonthName } from '../../lib/format'
import { firstName } from '../../lib/names'

export interface ReminderContext {
  kind: MessageKind
  tenantName: string
  ownerName: string
  propertyName: string
  referenceMonth: string
  dueDate: string
  amountDue: AmountDue
}

export function reminderKindFor(status: ChargeStatus, dueDate: string, today: string): MessageKind {
  if (status === 'overdue') return 'friendly_overdue'
  return dueDate === today ? 'due_today' : 'upcoming_reminder'
}

export function buildReminderMessage(context: ReminderContext): string {
  const { kind, tenantName, ownerName, propertyName, referenceMonth, dueDate, amountDue } = context
  const rentDescription = `o aluguel de ${formatMonthName(referenceMonth)} (${propertyName}), no valor de ${formatCurrency(amountDue.rent)}`
  const dueDateLabel = formatDateFull(dueDate)

  const bodyByKind: Record<MessageKind, string> = {
    upcoming_reminder: `Passando para lembrar que ${rentDescription}, vence em ${dueDateLabel}. Segue abaixo o Pix copia e cola com o valor preenchido para facilitar.`,
    due_today: `Passando para lembrar que ${rentDescription}, vence hoje (${dueDateLabel}). Segue abaixo o Pix copia e cola com o valor preenchido para facilitar.`,
    friendly_overdue: `${capitalize(rentDescription)}, venceu em ${dueDateLabel}. Se ainda não realizou o pagamento, segue abaixo o Pix copia e cola com o valor atualizado de ${formatCurrency(amountDue.total)}, já com a multa e os juros previstos em contrato.\n\nSe você já pagou, por favor, desconsidere este lembrete e me avise para eu atualizar o registro.`,
  }

  return `Olá, ${firstName(tenantName)}! Tudo bem?\n\n${bodyByKind[kind]}\n\nUm abraço,\n${firstName(ownerName)}`
}

const PIX_SECTION_HEADER = '\n\nPix copia e cola:\n'

export function appendPixCode(message: string, pixCode: string): string {
  return `${message}${PIX_SECTION_HEADER}${pixCode}`
}

export function hasPixCode(message: string): boolean {
  return message.includes(PIX_SECTION_HEADER)
}

export function stripPixCode(message: string): string {
  return message.split(PIX_SECTION_HEADER)[0]
}

function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1)
}
