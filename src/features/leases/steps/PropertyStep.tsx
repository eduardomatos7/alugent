import { Field, Input, Select } from '../../../components/ui/Form'
import { SegmentedControl, type SegmentedOption } from '../../../components/ui/SegmentedControl'
import type { Property, PropertyType } from '../../../data/types'
import { maskZipCode } from '../../../lib/masks'
import { PROPERTY_TYPE_LABELS } from '../../properties/labels'
import type { PropertyFields, PropertyMode } from '../newLeaseForm'
import type { StepProps } from './stepProps'

const PROPERTY_TYPES = Object.keys(PROPERTY_TYPE_LABELS) as PropertyType[]

interface PropertyStepProps extends StepProps {
  vacantProperties: Property[]
}

export function PropertyStep({ form, errors, onChange, vacantProperties }: PropertyStepProps) {
  const modeOptions: SegmentedOption<PropertyMode>[] = [
    { value: 'new', label: 'Cadastrar novo imóvel' },
    ...(vacantProperties.length > 0 ? [{ value: 'existing' as const, label: 'Usar imóvel disponível' }] : []),
  ]

  function updateProperty(changes: Partial<PropertyFields>) {
    onChange({ ...form, property: { ...form.property, ...changes } })
  }

  return (
    <div className="space-y-5">
      <SegmentedControl
        ariaLabel="Origem do imóvel"
        options={modeOptions}
        value={form.propertyMode}
        onChange={(propertyMode) =>
          onChange({
            ...form,
            propertyMode,
            existingPropertyId: form.existingPropertyId || vacantProperties[0]?.id || '',
          })
        }
      />

      {form.propertyMode === 'existing' ? (
        <Field label="Imóvel disponível *" htmlFor="existingPropertyId" error={errors.existingPropertyId}>
          <Select
            id="existingPropertyId"
            value={form.existingPropertyId}
            onChange={(event) => onChange({ ...form, existingPropertyId: event.target.value })}
          >
            {vacantProperties.map((property) => (
              <option key={property.id} value={property.id}>
                {property.name} · {property.address}
              </option>
            ))}
          </Select>
        </Field>
      ) : (
        <div className="grid gap-4 sm:grid-cols-6">
          <Field
            label="Identificação do imóvel *"
            htmlFor="name"
            error={errors['property.name']}
            className="sm:col-span-6"
          >
            <Input
              id="name"
              placeholder="Ex.: Casa Jardim Europa"
              value={form.property.name}
              onChange={(event) => updateProperty({ name: event.target.value })}
            />
          </Field>
          <Field label="CEP" htmlFor="zipCode" className="sm:col-span-2">
            <Input
              id="zipCode"
              inputMode="numeric"
              value={form.property.zipCode}
              onChange={(event) => updateProperty({ zipCode: maskZipCode(event.target.value) })}
            />
          </Field>
          <Field label="Endereço *" htmlFor="street" error={errors['property.street']} className="sm:col-span-4">
            <Input
              id="street"
              value={form.property.street}
              onChange={(event) => updateProperty({ street: event.target.value })}
            />
          </Field>
          <Field label="Número *" htmlFor="number" error={errors['property.number']} className="sm:col-span-2">
            <Input
              id="number"
              value={form.property.number}
              onChange={(event) => updateProperty({ number: event.target.value })}
            />
          </Field>
          <Field label="Bairro" htmlFor="neighborhood" className="sm:col-span-2">
            <Input
              id="neighborhood"
              value={form.property.neighborhood}
              onChange={(event) => updateProperty({ neighborhood: event.target.value })}
            />
          </Field>
          <Field label="Cidade / UF *" htmlFor="city" error={errors['property.city']} className="sm:col-span-2">
            <Input
              id="city"
              value={form.property.city}
              onChange={(event) => updateProperty({ city: event.target.value })}
            />
          </Field>
          <Field label="Tipo" htmlFor="type" className="sm:col-span-3">
            <Select
              id="type"
              value={form.property.type}
              onChange={(event) => updateProperty({ type: event.target.value as PropertyType })}
            >
              {PROPERTY_TYPES.map((type) => (
                <option key={type} value={type}>
                  {PROPERTY_TYPE_LABELS[type]}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Área (m²) *" htmlFor="areaM2" error={errors['property.areaM2']} className="sm:col-span-3">
            <Input
              id="areaM2"
              type="number"
              min="1"
              value={form.property.areaM2}
              onChange={(event) => updateProperty({ areaM2: event.target.value })}
            />
          </Field>
          <Field label="Quartos" htmlFor="bedrooms" className="sm:col-span-2">
            <Input
              id="bedrooms"
              type="number"
              min="0"
              value={form.property.bedrooms}
              onChange={(event) => updateProperty({ bedrooms: event.target.value })}
            />
          </Field>
          <Field label="Banheiros" htmlFor="bathrooms" className="sm:col-span-2">
            <Input
              id="bathrooms"
              type="number"
              min="0"
              value={form.property.bathrooms}
              onChange={(event) => updateProperty({ bathrooms: event.target.value })}
            />
          </Field>
          <Field label="Vagas" htmlFor="parkingSpots" className="sm:col-span-2">
            <Input
              id="parkingSpots"
              type="number"
              min="0"
              value={form.property.parkingSpots}
              onChange={(event) => updateProperty({ parkingSpots: event.target.value })}
            />
          </Field>
        </div>
      )}
    </div>
  )
}
