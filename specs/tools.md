# Music Tools Specification

## Status

This document describes the current chord library behavior and the planned MVP tools. The existing implementation provides a fixed catalog of single-voicing guitar chords. Additional chord shapes and the other tools are not implemented yet.

## Audience and Instruments

The MVP supports guitar and acoustic guitar. Support for other instruments is outside the current MVP scope.

## Chord Library and Visualizer

- Present a browsable collection of chords.
- The initial collection contains C, D, E, F, G, A, B, Cm, Dm, Em, Fm, Gm, Am, and Bm.
- Selecting a chord opens its detail view with an integrated chord visualizer.
- The visualizer presents available playable shapes as variations of the selected chord.
- Each diagram communicates string positions, frets, finger numbers, and open or muted strings.
- Chord variations beyond the currently implemented single voicing are planned, but their catalog and count are not yet defined.

The existing catalog is served by `GET /api/chords`. Its fret positions are ordered from low E to high E; `-1` means muted, `0` means open, and positive values are fret numbers. Finger values from 1 to 4 identify the fretting finger; `0` means no fretting finger. This existing contract remains the source of current chord data. Any API change required for multiple shapes needs a separate approved specification.

## Other MVP Tools

- **Scale visualizer:** explore scale notes and shapes visually on a guitar fretboard. Catalog and detailed behavior remain to be specified.
- **Key and chord explorer:** select a key and explore its associated chords. Catalog and detailed behavior remain to be specified.
- **Capo visualizer:** explore how capo position relates to chord shapes and sounding chords. Detailed behavior remains to be specified.
- **Fretboard note finder:** select a note and see its positions across the guitar fretboard. Detailed behavior remains to be specified.

## Interface Requirements

- Present the tools in a clean, browsable catalog.
- Give each tool a concise explanation of what it does and how to use or interpret it.
- Use a shared fretboard visualization across tools that display guitar notes, chords, or shapes so that visual conventions remain consistent.
- Keep the interface focused, easy to learn, and visually clear.
- Provide direct controls and clear feedback for user selections.
- Ensure tools work on phone, tablet, and desktop layouts.
- Preserve readable contrast, keyboard operation, and visible focus states.
- Follow the warm beige palette and restrained Liquid Glass guidance in `docs/visual-design.md`.

## Out of Scope

- Rhythm practice.
- Instruments beyond guitar and acoustic guitar.
- Song library, personal workspace, accounts, imports, playlists, and notes.
- Audio playback, sound capture, recommendations, history, and personalization.

## Fretboard Rendering Approach

- Evaluate an existing free-to-use SVG fretboard renderer, starting with Fretzee, for license compatibility, React/TypeScript integration, styling control, responsiveness, and support for the chord and scale diagrams needed by the MVP.
- Keep tool interactions and application state owned by Music Workspace; the renderer is a presentation component.
- Adopt a dependency only if the evaluation shows that it fits the requirements and can be styled consistently with the interface. Otherwise, implement a focused SVG renderer in the existing frontend stack.
- Do not add a renderer dependency until the evaluation is complete.

## Chord API Compatibility

- Preserve the behavior and response contract of the existing `GET /api/chords` endpoint.
- Multiple shapes per chord require additional chord-shape data. Define its representation and delivery in a separate API specification before changing the endpoint or adding an endpoint.
- Until that API specification is approved, the current single-voicing response remains the implemented behavior.

## Acceptance Criteria

- The chord collection displays the initial 14 specified chords.
- Selecting a chord shows its detail view and available shape diagrams.
- Diagrams identify frets, strings, finger numbers, and open or muted strings.
- Tool content and controls are usable on phone, tablet, and desktop screens.
- Keyboard access, visible focus, and readable contrast are maintained.
