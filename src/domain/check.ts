import { CATEGORIES, type Draft } from './report'

export type Problem = {
  field: keyof Draft
  message: string
}

/** Never trust the AI's output. Plain code decides whether a report can be saved. */
export function checkReport(report: Draft): Problem[] {
  const problems: Problem[] = []
  if (!(CATEGORIES as readonly string[]).includes(report.category))
    problems.push({ field: 'category', message: 'Pick a category from the list.' })
  if (!report.location.trim())
    problems.push({ field: 'location', message: 'Add a location before saving.' })
  if (!report.summary.trim()) problems.push({ field: 'summary', message: 'Say what happened.' })
  return problems
}
