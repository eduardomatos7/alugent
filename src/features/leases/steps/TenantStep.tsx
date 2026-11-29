import { Field, Input } from '../../../components/ui/Form'
import { maskCpf, maskPhone } from '../../../lib/masks'
import type { TenantFields } from '../newLeaseForm'
import type { StepProps } from './stepProps'

export function TenantStep({ form, errors, onChange }: StepProps) {
  function updateTenant(changes: Partial<TenantFields>) {
    onChange({ ...form, tenant: { ...form.tenant, ...changes } })
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label="Nome completo *" htmlFor="tenantName" error={errors['tenant.name']} className="sm:col-span-2">
        <Input
          id="tenantName"
          autoComplete="off"
          value={form.tenant.name}
          onChange={(event) => updateTenant({ name: event.target.value })}
        />
      </Field>
      <Field label="CPF *" htmlFor="cpf" error={errors['tenant.cpf']}>
        <Input
          id="cpf"
          inputMode="numeric"
          autoComplete="off"
          placeholder="000.000.000-00"
          value={form.tenant.cpf}
          onChange={(event) => updateTenant({ cpf: maskCpf(event.target.value) })}
        />
      </Field>
      <Field label="Telefone *" htmlFor="phone" error={errors['tenant.phone']}>
        <Input
          id="phone"
          type="tel"
          autoComplete="off"
          placeholder="(11) 90000-0000"
          value={form.tenant.phone}
          onChange={(event) => updateTenant({ phone: maskPhone(event.target.value) })}
        />
      </Field>
      <Field label="E-mail *" htmlFor="email" error={errors['tenant.email']} className="sm:col-span-2">
        <Input
          id="email"
          type="email"
          autoComplete="off"
          value={form.tenant.email}
          onChange={(event) => updateTenant({ email: event.target.value })}
        />
      </Field>
    </div>
  )
}
