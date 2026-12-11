import type { Draft, Report } from './report'

const KEY = 'campus-reporter:reports'

/** Saves approved reports in any Web Storage (localStorage in the app, memory in tests). */
export function createReportStore(storage: Storage) {
  const load = (): Report[] => {
    try {
      const reports: unknown = JSON.parse(storage.getItem(KEY) ?? '[]')
      return Array.isArray(reports) ? (reports as Report[]) : []
    } catch {
      return []
    }
  }

  return {
    load,
    /** Throws if the browser refuses to store it, so the UI can say so. */
    save(draft: Draft): Report {
      const report: Report = { ...draft, id: crypto.randomUUID(), createdAt: new Date().toISOString() }
      storage.setItem(KEY, JSON.stringify([report, ...load()]))
      return report
    },
    clear: () => storage.removeItem(KEY),
  }
}
