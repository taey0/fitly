'use client'

import Link from 'next/link'
import { useProfile } from '@/lib/context/ProfileContext'
import { FitlyLogo } from '@/components/ui/Logo'

export default function WelcomePage() {
  const { hasCompletedOnboarding, isHydrated } = useProfile()

  return (
    <main className="flex flex-col h-screen animate-page-enter">
      {/* Header */}
      <header className="flex items-center justify-between px-6 pt-8 pb-6">
        <FitlyLogo />
        {isHydrated && hasCompletedOnboarding && (
          <Link
            href="/profile"
            className="text-[10px] tracking-label uppercase text-stone font-medium font-sans hover:text-ink transition-colors"
          >
            Profile
          </Link>
        )}
      </header>

      {/* Hero block — warm sand background */}
      <div className="bg-sand px-6 pt-10 pb-12">
        <p className="text-[10px] tracking-editorial uppercase text-accent mb-5 font-medium font-sans">
          Precision fit
        </p>
        <h1 className="font-serif text-[3.2rem] leading-[0.97] text-ink mb-6">
          Find exactly<br />
          what fits<br />
          <em>you.</em>
        </h1>
        <p className="text-[15px] text-ink leading-relaxed max-w-[270px] font-sans">
          Tell us your size, aesthetic, and fit — we match pieces that actually work for you.
        </p>
      </div>

      {/* Actions */}
      <div className="px-6 pt-8 space-y-3">
        <Link
          href="/onboarding/body"
          className="flex items-center justify-center w-full h-14 bg-ink text-paper text-[11px] tracking-label uppercase font-medium font-sans hover:opacity-90 transition-opacity"
        >
          Begin
        </Link>
        {isHydrated && hasCompletedOnboarding && (
          <Link
            href="/results"
            className="flex items-center justify-center w-full h-14 border border-rule text-ink text-[11px] tracking-label uppercase font-medium font-sans hover:border-ink transition-colors"
          >
            View my results
          </Link>
        )}
      </div>

      <p className="px-6 mt-6 text-[11px] text-stone font-sans">
        Saved locally. Nothing shared.
      </p>
    </main>
  )
}
