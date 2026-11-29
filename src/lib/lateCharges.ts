const DAYS_IN_COMMERCIAL_MONTH = 30

export interface LateChargeTerms {
  lateFeePercent: number
  monthlyInterestPercent: number
}

export interface AmountDue {
  rent: number
  lateFee: number
  interest: number
  total: number
}

export function calculateAmountDue(rent: number, daysOverdue: number, terms: LateChargeTerms): AmountDue {
  if (daysOverdue <= 0) return { rent, lateFee: 0, interest: 0, total: rent }

  const lateFee = roundToCents(rent * (terms.lateFeePercent / 100))
  const dailyInterestRate = terms.monthlyInterestPercent / 100 / DAYS_IN_COMMERCIAL_MONTH
  const interest = roundToCents(rent * dailyInterestRate * daysOverdue)

  return { rent, lateFee, interest, total: roundToCents(rent + lateFee + interest) }
}

function roundToCents(value: number): number {
  return Math.round(value * 100) / 100
}
