import { parseIsoDate } from './dates'

const SHORT_MONTHS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']
const LONG_MONTHS = [
  'Janeiro',
  'Fevereiro',
  'Março',
  'Abril',
  'Maio',
  'Junho',
  'Julho',
  'Agosto',
  'Setembro',
  'Outubro',
  'Novembro',
  'Dezembro',
]

const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
const currencyNoCents = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  maximumFractionDigits: 0,
})

export function formatCurrency(value: number): string {
  return currency.format(value)
}

export function formatCurrencyShort(value: number): string {
  return currencyNoCents.format(value)
}

export function formatDate(iso: string): string {
  const date = parseIsoDate(iso)
  return `${date.getDate()} ${SHORT_MONTHS[date.getMonth()]} ${date.getFullYear()}`
}

export function formatDayMonth(iso: string): string {
  const date = parseIsoDate(iso)
  return `${date.getDate()} ${SHORT_MONTHS[date.getMonth()]}`
}

export function formatDayMonthLong(iso: string): string {
  const date = parseIsoDate(iso)
  return `${date.getDate()} de ${LONG_MONTHS[date.getMonth()].toLowerCase()}`
}

export function formatDateNumeric(iso: string): string {
  return formatDateFull(iso).replace(/\d{2}(\d{2})$/, '$1')
}

export function formatDateFull(iso: string): string {
  const date = parseIsoDate(iso)
  const d = String(date.getDate()).padStart(2, '0')
  const m = String(date.getMonth() + 1).padStart(2, '0')
  return `${d}/${m}/${date.getFullYear()}`
}

export function formatDateTime(isoDateTime: string): string {
  return `${formatDayMonth(isoDateTime)}, ${isoDateTime.slice(11, 16)}`
}

export function formatDateOrDateTime(isoValue: string): string {
  return isoValue.length > 10 ? formatDateTime(isoValue) : formatDayMonth(isoValue)
}

export function formatMonthLong(month: string): string {
  const [year, m] = month.split('-').map(Number)
  return `${LONG_MONTHS[m - 1]} de ${year}`
}

export function formatMonthName(month: string): string {
  return LONG_MONTHS[Number(month.split('-')[1]) - 1].toLowerCase()
}

export function formatMonthShort(month: string): string {
  const m = Number(month.split('-')[1])
  const label = SHORT_MONTHS[m - 1]
  return label.charAt(0).toUpperCase() + label.slice(1)
}

export function formatMonthYearShort(iso: string): string {
  const date = parseIsoDate(iso)
  return `${SHORT_MONTHS[date.getMonth()]} ${date.getFullYear()}`
}

export function formatPercent(value: number, digits = 1): string {
  return `${value.toLocaleString('pt-BR', { minimumFractionDigits: digits, maximumFractionDigits: digits })}%`
}
