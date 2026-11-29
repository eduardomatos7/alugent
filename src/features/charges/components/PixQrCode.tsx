import QRCode from 'qrcode'
import { useEffect, useState } from 'react'

const QR_CODE_SIZE = 168

export function PixQrCode({ code }: { code: string }) {
  const [imageUrl, setImageUrl] = useState<string>()

  useEffect(() => {
    let active = true
    QRCode.toDataURL(code, { width: QR_CODE_SIZE, margin: 1, color: { dark: '#111318', light: '#FFFFFF' } }).then(
      (url) => active && setImageUrl(url),
    )
    return () => {
      active = false
    }
  }, [code])

  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-lg border border-line bg-white p-2"
      style={{ width: QR_CODE_SIZE + 18, height: QR_CODE_SIZE + 18 }}
    >
      {imageUrl && <img src={imageUrl} alt="QR code do Pix" width={QR_CODE_SIZE} height={QR_CODE_SIZE} />}
    </div>
  )
}
