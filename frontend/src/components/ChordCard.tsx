import type { Chord } from '../types/chord'
import { FretboardDiagram } from './FretboardDiagram'

type ChordCardProps = {
  chord: Chord
  tuning: string[]
  onSelect: () => void
}

export function ChordCard({ chord, tuning, onSelect }: ChordCardProps) {
  const qualityLabel = chord.quality === 'major' ? 'Major' : 'Minor'

  return (
    <article className="rounded-3xl border border-white/80 bg-beige-50/80 shadow-sm shadow-stone-900/5 backdrop-blur-lg">
      <button
        aria-label={`View ${chord.name} ${qualityLabel.toLowerCase()} chord`}
        className="block w-full rounded-3xl p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-900 sm:p-5"
        onClick={onSelect}
        type="button"
      >
        <div className="mb-1 flex items-baseline justify-between gap-3">
          <h2 className="text-2xl font-semibold tracking-tight text-stone-900">
            {chord.name}
          </h2>
          <span className="rounded-full bg-beige-200/80 px-2.5 py-1 text-xs font-medium text-stone-600">
            {qualityLabel}
          </span>
        </div>
        <FretboardDiagram
          chord={chord}
          className="mx-auto block w-full max-w-[15rem]"
          tuning={tuning}
        />
        <span className="mt-2 block text-sm font-medium text-amber-900">
          View chord
        </span>
      </button>
    </article>
  )
}
