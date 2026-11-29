import type { IncidentStatus } from '../../data/types'

export interface SuggestedNextStep {
  guidance: string
  actionLabel: string
  updateTitle: string
  updateDescription: string
  nextStatus: IncidentStatus
}

const NEXT_STEPS: Partial<Record<IncidentStatus, SuggestedNextStep>> = {
  triage: {
    guidance: 'Agende uma avaliação para identificar a origem do problema.',
    actionLabel: 'Registrar avaliação agendada',
    updateTitle: 'Avaliação agendada',
    updateDescription: 'Visita técnica agendada para identificar a origem do problema.',
    nextStatus: 'in_progress',
  },
  waiting: {
    guidance: 'Aprove o orçamento para liberar a execução do serviço.',
    actionLabel: 'Registrar orçamento aprovado',
    updateTitle: 'Orçamento aprovado',
    updateDescription: 'Orçamento aprovado e serviço liberado para execução.',
    nextStatus: 'in_progress',
  },
  in_progress: {
    guidance: 'Quando o reparo for concluído, confira o resultado e encerre a ocorrência.',
    actionLabel: 'Marcar como resolvida',
    updateTitle: 'Ocorrência resolvida',
    updateDescription: 'Reparo concluído e conferido pelo proprietário.',
    nextStatus: 'resolved',
  },
}

export function suggestNextStep(status: IncidentStatus): SuggestedNextStep | undefined {
  return NEXT_STEPS[status]
}
