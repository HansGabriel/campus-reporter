import { describe, expect, it } from 'vitest'
import { createReportStore } from './store'

/** An in-memory stand-in that follows the Web Storage API. */
function memoryStorage(): Storage {
  const data = new Map<string, string>()
  return {
    get length() {
      return data.size
    },
    clear: () => data.clear(),
    getItem: (key) => data.get(key) ?? null,
    key: (index) => [...data.keys()][index] ?? null,
    removeItem: (key) => void data.delete(key),
    setItem: (key, value) => void data.set(key, value),
  }
}

const wifi = { category: 'IT / Network', location: 'Lab 2', summary: 'Wifi keeps dropping.' }
const door = { category: 'Facilities', location: 'Room 4', summary: 'Door is stuck.' }

describe('report store', () => {
  it('keeps saved reports, newest first', () => {
    const storage = memoryStorage()
    createReportStore(storage).save(wifi)
    createReportStore(storage).save(door)

    const reports = createReportStore(storage).load()
    expect(reports.map((r) => r.summary)).toEqual(['Door is stuck.', 'Wifi keeps dropping.'])
    expect(reports[0].id).not.toBe(reports[1].id)
  })

  it('starts empty and can be cleared', () => {
    const store = createReportStore(memoryStorage())
    expect(store.load()).toEqual([])
    store.save(wifi)
    store.clear()
    expect(store.load()).toEqual([])
  })

  it('treats broken saved data as empty instead of crashing', () => {
    const storage = memoryStorage()
    storage.setItem('campus-reporter:reports', '{not json')
    expect(createReportStore(storage).load()).toEqual([])
  })
})
