export type ChordQuality = 'major' | 'minor'

export type Chord = {
  name: string
  quality: ChordQuality
  frets: number[]
  fingers: number[]
}

export type ChordLibrary = {
  tuning: string[]
  chords: Chord[]
}
