const placeholderItems = ['Library', 'My Library', 'Playlists']

function MusicMark() {
  return (
    <svg
      aria-hidden="true"
      className="h-6 w-6"
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d="M9 18V5l12-2v13M9 18c0 1.7-1.6 3-3.5 3S2 20.7 2 19s1.6-3 3.5-3S9 16.3 9 18Zm12-2c0 1.7-1.6 3-3.5 3S14 17.7 14 16s1.6-3 3.5-3 3.5 1.3 3.5 3Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
    </svg>
  )
}

export function Navbar() {
  return (
    <header className="sticky top-3 z-10 mx-auto w-[calc(100%-1.5rem)] max-w-6xl rounded-2xl border border-white/70 bg-beige-50/80 shadow-sm shadow-stone-900/5 backdrop-blur-xl">
      <nav
        aria-label="Main navigation"
        className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6"
      >
        <a
          className="flex items-center gap-2 font-semibold tracking-tight text-stone-800"
          href="#tools"
        >
          <span className="text-amber-900">
            <MusicMark />
          </span>
          <span>Music Workspace</span>
        </a>

        <div className="flex flex-wrap items-center gap-1">
          <a
            aria-current="page"
            className="rounded-xl bg-stone-900 px-3 py-2 text-sm font-medium text-white shadow-sm"
            href="#tools"
          >
            Tools
          </a>
          {placeholderItems.map((item) => (
            <button
              aria-disabled="true"
              className="cursor-not-allowed rounded-xl px-3 py-2 text-sm text-stone-600"
              disabled
              key={item}
              title="Coming later"
              type="button"
            >
              {item}
            </button>
          ))}
        </div>
      </nav>
    </header>
  )
}
