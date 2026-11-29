import type { MessageChannel } from '../../data/types'

export interface ReminderSentState {
  sentChannel: MessageChannel
}

export interface PaymentRegisteredState {
  registeredTenantName: string
  registeredPaidAt: string
}
