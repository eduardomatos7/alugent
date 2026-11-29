const PIX_GUI = 'br.gov.bcb.pix'
const BRL_CURRENCY_CODE = '986'
const MAX_MERCHANT_NAME_LENGTH = 25
const MAX_MERCHANT_CITY_LENGTH = 15
const MAX_TRANSACTION_ID_LENGTH = 25

export interface PixPaymentRequest {
  pixKey: string
  amount: number
  merchantName: string
  merchantCity: string
  transactionId: string
}

export function buildPixCopyPasteCode(request: PixPaymentRequest): string {
  const payloadWithoutChecksum = [
    emvField('00', '01'),
    emvField('26', emvField('00', PIX_GUI) + emvField('01', request.pixKey)),
    emvField('52', '0000'),
    emvField('53', BRL_CURRENCY_CODE),
    emvField('54', request.amount.toFixed(2)),
    emvField('58', 'BR'),
    emvField('59', toPixText(request.merchantName, MAX_MERCHANT_NAME_LENGTH)),
    emvField('60', toPixText(request.merchantCity, MAX_MERCHANT_CITY_LENGTH)),
    emvField('62', emvField('05', toTransactionId(request.transactionId))),
    '6304',
  ].join('')

  return payloadWithoutChecksum + crc16Ccitt(payloadWithoutChecksum)
}

function emvField(id: string, value: string): string {
  return `${id}${String(value.length).padStart(2, '0')}${value}`
}

function removeAccents(text: string): string {
  return text.normalize('NFD').replace(/\p{Diacritic}/gu, '')
}

function toPixText(text: string, maxLength: number): string {
  return removeAccents(text).toUpperCase().slice(0, maxLength)
}

function toTransactionId(text: string): string {
  return (
    removeAccents(text)
      .replace(/[^A-Za-z0-9]/g, '')
      .toUpperCase()
      .slice(0, MAX_TRANSACTION_ID_LENGTH) || '***'
  )
}

function crc16Ccitt(payload: string): string {
  let crc = 0xffff
  for (const char of payload) {
    crc ^= char.charCodeAt(0) << 8
    for (let bit = 0; bit < 8; bit++) {
      crc = crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1
      crc &= 0xffff
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0')
}
