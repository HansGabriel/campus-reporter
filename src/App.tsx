import { useMemo, useState } from 'react'
import { Composer } from './components/Composer'
import { Progress, type Stage } from './components/Progress'
import { ReportForm, type Sources } from './components/ReportForm'
import { SavedList } from './components/SavedList'
import { TopBar } from './components/TopBar'
import { checkReport } from './domain/check'
import { draftReport, offlineDraft } from './domain/draft'
import type { Draft, Report } from './domain/report'
import { createReportStore } from './domain/store'

const store = createReportStore(window.localStorage)

const EMPTY: Draft = { category: '', location: '', summary: '' }

export default function App() {
  const [message, setMessage] = useState('')
  const [offline, setOffline] = useState(false)
  const [stage, setStage] = useState<Stage>('write')
  const [draft, setDraft] = useState<Draft | null>(null)
  const [sources, setSources] = useState<Sources>({ category: 'empty', location: 'empty', summary: 'empty' })
  const [notice, setNotice] = useState('Type a problem, then press “Draft my report”.')
  const [reports, setReports] = useState<Report[]>(() => store.load())

  const problems = useMemo(() => (draft ? checkReport(draft) : []), [draft])

  async function handleDraft() {
    const text = message.trim()
    if (!text) {
      setNotice('Type a problem first.')
      return
    }
    setStage('draft')
    setNotice('Drafting your report…')

    let next: Draft
    let from: Sources
    try {
      if (offline) throw new Error('AI offline')
      next = await draftReport(text, { delayMs: 700 })
      from = sourcesOf(next, 'ai')
      setNotice('The AI drafted this. Check each field, fix anything wrong, then save.')
    } catch {
      next = offlineDraft(text)
      from = sourcesOf(next, 'you')
      setNotice('The AI isn’t available. Your words are kept, so fill in the rest.')
    }
    setDraft(next)
    setSources(from)
    setStage('check')
  }

  function handleEdit(field: keyof Draft, value: string) {
    setDraft((current) => ({ ...(current ?? EMPTY), [field]: value }))
    setSources((current) => ({ ...current, [field]: value.trim() ? 'you' : 'empty' }))
  }

  function handleSave() {
    if (!draft || problems.length) return
    try {
      store.save(draft)
    } catch {
      setNotice('This browser couldn’t save it. Your report is still here.')
      return
    }
    setReports(store.load())
    setDraft(null)
    setMessage('')
    setStage('save')
    setNotice('Saved. Staff can see it in the list below.')
  }

  function handleClear() {
    store.clear()
    setReports([])
    setStage('write')
    setNotice('Saved reports cleared.')
  }

  return (
    <div className="page">
      <TopBar offline={offline} onOfflineChange={setOffline} />

      <main className="workspace">
        <Composer
          message={message}
          busy={stage === 'draft'}
          onMessageChange={setMessage}
          onDraft={handleDraft}
        />

        <section className="panel report" aria-labelledby="report-title">
          <header className="panel-head">
            <h2 id="report-title">Your report</h2>
            <Progress stage={stage} problemCount={problems.length} aiUsed={!offline} />
          </header>
          <p className="notice" role="status">
            {notice}
          </p>
          {draft && (
            <ReportForm
              draft={draft}
              sources={sources}
              problems={problems}
              onEdit={handleEdit}
              onSave={handleSave}
            />
          )}
        </section>
      </main>

      <SavedList reports={reports} onClear={handleClear} />
    </div>
  )
}

function sourcesOf(draft: Draft, who: 'ai' | 'you'): Sources {
  const of = (value: string) => (value.trim() ? who : 'empty')
  return { category: of(draft.category), location: of(draft.location), summary: of(draft.summary) }
}
