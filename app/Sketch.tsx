export function Sketch({ index }: { index: number }) {
  return (
    <svg
      className="sketch"
      viewBox="0 0 104 86"
      fill="white"
      stroke="#151515"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {
        [
          <g key="browser" transform="rotate(-9 50 40)">
            <rect x="12" y="16" width="72" height="52" rx="6" fill="#151515" />
            <rect x="9" y="12" width="72" height="52" rx="6" />
            <path d="M9 26h72M17 19h.2m6 0h.2m6 0h.2" strokeWidth="3" />
            <path
              d="M22 36h36M22 44h19"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              d="m51 42 11 34 6-12 10 14 7-5-10-13 14-3z"
              fill="currentColor"
            />
            <path d="m88 23 8-6m-8-2 3-8" />
          </g>,
          <g key="search">
            <path d="m56 52 10 1 26 21q1 7-8 8L57 60Z" fill="#161616" />
            <circle cx="43" cy="36" r="28" fill="currentColor" />
            <circle cx="43" cy="36" r="21" />
            <path d="M34 31h1m13-2h1" strokeWidth="4" />
            <path d="M36 47q6-10 15-3M76 28l12-4m-12-3 6-8M11 65l8-7" />
          </g>,
          <g key="graph">
            <path
              d="M15 71V52l14-2v21m11 0V41l14-2v32m11 0V27l14-2v46"
              fill="currentColor"
            />
            <path
              d="M8 72h84M11 41Q40 38 68 6l-15 3m15-3-1 14"
              fill="none"
              strokeWidth="3.5"
            />
            <path
              d="M86 28q0 10-8 11 8 0 9 10 0-10 9-11-9-1-10-10Z"
              fill="#161616"
            />
          </g>,
          <g key="idea" transform="rotate(13 51 42)">
            <path
              d="M41 61C40 50 27 49 27 32c0-31 47-30 47 0 0 15-13 20-13 29Z"
              fill="currentColor"
            />
            <path d="M41 61h20l-2 12-5 5h-7l-5-5Zm1 7h17" />
            <path
              d="m48 59-6-24q8 9 16 0l-6 24M36 30q0-8 8-11"
              stroke="white"
              fill="none"
            />
            <path d="m15 38-10 2m13-16-11-4m18-7-6-8m62 16 10-5m-8 20 12 1M74 6l-4 5" />
          </g>,
        ][index]
      }
    </svg>
  );
}
