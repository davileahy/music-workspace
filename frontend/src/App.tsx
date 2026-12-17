import { useEffect, useState } from 'react'
import { fetchChordLibrary } from './api/chords'
import { ChordCard } from './components/ChordCard'
import { ChordDetail } from './components/ChordDetail'
import { Navbar } from './components/Navbar'
import type { Chord, ChordLibrary } from './types/chord'

function App() {
  const [library, setLibrary] = useState<ChordLibrary | null>(null)
  const [selectedChord, setSelectedChord] = useState<Chord | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let isCurrent = true

    fetchChordLibrary()
      .then((data) => {
        if (isCurrent) {
          setLibrary(data)
        }
      })
      .catch(() => {
        if (isCurrent) {
          setError(
            'The chord library could not be loaded. Check that the API is running and refresh the page.',
          )
        }
      })

    return () => {
      isCurrent = false
    }
  }, [])

  return (
    <div className="min-h-screen bg-beige-100 text-stone-800">
      <Navbar />

      <main
        className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16"
        id="tools"
      >
        <header className="mb-8 max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-amber-900/70">
            Tools
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
            Chord Visualizer
          </h1>
          <p className="mt-3 text-base leading-7 text-stone-600 sm:text-lg">
            Browse guitar chords and see how to play each shape.
          </p>
        </header>

        {error ? (
          <p
            className="rounded-2xl border border-red-900/10 bg-red-50/80 p-5 text-sm text-red-900"
            role="alert"
          >
            {error}
          </p>
        ) : library === null ? (
          <p
            className="rounded-2xl border border-white/75 bg-beige-50/75 p-5 text-sm text-stone-600 backdrop-blur-lg"
            role="status"
          >
            Loading chord library…
          </p>
        ) : (
          selectedChord ? (
            <ChordDetail
              chord={selectedChord}
              onBack={() => setSelectedChord(null)}
              tuning={library.tuning}
            />
          ) : (
            <>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 text-sm text-stone-600">
                <p>{library.chords.length} guitar chords</p>
                <p>Standard tuning · {library.tuning.join(' ')}</p>
              </div>
              <section
                aria-label="Chord library"
                className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              >
                {library.chords.map((chord) => (
                  <ChordCard
                    chord={chord}
                    key={chord.name}
                    onSelect={() => setSelectedChord(chord)}
                    tuning={library.tuning}
                  />
                ))}
              </section>
            </>
          )
        )}
      </main>
    </div>
  )
}

export default App
