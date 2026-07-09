// Historia ostatnich przeliczeń w localStorage.
// Funkcje przyjmują opcjonalny storage (do testów podajemy mock/in-memory).

export interface HistoryEntry {
  id: string
  timestamp: number
  from: string
  to: string
  input: number
  output: number
}

const STORAGE_KEY = 'torquekit:history'
const MAX_ENTRIES = 20

export interface StorageLike {
  getItem(key: string): string | null
  setItem(key: string, value: string): void
}

export function readHistory(storage: StorageLike): HistoryEntry[] {
  const raw = storage.getItem(STORAGE_KEY)
  if (!raw) return []
  try {
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function addHistoryEntry(
  storage: StorageLike,
  entry: Omit<HistoryEntry, 'id' | 'timestamp'>,
): HistoryEntry[] {
  const current = readHistory(storage)
  const next: HistoryEntry = {
    ...entry,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    timestamp: Date.now(),
  }
  const updated = [next, ...current].slice(0, MAX_ENTRIES)
  storage.setItem(STORAGE_KEY, JSON.stringify(updated))
  return updated
}

export function clearHistory(storage: StorageLike): void {
  storage.setItem(STORAGE_KEY, JSON.stringify([]))
}
