declare module 'fretzee' {
  export type Fingering = {
    string: number
    fret: number
    text?: string
    color?: string
    textColor?: string
  }

  export type FretboardOptions = {
    stringCount?: number
    fretCount?: number
    orientation?: 'horizontal' | 'vertical'
    title?: string
    tuning?: string[]
    fingerings?: Fingering[]
    stringColor?: string | string[]
    showInlays?: boolean
  }

  export class Fretboard {
    constructor(options?: FretboardOptions)
    render(): SVGSVGElement
  }
}
