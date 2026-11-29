import type { FormErrors, NewLeaseForm } from '../newLeaseForm'

export interface StepProps {
  form: NewLeaseForm
  errors: FormErrors
  onChange: (form: NewLeaseForm) => void
}
