import { ArrowRight, LoaderCircle } from 'lucide-react'

const EXAMPLES = ['wifi keeps dropping in lab 2 after lunch', "something's broken near the library"]

type Props = {
  message: string
  busy: boolean
  onMessageChange: (message: string) => void
  onDraft: () => void
}

export function Composer({ message, busy, onMessageChange, onDraft }: Props) {
  return (
    <section className="panel composer" aria-labelledby="composer-title">
      <h2 id="composer-title">What’s wrong?</h2>
      <p className="hint">Type it the way you’d text a friend. We’ll turn it into a report.</p>

      <textarea
        className="message"
        rows={5}
        value={message}
        placeholder="e.g. the projector in room 4 won’t turn on"
        aria-label="Describe the problem"
        onChange={(event) => onMessageChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) onDraft()
        }}
      />

      <div className="examples">
        <span className="examples-label">Try an example</span>
        <div className="examples-list">
          {EXAMPLES.map((example) => (
            <button key={example} type="button" className="example" onClick={() => onMessageChange(example)}>
              {example}
            </button>
          ))}
        </div>
      </div>

      <button type="button" className="button primary" onClick={onDraft} disabled={busy}>
        {busy ? (
          <>
            <LoaderCircle size={18} className="spin" aria-hidden="true" /> Drafting…
          </>
        ) : (
          <>
            Draft my report <ArrowRight size={18} aria-hidden="true" />
          </>
        )}
      </button>
    </section>
  )
}
