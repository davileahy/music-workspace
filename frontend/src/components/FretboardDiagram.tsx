import { useEffect, useRef } from 'react'
import { Fretboard } from 'fretzee'
import type { Chord } from '../types/chord'

type FretboardDiagramProps = {
  chord: Chord
  tuning: string[]
  className?: string
}

export function FretboardDiagram({
  chord,
  tuning,
  className,
}: FretboardDiagramProps) {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mountElement = mountRef.current
    if (!mountElement) {
      return
    }

    const fingerings = chord.frets.map((fret, index) => ({
      string: chord.frets.length - index,
      fret,
      text: fret < 0 ? 'X' : fret === 0 ? 'O' : String(chord.fingers[index]),
      color: '#78350f',
      textColor: '#ffffff',
    }))

    const diagram = new Fretboard({
      title: chord.name,
      stringCount: tuning.length,
      fretCount: 5,
      orientation: 'vertical',
      tuning,
      fingerings,
      stringColor: '#a8a29e',
      showInlays: false,
    })

    const svg = diagram.render()
    svg.setAttribute('role', 'img')
    svg.setAttribute(
      'aria-label',
      `${chord.name} chord diagram in ${tuning.join(', ')} tuning`,
    )
    svg.style.display = 'block'
    svg.style.width = '100%'
    svg.style.height = 'auto'
    mountElement.replaceChildren(svg)

    return () => mountElement.replaceChildren()
  }, [chord, tuning])

  return <div className={className} ref={mountRef} />
}
