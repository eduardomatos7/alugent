/**
 * The demo runs on a fixed "today" so the pitch always shows the same story
 * (an overdue rent, an upcoming adjustment, open incidents), no matter the real date.
 */
export const DEMO_TODAY = '2026-11-28'

/** ISO date (YYYY-MM-DD) of the demo's current day. */
export function today(): string {
  return DEMO_TODAY
}

/** Current month as YYYY-MM. */
export function currentMonth(): string {
  return DEMO_TODAY.slice(0, 7)
}

/** Current timestamp inside the demo day, keeping the real time of day. */
export function nowIso(): string {
  const time = new Date().toTimeString().slice(0, 8)
  return `${DEMO_TODAY}T${time}`
}
