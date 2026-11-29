import { paths } from '../../../app/routes'
import { ButtonLink } from '../../../components/ui/Button'
import { Card } from '../../../components/ui/Card'
import type { PropertyDetails } from '../../../data/propertySelectors'
import { ContractDocumentCard } from '../../contracts/components/ContractDocumentCard'
import { ContractTermsCard } from '../../contracts/components/ContractTermsCard'

export function ContractTab({ details: { property, contract } }: { details: PropertyDetails }) {
  if (!contract) {
    return (
      <Card className="flex flex-col items-start p-6">
        <h2 className="text-[15px] font-bold">Sem contrato ativo</h2>
        <p className="mt-1 text-xs text-muted">Cadastre uma locação para associar o contrato a este imóvel.</p>
        <ButtonLink to={paths.newLeaseFor(property.id)} className="mt-4">
          Cadastrar locação
        </ButtonLink>
      </Card>
    )
  }

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[1.6fr_1fr]">
      <ContractTermsCard
        lease={contract.lease}
        tenant={contract.tenant}
        nextAdjustmentDate={contract.nextAdjustmentDate}
        status={contract.status}
      />
      <ContractDocumentCard
        lease={contract.lease}
        action={
          <ButtonLink to={paths.contract(contract.lease.id)} variant="secondary" size="sm">
            Consultar contrato
          </ButtonLink>
        }
      />
    </div>
  )
}
