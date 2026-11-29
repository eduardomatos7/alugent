import { addMonths, dueDateFor, parseIsoDate, toIsoDate } from './dates'

export function firstDueDate(startDate: string, dueDay: number): string {
  const startMonth = startDate.slice(0, 7)
  const dueInStartMonth = dueDateFor(startMonth, dueDay)
  return dueInStartMonth >= startDate ? dueInStartMonth : dueDateFor(addMonths(startMonth, 1), dueDay)
}

export function addYears(isoDate: string, years: number): string {
  const date = parseIsoDate(isoDate)
  return toIsoDate(new Date(date.getFullYear() + years, date.getMonth(), date.getDate()))
}

export function defaultLeaseEndDate(startDate: string, years: number): string {
  const end = parseIsoDate(addYears(startDate, years))
  end.setDate(end.getDate() - 1)
  return toIsoDate(end)
}
