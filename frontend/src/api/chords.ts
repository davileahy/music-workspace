import type { Chord, ChordLibrary, ChordQuality } from '../types/chord'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function parseChord(value: unknown): Chord {
  if (!isRecord(value)) {
    throw new Error('A chord entry must be an object.')
  }

  const { name, quality, frets, fingers } = value
  const isQuality = quality === 'major' || quality === 'minor'
  const hasValidFrets =
    Array.isArray(frets) &&
    frets.length === 6 &&
    frets.every((fret) => Number.isInteger(fret) && fret >= -1)
  const hasValidFingers =
    Array.isArray(fingers) &&
    fingers.length === 6 &&
    fingers.every((finger) => Number.isInteger(finger) && finger >= 0 && finger <= 4)

  if (
    typeof name !== 'string' ||
    !isQuality ||
    !hasValidFrets ||
    !hasValidFingers
  ) {
    throw new Error('A chord entry has an invalid shape.')
  }

  return {
    name,
    quality: quality as ChordQuality,
    frets: frets as number[],
    fingers: fingers as number[],
  }
}

function parseChordLibrary(value: unknown): ChordLibrary {
  if (
    !isRecord(value) ||
    !Array.isArray(value.tuning) ||
    value.tuning.length !== 6 ||
    !value.tuning.every((note) => typeof note === 'string') ||
    !Array.isArray(value.chords)
  ) {
    throw new Error('The chord library response has an invalid shape.')
  }

  return {
    tuning: value.tuning as string[],
    chords: value.chords.map(parseChord),
  }
}

export async function fetchChordLibrary(): Promise<ChordLibrary> {
  const response = await fetch('/api/chords')

  if (!response.ok) {
    throw new Error(`Chord library request failed with status ${response.status}.`)
  }

  return parseChordLibrary(await response.json())
}
