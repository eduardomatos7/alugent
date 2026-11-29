import type { MessageChannel, MessageKind, PaymentMethod } from '../../data/types'

export const CHANNEL_LABELS: Record<MessageChannel, string> = {
  whatsapp: 'WhatsApp',
  email: 'E-mail',
}

export const MESSAGE_KIND_LABELS: Record<MessageKind, string> = {
  upcoming_reminder: 'Lembrete de vencimento',
  due_today: 'Lembrete no dia do vencimento',
  friendly_overdue: 'Lembrete amigável',
}

export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  pix: 'Pix',
  bank_transfer: 'Transferência bancária',
  cash: 'Dinheiro',
  boleto: 'Boleto',
}
