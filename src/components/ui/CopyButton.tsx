import { Check, Copy } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Button } from './Button'

const FEEDBACK_DURATION_MS = 2000

interface CopyButtonProps {
  text: string
  label?: string
}

export function CopyButton({ text, label = 'Copiar código' }: CopyButtonProps) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timeout = window.setTimeout(() => setCopied(false), FEEDBACK_DURATION_MS)
    return () => window.clearTimeout(timeout)
  }, [copied])

  async function copyToClipboard() {
    await navigator.clipboard.writeText(text)
    setCopied(true)
  }

  return (
    <Button variant="secondary" size="sm" onClick={copyToClipboard}>
      {copied ? <Check size={14} /> : <Copy size={14} />}
      {copied ? 'Copiado!' : label}
    </Button>
  )
}
