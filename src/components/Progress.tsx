import { Check } from 'lucide-react'

export type Stage = 'write' | 'draft' | 'check' | 'save'

const STEPS: { stage: Stage; label: string }[] = [
  { stage: 'write', label: 'You write' },
  { stage: 'draft', label: 'AI drafts' },
  { stage: 'check', label: 'Code checks' },
  { stage: 'save', label: 'You save' },
]

type Props = {
  stage: Stage
  problemCount: number
  aiUsed: boolean
}

/** The talk's one rule, made visible: AI suggests, code checks, a person decides. */
export function Progress({ stage, problemCount, aiUsed }: Props) {
  const current = STEPS.findIndex((step) => step.stage === stage)

  return (
    <ol className="progress" aria-label="How a report is made">
      {STEPS.map((step, index) => {
        const skipped = step.stage === 'draft' && !aiUsed && current >= index
        const state = skipped ? 'skipped' : index < current ? 'done' : index === current ? 'current' : 'todo'
        const label =
          step.stage === 'check' && state === 'current' && problemCount > 0
            ? `${problemCount} to fix`
            : skipped
              ? 'AI offline'
              : step.label
        return (
          <li key={step.stage} className={`step ${state}`} aria-current={state === 'current' ? 'step' : undefined}>
            <span className="step-dot" aria-hidden="true">
              {state === 'done' && <Check size={12} strokeWidth={3} />}
            </span>
            {label}
          </li>
        )
      })}
    </ol>
  )
}
