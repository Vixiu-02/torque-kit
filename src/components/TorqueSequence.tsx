import { useMemo, useState } from 'react'
import { generateStarSequence, recommendedPasses, torqueStages } from '../lib/torqueSequence'

const BOLT_OPTIONS = [4, 5, 6, 8, 10, 12]

export default function TorqueSequence() {
  const [boltCount, setBoltCount] = useState(8)
  const [targetNm, setTargetNm] = useState('120')

  const positions = useMemo(() => generateStarSequence(boltCount), [boltCount])
  const passes = recommendedPasses(boltCount)
  const numericTarget = Number(targetNm)
  const isValidTarget =
    targetNm.trim() !== '' && Number.isFinite(numericTarget) && numericTarget > 0
  const stages = isValidTarget ? torqueStages(numericTarget, passes) : []

  const radius = 80
  const center = 100

  return (
    <div className="panel p-6">
      <p className="label">sekwencja dokręcania — wzorzec gwiazdy</p>
      <p className="mt-2 text-xs text-muted">
        Dla symetrycznych rozstawów śrub (koła, piasty, pokrywy). Głowica silnika i inne komponenty
        krytyczne mają sekwencje specyficzne dla konstrukcji — zawsze sprawdź instrukcję producenta.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="bolt-count" className="mb-1 block text-xs text-muted">
            liczba śrub
          </label>
          <select
            id="bolt-count"
            value={boltCount}
            onChange={(e) => setBoltCount(Number(e.target.value))}
            className="w-full rounded-md border border-line bg-blueprint px-3 py-2 font-display text-sm"
          >
            {BOLT_OPTIONS.map((n) => (
              <option key={n} value={n}>
                {n} śrub
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="target-torque" className="mb-1 block text-xs text-muted">
            docelowy moment (Nm)
          </label>
          <input
            id="target-torque"
            type="text"
            inputMode="decimal"
            value={targetNm}
            onChange={(e) => setTargetNm(e.target.value)}
            className="w-full rounded-md border border-line bg-blueprint px-3 py-2 font-display text-sm"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-col items-center gap-6 sm:flex-row sm:items-start">
        <svg
          viewBox="0 0 200 200"
          className="h-52 w-52 shrink-0"
          role="img"
          aria-label="Diagram sekwencji dokręcania śrub"
        >
          <circle
            cx={center}
            cy={center}
            r={radius + 14}
            fill="none"
            stroke="#233854"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          {positions.map((p) => {
            const rad = ((p.angleDeg - 90) * Math.PI) / 180
            const x = center + radius * Math.cos(rad)
            const y = center + radius * Math.sin(rad)
            return (
              <g key={p.index}>
                <circle cx={x} cy={y} r="14" fill="#152439" stroke="#FF7A1A" strokeWidth="2" />
                <text
                  x={x}
                  y={y + 5}
                  textAnchor="middle"
                  fontSize="13"
                  fontFamily="IBM Plex Mono, monospace"
                  fill="#E7EEF7"
                >
                  {p.order}
                </text>
              </g>
            )
          })}
        </svg>

        <div className="w-full">
          <p className="label">
            kolejność ({boltCount} śrub, {passes} {passes === 1 ? 'przejście' : 'przejścia'})
          </p>
          <ol className="mt-2 flex flex-wrap gap-2" data-testid="sequence-order">
            {[...positions]
              .sort((a, b) => a.order - b.order)
              .map((p) => (
                <li
                  key={p.index}
                  className="rounded-full border border-line px-2.5 py-1 font-display text-xs"
                >
                  {p.order}. poz.&nbsp;{p.index + 1}
                </li>
              ))}
          </ol>

          {isValidTarget && (
            <>
              <p className="label mt-4">przejścia momentu</p>
              <ol className="mt-2 space-y-1">
                {stages.map((stage, i) => (
                  <li key={i} className="font-display text-sm text-ok">
                    przejście {i + 1}: {roundStage(stage)} Nm
                  </li>
                ))}
              </ol>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

function roundStage(value: number): number {
  return Math.round(value * 10) / 10
}
