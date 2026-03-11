'use client'

import { useMemo } from 'react'
import Link from 'next/link'
import { useProfile } from '@/lib/context/ProfileContext'
import { getRecommendations } from '@/lib/recommendation/engine'
import { ProductCard } from '@/components/results/ProductCard'
import { BottomNav } from '@/components/layout/BottomNav'
import { FitlyLogo } from '@/components/ui/Logo'

export default function ResultsPage() {
  const { profile, hasCompletedOnboarding } = useProfile()

  const results = useMemo(
    () => (hasCompletedOnboarding ? getRecommendations(profile) : []),
    [profile, hasCompletedOnboarding]
  )

  if (!hasCompletedOnboarding) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
        <p className="font-serif text-[1.8rem] leading-snug text-ink mb-4">
          No profile yet.
        </p>
        <p className="text-[14px] text-stone mb-8 leading-relaxed">
          Complete your profile to see your matched items.
        </p>
        <Link
          href="/onboarding/body"
          className="flex items-center justify-center w-full max-w-[280px] h-14 bg-ink text-paper text-[11px] tracking-label uppercase font-medium font-sans"
        >
          Build my profile
        </Link>
      </div>
    )
  }

  if (results.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
        <p className="font-serif text-[1.8rem] leading-snug text-ink mb-4">
          No matches found.
        </p>
        <p className="text-[14px] text-stone mb-8 leading-relaxed">
          Try widening your budget or adjusting your preferences.
        </p>
        <Link
          href="/onboarding/style"
          className="flex items-center justify-center w-full max-w-[280px] h-14 bg-ink text-paper text-[11px] tracking-label uppercase font-medium font-sans"
        >
          Edit preferences
        </Link>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen pb-24">
      {/* Results header — staggered entrance */}
      <header className="px-6 pt-8 pb-6 border-b border-rule">
        <div className="flex items-center justify-between mb-5 animate-content-up">
          <FitlyLogo />
          <Link
            href="/onboarding/body"
            className="text-[10px] tracking-label uppercase text-stone font-medium font-sans hover:text-ink transition-colors link-spring"
          >
            Refine
          </Link>
        </div>
        <h1
          className="font-serif text-[2rem] leading-snug text-ink animate-blur-in"
          style={{ animationDelay: '80ms' }}
        >
          {results.length} matched.
        </h1>
        <p
          className="text-[13px] text-mid mt-1 animate-content-up"
          style={{ animationDelay: '160ms' }}
        >
          Body, style, and fit.
        </p>
      </header>

      {/* Product list */}
      <div className="divide-y divide-rule">
        {results.map((product, i) => (
          <div key={product.id} className="pt-8 pb-4">
            <ProductCard product={product} index={i} />
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="px-6 py-8 border-t border-rule mt-4">
        <p className="text-[12px] text-stone/60 leading-relaxed">
          Prices and availability may vary.
        </p>
        <Link
          href="/onboarding/body"
          className="inline-flex items-center mt-4 text-[11px] tracking-label uppercase text-stone hover:text-ink transition-colors font-medium font-sans"
        >
          Update profile
        </Link>
      </div>

      <BottomNav />
    </div>
  )
}
