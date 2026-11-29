import { useState } from 'react'
import { Field, Select } from '../../../components/ui/Form'
import { useDemoStore } from '../../../data/store'
import type { MessageChannel } from '../../../data/types'
import { pluralize } from '../../../lib/text'
import { CHANNEL_LABELS } from '../../charges/labels'
import { SettingsForm } from '../components/SettingsForm'

const REMINDER_DAY_OPTIONS = [1, 2, 3, 5, 7]
const CHANNELS = Object.keys(CHANNEL_LABELS) as MessageChannel[]

export function NotificationsTab() {
  const owner = useDemoStore((s) => s.owner)
  const updateOwner = useDemoStore((s) => s.updateOwner)
  const [reminderDaysBefore, setReminderDaysBefore] = useState(owner.reminderDaysBefore)
  const [preferredChannel, setPreferredChannel] = useState(owner.preferredChannel)

  return (
    <SettingsForm
      title="Lembretes de vencimento"
      description="Define quando sugerir lembretes e qual canal vem selecionado ao preparar uma mensagem."
      canSave
      onSave={() => updateOwner({ reminderDaysBefore, preferredChannel })}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Antecedência do lembrete" htmlFor="reminderDaysBefore">
          <Select
            id="reminderDaysBefore"
            value={reminderDaysBefore}
            onChange={(event) => setReminderDaysBefore(Number(event.target.value))}
          >
            {REMINDER_DAY_OPTIONS.map((days) => (
              <option key={days} value={days}>
                {pluralize(days, 'dia antes', 'dias antes')} do vencimento
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Canal preferido" htmlFor="preferredChannel">
          <Select
            id="preferredChannel"
            value={preferredChannel}
            onChange={(event) => setPreferredChannel(event.target.value as MessageChannel)}
          >
            {CHANNELS.map((channel) => (
              <option key={channel} value={channel}>
                {CHANNEL_LABELS[channel]}
              </option>
            ))}
          </Select>
        </Field>
      </div>
    </SettingsForm>
  )
}
