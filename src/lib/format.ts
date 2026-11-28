import { parseIsoDate } from './dates'

const SHORT_MONTHS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']
const LONG_MONTHS = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
]

const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
const currencyNoCents = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  maximumFractionDigits: 0,
})

/** R$ 2.800,00 */
export function formatCurrency(value: number): string {
  return currency.format(value)
}

/** R$ 12.500 */
export function formatCurrencyShort(value: number): string {
  return currencyNoCents.format(value)
}

/** 20 nov 2026 */
export function formatDate(iso: string): string {
  const date = parseIsoDate(iso)
  return `${date.getDate()} ${SHORT_MONTHS[date.getMonth()]} ${date.getFullYear()}`
}

/** 20 nov */
export function formatDayMonth(iso: string): string {
  const date = parseIsoDate(iso)
  return `${date.getDate()} ${SHORT_MONTHS[date.getMonth()]}`
}

/** 20/06/26 */
export function formatDateNumeric(iso: string): string {
  const date = parseIsoDate(iso)
  const d = String(date.getDate()).padStart(2, '0')
  const m = String(date.getMonth() + 1).padStart(2, '0')
  return `${d}/${m}/${String(date.getFullYear()).slice(2)}`
}

/** Novembro de 2026 */
export function formatMonthLong(month: string): string {
  const [year, m] = month.split('-').map(Number)
  return `${LONG_MONTHS[m - 1]} de ${year}`
}

/** Nov */
export function formatMonthShort(month: string): string {
  const m = Number(month.split('-')[1])
  const label = SHORT_MONTHS[m - 1]
  return label.charAt(0).toUpperCase() + label.slice(1)
}

/** jun 2027 */
export function formatMonthYearShort(iso: string): string {
  const date = parseIsoDate(iso)
  return `${SHORT_MONTHS[date.getMonth()]} ${date.getFullYear()}`
}

export function formatPercent(value: number, digits = 1): string {
  return `${value.toLocaleString('pt-BR', { minimumFractionDigits: digits, maximumFractionDigits: digits })}%`
}
