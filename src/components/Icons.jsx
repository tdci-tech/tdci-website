const paths = {
  arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
  chevronsDown: (
    <>
      <path d="m7 6 5 5 5-5" />
      <path d="m7 13 5 5 5-5" />
    </>
  ),
  people: (
    <>
      <circle cx="9" cy="7" r="3" />
      <path d="M2 21v-3a7 7 0 0 1 14 0v3M16 4a3 3 0 0 1 0 6m2 4a6 6 0 0 1 4 6" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1" />
    </>
  ),
  nodes: (
    <>
      <circle cx="12" cy="12" r="3" />
      <circle cx="5" cy="5" r="2" />
      <circle cx="19" cy="5" r="2" />
      <circle cx="5" cy="19" r="2" />
      <circle cx="19" cy="19" r="2" />
      <path d="m7 7 3 3m4 4 3 3m0-10-3 3m-4 4-3 3" />
    </>
  ),
  book: (
    <path d="M12 6c-3-3-7-3-10-2v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-3-1-7-1-10 2v15" />
  ),
  ship: <path d="M6 12V6h12v6M10 6V2h4v4M12 10l10 4-3 7H5l-3-7 10-4v10" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <ellipse cx="12" cy="12" rx="4" ry="9" />
      <path d="M3 12h18" />
    </>
  ),
  heart: <path d="M12 21 3.5 12.5A5.5 5.5 0 0 1 12 5.7a5.5 5.5 0 0 1 8.5 6.8L12 21Z" />,
  leaf: <path d="M3 21c2-8 7-13 14-16M5 16C0 5 12 1 22 2c0 11-5 20-17 14Z" />,
}

export function Icon({ name, className = '', strokeWidth = 1.7 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  )
}

export function BrandMark({ className = '' }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <circle cx="19" cy="12" r="6" fill="#1E90FF" />
      <path
        d="M6 36C7 22 15 18 24 23L39 36"
        stroke="#1E90FF"
        strokeWidth="8"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M24 25L42 40"
        stroke="#7B3FE4"
        strokeWidth="8"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="46" cy="51" r="6" fill="#D4AF37" />
      <path
        d="M57 29C56 42 48 47 39 41L28 32"
        stroke="#D4AF37"
        strokeWidth="8"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M47 28h11v11"
        stroke="#D4AF37"
        strokeWidth="4"
        fill="none"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  )
}
