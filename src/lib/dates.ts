/** Helpers for ISO date strings (YYYY-MM-DD) and months (YYYY-MM). */

export function parseIsoDate(iso: string): Date {
  const [year, month, day] = iso.slice(0, 10).split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function toIsoDate(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function addMonths(month: string, amount: number): string {
  const [year, m] = month.split('-').map(Number)
  const date = new Date(year, m - 1 + amount, 1)
  return toIsoDate(date).slice(0, 7)
}

/** Builds the due date of a month, clamping the day to the month's length. */
export function dueDateFor(month: string, dueDay: number): string {
  const [year, m] = month.split('-').map(Number)
  const lastDay = new Date(year, m, 0).getDate()
  return `${month}-${String(Math.min(dueDay, lastDay)).padStart(2, '0')}`
}

export function daysBetween(fromIso: string, toIso: string): number {
  const ms = parseIsoDate(toIso).getTime() - parseIsoDate(fromIso).getTime()
  return Math.round(ms / 86_400_000)
}

/** Lists months from `start` to `end`, inclusive. */
export function monthRange(start: string, end: string): string[] {
  const months: string[] = []
  for (let month = start; month <= end; month = addMonths(month, 1)) {
    months.push(month)
  }
  return months
}
