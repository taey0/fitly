'use client'

import Link from 'next/link'
import { useProfile } from '@/lib/context/ProfileContext'
import { FitlyLogo } from '@/components/ui/Logo'
import { SplashScreen } from '@/components/ui/SplashScreen'
import { useState, useCallback } from 'react'

export default function WelcomePage() {
  const { hasCompletedOnboarding, isHydrated } = useProfile()
  const [splashDone, setSplashDone] = useState(false)
  // useCallback keeps the reference stable across re-renders (isHydrated changes),
  // preventing the SplashScreen useEffect from resetting its timers.
  const handleSplashDone = useCallback(() => setSplashDone(true), [])

  return (
    <>
      {/* Splash overlays on top; page renders beneath so it's ready when splash fades */}
      <SplashScreen onDone={handleSplashDone} />

      <main
        className="flex flex-col h-screen"
        style={{
          opacity:    splashDone ? 1 : 0,
          transition: splashDone ? 'opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1)' : 'none',
        }}
      >
        {/* Header */}
        <header className="flex items-center justify-between px-6 pt-8 pb-6 animate-content-up">
          <FitlyLogo />
          {isHydrated && hasCompletedOnboarding && (
            <Link
              href="/profile"
              className="text-[10px] tracking-label uppercase text-stone font-medium font-sans hover:text-ink transition-colors link-spring"
            >
              Profile
            </Link>
          )}
        </header>

        {/* Hero block */}
        <div className="bg-sand px-6 pt-10 pb-12">
          {/* Label */}
          <p
            className="text-[10px] tracking-editorial uppercase text-accent mb-5 font-medium font-sans animate-scale-in"
            style={{ animationDelay: '80ms' }}
          >
            Precision fit
          </p>

          {/* Display heading */}
          <h1
            className="font-serif text-[3.2rem] leading-[0.97] text-ink mb-6 animate-blur-in"
            style={{ animationDelay: '160ms' }}
          >
            Find exactly<br />
            what fits<br />
            <em>you.</em>
          </h1>

          {/* Subtitle */}
          <p
            className="text-[15px] text-ink leading-relaxed max-w-[270px] font-sans animate-content-up"
            style={{ animationDelay: '300ms' }}
          >
            Tell us your size, aesthetic, and fit — we match pieces that actually work for you.
          </p>
        </div>

        {/* CTA buttons */}
        <div
          className="px-6 pt-8 space-y-3 animate-content-up"
          style={{ animationDelay: '420ms' }}
        >
          <Link
            href="/onboarding/body"
            className="flex items-center justify-center w-full h-14 bg-ink text-paper text-[11px] tracking-label uppercase font-medium font-sans btn-spring"
          >
            Begin
          </Link>
          {isHydrated && hasCompletedOnboarding && (
            <Link
              href="/results"
              className="flex items-center justify-center w-full h-14 border border-rule text-ink text-[11px] tracking-label uppercase font-medium font-sans link-spring hover:border-ink transition-colors"
            >
              View my results
            </Link>
          )}
        </div>

        <p
          className="px-6 mt-6 text-[11px] text-stone font-sans animate-content-up"
          style={{ animationDelay: '520ms' }}
        >
          Saved locally. Nothing shared.
        </p>

      </main>
    </>
  )
}
