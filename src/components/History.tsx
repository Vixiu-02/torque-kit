import type { HistoryEntry } from '../lib/history'

interface Props {
  history: HistoryEntry[]
  onClear: () => void
}

export default function History({ history, onClear }: Props) {
  return (
    <div className="panel p-6">
      <div className="flex items-center justify-between">
        <p className="label">historia przeliczeń</p>
        {history.length > 0 && (
          <button onClick={onClear} className="font-display text-xs text-muted hover:text-signal">
            wyczyść
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <p className="mt-3 text-sm text-muted">
          Brak zapisanych przeliczeń — kliknij „zapisz” w konwerterze.
        </p>
      ) : (
        <ul className="mt-3 space-y-2">
          {history.map((h) => (
            <li key={h.id} className="flex items-center justify-between font-display text-sm">
              <span>
                {h.input} {h.from} → {h.output} {h.to}
              </span>
              <span className="text-xs text-muted">
                {new Date(h.timestamp).toLocaleTimeString('pl-PL', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
