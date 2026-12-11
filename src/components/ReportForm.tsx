import type { ReactNode } from 'react'
import { CircleAlert, PenLine, Sparkles } from 'lucide-react'
import type { Problem } from '../domain/check'
import { CATEGORIES, type Draft } from '../domain/report'

export type Source = 'ai' | 'you' | 'empty'
export type Sources = Record<keyof Draft, Source>

type Props = {
  draft: Draft
  sources: Sources
  problems: Problem[]
  onEdit: (field: keyof Draft, value: string) => void
  onSave: () => void
}

export function ReportForm({ draft, sources, problems, onEdit, onSave }: Props) {
  const problemFor = (field: keyof Draft) => problems.find((problem) => problem.field === field)
  /** Ties each control to its problem message, so screen readers announce what to fix. */
  const describe = (field: keyof Draft) =>
    problemFor(field) ? { 'aria-invalid': true, 'aria-describedby': `${field}-problem` } : {}

  return (
    <form
      className="fields"
      onSubmit={(event) => {
        event.preventDefault()
        onSave()
      }}
    >
      <Field label="Category" source={sources.category} problem={problemFor('category')} id="category">
        <select id="category" {...describe('category')} value={draft.category} onChange={(event) => onEdit('category', event.target.value)}>
          <option value="">Pick one</option>
          {CATEGORIES.map((category) => (
            <option key={category}>{category}</option>
          ))}
        </select>
      </Field>

      <Field label="Location" source={sources.location} problem={problemFor('location')} id="location">
        <input
          id="location"
          {...describe('location')}
          value={draft.location}
          placeholder="e.g. Lab 2, Room 4, Library"
          onChange={(event) => onEdit('location', event.target.value)}
        />
      </Field>

      <Field label="What happened" source={sources.summary} problem={problemFor('summary')} id="summary">
        <textarea
          id="summary"
          {...describe('summary')}
          rows={2}
          value={draft.summary}
          onChange={(event) => onEdit('summary', event.target.value)}
        />
      </Field>

      <div className="form-foot">
        <button type="submit" className="button primary" disabled={problems.length > 0}>
          Save report
        </button>
        <span className="form-foot-note">
          {problems.length > 0
            ? `Fix ${problems.length === 1 ? 'the field' : `${problems.length} fields`} marked in red to save.`
            : 'Looks good. Nothing is saved until you press Save.'}
        </span>
      </div>
    </form>
  )
}

type FieldProps = {
  id: string
  label: string
  source: Source
  problem?: Problem
  children: ReactNode
}

function Field({ id, label, source, problem, children }: FieldProps) {
  return (
    <div className={`field ${problem ? 'has-problem' : ''} from-${source}`}>
      <div className="field-head">
        <label htmlFor={id}>{label}</label>
        <SourceChip source={source} problem={Boolean(problem)} />
      </div>
      {children}
      {problem && (
        <p className="field-problem" id={`${id}-problem`}>
          {problem.message}
        </p>
      )}
    </div>
  )
}

function SourceChip({ source, problem }: { source: Source; problem: boolean }) {
  if (problem)
    return (
      <span className="chip chip-problem">
        <CircleAlert size={13} aria-hidden="true" /> Needs you
      </span>
    )
  if (source === 'ai')
    return (
      <span className="chip chip-ai">
        <Sparkles size={13} aria-hidden="true" /> AI suggested
      </span>
    )
  if (source === 'you')
    return (
      <span className="chip chip-you">
        <PenLine size={13} aria-hidden="true" /> Written by you
      </span>
    )
  return null
}
