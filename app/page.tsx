'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { useProfile } from '@/lib/context/ProfileContext'
import { FitlyLogo } from '@/components/ui/Logo'
import { SplashScreen } from '@/components/ui/SplashScreen'

export default function WelcomePage() {
  const router = useRouter()
  const { hasCompletedOnboarding, isHydrated } = useProfile()

  const [splashDone, setSplashDone]   = useState(false)
  const [isExiting,  setIsExiting]    = useState(false)

  // Stable callback — won't reset SplashScreen timers on re-render
  const handleSplashDone = useCallback(() => setSplashDone(true), [])

  // Capture destination once hydrated, via ref so timers always read latest value
  const destRef = useRef('/onboarding/body')
  useEffect(() => {
    if (isHydrated) {
      destRef.current = hasCompletedOnboarding ? '/results' : '/onboarding/body'
    }
  }, [isHydrated, hasCompletedOnboarding])

  // Auto-flow: landing page plays → holds → fades out → navigates
  useEffect(() => {
    if (!splashDone) return

    // Landing animations finish ~1.1s after reveal.
    // Hold for ~1.6s so it feels natural, then exit fade (0.8s), then navigate.
    const exitTimer = setTimeout(() => setIsExiting(true), 2400)
    const navTimer  = setTimeout(() => router.push(destRef.current), 3200)

    return () => {
      clearTimeout(exitTimer)
      clearTimeout(navTimer)
    }
  }, [splashDone, router])

  return (
    <>
      <SplashScreen onDone={handleSplashDone} />

      <main
        className="flex flex-col h-screen"
        style={{
          opacity:    (!splashDone || isExiting) ? 0 : 1,
          transition: splashDone ? 'opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1)' : 'none',
        }}
      >
        {/* Header */}
        <header className="flex items-center px-6 pt-8 pb-6 animate-content-up">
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
      </main>
    </>
  )
}
