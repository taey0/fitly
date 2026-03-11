// FITLY logo — clean hanger mark, brand dark-brown on transparent
//
// Construction:
//   Hook: SVG arc command (A) = mathematically perfect circle, not a bezier approximation
//         Semicircle (~180°) + small inward tip curl → clearly reads as a hook, not an oval
//         Neck-to-arc transition is tangent-continuous (G1 smooth) by geometry
//   Body: symmetric V-arms + horizontal bar, strokeLinejoin="round" for soft shoulder
//   All endpoints: strokeLinecap="round" for soft finishes

interface LogoProps {
  size?: 'sm' | 'default' | 'lg'
  showWordmark?: boolean
}

export function FitlyLogo({ size = 'default', showWordmark = true }: LogoProps) {
  const dims: Record<string, { w: number; h: number; fs: string }> = {
    sm:      { w: 22, h: 17, fs: '10px' },
    default: { w: 30, h: 22, fs: '11px' },
    lg:      { w: 44, h: 33, fs: '15px' },
  }
  const { w, h, fs } = dims[size]

  // viewBox: 40 wide × 30 tall
  // Shoulder junction: (20, 18)
  // Neck top / arc start: (20, 13)  — neck is 5 units tall
  // Arc: radius 6, center (26,13), sweeps clockwise from (20,13) to (32,13) over the top
  //   → tangent at (20,13) is straight UP = seamless neck→arc join
  //   → tangent at (32,13) is straight DOWN = seamless arc→tip join
  // Tip: small downward curl from (32,13) to (29,16) = hook opening clearly visible
  // Arms: (2,27) and (38,27) — perfectly symmetric about x=20
  // Bar: (2,27) to (38,27)

  return (
    <div className="flex items-center gap-2.5">
      <svg
        width={w}
        height={h}
        viewBox="0 0 40 30"
        fill="none"
        aria-hidden="true"
      >
        {/* Hook + neck — one continuous smooth path */}
        <path
          d="M 20 18 L 20 13 A 6 6 0 0 1 32 13 C 32 17 29 17 29 16"
          stroke="#5C3215"
          strokeWidth="2.6"
          strokeLinecap="round"
          fill="none"
        />

        {/* Arms — symmetric V, round join at shoulder */}
        <path
          d="M 2 27 L 20 18 L 38 27"
          stroke="#5C3215"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* Bar */}
        <line
          x1="2" y1="27" x2="38" y2="27"
          stroke="#5C3215"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>

      {showWordmark && (
        <span
          className="font-sans font-medium text-ink"
          style={{ fontSize: fs, letterSpacing: '0.22em' }}
        >
          FITLY
        </span>
      )}
    </div>
  )
}
