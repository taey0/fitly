'use client'

import { useState, useCallback } from 'react'
import Link from 'next/link'
import { useProfile } from '@/lib/context/ProfileContext'
import { FitlyLogo } from '@/components/ui/Logo'
import { SplashScreen } from '@/components/ui/SplashScreen'

export default function WelcomePage() {
  const { hasCompletedOnboarding, isHydrated } = useProfile()
  const [splashDone, setSplashDone] = useState(false)

  // Stable ref — won't reset SplashScreen timers on re-render
  const handleSplashDone = useCallback(() => setSplashDone(true), [])

  return (
    <>
      {/* Splash auto-transitions here, then user drives the rest */}
      <SplashScreen onDone={handleSplashDone} />

      <main
        className="flex flex-col h-screen"
        style={{
          opacity:    splashDone ? 1 : 0,
          transition: splashDone ? 'opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1)' : 'none',
        }}
      >
        {/* Header */}
        <header className="flex items-center justify-center pt-8 pb-6 animate-content-up">
          <FitlyLogo />
        </header>

        {/* Hero block */}
        <div className="bg-sand px-6 pt-10 pb-12">
          <p
            className="text-[10px] tracking-editorial uppercase text-accent mb-5 font-medium font-sans animate-scale-in"
            style={{ animationDelay: '80ms' }}
          >
            Precision fit
          </p>

          <h1
            className="font-serif text-[3.2rem] leading-[0.97] text-ink mb-6 animate-blur-in"
            style={{ animationDelay: '160ms' }}
          >
            Find exactly<br />
            what fits<br />
            <em>you.</em>
          </h1>

          <p
            className="text-[15px] text-ink leading-relaxed max-w-[270px] font-sans animate-content-up"
            style={{ animationDelay: '320ms' }}
          >
            Tell us your size, aesthetic, and fit — we match pieces that actually work for you.
          </p>
        </div>

        {/* CTA — user clicks to proceed */}
        <div
          className="px-6 pt-8 space-y-3 animate-content-up"
          style={{ animationDelay: '460ms' }}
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
          style={{ animationDelay: '560ms' }}
        >
          Saved locally. Nothing shared.
        </p>
      </main>
    </>
  )
}
