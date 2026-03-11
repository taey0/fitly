'use client'

import Link from 'next/link'
import { useProfile } from '@/lib/context/ProfileContext'
import { FitlyLogo } from '@/components/ui/Logo'

export default function WelcomePage() {
  const { hasCompletedOnboarding, isHydrated } = useProfile()

  return (
    <main className="flex flex-col h-screen">

      {/* Header — slides in first */}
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
        {/* Label — scale pops in */}
        <p
          className="text-[10px] tracking-editorial uppercase text-accent mb-5 font-medium font-sans animate-scale-in"
          style={{ animationDelay: '60ms' }}
        >
          Precision fit
        </p>

        {/* Display heading — blur reveals, most dramatic element */}
        <h1
          className="font-serif text-[3.2rem] leading-[0.97] text-ink mb-6 animate-blur-in"
          style={{ animationDelay: '120ms' }}
        >
          Find exactly<br />
          what fits<br />
          <em>you.</em>
        </h1>

        {/* Subtitle */}
        <p
          className="text-[15px] text-ink leading-relaxed max-w-[270px] font-sans animate-content-up"
          style={{ animationDelay: '220ms' }}
        >
          Tell us your size, aesthetic, and fit — we match pieces that actually work for you.
        </p>
      </div>

      {/* CTA buttons — enter last */}
      <div
        className="px-6 pt-8 space-y-3 animate-content-up"
        style={{ animationDelay: '320ms' }}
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
        style={{ animationDelay: '400ms' }}
      >
        Saved locally. Nothing shared.
      </p>

    </main>
  )
}
