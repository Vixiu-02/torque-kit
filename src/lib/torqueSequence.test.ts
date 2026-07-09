import { describe, expect, it } from 'vitest'
import { generateStarSequence, recommendedPasses, torqueStages } from './torqueSequence'

describe('generateStarSequence', () => {
  it('throws for fewer than 3 bolts', () => {
    expect(() => generateStarSequence(2)).toThrow(RangeError)
  })

  it('throws for a non-integer input', () => {
    expect(() => generateStarSequence(5.5)).toThrow(RangeError)
  })

  it('returns exactly boltCount entries with unique order values 1..n', () => {
    const result = generateStarSequence(8)
    expect(result).toHaveLength(8)
    const orders = result.map((r) => r.order).sort((a, b) => a - b)
    expect(orders).toEqual([1, 2, 3, 4, 5, 6, 7, 8])
  })

  it('never tightens two physically adjacent bolts back-to-back (n=8)', () => {
    const result = generateStarSequence(8)
    const byOrder = [...result].sort((a, b) => a.order - b.order)
    for (let i = 0; i < byOrder.length - 1; i += 1) {
      const a = byOrder[i].index
      const b = byOrder[i + 1].index
      const diff = Math.min(Math.abs(a - b), 8 - Math.abs(a - b))
      expect(diff).toBeGreaterThan(1)
    }
  })

  it('assigns correct angles for a 4-bolt pattern', () => {
    const result = generateStarSequence(4)
    expect(result.map((r) => r.angleDeg)).toEqual([0, 90, 180, 270])
  })

  it('is deterministic across calls', () => {
    expect(generateStarSequence(6)).toEqual(generateStarSequence(6))
  })
})

describe('recommendedPasses', () => {
  it('returns 1 pass for small bolt counts', () => {
    expect(recommendedPasses(4)).toBe(1)
  })

  it('returns 2 passes for medium bolt counts', () => {
    expect(recommendedPasses(8)).toBe(2)
  })

  it('returns 3 passes for large bolt counts', () => {
    expect(recommendedPasses(12)).toBe(3)
  })
})

describe('torqueStages', () => {
  it('throws for non-positive target torque', () => {
    expect(() => torqueStages(0, 2)).toThrow(RangeError)
    expect(() => torqueStages(-10, 2)).toThrow(RangeError)
  })

  it('throws for invalid pass count', () => {
    expect(() => torqueStages(100, 0)).toThrow(RangeError)
  })

  it('returns a single stage for 1 pass', () => {
    expect(torqueStages(100, 1)).toEqual([100])
  })

  it('returns 50%/100% for 2 passes', () => {
    expect(torqueStages(100, 2)).toEqual([50, 100])
  })

  it('returns 50%/80%/100% for 3+ passes', () => {
    expect(torqueStages(100, 3)).toEqual([50, 80, 100])
  })
})
