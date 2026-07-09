import { describe, expect, it } from 'vitest'
import {
  barToPsi,
  cToF,
  convert,
  fToC,
  ftLbToNm,
  inToMm,
  mmToIn,
  nmToFtLb,
  psiToBar,
  roundForDisplay,
} from './convert'

describe('nmToFtLb / ftLbToNm', () => {
  it('converts 100 Nm to ~73.76 ft-lb', () => {
    expect(nmToFtLb(100)).toBeCloseTo(73.7562, 3)
  })

  it('round-trips within floating point tolerance', () => {
    const original = 85
    expect(ftLbToNm(nmToFtLb(original))).toBeCloseTo(original, 6)
  })

  it('handles zero', () => {
    expect(nmToFtLb(0)).toBe(0)
  })

  it('throws on non-finite input', () => {
    expect(() => nmToFtLb(NaN)).toThrow(RangeError)
    expect(() => nmToFtLb(Infinity)).toThrow(RangeError)
  })
})

describe('barToPsi / psiToBar', () => {
  it('converts 1 bar to ~14.5 psi', () => {
    expect(barToPsi(1)).toBeCloseTo(14.5038, 3)
  })

  it('round-trips', () => {
    expect(psiToBar(barToPsi(2.4))).toBeCloseTo(2.4, 6)
  })
})

describe('mmToIn / inToMm', () => {
  it('converts 25.4mm to exactly 1 inch', () => {
    expect(mmToIn(25.4)).toBeCloseTo(1, 6)
  })

  it('round-trips', () => {
    expect(inToMm(mmToIn(17))).toBeCloseTo(17, 6)
  })
})

describe('cToF / fToC', () => {
  it('converts 0°C to 32°F', () => {
    expect(cToF(0)).toBe(32)
  })

  it('converts 100°C to 212°F', () => {
    expect(cToF(100)).toBe(212)
  })

  it('converts -40 (crossover point) correctly both ways', () => {
    expect(cToF(-40)).toBeCloseTo(-40, 6)
    expect(fToC(-40)).toBeCloseTo(-40, 6)
  })
})

describe('convert (dispatcher)', () => {
  it('dispatches to the correct pair', () => {
    expect(convert(10, 'bar', 'psi')).toBeCloseTo(barToPsi(10), 6)
  })

  it('throws for an unregistered pair', () => {
    expect(() => convert(1, 'Nm', 'psi')).toThrow(/Brak konwersji/)
  })
})

describe('roundForDisplay', () => {
  it('rounds to 2 decimals by default', () => {
    expect(roundForDisplay(1.23456)).toBe(1.23)
  })

  it('respects a custom decimal count', () => {
    expect(roundForDisplay(1.23456, 4)).toBe(1.2346)
  })
})
