import { describe, expect, it } from 'vitest'
import { checkReport } from './check'

const good = { category: 'Facilities', location: 'Room 4', summary: 'Door is stuck.' }

describe('checkReport', () => {
  it('passes a complete report', () => {
    expect(checkReport(good)).toEqual([])
  })

  it('rejects a made-up category', () => {
    expect(checkReport({ ...good, category: 'Wizardry' })).toEqual([
      { field: 'category', message: 'Pick a category from the list.' },
    ])
  })

  it('asks for a location instead of guessing', () => {
    expect(checkReport({ ...good, location: '   ' })).toEqual([
      { field: 'location', message: 'Add a location before saving.' },
    ])
  })

  it('asks what happened when the summary is blank', () => {
    expect(checkReport({ ...good, summary: '' })).toEqual([
      { field: 'summary', message: 'Say what happened.' },
    ])
  })
})
