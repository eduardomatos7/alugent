import { useState } from 'react'
import { Field, Input } from '../../../components/ui/Form'
import { useDemoStore } from '../../../data/store'
import { maskPhone } from '../../../lib/masks'
import { SettingsForm } from '../components/SettingsForm'

export function ProfileTab() {
  const owner = useDemoStore((s) => s.owner)
  const updateOwner = useDemoStore((s) => s.updateOwner)
  const [name, setName] = useState(owner.name)
  const [email, setEmail] = useState(owner.email)
  const [phone, setPhone] = useState(owner.phone)
  const [city, setCity] = useState(owner.city)

  const canSave = [name, email, phone, city].every((value) => value.trim() !== '')

  return (
    <SettingsForm
      title="Dados do proprietário"
      description="Usados nas mensagens enviadas aos inquilinos e no Pix das cobranças."
      canSave={canSave}
      onSave={() => updateOwner({ name: name.trim(), email: email.trim(), phone, city: city.trim() })}
    >
      <Field label="Nome" htmlFor="ownerName">
        <Input id="ownerName" value={name} onChange={(event) => setName(event.target.value)} />
      </Field>
      <Field label="E-mail" htmlFor="ownerEmail">
        <Input id="ownerEmail" type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Telefone" htmlFor="ownerPhone">
          <Input
            id="ownerPhone"
            type="tel"
            value={phone}
            onChange={(event) => setPhone(maskPhone(event.target.value))}
          />
        </Field>
        <Field label="Cidade" htmlFor="ownerCity">
          <Input id="ownerCity" value={city} onChange={(event) => setCity(event.target.value)} />
        </Field>
      </div>
    </SettingsForm>
  )
}
