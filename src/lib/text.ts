export function removeAccents(text: string): string {
  return text.normalize('NFD').replace(/\p{Diacritic}/gu, '')
}

export function includesIgnoringCase(text: string, term: string): boolean {
  return removeAccents(text).toLowerCase().includes(removeAccents(term).toLowerCase())
}

export function pluralize(count: number, singular: string, plural: string): string {
  return `${count} ${count === 1 ? singular : plural}`
}
