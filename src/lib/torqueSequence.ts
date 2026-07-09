// Generuje sekwencję dokręcania śrub w układzie gwiazdy (star/cross pattern)
// dla symetrycznego okręgu śrub — np. koła, piasty, pokrywy.
//
// WAŻNE: to jest wzorzec generyczny dla symetrycznych rozstawów.
// Krytyczne komponenty (np. głowica silnika) mają sekwencje specyficzne
// dla danej konstrukcji — zawsze sprawdź instrukcję producenta.

export interface BoltPosition {
  index: number // pozycja fizyczna na okręgu, 0-based, zgodnie z ruchem wskazówek zegara
  order: number // kolejność dokręcania, 1-based
  angleDeg: number // kąt na okręgu, dla wizualizacji (0° = góra)
}

export function generateStarSequence(boltCount: number): BoltPosition[] {
  if (!Number.isInteger(boltCount) || boltCount < 3) {
    throw new RangeError('boltCount musi być liczbą całkowitą >= 3')
  }

  const step = Math.ceil(boltCount / 2)
  const visited = new Set<number>()
  const order: number[] = []
  let current = 0

  while (order.length < boltCount) {
    order.push(current)
    visited.add(current)

    if (order.length === boltCount) break

    let next = (current + step) % boltCount
    while (visited.has(next)) {
      next = (next + 1) % boltCount
    }
    current = next
  }

  // order[i] = fizyczna pozycja dokręcana jako (i+1)-sza w kolejności
  const positions: BoltPosition[] = []
  for (let physicalIndex = 0; physicalIndex < boltCount; physicalIndex += 1) {
    const orderIndex = order.indexOf(physicalIndex)
    positions.push({
      index: physicalIndex,
      order: orderIndex + 1,
      angleDeg: (360 / boltCount) * physicalIndex,
    })
  }

  return positions.sort((a, b) => a.index - b.index)
}

// Zalecana liczba przejść (passes) rosnącym momentem dla większych zestawów śrub.
export function recommendedPasses(boltCount: number): number {
  if (boltCount <= 4) return 1
  if (boltCount <= 8) return 2
  return 3
}

// Dzieli docelowy moment na kolejne przejścia procentowo (np. 50% -> 80% -> 100%).
export function torqueStages(targetNm: number, passes: number): number[] {
  if (!Number.isFinite(targetNm) || targetNm <= 0) {
    throw new RangeError('targetNm musi być dodatnią liczbą skończoną')
  }
  if (!Number.isInteger(passes) || passes < 1) {
    throw new RangeError('passes musi być liczbą całkowitą >= 1')
  }

  if (passes === 1) return [targetNm]
  if (passes === 2) return [targetNm * 0.5, targetNm]
  return [targetNm * 0.5, targetNm * 0.8, targetNm]
}
