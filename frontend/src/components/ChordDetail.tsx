import type { Chord } from '../types/chord'
import { FretboardDiagram } from './FretboardDiagram'

type ChordDetailProps = {
  chord: Chord
  tuning: string[]
  onBack: () => void
}

export function ChordDetail({ chord, tuning, onBack }: ChordDetailProps) {
  const qualityLabel = chord.quality === 'major' ? 'Major' : 'Minor'

  return (
    <section aria-labelledby="chord-detail-title">
      <button
        className="mb-6 inline-flex min-h-11 items-center rounded-xl px-3 text-sm font-medium text-amber-900 hover:bg-beige-200/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-900"
        onClick={onBack}
        type="button"
      >
        <span aria-hidden="true" className="mr-2 text-lg">←</span>
        All chords
      </button>
      <article className="mx-auto max-w-xl rounded-3xl border border-white/80 bg-beige-50/80 p-5 shadow-sm shadow-stone-900/5 backdrop-blur-lg sm:p-8">
        <header className="flex items-start justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-amber-900/70">
              Chord visualizer
            </p>
            <h2
              className="text-3xl font-semibold tracking-tight text-stone-900"
              id="chord-detail-title"
            >
              {chord.name}
            </h2>
          </div>
          <span className="rounded-full bg-beige-200/80 px-3 py-1.5 text-sm font-medium text-stone-700">
            {qualityLabel}
          </span>
        </header>
        <p className="mt-3 text-sm text-stone-600">
          Standard tuning · {tuning.join(' ')}
        </p>
        <FretboardDiagram
          chord={chord}
          className="mx-auto mt-6 w-full max-w-sm"
          tuning={tuning}
        />
        <p className="mt-4 text-center text-sm text-stone-600">
          Current catalog shape
        </p>
      </article>
    </section>
  )
}
