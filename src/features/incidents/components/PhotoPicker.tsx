import { ImagePlus, Trash2 } from 'lucide-react'
import { useRef, useState, type ChangeEvent } from 'react'
import { Button } from '../../../components/ui/Button'
import { compressImage } from '../../../lib/image'

export const EXAMPLE_PHOTO_URL = '/demo/infiltracao-cozinha.svg'

interface PhotoPickerProps {
  photoUrls: string[]
  onChange: (photoUrls: string[]) => void
}

export function PhotoPicker({ photoUrls, onChange }: PhotoPickerProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [error, setError] = useState<string>()

  async function handleFileSelected(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    try {
      onChange([...photoUrls, await compressImage(file)])
      setError(undefined)
    } catch {
      setError('Não foi possível ler esta imagem. Tente outro arquivo.')
    }
  }

  return (
    <div className="rounded-lg border border-dashed border-line bg-surface p-4">
      {photoUrls.length > 0 && (
        <ul className="mb-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {photoUrls.map((url, index) => (
            <li key={`${url.slice(-24)}-${index}`} className="relative">
              <img
                src={url}
                alt={`Foto anexada ${index + 1}`}
                className="aspect-video w-full rounded-lg object-cover"
              />
              <button
                type="button"
                aria-label={`Remover foto ${index + 1}`}
                onClick={() => onChange(photoUrls.filter((_, i) => i !== index))}
                className="absolute top-1.5 right-1.5 rounded-md bg-white/90 p-1 text-danger hover:bg-white"
              >
                <Trash2 size={14} />
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="text-xs text-muted">Anexe uma foto para facilitar o acompanhamento.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button variant="secondary" size="sm" onClick={() => fileInputRef.current?.click()}>
          <ImagePlus size={14} /> Enviar foto
        </Button>
        {!photoUrls.includes(EXAMPLE_PHOTO_URL) && (
          <Button variant="secondary" size="sm" onClick={() => onChange([...photoUrls, EXAMPLE_PHOTO_URL])}>
            + Anexar foto de exemplo
          </Button>
        )}
      </div>
      <input ref={fileInputRef} type="file" accept="image/*" hidden onChange={handleFileSelected} />
      {error && <p className="mt-2 text-xs text-danger">{error}</p>}
    </div>
  )
}
