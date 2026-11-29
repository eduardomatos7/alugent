import { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { findChargeDetails, getChargeMessages, useDemoData, type ChargeDetails } from '../../data/selectors'
import type { Message, Owner } from '../../data/types'
import { today } from '../../lib/demoClock'
import { calculateAmountDue, type AmountDue } from '../../lib/lateCharges'
import { buildPixCopyPasteCode } from '../../lib/pix'

export interface ChargeView extends ChargeDetails {
  owner: Owner
  amountDue: AmountDue
  pixCode: string
  messages: Message[]
}

export function useChargeView(): ChargeView | undefined {
  const { chargeId = '' } = useParams()
  const data = useDemoData()

  return useMemo(() => {
    const details = findChargeDetails(data, chargeId, today())
    if (!details) return undefined

    const amountDue = calculateAmountDue(details.charge.amount, details.daysOverdue, details.lease)
    const pixCode = buildPixCopyPasteCode({
      pixKey: data.owner.pixKey,
      amount: amountDue.total,
      merchantName: data.owner.name,
      merchantCity: data.owner.city.split(',')[0],
      transactionId: details.charge.id,
    })

    return { ...details, owner: data.owner, amountDue, pixCode, messages: getChargeMessages(data, chargeId) }
  }, [data, chargeId])
}
