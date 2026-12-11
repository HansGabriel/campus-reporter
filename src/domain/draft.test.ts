import { describe, expect, it } from 'vitest'
import { draftReport, offlineDraft } from './draft'

describe('draftReport', () => {
  it('turns a clear message into a full draft', async () => {
    expect(await draftReport('wifi keeps dropping in lab 2 after lunch')).toEqual({
      category: 'IT / Network',
      location: 'Lab 2',
      summary: 'Wifi keeps dropping in lab 2 after lunch.',
    })
  })

  it('files safety problems as Safety, even when other words match', async () => {
    expect((await draftReport('smoke coming from the light in room 4')).category).toBe('Safety')
    expect((await draftReport('exposed wire in the gym')).category).toBe('Safety')
  })

  it('leaves the location blank when the place is vague', async () => {
    const draft = await draftReport("something's broken near the library")
    expect(draft.location).toBe('')
    expect(draft.category).toBe('Other')
  })
})

describe('offlineDraft', () => {
  it('keeps the message as the summary and leaves the rest to the student', () => {
    expect(offlineDraft('  aircon is leaking in room 12 ')).toEqual({
      category: '',
      location: '',
      summary: 'Aircon is leaking in room 12.',
    })
  })
})
