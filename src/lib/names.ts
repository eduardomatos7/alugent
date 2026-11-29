export function firstName(fullName: string): string {
  return fullName.split(' ')[0]
}

export function shortPropertyName(propertyName: string): string {
  return propertyName.replace('Apartamento', 'Apto')
}
