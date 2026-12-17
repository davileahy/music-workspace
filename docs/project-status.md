# Current Project Status

## Implemented

- The frontend is a React, TypeScript, and Vite application styled with Tailwind CSS.
- The Tools page has a reusable navbar and a responsive chord library.
- The library displays one standard-tuning guitar voicing for each of 14 chords: C, D, E, F, G, A, B, Cm, Dm, Em, Fm, Gm, Am, and Bm.
- Chord diagrams show fret positions, finger numbers, open strings, muted strings, and string names.
- FastAPI serves the fixed chord catalog through `GET /api/chords`; Vite proxies frontend API requests during development.

## Planned MVP Work

- Chord detail views with multiple playable shapes in the integrated chord visualizer.
- Scale visualizer.
- Key and chord explorer.
- Capo visualizer.
- Fretboard note finder.
- Responsive, interactive, keyboard-accessible experiences across phone, tablet, and desktop layouts.

## Current Limitations

- The chord catalog is fixed in backend code; there is no database or editing interface.
- Each chord currently has one voicing in standard tuning. Multiple shapes, alternate tunings, and enharmonic spellings are not implemented.
- The scale visualizer, key and chord explorer, capo visualizer, and fretboard note finder are not implemented.
- Rhythm practice and song-workspace features are outside the current MVP scope.

## Run Locally

Start the backend from the `backend` directory:

```sh
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

In a second terminal, start the frontend from the `frontend` directory:

```sh
npm install
npm run dev
```

The Vite development server forwards `/api` requests to the FastAPI server on port 8000.
