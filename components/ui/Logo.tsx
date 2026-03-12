// FITLY logo — hanger mark
//
// Page: brand brown (#5C3215) stroke on transparent — no background square
// Icon: same shape, white stroke on #5C3215 square → see /app/icon.svg
//
// viewBox 100 × 78  (hanger centered, symmetric about x=50)
//   Shoulder: (50, 58)
//   Neck:     straight up (50,58)→(50,34)
//   Hook arc: radius 19, center (69,34) [directly right of neck top → tangent = up]
//             CW from (50,34) over top (69,15) to (88,34) — perfect semicircle
//             distance 50→88 = 38 = 2×19 ✓
//   Tip curl: cubic bezier (88,34)→(75,48) — hook opening faces lower-right
//   Arms:     symmetric about x=50 → (6,72) and (94,72)
//   Bar:      (6,72)→(94,72)

interface LogoProps {
  size?: 'sm' | 'default' | 'lg'
  showWordmark?: boolean
}

export function FitlyLogo({ size = 'default', showWordmark = true }: LogoProps) {
  const dims: Record<string, { w: number; h: number; fs: string }> = {
    sm:      { w: 22, h: 17, fs: '10px' },
    default: { w: 30, h: 23, fs: '11px' },
    lg:      { w: 44, h: 34, fs: '15px' },
  }
  const { w, h, fs } = dims[size]

  return (
    <div className="flex items-center gap-2.5">
      <svg
        width={w}
        height={h}
        viewBox="0 0 100 78"
        fill="none"
        aria-hidden="true"
      >
        {/* Neck + Hook arc + tip curl */}
        <path
          d="M 50 58 L 50 34 A 19 19 0 0 1 88 34 C 88 39 84 43 81 42"
          stroke="#5C3215"
          strokeWidth="6.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Arms — symmetric V, rounded shoulder */}
        <path
          d="M 6 72 L 50 58 L 94 72"
          stroke="#5C3215"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* Bar */}
        <line
          x1="6" y1="72" x2="94" y2="72"
          stroke="#5C3215"
          strokeWidth="6.5"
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
