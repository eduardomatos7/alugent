export const DEMO_TODAY = '2026-11-28'

export function today(): string {
  return DEMO_TODAY
}

export function currentMonth(): string {
  return DEMO_TODAY.slice(0, 7)
}

export function nowIso(): string {
  const time = new Date().toTimeString().slice(0, 8)
  return `${DEMO_TODAY}T${time}`
}
