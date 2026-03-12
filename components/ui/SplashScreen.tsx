'use client'

import { useEffect, useState } from 'react'

// Shows once per browser session — brand moment on app open.
// After hold, fades out revealing the page beneath.
const SPLASH_KEY = 'fitly-splash-v1'

export function SplashScreen({ onDone }: { onDone: () => void }) {
  const [visible, setVisible] = useState(false)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    // Skip if already shown this session
    if (typeof sessionStorage !== 'undefined' && sessionStorage.getItem(SPLASH_KEY)) {
      onDone()
      return
    }

    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.setItem(SPLASH_KEY, '1')
    }

    setVisible(true)

    // Hanger enters over 1.2s → holds → exit starts at 2.6s → done at 3.5s
    const exitTimer  = setTimeout(() => setExiting(true), 2600)
    const doneTimer  = setTimeout(() => onDone(),         3500)

    return () => {
      clearTimeout(exitTimer)
      clearTimeout(doneTimer)
    }
  }, [onDone])

  if (!visible) return null

  return (
    <div
      style={{
        position:        'fixed',
        inset:           0,
        zIndex:          200,
        background:      '#5C3215',
        display:         'flex',
        alignItems:      'center',
        justifyContent:  'center',
        opacity:         exiting ? 0 : 1,
        transition:      exiting ? 'opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1)' : 'none',
        pointerEvents:   exiting ? 'none' : 'all',
      }}
    >
      {/* White hanger — same paths as Logo.tsx */}
      <svg
        width="52"
        height="41"
        viewBox="0 0 100 78"
        fill="none"
        style={{ animation: 'splashHangerIn 1.2s cubic-bezier(0.22, 1, 0.36, 1) both' }}
        aria-hidden="true"
      >
        <path
          d="M 50 58 L 50 34 A 19 19 0 0 1 88 34 C 88 39 84 43 81 42"
          stroke="white"
          strokeWidth="6.5"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 6 72 L 50 58 L 94 72"
          stroke="white"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <line
          x1="6" y1="72" x2="94" y2="72"
          stroke="white"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}
