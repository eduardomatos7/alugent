import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react'
import { useMemo, useState, type FormEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { paths } from '../../app/routes'
import { Button, ButtonLink } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { PageHeader } from '../../components/ui/PageHeader'
import { Stepper } from '../../components/ui/Stepper'
import { getPropertySummaries } from '../../data/propertySelectors'
import { useDemoData } from '../../data/selectors'
import { useDemoStore } from '../../data/store'
import { today } from '../../lib/demoClock'
import { NewLeaseSummary } from './components/NewLeaseSummary'
import {
  createDemoForm,
  createEmptyForm,
  LAST_STEP_INDEX,
  propertyDisplayName,
  toCreateLeaseInput,
  validateStep,
  WIZARD_STEPS,
  type FormErrors,
  type NewLeaseForm,
} from './newLeaseForm'
import { ContractStep } from './steps/ContractStep'
import { LeaseStep } from './steps/LeaseStep'
import { PropertyStep } from './steps/PropertyStep'
import { TenantStep } from './steps/TenantStep'

const PROPERTY_PARAM = 'imovel'

const STEP_TITLES = ['Cadastre o imóvel', 'Quem será o inquilino?', 'Defina os dados da locação', 'Associe o contrato']

export function NewLeasePage() {
  const data = useDemoData()
  const navigate = useNavigate()
  const createLease = useDemoStore((s) => s.createLease)
  const [searchParams] = useSearchParams()

  const vacantProperties = useMemo(
    () =>
      getPropertySummaries(data, today())
        .filter((s) => s.occupancy === 'vacant')
        .map((s) => s.property),
    [data],
  )
  const requestedPropertyId = searchParams.get(PROPERTY_PARAM)
  const initialVacantId = vacantProperties.find((p) => p.id === requestedPropertyId)?.id

  const [form, setForm] = useState<NewLeaseForm>(() => createEmptyForm(initialVacantId))
  const [stepIndex, setStepIndex] = useState(0)
  const [errors, setErrors] = useState<FormErrors>({})

  const existingProperty = vacantProperties.find((p) => p.id === form.existingPropertyId)
  const propertyName = propertyDisplayName(form, existingProperty?.name)
  const isLastStep = stepIndex === LAST_STEP_INDEX

  function updateForm(nextForm: NewLeaseForm) {
    setForm(nextForm)
    if (Object.keys(errors).length > 0) setErrors(validateStep(stepIndex, nextForm))
  }

  function fillDemoExample() {
    setForm(createDemoForm())
    setErrors({})
  }

  function goBack() {
    setErrors({})
    setStepIndex((index) => Math.max(0, index - 1))
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const stepErrors = validateStep(stepIndex, form)
    setErrors(stepErrors)
    if (Object.keys(stepErrors).length > 0) return

    if (!isLastStep) {
      setStepIndex((index) => index + 1)
      return
    }
    const lease = createLease(toCreateLeaseInput(form))
    navigate(paths.leaseCreated(lease.id))
  }

  const stepProps = { form, errors, onChange: updateForm }

  return (
    <>
      <PageHeader
        title="Nova locação"
        subtitle="Cadastre uma locação completa em quatro etapas simples."
        actions={
          <Button variant="secondary" onClick={fillDemoExample}>
            <Sparkles size={15} /> Usar exemplo da demonstração
          </Button>
        }
      />
      <Stepper steps={WIZARD_STEPS} currentIndex={stepIndex} />

      <div className="grid items-start gap-4 lg:grid-cols-[1.6fr_1fr]">
        <Card className="p-5">
          <h2 className="text-lg font-bold">{STEP_TITLES[stepIndex]}</h2>
          <p className="mt-0.5 text-[11px] text-muted">Campos com * são obrigatórios.</p>

          <form onSubmit={handleSubmit} noValidate className="mt-5">
            {stepIndex === 0 && <PropertyStep {...stepProps} vacantProperties={vacantProperties} />}
            {stepIndex === 1 && <TenantStep {...stepProps} />}
            {stepIndex === 2 && <LeaseStep {...stepProps} />}
            {stepIndex === 3 && <ContractStep {...stepProps} propertyName={propertyName} />}

            <div className="mt-6 flex justify-between gap-2 border-t border-line pt-5">
              {stepIndex === 0 ? (
                <ButtonLink to={paths.properties} variant="secondary">
                  Cancelar
                </ButtonLink>
              ) : (
                <Button variant="secondary" onClick={goBack}>
                  <ArrowLeft size={15} /> Voltar
                </Button>
              )}
              <Button type="submit">
                {isLastStep ? (
                  'Concluir cadastro'
                ) : (
                  <>
                    Continuar <ArrowRight size={15} />
                  </>
                )}
              </Button>
            </div>
          </form>
        </Card>

        <NewLeaseSummary form={form} propertyName={propertyName} />
      </div>
    </>
  )
}
