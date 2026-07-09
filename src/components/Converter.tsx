import { useMemo, useState } from 'react'
import { CONVERSIONS, convert, roundForDisplay, type ConversionUnit } from '../lib/convert'

interface Props {
  onConvert: (entry: {
    from: ConversionUnit
    to: ConversionUnit
    input: number
    output: number
  }) => void
}

const UNIQUE_UNITS = Array.from(new Set(CONVERSIONS.map((c) => c.from)))

export default function Converter({ onConvert }: Props) {
  const [from, setFrom] = useState<ConversionUnit>('Nm')
  const [value, setValue] = useState('100')

  const availableTargets = useMemo(
    () => CONVERSIONS.filter((c) => c.from === from).map((c) => c.to),
    [from],
  )
  const [to, setTo] = useState<ConversionUnit>(availableTargets[0])

  const numericValue = Number(value)
  const isValid = value.trim() !== '' && Number.isFinite(numericValue)
  const target = availableTargets.includes(to) ? to : availableTargets[0]

  const result = isValid ? roundForDisplay(convert(numericValue, from, target)) : null

  const handleFromChange = (next: ConversionUnit) => {
    setFrom(next)
    const targets = CONVERSIONS.filter((c) => c.from === next).map((c) => c.to)
    setTo(targets[0])
  }

  const handleSave = () => {
    if (result === null) return
    onConvert({ from, to: target, input: numericValue, output: result })
  }

  return (
    <div className="panel p-6">
      <p className="label">konwerter jednostek</p>

      <div className="mt-4 grid grid-cols-[1fr_auto_1fr] items-end gap-3">
        <div>
          <label htmlFor="from-unit" className="mb-1 block text-xs text-muted">
            z
          </label>
          <select
            id="from-unit"
            value={from}
            onChange={(e) => handleFromChange(e.target.value as ConversionUnit)}
            className="w-full rounded-md border border-line bg-blueprint px-3 py-2 font-display text-sm"
          >
            {UNIQUE_UNITS.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </div>

        <span className="pb-2.5 font-display text-muted">→</span>

        <div>
          <label htmlFor="to-unit" className="mb-1 block text-xs text-muted">
            na
          </label>
          <select
            id="to-unit"
            value={target}
            onChange={(e) => setTo(e.target.value as ConversionUnit)}
            className="w-full rounded-md border border-line bg-blueprint px-3 py-2 font-display text-sm"
          >
            {availableTargets.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="input-value" className="mb-1 block text-xs text-muted">
          wartość
        </label>
        <input
          id="input-value"
          type="text"
          inputMode="decimal"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="w-full rounded-md border border-line bg-blueprint px-3 py-2.5 font-display text-lg"
          aria-invalid={!isValid}
        />
        {!isValid && (
          <p role="alert" className="mt-1.5 text-xs text-signal">
            podaj poprawną liczbę
          </p>
        )}
      </div>

      <div className="mt-5 flex items-center justify-between rounded-md border border-line bg-blueprint/60 px-4 py-3.5">
        <span className="font-display text-2xl text-ok" data-testid="conversion-result">
          {result !== null ? `${result} ${target}` : '—'}
        </span>
        <button
          onClick={handleSave}
          disabled={result === null}
          className="rounded-md bg-signal px-4 py-2 font-display text-xs font-semibold text-blueprint disabled:opacity-40"
        >
          zapisz
        </button>
      </div>
    </div>
  )
}
