import { useState } from 'react'
import { Card } from '../../../components/ui/Card'
import { Field, Input } from '../../../components/ui/Form'
import { useDemoStore } from '../../../data/store'
import { SettingsForm } from '../components/SettingsForm'

const MAX_PIX_KEY_LENGTH = 77

export function PaymentTab() {
  const owner = useDemoStore((s) => s.owner)
  const updateOwner = useDemoStore((s) => s.updateOwner)
  const [pixKey, setPixKey] = useState(owner.pixKey)

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[1.6fr_1fr]">
      <SettingsForm
        title="Preferências de recebimento"
        description="A chave Pix entra no código copia e cola e no QR code de cada cobrança."
        canSave={pixKey.trim() !== ''}
        onSave={() => updateOwner({ pixKey: pixKey.trim() })}
      >
        <Field label="Chave Pix" htmlFor="pixKey">
          <Input
            id="pixKey"
            maxLength={MAX_PIX_KEY_LENGTH}
            placeholder="E-mail, telefone, CPF ou chave aleatória"
            value={pixKey}
            onChange={(event) => setPixKey(event.target.value)}
          />
        </Field>
      </SettingsForm>

      <Card className="p-5">
        <h2 className="text-[15px] font-bold">Recebimentos sempre manuais</h2>
        <p className="mt-2 text-xs text-muted">
          Sem Open Finance, conciliação automática ou emissão própria de boletos. Você confere o crédito no banco e
          registra o recebimento.
        </p>
      </Card>
    </div>
  )
}
