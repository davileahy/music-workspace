# Music Tools Suite MVP Specification

## Goal

Validate a standalone suite of easy-to-use, interactive music tools for guitar and acoustic guitar players. The experience must be visually clear and responsive on phones, tablets, and desktop computers.

## MVP Tools

### Chord Library and Chord Visualizer

- Browse the chord collection.
- Selecting a chord opens its detail view with an integrated chord visualizer.
- Show available playable guitar chord shapes as distinct variations.
- The current initial catalog is C, D, E, F, G, A, B and their minor forms: Cm, Dm, Em, Fm, Gm, Am, Bm.
- The current backend provides one standard-tuning voicing per chord. Multiple shapes are a planned capability; the catalog and number of shapes are not yet specified.

### Scale Visualizer

- Provide a visual tool for exploring scale notes and shapes on a guitar fretboard.
- Scale catalog, supported positions, and interaction details are not yet specified.

### Key and Chord Explorer

- Let users select a key and explore its associated chords.
- Key catalog, chord relationships, and interaction details are not yet specified.

### Capo Visualizer

- Visually explore the relationship between capo position, chord shape, and sounding chord.
- Supported capo positions and interaction details are not yet specified.

### Fretboard Note Finder

- Let users select a note and see its positions on the guitar fretboard.
- Note selection controls and fretboard range are not yet specified.

## UX and Accessibility

- Keep each tool focused and make controls easy to understand.
- Provide clear visual feedback for selections and results.
- Ensure tool content and controls remain usable on phone, tablet, and desktop layouts.
- Preserve readable contrast, keyboard access, and visible focus states.
- Follow the warm beige palette and use Liquid Glass effects sparingly, as specified in `docs/visual-design.md`.

## Instrument Scope

- MVP behavior is limited to guitar and acoustic guitar.
- Support for other instruments is future scope.

## Out of Scope

- Rhythm practice.
- Song catalog, personal libraries, accounts, imports, playlists, and notes.
- Instruments beyond guitar and acoustic guitar.
- Audio playback or sound capture requirements.

## Acceptance Criteria

- Users can browse the initial chord set, select a chord, and view its available shapes in the integrated visualizer.
- Users can interact with the scale visualizer, key and chord explorer, capo visualizer, and fretboard note finder.
- Core controls and results work on phone, tablet, and desktop layouts.
- Keyboard users can reach and operate controls, focus is visible, and content has readable contrast.

## Deferred Decisions

The scale and key catalogs, chord-shape catalog and count, tuning support, fretboard ranges, and detailed interaction behavior must be specified before implementing those capabilities. Preserve the existing public chord API contract unless a separately approved specification defines a compatible change.
