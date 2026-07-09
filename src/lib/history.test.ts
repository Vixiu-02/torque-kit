import { beforeEach, describe, expect, it } from 'vitest'
import { addHistoryEntry, clearHistory, readHistory, type StorageLike } from './history'

function createMemoryStorage(): StorageLike {
  const store = new Map<string, string>()
  return {
    getItem: (key) => store.get(key) ?? null,
    setItem: (key, value) => {
      store.set(key, value)
    },
  }
}

describe('history', () => {
  let storage: StorageLike

  beforeEach(() => {
    storage = createMemoryStorage()
  })

  it('returns an empty array when nothing is stored', () => {
    expect(readHistory(storage)).toEqual([])
  })

  it('adds an entry and reads it back', () => {
    addHistoryEntry(storage, { from: 'Nm', to: 'ft-lb', input: 100, output: 73.76 })
    const history = readHistory(storage)
    expect(history).toHaveLength(1)
    expect(history[0]).toMatchObject({ from: 'Nm', to: 'ft-lb', input: 100, output: 73.76 })
    expect(history[0].id).toBeTruthy()
    expect(history[0].timestamp).toBeGreaterThan(0)
  })

  it('prepends new entries (most recent first)', () => {
    addHistoryEntry(storage, { from: 'Nm', to: 'ft-lb', input: 1, output: 0.74 })
    addHistoryEntry(storage, { from: 'bar', to: 'psi', input: 2, output: 29 })
    const history = readHistory(storage)
    expect(history[0].from).toBe('bar')
    expect(history[1].from).toBe('Nm')
  })

  it('caps history at 20 entries', () => {
    for (let i = 0; i < 25; i += 1) {
      addHistoryEntry(storage, { from: 'mm', to: 'in', input: i, output: i / 25.4 })
    }
    expect(readHistory(storage)).toHaveLength(20)
  })

  it('clears history', () => {
    addHistoryEntry(storage, { from: 'Nm', to: 'ft-lb', input: 1, output: 0.74 })
    clearHistory(storage)
    expect(readHistory(storage)).toEqual([])
  })

  it('recovers gracefully from corrupted JSON', () => {
    storage.setItem('torquekit:history', '{not valid json')
    expect(readHistory(storage)).toEqual([])
  })
})
