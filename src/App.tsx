import { useEffect, useState } from 'react'
import Converter from './components/Converter'
import TorqueSequence from './components/TorqueSequence'
import History from './components/History'
import {
  addHistoryEntry,
  clearHistory as clearHistoryStorage,
  readHistory,
  type HistoryEntry,
} from './lib/history'

export default function App() {
  const [history, setHistory] = useState<HistoryEntry[]>([])

  useEffect(() => {
    setHistory(readHistory(window.localStorage))
  }, [])

  const handleConvertSave = (entry: {
    from: string
    to: string
    input: number
    output: number
  }) => {
    const updated = addHistoryEntry(window.localStorage, entry as never)
    setHistory(updated)
  }

  const handleClear = () => {
    clearHistoryStorage(window.localStorage)
    setHistory([])
  }

  return (
    <div className="mx-auto max-w-3xl px-5 py-14">
      <header>
        <p className="label">warsztat / narzędzia</p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight">
          TorqueKit<span className="text-signal">.</span>
        </h1>
        <p className="mt-2 max-w-lg text-sm text-muted">
          Konwerter jednostek i kalkulator sekwencji dokręcania śrub — do szybkiego sprawdzenia w
          warsztacie, bez grzebania w kilku aplikacjach.
        </p>
      </header>

      <main className="mt-10 grid gap-6">
        <Converter onConvert={handleConvertSave} />
        <TorqueSequence />
        <History history={history} onClear={handleClear} />
      </main>

      <footer className="mt-12 text-center font-display text-xs text-muted">
        open source · React + TypeScript + Vitest
      </footer>
    </div>
  )
}
