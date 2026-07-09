// Czyste funkcje konwersji — bez side-effectów, w 100% testowalne.
// Każda funkcja przyjmuje liczbę i zwraca liczbę; walidacja NaN/Infinity na wejściu.

function assertFinite(value: number, label: string): void {
  if (!Number.isFinite(value)) {
    throw new RangeError(`${label}: oczekiwano skończonej liczby, otrzymano ${value}`)
  }
}

export function nmToFtLb(nm: number): number {
  assertFinite(nm, 'nm')
  return nm * 0.737562149
}

export function ftLbToNm(ftLb: number): number {
  assertFinite(ftLb, 'ftLb')
  return ftLb / 0.737562149
}

export function barToPsi(bar: number): number {
  assertFinite(bar, 'bar')
  return bar * 14.5037738
}

export function psiToBar(psi: number): number {
  assertFinite(psi, 'psi')
  return psi / 14.5037738
}

export function mmToIn(mm: number): number {
  assertFinite(mm, 'mm')
  return mm / 25.4
}

export function inToMm(inch: number): number {
  assertFinite(inch, 'inch')
  return inch * 25.4
}

export function cToF(celsius: number): number {
  assertFinite(celsius, 'celsius')
  return celsius * (9 / 5) + 32
}

export function fToC(fahrenheit: number): number {
  assertFinite(fahrenheit, 'fahrenheit')
  return (fahrenheit - 32) * (5 / 9)
}

export type ConversionUnit = 'Nm' | 'ft-lb' | 'bar' | 'psi' | 'mm' | 'in' | '°C' | '°F'

export interface ConversionPair {
  from: ConversionUnit
  to: ConversionUnit
  fn: (value: number) => number
}

// Rejestr par jednostek — pojedyncze źródło prawdy dla UI (dropdowny) i logiki.
export const CONVERSIONS: ConversionPair[] = [
  { from: 'Nm', to: 'ft-lb', fn: nmToFtLb },
  { from: 'ft-lb', to: 'Nm', fn: ftLbToNm },
  { from: 'bar', to: 'psi', fn: barToPsi },
  { from: 'psi', to: 'bar', fn: psiToBar },
  { from: 'mm', to: 'in', fn: mmToIn },
  { from: 'in', to: 'mm', fn: inToMm },
  { from: '°C', to: '°F', fn: cToF },
  { from: '°F', to: '°C', fn: fToC },
]

export function convert(value: number, from: ConversionUnit, to: ConversionUnit): number {
  const pair = CONVERSIONS.find((c) => c.from === from && c.to === to)
  if (!pair) {
    throw new Error(`Brak konwersji z ${from} do ${to}`)
  }
  return pair.fn(value)
}

// Zaokrąglenie do sensownej liczby miejsc po przecinku dla wyświetlania.
export function roundForDisplay(value: number, decimals = 2): number {
  const factor = 10 ** decimals
  return Math.round(value * factor) / factor
}
