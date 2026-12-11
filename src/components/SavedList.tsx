import { Inbox } from 'lucide-react'
import type { Report } from '../domain/report'

type Props = {
  reports: Report[]
  onClear: () => void
}

const time = new Intl.DateTimeFormat('en-PH', { hour: 'numeric', minute: '2-digit' })

export function SavedList({ reports, onClear }: Props) {
  return (
    <section className="saved" aria-labelledby="saved-title">
      <header className="saved-head">
        <h2 id="saved-title">
          Saved reports <span className="count">{reports.length}</span>
        </h2>
        {reports.length > 0 && (
          <button type="button" className="button quiet" onClick={onClear}>
            Clear saved reports
          </button>
        )}
      </header>

      {reports.length === 0 ? (
        <div className="saved-empty">
          <Inbox size={20} aria-hidden="true" />
          No reports yet. Saved ones show up here for IT and Facilities.
        </div>
      ) : (
        <ol className="saved-list">
          {reports.map((report) => (
            <li key={report.id} className="saved-item">
              <span className={`tag tag-${slug(report.category)}`}>{report.category}</span>
              <span className="saved-location">{report.location}</span>
              <span className="saved-summary">{report.summary}</span>
              <time className="saved-time" dateTime={report.createdAt}>
                {time.format(new Date(report.createdAt))}
              </time>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}

const slug = (category: string) => category.toLowerCase().replace(/[^a-z]+/g, '-')
